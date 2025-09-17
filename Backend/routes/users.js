import express from "express";
import pool from "../db.js";
import jwt from "jsonwebtoken";

const router = express.Router();
const SECRET = "mysecret"; // ⚠️ Move to env variable in real apps

// =============================
// Register client
// =============================
router.post("/register", async (req, res) => {
  try {
    const { name, email, address, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email and password are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO clients (name, email, address, password) VALUES (?, ?, ?, ?)",
      [name, email, address, password]
    );

    res.json({ success: true, clientId: result.insertId, message: "Client registered successfully!"  });
  } catch (err) {
    console.error("❌ Register error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// =============================
// Login client
// =============================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await pool.query(
      "SELECT * FROM clients WHERE email = ? AND password = ?",
      [email, password]
    );

    if (rows.length > 0) {
      const token = jwt.sign({ id: rows[0].id, email: rows[0].email }, SECRET, {
        expiresIn: "1h",
      });
      res.json({ success: true, token, client: rows[0] });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// =============================
// Create a meeting
// =============================
router.post("/meetings", async (req, res) => {
  try {
    const { topic, peopleCount, startTime } = req.body;

    if (!topic || !peopleCount || !startTime) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const [result] = await pool.query(
      "INSERT INTO meetings (topic, people_count, start_time) VALUES (?, ?, ?)",
      [topic, peopleCount, startTime] // ✅ use camelCase here
    );

    res.json({ success: true, meetingId: result.insertId });
  } catch (err) {
    console.error("❌ Create meeting error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// =============================
// List meetings
// =============================
router.get("/meetings", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM meetings ORDER BY start_time DESC"
    );

    // ✅ Map DB snake_case → camelCase
      // ✅ Map DB snake_case → camelCase
   const meetings = rows.map((r) => ({
    id: r.id,
    topic: r.topic,
    peopleCount: r.people_count,
    startTime: r.start_time,
  }));
  res.json(meetings);

  } catch (err) {
    console.error("❌ List meetings error:", err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;
