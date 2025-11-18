#!/usr/bin/env node

/**
 * Script to generate placeholder icons for the Chrome extension
 * This creates simple colored PNG icons with the extension's initials
 */

const fs = require('fs');
const path = require('path');

// Simple PNG generator (creates a minimal valid PNG with a solid color)
function generateSimplePNG(width, height, r, g, b) {
  const { PNG } = require('pngjs');
  const image = new PNG({ width, height });

  // Fill with solid color and add some visual interest
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (width * y + x) << 2;

      // Create gradient effect
      const gradient = 1 - (y / height) * 0.3;

      image.data[idx] = Math.floor(r * gradient);     // Red
      image.data[idx + 1] = Math.floor(g * gradient); // Green
      image.data[idx + 2] = Math.floor(b * gradient); // Blue
      image.data[idx + 3] = 255;                       // Alpha
    }
  }

  return image.pack();
}

// Check if pngjs is available
try {
  require.resolve('pngjs');
} catch (e) {
  console.log('Installing pngjs package...');
  require('child_process').execSync('npm install pngjs', { stdio: 'inherit' });
}

const sizes = [16, 48, 128];
const iconsDir = path.join(__dirname, 'icons');

// Ensure icons directory exists
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir);
}

// Generate icons with a purple gradient (matching the extension's theme)
sizes.forEach(size => {
  const filename = path.join(iconsDir, `icon${size}.png`);
  const stream = generateSimplePNG(size, size, 118, 126, 234); // Purple color
  const writeStream = fs.createWriteStream(filename);

  stream.pipe(writeStream);

  writeStream.on('finish', () => {
    console.log(`✓ Generated ${filename}`);
  });
});

console.log('\nIcon generation complete!');
console.log('You can replace these with custom icons if desired.');

