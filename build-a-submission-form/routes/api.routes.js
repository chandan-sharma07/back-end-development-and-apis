
import { Router } from "express";

const router = Router();

// Lesson 10: API root route
router.get("/", (req, res) => {
  res.send("API is available!");
});

// Lesson 14: Crash route
router.get("/crash", (req, res, next) => {
  const error = new Error("Database connection failed.");
  next(error);
});

// Lesson 15: Bad request route
router.get("/bad-request", (req, res, next) => {
  const err = new Error("Client-side data is missing.");
  err.status = 400;
  next(err);
});

export default router;
