
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

app.get("/health", (req, res) => {
  res.send("TG by Nurasyl работает!");
});

io.on("connection", (socket) => {
  console.log("Пользователь подключился");

  socket.on("join", (name) => {
    socket.data.name = String(name).slice(0, 30);
  });

  socket.on("message", (text) => {
    if (typeof text !== "string") return;

    const message = {
      name: socket.data.name || "Гость",
      text: text.trim().slice(0, 1000),
      time: new Date().toLocaleTimeString()
    };

    if (message.text) {
      io.emit("message", message);
    }
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log("TG by Nurasyl запущен на порту " + PORT);
});
