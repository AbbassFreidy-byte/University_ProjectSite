const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const db = require("./db");
const { needed, upload, discard } = require("./upload");
const majors = require("./majors");

const email = z.string().trim().toLowerCase().pipe(z.email().max(150));
const signupSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email,
  password: z.string().min(8).max(72),
  major: z.enum(majors),
  role: z.enum(["student", "instructor"]).default("student"), // never admin
});
const loginSchema = z.object({ email, password: z.string().min(1).max(72) });

const router = express.Router();

// Express 5 passes errors from async handlers to the error handler in server.js
router.post("/signup", upload, async (req, res) => {
  const input = signupSchema.safeParse(req.body);
  if (!input.success) {
    discard(req);
    return res.status(400).json({ error: "Enter a name, a valid email, a major and a password of 8 to 72 characters." });
  }
  const { name, email, password, major, role } = input.data;
  const files = needed[role].map((kind) => [kind, req.files?.[kind]?.[0]]);
  if (files.some(([, file]) => !file)) {
    discard(req);
    return res.status(400).json({ error: "Upload every document as a PDF, JPG or PNG under 5 MB." });
  }
  const hash = await bcrypt.hash(password, 10);
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const [user] = await connection.query(
      "INSERT INTO users (name, email, password_hash, major, role) VALUES (?, ?, ?, ?, ?)", [name, email, hash, major, role]
    );
    for (const [kind, file] of files) {
      await connection.query("INSERT INTO documents (user_id, kind, file, type) VALUES (?, ?, ?, ?)",
        [user.insertId, kind, file.filename, file.mimetype]);
    }
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    discard(req);
    if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "That email is already registered." });
    throw error;
  } finally {
    connection.release();
  }
  res.status(201).json({ success: true });
});

router.post("/login", async (req, res) => {
  const input = loginSchema.safeParse(req.body);
  if (!input.success) return res.status(400).json({ error: "Enter your email and password." });

  const [[user]] = await db.query("SELECT * FROM users WHERE email = ?", [input.data.email]);
  if (!user || !(await bcrypt.compare(input.data.password, user.password_hash))) {
    return res.status(401).json({ error: "Wrong email or password." });
  }
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "2h" });
  res.json({ token, role: user.role, name: user.name });
});

// Allows the request only with a valid token and one of the listed roles
const requireRole = (...roles) => (req, res, next) => {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ error: "Please log in." });
  }
  if (!roles.includes(req.user.role)) return res.status(403).json({ error: "Not allowed." });
  next();
};

module.exports = { router, requireRole };
