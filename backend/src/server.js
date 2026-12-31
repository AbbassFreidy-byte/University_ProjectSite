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
// Everything about classes and grades is for instructors and admins only
app.use(["/api/classes", "/api/summary"], requireRole("instructor", "admin"));

const route = (handler) => async (req, res) => {
  try {
    await handler(req, res);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Database error" });
  }
};

app.get("/api/test", (req, res) => {
  res.json({ message: "Hello from the backend!", success: true });
});

app.get("/api/classes", route(async (req, res) => {
  const [rows] = await db.query(
    `SELECT c.code, c.name, c.time, COUNT(e.student_id) AS students
     FROM classes c LEFT JOIN enrollments e ON e.class_code = c.code
     GROUP BY c.code, c.name, c.time ORDER BY c.code`
  );
  res.json(rows);
}));

app.get("/api/summary", route(async (req, res) => {
  const [rows] = await db.query(
    `SELECT (SELECT COUNT(*) FROM classes) AS classes,
            (SELECT COUNT(*) FROM enrollments WHERE grade IS NULL) AS missing`
  );
  res.json(rows[0]);
}));

app.get("/api/classes/:code/students", route(async (req, res) => {
  const [rows] = await db.query(
    `SELECT s.id, s.name, e.grade FROM enrollments e
     JOIN students s ON s.id = e.student_id
     WHERE e.class_code = ? ORDER BY s.name`,
    [req.params.code]
  );
  res.json(rows);
}));

app.put("/api/classes/:code/grades", route(async (req, res) => {
  const grades = req.body.grades; // [{ id, grade }]
  const valid = Array.isArray(grades) && grades.every(
    (g) => g.grade === null || (Number.isInteger(g.grade) && g.grade >= 0 && g.grade <= 100)
  );
  if (!valid) return res.status(400).json({ error: "Grades must be 0 to 100" });

  for (const g of grades) {
    await db.query("UPDATE enrollments SET grade = ? WHERE student_id = ? AND class_code = ?",
      [g.grade, g.id, req.params.code]);
  }
  res.json({ success: true });
}));

app.use((error, req, res, next) => {
  console.error(error.message);
  res.status(error.status || 500).json({ error: "Server error" });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
