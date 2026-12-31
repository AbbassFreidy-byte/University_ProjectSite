require("dotenv").config({ path: require("path").join(__dirname, "../.env"), quiet: true });
const express = require("express");
const cors = require("cors");
const db = require("./db");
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

const COURSES = `SELECT c.code, c.name, c.major, c.credits, s.day,
  TIME_FORMAT(s.start, '%H:%i') AS start, TIME_FORMAT(s.end, '%H:%i') AS end
  FROM courses c LEFT JOIN schedule s ON s.course_code = c.code`;

// GPA from courses that have all four exam grades
async function gpaOf(id) {
  const [rows] = await db.query(
    `SELECT c.credits, SUM(g.score * CASE g.exam WHEN 'Midterm' THEN 0.3 WHEN 'Final' THEN 0.4 ELSE 0.15 END) AS total
     FROM grades g JOIN courses c ON c.code = g.course_code
     WHERE g.student_id = ? GROUP BY c.code, c.credits HAVING COUNT(*) = 4`, [id]);
  if (!rows.length) return null;
  const points = (t) => (t >= 90 ? 4 : t >= 80 ? 3 : t >= 70 ? 2 : t >= 60 ? 1 : 0);
  const credits = rows.reduce((sum, r) => sum + r.credits, 0);
  return rows.reduce((sum, r) => sum + points(Math.round(r.total)) * r.credits, 0) / credits;
}
const maxCredits = (gpa) => (gpa !== null && gpa < 2 ? 12 : 19);

app.get("/api/me", loggedIn, route(async (req, res) => {
  const me = await findUser(req.user.id);
  if (!me) return res.status(404).json({ error: "Account not found" });
  const [[{ year }]] = await db.query("SELECT YEAR(created_at) AS year FROM users WHERE id = ?", [me.id]);
  const [documents] = await db.query("SELECT id, kind FROM documents WHERE user_id = ?", [me.id]);
  res.json({ ...me, documents, finishYear: year + 3, gpa: await gpaOf(me.id) });
}));

// A file is visible to its owner and to the admin only
app.get("/api/documents/:id", loggedIn, route(async (req, res) => {
  const [[doc]] = await db.query("SELECT * FROM documents WHERE id = ?", [req.params.id]);
  if (!doc || (req.user.role !== "admin" && doc.user_id !== req.user.id)) return res.status(404).json({ error: "Not found" });
  res.set("X-Content-Type-Options", "nosniff").type(doc.type).sendFile(path.join(dir, doc.file));
}));

