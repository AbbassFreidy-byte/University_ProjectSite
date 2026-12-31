// Creates an instructor or admin account (or resets its password and role)
// Usage: node src/createUser.js <instructor|admin> <email> <password> "<name>"
const bcrypt = require("bcrypt");
const db = require("./db");

async function main() {
  const [role, email, password, name] = process.argv.slice(2);
  if (!["instructor", "admin"].includes(role) || !email || !name || !password || password.length < 8) {
    throw new Error('Usage: node src/createUser.js <instructor|admin> <email> <password (8+)> "<name>"');
  }
  await db.query(
    `INSERT INTO users (name, email, password_hash, role, status) VALUES (?, ?, ?, ?, 'Accepted')
     ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = VALUES(role), status = 'Accepted'`,
    [name, email.trim().toLowerCase(), await bcrypt.hash(password, 10), role]
  );
  console.log(`${role} account ready: ${email}`);
}

main()
  .catch((error) => { console.error(error.message); process.exitCode = 1; })
  .finally(() => db.end());
