// Simple generator to create placeholder PNG images for Expo app.json references
// Creates: assets/icon.png, assets/splash.png, assets/adaptive-icon.png, assets/favicon.png

const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, '..', 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

// 1x1 transparent PNG base64
const PNG_1x1_TRANSPARENT =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AApMBgWmQnN8AAAAASUVORK5CYII=';

function writePng(base64, outPath) {
  fs.writeFileSync(outPath, Buffer.from(base64, 'base64'));
  console.log('Generated', outPath);
}

writePng(PNG_1x1_TRANSPARENT, path.join(assetsDir, 'icon.png'));
writePng(PNG_1x1_TRANSPARENT, path.join(assetsDir, 'splash.png'));
writePng(PNG_1x1_TRANSPARENT, path.join(assetsDir, 'adaptive-icon.png'));
writePng(PNG_1x1_TRANSPARENT, path.join(assetsDir, 'favicon.png'));

console.log('All placeholder assets generated. You can replace them with real images later.');