app.get("/api/registration", accepted("student"), route(async (req, res) => {
  const [courses] = await db.query(`${COURSES} ORDER BY c.major <> ?, c.major, c.code`, [req.me.major]);
  const [mine] = await db.query("SELECT course_code FROM registrations WHERE student_id = ?", [req.me.id]);
  const gpa = await gpaOf(req.me.id);
  res.json({ courses, selected: mine.map((r) => r.course_code), gpa, max: maxCredits(gpa) });
}));
app.put("/api/registration", accepted("student"), route(async (req, res) => {
  const codes = [...new Set(Array.isArray(req.body?.courses) ? req.body.courses : [])];
  const [all] = await db.query(COURSES);
  const chosen = all.filter((c) => codes.includes(c.code));
  const max = maxCredits(await gpaOf(req.me.id));
  if (chosen.length !== codes.length) return res.status(400).json({ error: "Unknown course." });
  if (chosen.reduce((sum, c) => sum + c.credits, 0) > max) return res.status(400).json({ error: `You can register at most ${max} credits.` });
  const clash = chosen.some((a) => chosen.some((b) => a.code < b.code && a.day && a.day === b.day && a.start < b.end && b.start < a.end));
  if (clash) return res.status(400).json({ error: "Two of your courses are at the same time." });
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    await connection.query("DELETE FROM registrations WHERE student_id = ?", [req.me.id]);
    for (const code of codes) await connection.query("INSERT INTO registrations VALUES (?, ?)", [req.me.id, code]);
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
  res.json({ success: true });
}));
app.get("/api/users", admin, route(async (req, res) => {
  const [rows] = await db.query("SELECT id, name, email, role, major FROM users WHERE status = 'Accepted' ORDER BY role, name");
  res.json(rows);
}));
app.delete("/api/users/:id", admin, route(async (req, res) => {
  await db.query("DELETE FROM users WHERE id = ? AND role <> 'admin'", [req.params.id]);
  res.json({ success: true });
}));
app.get("/api/courses", admin, route(async (req, res) => {
  const [rows] = await db.query(`${COURSES} ORDER BY c.major, c.code`);
  res.json(rows);
}));
// Add (POST) and edit (PUT) share the same checks
const saveCourse = route(async (req, res) => {
  const { name, major, day, start, end } = req.body || {};
  const code = String(req.params.code || req.body?.code || "").trim().toUpperCase();
  const time = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (!/^[A-Z0-9]{3,10}$/.test(code) || !String(name || "").trim() || !majors.includes(major) ||
      !["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].includes(day) || !time.test(start) || !time.test(end) || start >= end) {
    return res.status(400).json({ error: "Check the code, name, major, day and times." });
  }
  if (req.method === "POST") {
    const [[old]] = await db.query("SELECT code FROM courses WHERE code = ?", [code]);
    if (old) return res.status(409).json({ error: "That course code already exists." });
    await db.query("INSERT INTO courses VALUES (?, ?, ?, 3)", [code, name.trim(), major]);
  } else {
    await db.query("UPDATE courses SET name = ?, major = ? WHERE code = ?", [name.trim(), major, code]);
  }
  await db.query("REPLACE INTO schedule VALUES (?, ?, ?, ?)", [code, day, start, end]);
  res.json({ success: true });
});
app.post("/api/courses", admin, saveCourse);
app.put("/api/courses/:code", admin, saveCourse);
app.delete("/api/courses/:code", admin, route(async (req, res) => {
  try {
    await db.query("DELETE FROM courses WHERE code = ?", [req.params.code]);
  } catch (error) {
    if (error.code !== "ER_ROW_IS_REFERENCED_2") throw error;
    return res.status(409).json({ error: "Students are registered or graded in this course." });
  }
  res.json({ success: true });
}));

// ----- instructor: only courses and students of their own major -----
app.get("/api/teaching", accepted("instructor"), route(async (req, res) => {
  const [courses] = await db.query(`${COURSES} WHERE c.major = ? ORDER BY c.code`, [req.me.major]);
  const [students] = await db.query(
    `SELECT u.id, u.name, r.course_code FROM registrations r JOIN users u ON u.id = r.student_id
     JOIN courses c ON c.code = r.course_code WHERE u.status = 'Accepted' AND c.major = ? ORDER BY u.name`, [req.me.major]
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
    "SELECT 1 FROM registrations r JOIN courses c ON c.code = r.course_code WHERE r.student_id = ? AND c.code = ? AND c.major = ?",
    [studentId, course, req.me.major]
  );
  if (!ok) return res.status(403).json({ error: "That student or course is not registered in your course." });
  await db.query(
    "INSERT INTO grades VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE score = VALUES(score)", [studentId, course, exam, score]
  );
  res.json({ success: true });
}));

// ----- student -----
app.get("/api/my-courses", accepted("student"), route(async (req, res) => {
  const [courses] = await db.query(`${COURSES} JOIN registrations r ON r.course_code = c.code WHERE r.student_id = ? ORDER BY c.code`, [req.me.id]);
  const [grades] = await db.query("SELECT course_code, exam, score FROM grades WHERE student_id = ?", [req.me.id]);
  res.json({ courses, grades });
}));

app.use((error, req, res, next) => {
  console.error(error.message);
  const tooBig = error.code === "LIMIT_FILE_SIZE";
  res.status(tooBig ? 400 : error.status || 500).json({ error: tooBig ? "Each file must be under 5 MB." : "Server error" });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
