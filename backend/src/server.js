const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 5000;

app.use(cors());

app.get("/api/test", (req, res) => {
  res.json({
    message: "Hello from the backend!",
    success: true
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});