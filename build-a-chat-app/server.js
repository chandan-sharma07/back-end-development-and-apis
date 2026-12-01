import http from "http";
import fs from "fs";
import { WebSocketServer } from "ws";

const PORT = 3001;

// 1. Create HTTP Server
const server = http.createServer((req, res) => {
  fs.readFile("./public/index.html", (err, data) => {
    if (err) {
      res.writeHead(500, {
        "Content-Type": "text/plain"
      });
      res.end("Internal Server Error");
      return;
    }

    res.writeHead(200, {
      "Content-Type": "text/html"
    });

    res.end(data);
  });
});

// 2. Create WebSocket Server
const wss = new WebSocketServer({ server });

// Helper: Broadcast message to all connected clients
function broadcast(message) {
  const serializedMessage = JSON.stringify(message);

  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(serializedMessage);
    }
  });
}

// 3. Handle WebSocket Connections
wss.on("connection", (socket, req) => {

  // 4. Get username from URL query parameter
  const username = new URL(
    req.url,
    "http://localhost"
  ).searchParams.get("username");

  // Broadcast when user joins
  broadcast({
    type: "system",
    text: `${username} joined`
  });

  // 5. Handle incoming messages
  socket.on("message", (data) => {
    const { username, text } = JSON.parse(data.toString());

    broadcast({
      type: "chat",
      username,
      text
    });
  });

  // 6. Handle client disconnection
  socket.on("close", () => {
    broadcast({
      type: "system",
      text: `${username} left`
    });
  });

  // Optional: Handle socket errors
  socket.on("error", (err) => {
    console.error("WebSocket error:", err);
  });
});

// 7. Start Server
server.listen(PORT, () => {
  console.log(`Chat server running at http://localhost:${PORT}`);
});
