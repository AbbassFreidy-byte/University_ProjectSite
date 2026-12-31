const path = require("path");
const fs = require("fs");
const multer = require("multer");

const dir = path.join(__dirname, "../uploads");
fs.mkdirSync(dir, { recursive: true });
const types = ["application/pdf", "image/jpeg", "image/png"];
const needed = {
  student: ["photo", "idCard", "schoolCertificate"],
  instructor: ["photo", "idCard", "degree", "cv"],
};
const upload = multer({
  dest: dir,
  limits: { fileSize: 5 * 1024 * 1024, files: 4 },
  fileFilter: (req, file, done) => done(null, types.includes(file.mimetype)),
}).fields([...new Set(Object.values(needed).flat())].map((name) => ({ name, maxCount: 1 })));
const discard = (req) => Object.values(req.files || {}).flat().forEach((f) => fs.rm(f.path, () => {}));

module.exports = { dir, needed, upload, discard };
