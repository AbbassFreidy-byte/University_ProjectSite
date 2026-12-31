require("dotenv").config({ path: require("path").join(__dirname, "../.env"), quiet: true });
const express = require("express");
const cors = require("cors");
const db = require("./db");
const assignInstructors = require("./assign");
const path = require("path");
const { dir } = require("./upload");
const majors = require("./majors");
const { router: authRoutes, requireRole } = require("./auth");

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing. Create backend/.env (see .env.example).");
  process.exit(1);
}

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

const route = (handler) => async (req, res, next) => {
  try {
    await handler(req, res, next);
  } catch (error) {
    next(error);
  }
};
app.get("/api/test", (req, res) => res.json({ message: "Hello from the backend!", success: true }));

const loggedIn = requireRole("student", "instructor", "admin");
const admin = requireRole("admin");
const findUser = async (id) =>
  (await db.query("SELECT id, name, email, role, major, status FROM users WHERE id = ?", [id]))[0][0];

// Students and instructors must also have been accepted by the admin
const accepted = (role) => [requireRole(role), route(async (req, res, next) => {
  req.me = await findUser(req.user.id);
  if (req.me?.status !== "Accepted") return res.status(403).json({ error: "Your account is waiting for the admin’s approval." });
  next();
})];

const SECTIONS = `SELECT c.code, c.name, c.major, c.credits, x.section, x.day,
  TIME_FORMAT(x.start, '%H:%i') AS start, TIME_FORMAT(x.end, '%H:%i') AS end,
  i.id AS instructorId, COALESCE(i.name, 'To be announced') AS instructor
  FROM courses c JOIN sections x ON x.course_code = c.code
  LEFT JOIN users i ON i.id = x.instructor_id`;
const PASS = 60;

// Current courses (total is null until all four exams are graded) and past results
async function recordOf(id) {
  const [current] = await db.query(
    `SELECT r.course_code AS code, r.section, IF(COUNT(g.exam) = 4,
       ROUND(SUM(g.score * CASE g.exam WHEN 'Midterm' THEN 0.3 WHEN 'Final' THEN 0.4 ELSE 0.15 END)), NULL) AS total
     FROM registrations r LEFT JOIN grades g ON g.student_id = r.student_id AND g.course_code = r.course_code
     WHERE r.student_id = ? GROUP BY r.course_code, r.section`, [id]);
  const [past] = await db.query(
    "SELECT r.course_code AS code, c.name, r.total FROM results r JOIN courses c ON c.code = r.course_code WHERE r.student_id = ?", [id]);
  const locked = current.some((c) => c.total === null);
  // The latest mark of each course counts
  const marks = new Map(past.map((c) => [c.code, Number(c.total)]));
  current.filter((c) => c.total !== null).forEach((c) => marks.set(c.code, Number(c.total)));
  const points = (t) => (t >= 90 ? 4 : t >= 80 ? 3 : t >= 70 ? 2 : t >= PASS ? 1 : 0);
  const gpa = marks.size ? [...marks.values()].reduce((sum, t) => sum + points(t), 0) / marks.size : 4;
  const passed = [...marks].filter(([, t]) => t >= PASS).map(([code]) => code);
  const failed = [...marks].filter(([, t]) => t < PASS).map(([code]) => code);
  return { current, past, locked, gpa, passed, failed, max: gpa < 2 ? 12 : 19 };
}

app.get("/api/me", loggedIn, route(async (req, res) => {
  const me = await findUser(req.user.id);
  if (!me) return res.status(404).json({ error: "Account not found" });
  const [[{ year }]] = await db.query("SELECT YEAR(created_at) AS year FROM users WHERE id = ?", [me.id]);
  const [documents] = await db.query("SELECT id, kind FROM documents WHERE user_id = ?", [me.id]);
  res.json({ ...me, documents, finishYear: year + 3, gpa: (await recordOf(me.id)).gpa });
}));

// A file is visible to its owner and to the admin only
app.get("/api/documents/:id", loggedIn, route(async (req, res) => {
  const [[doc]] = await db.query("SELECT * FROM documents WHERE id = ?", [req.params.id]);
  if (!doc || (req.user.role !== "admin" && doc.user_id !== req.user.id)) return res.status(404).json({ error: "Not found" });
  res.set("X-Content-Type-Options", "nosniff").type(doc.type).sendFile(path.join(dir, doc.file));
}));

// A student sees the sections of their major plus the two language electives
const offered = async (major) =>
  (await db.query(`${SECTIONS} WHERE c.major = ? OR c.code IN ('LANG101', 'LANG102') ORDER BY c.code, x.section`, [major]))[0];

