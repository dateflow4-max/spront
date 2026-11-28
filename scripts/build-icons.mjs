import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PUB = path.join(process.cwd(), 'public');
fs.mkdirSync(PUB, { recursive: true });

function logoSvg({ size = 512, maskable = false } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = maskable ? size * 0.34 : size * 0.43;
  const sw = Math.max(1.5, size * 0.014);
  const fsPx = maskable ? size * 0.46 : size * 0.58;
  const ty = cy + fsPx * 0.34;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#09090a"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e0b341" stroke-width="${sw}" stroke-opacity="0.88"/>
  <text x="${cx}" y="${ty}" text-anchor="middle" font-family="'Instrument Serif', Georgia, serif" font-size="${fsPx}" font-weight="400" fill="#e0b341">V</text>
</svg>`;
}

function ogSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#09090a"/>
  <circle cx="600" cy="255" r="118" fill="none" stroke="#e0b341" stroke-width="3.5" stroke-opacity="0.88"/>
  <text x="600" y="310" text-anchor="middle" font-family="'Instrument Serif', Georgia, serif" font-size="164" fill="#e0b341">V</text>
  <text x="600" y="455" text-anchor="middle" font-family="'Instrument Serif', Georgia, serif" font-size="60" fill="#f4efe3">Victory Sports Hub</text>
  <text x="600" y="505" text-anchor="middle" font-family="Manrope, system-ui, sans-serif" font-size="24" fill="rgba(244,239,227,0.68)">Arua Park Plaza, Kampala</text>
</svg>`;
}

function createIcoFromPng(pngBuf, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(pngBuf.length, 8);
  entry.writeUInt32LE(22, 12);

  return Buffer.concat([header, entry, pngBuf]);
}

async function main() {
  const svg = logoSvg({ size: 512, maskable: false });
  fs.writeFileSync(path.join(PUB, 'favicon.svg'), svg);

  await sharp(Buffer.from(logoSvg({ size: 180 }))).png().toFile(path.join(PUB, 'apple-touch-icon.png'));
  await sharp(Buffer.from(logoSvg({ size: 192 }))).png().toFile(path.join(PUB, 'pwa-192x192.png'));
  await sharp(Buffer.from(logoSvg({ size: 512 }))).png().toFile(path.join(PUB, 'pwa-512x512.png'));
  await sharp(Buffer.from(logoSvg({ size: 512, maskable: true }))).png().toFile(path.join(PUB, 'pwa-maskable-512x512.png'));
  await sharp(Buffer.from(ogSvg())).png().toFile(path.join(PUB, 'og-image.png'));

  const png32 = await sharp(Buffer.from(logoSvg({ size: 64 }))).resize(32, 32).png().toBuffer();
  fs.writeFileSync(path.join(PUB, 'favicon.ico'), createIcoFromPng(png32, 32));

  console.log('Generated favicon.svg, favicon.ico, apple-touch-icon.png, pwa-192x192.png, pwa-512x512.png, pwa-maskable-512x512.png, og-image.png');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
