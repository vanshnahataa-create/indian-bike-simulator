# Indian Bike Simulator (Node.js + Express + Socket.IO + Three.js)

Run locally: `npm install && npm start`, then open http://localhost:3000

## Files to upload to GitHub (keep this layout)
- `server.js`, `package.json`, `render.yaml`  (top level of the repo)
- `public/index.html`  <- the WHOLE game in ONE file (CSS + JS inside). This is the only file inside `public`.
- `src/` and `build.js` are the editable sources (`npm run build` rebuilds `public/index.html`, `npm run check` verifies it). Optional for Render.
- After uploading, the start screen shows a version stamp (v4) so you can confirm the right file is live.

## Deploy on Render
Build command `npm install` - Start command `npm start` - Health check path `/health`

## Game modes (Fast Drive style)
- 12 events with glowing markers on the road and runway: street races vs rivals, time trials, drift zones, near-miss runs, cone slalom, speed trap, mega jumps.
- Earn stars and coins; stars unlock harder events and cars. Progress is saved in the browser (localStorage).
- Garage (button or G): buy Racer Coupe / Muscle V8 / Rally Hatch / Hyper GT, and upgrade engine, tyres and nitro.
- Cars drift: hold SPACE (DRIFT button on touch) while steering.

## World
Coast ring road + airfield with mega-ramps, plus three districts reached by link roads (tap the mini-map to switch views):
Summit Pass (real mountain terrain, hairpin road, slopes/gravity), Downtown (64 solid towers, street grid), Harbour (containers, cranes, quay, sea).
Performance: Quality button cycles Ultra/High/Medium/Low and shows FPS; slow devices are lowered automatically. Default: High (desktop) / Medium (phone).

## Radio (original Indian-style music, synthesised in the browser - no audio files)
M or the ♪ button cycles: Desi Beats FM, Raga Classical, Punjabi Dhol, Bollywood Lo-fi, and the TRENDING stations
(Desi Phonk, Punjabi Trap, Bollywood EDM Remix, Garba Dandiya), then Off. [ and ] change the volume.

## Law & order
KO a person or take a car -> wanted stars. Police cars leave the nearest POLICE STATION (ring road / downtown / harbour) after a delay and chase you around buildings.
Hitting a person stops your vehicle and throws them to the ground. On foot, press F next to ANY vehicle to get in (the driver is thrown out).

## Controls
Joystick (touch) or A/D steer - GAS/BRAKE buttons or W/S - Space handbrake/drift in cars (brake on bikes, jump on foot, climb in helicopter) - Shift nitro (descend in helicopter)
F get off/on - E or left click punch - H horn (siren in police SUV) - C camera - T weather - R reset - P phone - Quality button (Ultra/High/Medium/Low; slow phones are lowered automatically)

## Phone cheat codes
9000 Splendor - 9999 Bullet - 3000 Ninja H2R - 9090 Thar - 8370 Auto - 100 Police SUV - 4040 Tank - 8000 Helicopter
000 Garage - 7112 Moon gravity - 1112 Slow motion - 1215 Super jump - 9 Night mode - 1120 Skyfall
