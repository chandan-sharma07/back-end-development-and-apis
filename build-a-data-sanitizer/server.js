
import express from "express";
import { join } from "path";
import { inputCleaner, inputValidator } from "./middleware.js";

const app = express();
const port = 3000;

// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// GET / → Redirect to form
app.get("/", (req, res) => {
  res.redirect("/form");
});

// GET /form → Serve HTML file
app.get("/form", (req, res) => {
  res.sendFile("index.html", {
    root: join(process.cwd(), "public")
  });
});

// POST /submit → Clean, validate and respond
app.post(
  "/submit",
  inputCleaner,
  inputValidator,
  (req, res) => {
    res.json({
      username: req.body.username,
      comment: req.body.comment
    });
  }
);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
