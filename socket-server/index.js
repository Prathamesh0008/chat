const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const Message = require("./models/Message");
const Conversation = require("./models/Conversation");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// MongoDB
mongoose.connect("mongodb+srv://valentinacompanions:Valentinas2025@cluster0.yqchv6u.mongodb.net/home_service");

// Socket auth middleware
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    const decoded = jwt.verify(token, "supersecretkey123");
    socket.user = decoded;
    next();
  } catch {
    next(new Error("Authentication error"));
  }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.user.userId);

  socket.on("join-room", (conversationId) => {
    socket.join(conversationId);
  });

  socket.on("send-message", async ({ conversationId, message }) => {
    const msg = await Message.create({
      conversationId,
      senderId: socket.user.userId,
      senderRole: socket.user.role,
      message,
    });

    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: message,
    });

    io.to(conversationId).emit("new-message", msg);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(4000, () => {
  console.log("Socket server running on port 4000");
});
