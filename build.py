// Builds ONE self-contained public/index.html (CSS + JS inlined) so nothing can go missing when uploading.
const fs = require('fs');
const css = fs.readFileSync(__dirname + '/src/style.css', 'utf8');
const js = fs.readFileSync(__dirname + '/src/game.js', 'utf8');
let html = fs.readFileSync(__dirname + '/src/index.src.html', 'utf8');
html = html.replace('<link rel="stylesheet" href="/style.css">', () => '<style>\n' + css + '</style>');
html = html.replace('<script src="/game.js"></script>', () => '<script>\n' + js + '</script>');
fs.writeFileSync(__dirname + '/public/index.html', html);
console.log('built public/index.html', html.length, 'bytes');
