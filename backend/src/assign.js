const db = require("./db");

// Gives every section an instructor of its major who is free at that time.
// The one with the fewest sections goes first. Nobody free: "To be announced".
module.exports = async function assignInstructors() {
  const [instructors] = await db.query(
    "SELECT id, major FROM users WHERE role = 'instructor' AND status = 'Accepted' ORDER BY id");
  const [sections] = await db.query(
    `SELECT x.course_code, x.section, x.day, x.start, x.end, c.major
     FROM sections x JOIN courses c ON c.code = x.course_code ORDER BY x.course_code, x.section`);
  const busy = new Map(instructors.map((i) => [i.id, []]));
  for (const s of sections) {
    const free = instructors.filter((i) => i.major === s.major &&
      !busy.get(i.id).some((o) => o.day === s.day && o.start < s.end && s.start < o.end));
    free.sort((a, b) => busy.get(a.id).length - busy.get(b.id).length || a.id - b.id);
    if (free.length) busy.get(free[0].id).push(s);
    await db.query("UPDATE sections SET instructor_id = ? WHERE course_code = ? AND section = ?",
      [free[0]?.id ?? null, s.course_code, s.section]);
  }
};