app.get("/api/registration", accepted("student"), route(async (req, res) => {
  const record = await recordOf(req.me.id);
  res.json({ ...record, sections: await offered(req.me.major) });
}));
app.put("/api/registration", accepted("student"), route(async (req, res) => {
  const picks = Array.isArray(req.body?.picks) ? req.body.picks : [];
  const record = await recordOf(req.me.id);
  if (record.locked) return res.status(409).json({ error: "Your schedule is locked until all your courses are graded." });
  const sections = await offered(req.me.major);
  const chosen = picks.map((p) => sections.find((s) => s.code === p?.code && s.section === p?.section));
  if (!chosen.length || chosen.includes(undefined) || new Set(chosen.map((c) => c.code)).size !== chosen.length) {
    return res.status(400).json({ error: "Choose one section per course." });
  }
  const credits = chosen.reduce((sum, c) => sum + c.credits, 0);
  if (credits > record.max) return res.status(400).json({ error: `You can register at most ${record.max} credits.` });
  if (chosen.some((c) => record.passed.includes(c.code))) return res.status(400).json({ error: "You already passed one of these courses." });
  const retake = record.failed.filter((code) => !chosen.some((c) => c.code === code));
  if (retake.length && credits + 3 <= record.max) return res.status(400).json({ error: `You must retake: ${retake.join(", ")}` });
  if (chosen.some((a) => chosen.some((b) => a.code < b.code && a.day === b.day && a.start < b.end && b.start < a.end))) {
    return res.status(400).json({ error: "Two of your courses are at the same time." });
  }
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    // Close the finished semester: keep the marks, clear its grades and registrations
    for (const c of record.current) {
      await connection.query("REPLACE INTO results VALUES (?, ?, ?)", [req.me.id, c.code, c.total]);
      await connection.query("DELETE FROM grades WHERE student_id = ? AND course_code = ?", [req.me.id, c.code]);
    }
    await connection.query("DELETE FROM registrations WHERE student_id = ?", [req.me.id]);
    for (const c of chosen) {
      await connection.query("INSERT INTO registrations (student_id, course_code, section) VALUES (?, ?, ?)", [req.me.id, c.code, c.section]);
    }
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
  res.json({ success: true });
}));

