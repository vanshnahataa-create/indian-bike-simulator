# Indian Bike Simulator

Run locally: `npm install && npm start` then open http://localhost:3000

## Deploy on Render
1. Push this folder to a GitHub repo.
2. On render.com: New > Web Service (or New > Blueprint to use render.yaml), pick the repo.
3. Build command `npm install`, start command `npm start`, health check path `/api/health`.
4. Open the Render URL. The game shows "Connecting to server" and starts as soon as the server responds
   (the free plan sleeps when idle, so the first load can take about 30-60 seconds).
