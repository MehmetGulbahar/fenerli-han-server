const http = require("http");
const { WebSocketServer } = require("ws");

const PORT = process.env.PORT || 8080;
const MAX_PLAYERS = 4;

// rooms: code -> Map(peerId -> { ws, profile })
const rooms = new Map();
let nextPeerId = 2;

function generateCode() {
  for (let i = 0; i < 50; i++) {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    if (!rooms.has(code)) return code;
  }
  return String(Math.floor(10000 + Math.random() * 89999));
}

function sendJson(ws, obj) {
  if (ws && ws.readyState === 1) {
    ws.send(JSON.stringify(obj));
  }
}

function broadcast(room, obj, exceptId = -1) {
  for (const [pid, client] of room.entries()) {
    if (pid !== exceptId) sendJson(client.ws, obj);
  }
}

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(`Fenerli Han Relay OK · Aktif Odalar: ${rooms.size}\n`);
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  let myCode = null;
  let myId = null;

  ws.on("message", (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }

    if (msg.t === "host") {
      const code = generateCode();
      const room = new Map();
      myCode = code;
      myId = 1;
      const profile = msg.profile || { name: "Çiftçi", hat: "straw", level: 1, rep: 0 };
      room.set(myId, { ws, profile });
      rooms.set(code, room);
      sendJson(ws, { t: "hosted", code, peer_id: myId, peers: { [myId]: profile } });
      return;
    }

    if (msg.t === "join") {
      const code = String(msg.code || "").trim();
      const room = rooms.get(code);
      if (!room) {
        sendJson(ws, { t: "error", msg: `Oda bulunamadı: ${code}` });
        return;
      }
      if (room.size >= MAX_PLAYERS) {
        sendJson(ws, { t: "error", msg: "Oda dolu! (En fazla 4 kişi)" });
        return;
      }
      myCode = code;
      myId = nextPeerId++;
      const profile = msg.profile || { name: "Çiftçi", hat: "straw", level: 1, rep: 0 };
      room.set(myId, { ws, profile });
      const allPeers = {};
      for (const [pid, cl] of room.entries()) allPeers[pid] = cl.profile;
      sendJson(ws, { t: "joined", code, peer_id: myId, peers: allPeers });
      broadcast(room, { t: "peer_joined", peer_id: myId, profile }, myId);
      return;
    }

    if (!myCode || !rooms.has(myCode)) return;
    const room = rooms.get(myCode);

    if (msg.t === "state" || msg.t === "chat" || msg.t === "emote" || msg.t === "gift") {
      msg.peer_id = myId;
      broadcast(room, msg, myId);
    }
  });

  ws.on("close", () => {
    if (!myCode || !rooms.has(myCode)) return;
    const room = rooms.get(myCode);
    room.delete(myId);
    if (room.size === 0) {
      rooms.delete(myCode);
    } else {
      broadcast(room, { t: "peer_left", peer_id: myId });
    }
  });
});

server.listen(PORT, () => {
  console.log(`Fenerli Han WebSocket Relay listening on port ${PORT}`);
});
