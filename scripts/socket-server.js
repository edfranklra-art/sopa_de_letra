
const { Server } = require("socket.io");

const PORT = process.env.PORT || 3000;

const io = new Server(PORT, {
  cors: {
    origin: "*",
  },
});

console.log(`Servidor Socket.io corriendo en puerto ${PORT}`);

io.on("connection", (socket) => {
  console.log("Jugador conectado:", socket.id);

  // Cuando un jugador encuentra una palabra, avisar a los demás
  socket.on("found_word", (data) => {
    console.log(`Palabra encontrada por ${socket.id}:`, data.word);
    // Emitir a todos menos al que envió
    socket.broadcast.emit("update_board", data);
  });

  socket.on("disconnect", () => {
    console.log("Jugador desconectado:", socket.id);
  });
});
