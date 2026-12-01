import { signToken } from "../utils/jwt.js";
import express from "express";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { blacklistToken } from "../utils/token-blacklist.js";

import {
  findByEmail,
  readUsers,
  writeUsers
} from "../utils/db.js";
import authenticate from "../middleware/authenticate.js";


const router = express.Router();

// Register
// Register
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  if (findByEmail(email)) {
    return res.status(409).json({
      message: "Email already in use"
    });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const newUser = {
    id: randomUUID(),
    email,
    passwordHash,
    role: "user"
  };

  // Save user to database
  const users = readUsers();
  users.push(newUser);
  writeUsers(users);

  const token = signToken({
    id: newUser.id,
    email: newUser.email,
    role: newUser.role
  });

  return res.status(201).json({
    message: "User registered successfully",
    token
  });
});


router.get("/profile", authenticate, (req, res) => {
  res.json({
    user: req.user
  });
});


router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // 1. Validate input
  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  // 2. Find user
  const user = findByEmail(email);

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  // 3. Verify password
  const match = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!match) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  // 4. Generate JWT token
  const token = signToken({
    id: user.id,
    email: user.email,
    role: user.role
  });

  // 5. Send response
  return res.status(200).json({
    message: "Login successful",
    token
  });
});



router.post("/logout", authenticate, (req, res) => {
  const token = req.headers.authorization.split(" ")[1];

  blacklistToken(token);

  res.json({
    message: "Logged out successfully"
  });
});

export default router;