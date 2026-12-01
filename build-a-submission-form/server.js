import express from "express";
import apiRouter from "./routes/api.routes.js";
import {
  notFoundHandler,
  finalErrorHandler
} from "./middleware/error.middleware.js";

const app = express();

// JSON Middleware - Lesson 6
app.use(express.json());

// URL-encoded Middleware - Lesson 7
app.use(express.urlencoded({ extended: true }));

// Logger middleware
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Mount API Router
app.use("/api", apiRouter);

// Error middlewares (Lesson 20)
app.use(notFoundHandler);
app.use(finalErrorHandler);


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});