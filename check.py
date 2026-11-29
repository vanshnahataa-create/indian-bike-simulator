// Pre-deploy safety check: fails if public/index.html would show the broken "unstyled page" again.
const fs = require('fs');
const html = fs.readFileSync(__dirname + '/public/index.html', 'utf8');
const errs = [];
if (/href="\/style\.css"|src="\/game\.js"/.test(html)) errs.push('index.html still points at separate style.css/game.js');
if (!/<style>[\s\S]*#hud[\s\S]*<\/style>/.test(html)) errs.push('CSS is not inlined');
if (!html.includes('function startGame')) errs.push('game code is not inlined');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((js, i) => { try { new Function(js); } catch (e) { errs.push('script ' + i + ' syntax error: ' + e.message); } });
const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
const used = new Set([...html.matchAll(/(?:\$|setT|setS)\('([^']+)'/g)].map(m => m[1]));
used.forEach(u => { if (!ids.has(u)) errs.push('missing element #' + u); });
if (errs.length) { console.error('CHECK FAILED:\n - ' + errs.join('\n - ')); process.exit(1); }
console.log('CHECK OK: one self-contained index.html (' + html.length + ' bytes), ' + used.size + ' element ids verified');
