const fs = require('node:fs');
const path = require('node:path');

// Publish only browser assets; keep server tools and original photos out of the site.
const output = path.join(__dirname, 'dist');
fs.mkdirSync(path.join(output, 'assets', 'photos'), { recursive: true });
fs.mkdirSync(path.join(output, 'assets', 'audio'), { recursive: true });
fs.mkdirSync(path.join(output, 'assets', 'video'), { recursive: true });
fs.copyFileSync(path.join(__dirname, 'assets', 'audio', 'bermuara.mp3'), path.join(output, 'assets', 'audio', 'bermuara.mp3'));
fs.copyFileSync(path.join(__dirname, 'assets', 'video', 'prewedding.mp4'), path.join(output, 'assets', 'video', 'prewedding.mp4'));
for (const file of ['index.html', 'style.css', 'script.js', 'firebase-rsvp.js', 'favicon.svg']) {
  fs.copyFileSync(path.join(__dirname, file), path.join(output, file));
}
for (const file of fs.readdirSync(path.join(__dirname, 'assets', 'photos'))) {
  if (file.endsWith('-web.jpg')) {
    fs.copyFileSync(path.join(__dirname, 'assets', 'photos', file), path.join(output, 'assets', 'photos', file));
  }
}
console.log('Static invitation built in dist/');
