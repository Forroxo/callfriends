const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const path = require("path");
const cors = require("cors");

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// Armazena informações de salas
const rooms = new Map();

// Rota para servir o HTML
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Socket.IO - Sinalização para P2P
io.on("connection", (socket) => {
  console.log(`✅ Usuário conectado: ${socket.id}`);

  // Entrar em uma sala
  socket.on("join-room", (roomId, userProfile) => {
    socket.join(roomId);
    
    if (!rooms.has(roomId)) {
      rooms.set(roomId, []);
    }
    
    const userInfo = {
      socketId: socket.id,
      profile: userProfile,
      joinedAt: new Date()
    };
    
    rooms.get(roomId).push(userInfo);
    
    console.log(`👤 ${userProfile.name} entrou na sala ${roomId}`);
    console.log(`📊 Salas ativas: ${rooms.size}, Usuários na sala: ${rooms.get(roomId).length}`);

    // Notifica outros usuários na sala
    socket.broadcast.to(roomId).emit("user-joined", {
      socketId: socket.id,
      profile: userProfile,
      usersInRoom: rooms.get(roomId).map(u => ({ socketId: u.socketId, profile: u.profile }))
    });

    // Envia lista de usuários existentes para o novo usuário
    socket.emit("users-in-room", 
      rooms.get(roomId).filter(u => u.socketId !== socket.id).map(u => ({ 
        socketId: u.socketId, 
        profile: u.profile 
      }))
    );
  });

  // Oferta WebRTC
  socket.on("offer", (data) => {
    io.to(data.to).emit("offer", {
      from: socket.id,
      offer: data.offer,
      profile: data.profile
    });
  });

  // Resposta WebRTC
  socket.on("answer", (data) => {
    io.to(data.to).emit("answer", {
      from: socket.id,
      answer: data.answer
    });
  });

  // Candidato ICE
  socket.on("ice-candidate", (data) => {
    io.to(data.to).emit("ice-candidate", {
      from: socket.id,
      candidate: data.candidate
    });
  });

  // Chat de sinalização
  socket.on("signal-message", (data) => {
    io.to(data.roomId).emit("signal-message", {
      from: socket.id,
      fromName: data.fromName,
      message: data.message,
      timestamp: new Date()
    });
  });

  // Desconexão
  socket.on("disconnect", () => {
    console.log(`❌ Usuário desconectado: ${socket.id}`);

    // Remove do mapa de salas
    for (const [roomId, users] of rooms.entries()) {
      const userIndex = users.findIndex(u => u.socketId === socket.id);
      if (userIndex !== -1) {
        const userName = users[userIndex].profile.name;
        users.splice(userIndex, 1);
        
        // Notifica saída
        io.to(roomId).emit("user-left", {
          socketId: socket.id,
          name: userName,
          usersInRoom: users.map(u => ({ socketId: u.socketId, profile: u.profile }))
        });

        // Remove sala se vazia
        if (users.length === 0) {
          rooms.delete(roomId);
        }
        break;
      }
    }
  });

  // Heartbeat para manter conexão viva
  socket.on("ping", () => {
    socket.emit("pong");
  });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ 
    status: "OK", 
    activeRooms: rooms.size,
    timestamp: new Date()
  });
});

// Estatísticas
app.get("/stats", (req, res) => {
  let totalUsers = 0;
  for (const users of rooms.values()) {
    totalUsers += users.length;
  }
  
  res.json({
    activeRooms: rooms.size,
    totalUsers: totalUsers,
    connectedSockets: io.engine.clientsCount,
    timestamp: new Date()
  });
});

server.listen(PORT, () => {
  console.log(`\n🚀 CallFriends Server rodando em http://localhost:${PORT}`);
  console.log(`📡 Socket.IO ativo para sinalização P2P`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  console.log(`📊 Estatísticas: http://localhost:${PORT}/stats\n`);
});
