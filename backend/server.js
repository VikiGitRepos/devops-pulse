const express = require("express");

const app = express();
const PORT = 3000;

const startTime = Date.now();

app.get("/api/health", (req, res) => {
  res.json({
    status: "UP",
    application: "DevOps Pulse",
    version: "1.0.0",
    uptime: Math.floor((Date.now() - startTime) / 1000),
    timestamp: new Date().toISOString()
  });
});

app.get("/api/info", (req, res) => {
  res.json({
    message: "DevOps Pulse backend is running successfully!",
    environment: process.env.NODE_ENV || "development"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`DevOps Pulse API running on port ${PORT}`);
});
