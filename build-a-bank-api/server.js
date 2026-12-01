
import express from "express";
import { getAccounts, saveAccounts } from "./db.js";

const app = express();
const PORT = 9000;

// Middleware
app.use(express.json());

// Pretty-print JSON responses
app.set("json spaces", 2);


// Lesson 2: Root Route
app.get("/", (req, res) => {
  res.send("Tiny Bank API running...");
});


// Lesson 29: Express 5 automatic error handling
app.get("/accounts", async (req, res) => {
  const accounts = await getAccounts();
  res.json(accounts);
});


// Lesson 9: Get Account By ID

app.get("/accounts/:id", async (req, res) => {
  const accounts = await getAccounts();

  const account = accounts.find(
    (a) => a.id === parseInt(req.params.id)
  );

  if (!account) {
    const err = new Error("Account not found");
    err.status = 404;
    throw err;
  }

  res.json(account);
});


// Lesson 10: Transfer Money

app.post("/transfer", async (req, res) => {
  const { fromId, toId, amount } = req.body;

  // 1. Validate required fields
  if (!fromId || !toId || !amount) {
    const err = new Error(
      "Missing required fields: fromId, toId, amount"
    );
    err.status = 400;
    throw err;
  }

  // 2. Validate transfer amount
  if (amount <= 0) {
    const err = new Error("Transfer amount must be positive");
    err.status = 400;
    throw err;
  }

  // 3. Fetch accounts
  const accounts = await getAccounts();

  // 4. Find sender
  const sender = accounts.find((a) => a.id === fromId);

  if (!sender) {
    const err = new Error("Sender account not found");
    err.status = 404;
    throw err;
  }

  // 5. Find recipient
  const recipient = accounts.find((a) => a.id === toId);

  if (!recipient) {
    const err = new Error("Recipient account not found");
    err.status = 404;
    throw err;
  }

  // 6. Check sufficient balance
  if (sender.balance < amount) {
    const err = new Error("Insufficient funds");
    err.status = 409;
    throw err;
  }

  // 7. Perform transfer
  sender.balance -= amount;
  recipient.balance += amount;

  // 8. Save updated accounts
  await saveAccounts(accounts);

  // 9. Send response
  res.json({
    message: "Transfer successful",
    senderName: sender.owner,
    recipientName: recipient.owner,
    amountTransferred: amount,
    senderNewBalance: sender.balance,
    recipientNewBalance: recipient.balance
  });
});



// Lesson 21: Test Error Handler
// app.get("/broken", (req, res, next) => {
//   const err = new Error("Whoops! Something went wrong on the server");
//   next(err);
// });


// Lesson 24: Health Check Route
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime()
  });
});


// Lesson 18–20: Error-handling Middleware
app.use((err, req, res, next) => {

  // Lesson 20: Log error on server
  console.error("Error:", err.message);

  // Send JSON error response
  res.status(err.status || 500).json({
    error: {
      message: err.message || "Internal Server Error",
      status: err.status || 500
    }
  });

});

// Lesson 3: Start Server
const server = app.get("/", (req, res) => {
  res.send("Tiny Bank API (Express 5) running...");
});

// Lesson 27: Graceful Shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Closing server...");

  server.close(() => {
    console.log("Server closed.");
    process.exit(0);
  });
});



// Lesson 28: Handle SIGINT
process.on("SIGINT", () => {
  console.log("SIGINT received. Closing server...");

  server.close(() => {
    console.log("Server closed.");
    process.exit(0);
  });
});