// ----- admin -----
app.get("/api/applications", admin, route(async (req, res) => {
  const [rows] = await db.query(
    `SELECT id, name, email, role, major, status,
    (SELECT GROUP_CONCAT(CONCAT(d.id, ':', d.kind)) FROM documents d WHERE d.user_id = users.id) AS documents
    FROM users WHERE role <> 'admin' AND major IS NOT NULL AND cleared = FALSE ORDER BY status, id DESC`
  );
  res.json(rows);
}));
app.put("/api/applications/clear", admin, route(async (req, res) => {
  await db.query("UPDATE users SET cleared = TRUE WHERE status <> 'Pending'");
  res.json({ success: true });
}));
app.put("/api/applications/:id", admin, route(async (req, res) => {
  const status = req.body?.status;
  if (!["Accepted", "Rejected"].includes(status)) return res.status(400).json({ error: "Invalid status" });
  await db.query("UPDATE users SET status = ? WHERE id = ? AND role <> 'admin'", [status, req.params.id]);
  await assignInstructors();
  res.json({ success: true });
}));
app.get("/api/users", admin, route(async (req, res) => {
  const [rows] = await db.query("SELECT id, name, email, role, major FROM users WHERE status = 'Accepted' ORDER BY role, name");
  res.json(rows);
}));
app.delete("/api/users/:id", admin, route(async (req, res) => {
  await db.query("DELETE FROM users WHERE id = ? AND role <> 'admin'", [req.params.id]);
  await assignInstructors();
  res.json({ success: true });
}));
app.get("/api/courses", admin, route(async (req, res) => {
  const [rows] = await db.query(`${SECTIONS} ORDER BY c.major, c.code, x.section`);
  res.json(rows);
}));
// POST adds a course, or another section if the code exists. PUT edits one section.
const saveCourse = route(async (req, res) => {
  const { name, major, day, start, end } = req.body || {};
  const code = String(req.params.code || req.body?.code || "").trim().toUpperCase();
  const title = String(name || "").trim();
  const time = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (!/^[A-Z0-9]{3,10}$/.test(code) || !title || !majors.includes(major) || !time.test(start) || !time.test(end) ||
      start >= end || !["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].includes(day)) {
    return res.status(400).json({ error: "Check the code, name, major, day and times." });
  }
  const [[old]] = await db.query("SELECT name, major FROM courses WHERE code = ?", [code]);
  if (req.method === "POST") {
    if (old && (old.name !== title || old.major !== major)) {
      return res.status(409).json({ error: `Code ${code} belongs to ${old.name} (${old.major}).` });
    }
    if (!old) await db.query("INSERT INTO courses VALUES (?, ?, ?, 3)", [code, title, major]);
    const [[{ next }]] = await db.query("SELECT COALESCE(MAX(section), 0) + 1 AS next FROM sections WHERE course_code = ?", [code]);
    await db.query("INSERT INTO sections (course_code, section, day, start, end) VALUES (?, ?, ?, ?, ?)", [code, next, day, start, end]);
  } else {
    await db.query("UPDATE courses SET name = ?, major = ? WHERE code = ?", [title, major, code]);
    await db.query("UPDATE sections SET day = ?, start = ?, end = ? WHERE course_code = ? AND section = ?",
      [day, start, end, code, req.params.section]);
  }
  await assignInstructors();
  res.json({ success: true });
});
app.post("/api/courses", admin, saveCourse);
app.put("/api/courses/:code/:section", admin, saveCourse);
app.delete("/api/courses/:code/:section", admin, route(async (req, res) => {
  const { code, section } = req.params;
  const [[used]] = await db.query("SELECT 1 FROM registrations WHERE course_code = ? AND section = ? LIMIT 1", [code, section]);
  if (used) return res.status(409).json({ error: "Students are registered in this section." });
  await db.query("DELETE FROM sections WHERE course_code = ? AND section = ?", [code, section]);
  const [[left]] = await db.query("SELECT 1 FROM sections WHERE course_code = ? LIMIT 1", [code]);
  if (!left) {
    // Keep the course itself if it has past grades or results
    await db.query("DELETE FROM courses WHERE code = ?", [code]).catch((error) => {
      if (error.code !== "ER_ROW_IS_REFERENCED_2") throw error;
    });
  }
  await assignInstructors();
  res.json({ success: true });
}));

// ----- instructor: only courses and students of their own major -----
app.get("/api/teaching", accepted("instructor"), route(async (req, res) => {
  const [courses] = await db.query(`${SECTIONS} WHERE i.id = ? ORDER BY c.code`, [req.me.id]);
  const [students] = await db.query(
    `SELECT u.id, u.name, r.course_code, r.section FROM registrations r JOIN users u ON u.id = r.student_id
     JOIN (${SECTIONS}) s ON s.code = r.course_code AND s.section = r.section
     WHERE u.status = 'Accepted' AND s.instructorId = ? ORDER BY u.name`, [req.me.id]
  );
  const [grades] = await db.query(
    "SELECT g.* FROM grades g JOIN courses c ON c.code = g.course_code WHERE c.major = ?", [req.me.major]
  );
  res.json({ major: req.me.major, courses, students, grades });
}));
app.put("/api/grades", accepted("instructor"), route(async (req, res) => {
  const { studentId, course, exam, score } = req.body || {};
  if (!["Quiz", "Assignment", "Midterm", "Final"].includes(exam) || !Number.isInteger(score) || score < 0 || score > 100) {
    return res.status(400).json({ error: "Choose an exam type and a whole grade from 0 to 100." });
  }
  const [[ok]] = await db.query(
    `SELECT 1 FROM registrations r JOIN (${SECTIONS}) s ON s.code = r.course_code AND s.section = r.section
     WHERE r.student_id = ? AND s.code = ? AND s.instructorId = ?`,
    [studentId, course, req.me.id]
  );
  if (!ok) return res.status(403).json({ error: "That student or course is not registered in your course." });
  await db.query(
    "INSERT INTO grades VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE score = VALUES(score)", [studentId, course, exam, score]
  );
  res.json({ success: true });
}));

// ----- student -----
app.get("/api/my-courses", accepted("student"), route(async (req, res) => {
  const [courses] = await db.query(`SELECT s.* FROM (${SECTIONS}) s JOIN registrations r ON r.course_code = s.code AND r.section = s.section
     WHERE r.student_id = ? ORDER BY s.code`, [req.me.id]);
  const [grades] = await db.query("SELECT course_code, exam, score FROM grades WHERE student_id = ?", [req.me.id]);
  res.json({ courses, grades, past: (await recordOf(req.me.id)).past });
}));

app.use((error, req, res, next) => {
  console.error(error.message);
  const tooBig = error.code === "LIMIT_FILE_SIZE";
  res.status(tooBig ? 400 : error.status || 500).json({ error: tooBig ? "Each file must be under 5 MB." : "Server error" });
});

app.listen(PORT, () => {
  assignInstructors().then(() => console.log("Instructor timetables checked: no clashes")).catch((error) => console.error(error.message));
  console.log(`Backend running on http://localhost:${PORT}`);
});
