require("dotenv").config();
const express = require("express");
const app = express();

// ----------------------------
// MIDDLEWARE
// ----------------------------

// JSON parsing
app.use(express.json());

// Bonus: custom request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Serve static HTML page
app.use(express.static("public"));

// ----------------------------
// ROUTES
// ----------------------------

// 1. GET /
app.get("/", (req, res) => {
  res.send("My Week 2 API!");
});

// 2. POST /user
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  // Error handling for missing fields
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  res.send(`Hello, ${name}!`);
});

// 3. GET /user/:id
app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  res.send(`User ${id} profile`);
});

// ----------------------------
// START SERVER
// ----------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
