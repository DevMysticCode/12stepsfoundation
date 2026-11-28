// Office conversation photograph for the For Families hero.
// Every face and the CCTV monitor (which shows residents) are blurred before
// the image is published. Coordinates are in the 1280 × 960 source.
// Run: node scripts/process-office-photo.mjs
import sharp from 'sharp';

const SRC = '12stepsfoundation/IMG-20261018-WA0005.jpg.jpeg';
const OUT = 'public/images/office-conversation';

// [cx, cy, rx, ry] ellipses for faces; [x, y, w, h] rectangles for screens.
const faces = [
  [436, 428, 60, 72], // person at the desk
  [968, 545, 66, 80], // person in the yellow sweater
  [1077, 452, 58, 70], // person in the white shirt
];
const screens = [[758, 104, 214, 146]];

const src = sharp(SRC);
const { width, height } = await src.metadata();
const blurred = await sharp(SRC).blur(26).toBuffer();

const mask = Buffer.from(
  `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <filter id="f"><feGaussianBlur stdDeviation="6"/></filter>
    <g fill="#fff" filter="url(#f)">
      ${faces.map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`).join('')}
      ${screens.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}
    </g>
  </svg>`,
);

const patch = await sharp(blurred).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
const out = await sharp(SRC).composite([{ input: patch }]).toBuffer();

for (const w of [1600, 800]) {
  await sharp(out).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${OUT}-${w}.webp`);
}
console.log('done');
