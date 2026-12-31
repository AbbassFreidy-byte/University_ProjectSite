require("dotenv").config({ path: require("path").join(__dirname, "../.env"), quiet: true });
const express = require("express");
const cors = require("cors");
const db = require("./db");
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

app.get("/api/me", loggedIn, route(async (req, res) => {
  const me = await findUser(req.user.id);
  if (!me) return res.status(404).json({ error: "Account not found" });
  res.json(me);
}));

// ----- admin -----
app.get("/api/applications", admin, route(async (req, res) => {
  const [rows] = await db.query(
    "SELECT id, name, email, role, major, status FROM users WHERE role <> 'admin' AND major IS NOT NULL AND cleared = FALSE ORDER BY status, id DESC"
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
  const [rows] = await db.query("SELECT code, name, major, credits FROM courses ORDER BY major, code");
  res.json(rows);
}));

// ----- instructor: only courses and students of their own major -----
app.get("/api/teaching", accepted("instructor"), route(async (req, res) => {
  const [courses] = await db.query("SELECT code, name FROM courses WHERE major = ? ORDER BY code", [req.me.major]);
  const [students] = await db.query(
    "SELECT id, name, email FROM users WHERE role = 'student' AND status = 'Accepted' AND major = ? ORDER BY name", [req.me.major]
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
    "SELECT 1 FROM users u JOIN courses c ON c.major = u.major WHERE u.id = ? AND u.role = 'student' AND u.status = 'Accepted' AND c.code = ? AND c.major = ?",
    [studentId, course, req.me.major]
  );
  if (!ok) return res.status(403).json({ error: "That student or course is not in your major." });
  await db.query(
    "INSERT INTO grades VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE score = VALUES(score)", [studentId, course, exam, score]
  );
  res.json({ success: true });
}));

// ----- student -----
app.get("/api/my-courses", accepted("student"), route(async (req, res) => {
  const [courses] = await db.query("SELECT code, name, credits FROM courses WHERE major = ? ORDER BY code", [req.me.major]);
  const [grades] = await db.query("SELECT course_code, exam, score FROM grades WHERE student_id = ?", [req.me.id]);
  res.json({ courses, grades });
}));

app.use((error, req, res, next) => {
  console.error(error.message);
  res.status(error.status || 500).json({ error: "Server error" });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
