const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({
    message: "Hello from Node.js Demo App!",
    status: "running",
    version: process.env.APP_VERSION || "1.0.0"
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "healthy" });
});

app.get("/api/info", (_req, res) => {
  res.status(200).json({
    app: "nodejs-demo-app",
    environment: process.env.NODE_ENV || "development"
  });
});

module.exports = app;
