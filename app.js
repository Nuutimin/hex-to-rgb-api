const express = require("express");
const hexToRgb = require("./hexToRgb");

function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/api/hex-to-rgb", (req, res) => {
    console.log("GET called with:", req.query.hex);
    try {
      const hex = req.query.hex;
      const result = hexToRgb(hex);
      res.json({ input: hex, ...result });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post("/api/hex-to-rgb", (req, res) => {
    try {
      const hex = req.body.hex;
      const result = hexToRgb(hex);
      res.json({ input: hex, ...result });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  return app;
}

module.exports = createApp;