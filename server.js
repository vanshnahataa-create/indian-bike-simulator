const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));

// Health check: Render uses it, and the game waits for it before starting.
app.get('/api/health', (req, res) => res.json({ ok: true, time: Date.now() }));

// Simple in-memory leaderboard (resets when the server restarts).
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

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => console.log('Bike simulator running on port ' + port));
