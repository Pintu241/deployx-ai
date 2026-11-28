const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "DeployX AI backend is running",
  });
});

// Deployments endpoint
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
  console.log(`DeployX AI backend running at http://localhost:${PORT}`);
});