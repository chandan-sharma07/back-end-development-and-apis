
import path from "path";
import { fileURLToPath } from "url";

import express from "express";
import weatherRouter from "./weather.js";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/api/weather", weatherRouter);

app.use(express.static(path.join(__dirname, "public")));

// Lesson 3: API Info
app.get("/api/info", (req, res) => {
  res.json({
    name: "Weather Service API",
    version: "1.0.0",
    endpoints: [
      "/api/weather/:city",
      "/api/greet/:name",
      "/api/data"
    ]
  });
});

// Lesson 4: Root Route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Lesson 5: Status Route
app.get("/api/status", (req, res) => {
  res.status(200).json({
    status: "OK"
  });
});

// Lesson 6: Redirect Route
app.get("/docs", (req, res) => {
  res.redirect("/api/info");
});

// Lesson 7: Dynamic Route Parameter
app.get("/api/greet/:name", (req, res) => {
  const name = req.params.name;

  res.json({
    name: name,
    message: `Hello, ${name}!`
  });
});

// Lesson 8 & 9: GET and POST using app.route()
app.route("/api/data")
  .get((req, res) => {
    res.status(200).json({
      message: "Data retrieved successfully"
    });
  })
  .post((req, res) => {
    res.status(201).json({
      message: "Data created successfully"
    });
  });

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}...`);
});
