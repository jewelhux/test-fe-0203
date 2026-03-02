const http = require("http");
const { Server } = require("socket.io");

const buildReport = (tasks) => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const titleCharacters = tasks.reduce((sum, task) => sum + task.title.length, 0);
  let heavyScore = 0;
  for (let i = 0; i < 300000; i += 1) {
    heavyScore = (heavyScore + (i % 97)) % 1000003;
  }
  return { total, completed, pending, titleCharacters, heavyScore };
};

const server = http.createServer();
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

io.on("connection", (socket) => {
  socket.on("report:request", ({ requestId, tasks }) => {
    setTimeout(() => {
      socket.emit("report:ready", { requestId, report: buildReport(tasks || []) });
    }, 1200);
  });
});

server.listen(4001, () => {
  console.log("Mock Socket.io server running on http://localhost:4001");
});
