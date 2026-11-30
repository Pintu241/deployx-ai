const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const PORT = 5000;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "DeployX AI backend is running",
  });
});

app.get("/api/db-health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({
      status: "ok",
      message: "Database connection successful",
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    res.status(500).json({
      status: "error",
      message: "Database connection failed",
    });
  }
});

app.get("/api/deployments", (req, res) => {
  res.json([
    {
      app: "deployx-frontend",
      branch: "main",
      commit: "local001",
      status: "Successful",
      env: "Development",
      time: "Just now",
      color: "green",
    },
    {
      app: "deployx-backend",
      branch: "main",
      commit: "local002",
      status: "Running",
      env: "Development",
      time: "Just now",
      color: "blue",
    },
  ]);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`DeployX AI backend running on port ${PORT}`);
});
