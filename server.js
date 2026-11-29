const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'), { maxAge: 0 }));

// Health checks (Render pings /health; the game waits for /api/health)
app.get('/health', (req, res) => res.send('ok'));
app.get('/api/health', (req, res) => res.json({ ok: true, time: Date.now(), players: Object.keys(players).length }));

// Lap-time leaderboard (in memory)
let scores = [];
app.get('/api/scores', (req, res) => res.json(scores));
app.post('/api/scores', (req, res) => {
  const name = String(req.body.name || 'Rider').slice(0, 16);
  const time = Number(req.body.time);
  if (!(time > 5 && time < 3600)) return res.status(400).json({ error: 'invalid time' });
  scores.push({ name, time });
  scores.sort((a, b) => a.time - b.time);
  scores = scores.slice(0, 10);
  res.json(scores);
});

// Multiplayer: positions + live KO / stunt / wanted leaderboard
const players = {};
io.on('connection', (socket) => {
  players[socket.id] = { id: socket.id, name: 'Rider' + Math.floor(Math.random() * 900 + 100), ko: 0, stunts: 0, stars: 0, s: null };
  socket.emit('hello', { id: socket.id, name: players[socket.id].name });
  socket.on('join', (name) => { if (players[socket.id]) players[socket.id].name = String(name || players[socket.id].name).slice(0, 16); });
  socket.on('state', (s) => {
    const p = players[socket.id]; if (!p || !s) return;
    p.s = { x: +s.x || 0, y: +s.y || 0, z: +s.z || 0, h: +s.h || 0, v: String(s.v || 'bike').slice(0, 12), c: +s.c || 0, f: s.f ? 1 : 0 };
  });
  socket.on('stat', (st) => {
    const p = players[socket.id]; if (!p || !st) return;
    p.ko = Math.max(0, Math.min(9999, +st.ko || 0)); p.stunts = Math.max(0, Math.min(999999, +st.stunts || 0)); p.stars = Math.max(0, Math.min(5, +st.stars || 0));
  });
  socket.on('disconnect', () => { delete players[socket.id]; io.emit('left', socket.id); });
});
setInterval(() => {
  const snap = {};
  for (const id in players) if (players[id].s) snap[id] = { n: players[id].name, ...players[id].s };
  io.emit('world', snap);
}, 100);
setInterval(() => {
  const lb = Object.values(players).map(p => ({ name: p.name, ko: p.ko, stunts: p.stunts, stars: p.stars }))
    .sort((a, b) => (b.stunts + b.ko * 100) - (a.stunts + a.ko * 100)).slice(0, 8);
  io.emit('lb', lb);
}, 3000);

const port = process.env.PORT || 3000;
server.listen(port, '0.0.0.0', () => console.log('Bike simulator running on port ' + port));
