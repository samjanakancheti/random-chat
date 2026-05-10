import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
  transports: ["polling", "websocket"],
  allowEIO3: true,
  pingTimeout: 60000,
  pingInterval: 25000,
});

io.engine.on("connection_error", (err) => {
  console.log("⚠️ SOCKET.IO ERROR:", err.message);
});

let waitingUser = null;

io.on("connection", (socket) => {
  console.log("🔌 User connected:", socket.id);

  socket.on("join-queue", () => {
    console.log("🟦 User joined queue:", socket.id);

    if (!waitingUser) {
      waitingUser = socket;
      socket.emit("waiting");
      console.log("⏳ User is waiting:", socket.id);
    } else {
      console.log("✅ MATCHED:", waitingUser.id, "<->", socket.id);

      socket.emit("connected");
      waitingUser.emit("connected");

      socket.partner = waitingUser;
      waitingUser.partner = socket;

      waitingUser = null;
    }
  });

  socket.on("message", (msg) => {
    if (socket.partner) socket.partner.emit("message", msg);
  });

  socket.on("typing", () => {
    if (socket.partner) socket.partner.emit("typing");
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);

    if (waitingUser === socket) waitingUser = null;

    if (socket.partner) {
      socket.partner.emit("stranger-disconnected");
      socket.partner.partner = null;
    }
  });
});

app.get("/", (req, res) => res.send("Backend working!"));

server.listen(3000, () => {
  console.log("🚀 Server running at http://0.0.0.0:3000");
});
