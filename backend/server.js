import "dotenv/config";
import express from "express";
import cors from "cors";
import http from "http";
import morgan from "morgan";
import { Server } from "socket.io";
import jwt from "jsonwebtoken"; // ✅ socket auth ke liye

import authRoutes from "./routes/auth.js";
import listingRoutes from "./routes/listings.js";
import recommendRoutes from "./routes/recommend.js";
import messageRoutes from "./routes/messages.js";
import connectDB from "./config/db.js";
import rentalRoutes from "./routes/rental.routes.js";
import initRentalReminderCron from "./cron/rentalReminder.js";

const app = express();
const server = http.createServer(app);

// ✅ MongoDB connect — sirf ek jagah se
connectDB();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());
app.use(morgan("dev"));
app.use("/uploads", express.static("uploads"));
app.use("/api/rentals", rentalRoutes);

app.get("/health", (req, res) => res.status(200).send("API is healthy ✅"));

app.use("/api/auth", authRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/recommendations", recommendRoutes);

// ─────────────────────────────────────────────
// Socket.io Setup
// ─────────────────────────────────────────────
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  },
});

// ✅ Socket connection pe JWT verify karo
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error("Auth token missing"));

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id || decoded._id; // user ka ID attach karo socket pe
    next();
  } catch (err) {
    next(new Error("Invalid token"));
  }
});

io.on("connection", (socket) => {
  console.log(`✅ User connected: ${socket.id} (userId: ${socket.userId})`);

  // ✅ Room join — sirf us room mein message jayega
  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log(`📦 User ${socket.userId} joined room: ${roomId}`);
  });

  // ✅ Room se message bhejo — io.emit nahi, room.emit
  socket.on("send_message", (data) => {
    const { roomId, ...msgData } = data;
    if (!roomId) return;
    socket.to(roomId).emit("receive_message", msgData);
    console.log(`💬 Message in room ${roomId}:`, msgData.text);
  });

  socket.on("disconnect", () => {
    console.log(`❌ User disconnected: ${socket.id}`);
  });
});

// ─────────────────────────────────────────────
// Error Handler
// ─────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});

// ─────────────────────────────────────────────
// Server Start
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  initRentalReminderCron();
});