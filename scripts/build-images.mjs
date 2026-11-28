import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'images-src');
const OUT_DIR = path.join(ROOT, 'public', 'img');
const MANIFEST_PATH = path.join(ROOT, 'src', 'images.manifest.json');
const EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...walk(full));
    else if (EXTS.has(path.extname(e.name).toLowerCase())) files.push(full);
  }
  return files;
}

async function convert(srcPath, outPath, maxDim) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp(srcPath)
    .rotate()
    .resize({ width: maxDim, height: maxDim, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(outPath);
}

async function main() {
  const manifest = { covers: {}, products: {}, people: {} };
  const files = walk(SRC_DIR);

  for (const file of files) {
    const rel = path.relative(SRC_DIR, file).replace(/\\/g, '/');
    const parts = rel.split('/');

    if (parts[0] === 'covers' && parts.length === 2) {
      const key = path.basename(parts[1], path.extname(parts[1]));
      const outRel = `covers/${key}.webp`;
      await convert(file, path.join(OUT_DIR, outRel), 900);
      manifest.covers[key] = `/img/${outRel}`;
    } else if (parts[0] === 'products' && parts.length === 3) {
      const catKey = parts[1];
      const base = path.basename(parts[2], path.extname(parts[2]));
      const m = base.match(/^(\d+)-([123])$/);
      if (!m) continue;
      const [, n, view] = m;
      const outRel = `products/${catKey}/${n}-${view}.webp`;
      await convert(file, path.join(OUT_DIR, outRel), 900);
      manifest.products[catKey] ??= {};
      manifest.products[catKey][n] ??= [null, null, null];
      manifest.products[catKey][n][Number(view) - 1] = `/img/${outRel}`;
    } else if (parts[0] === 'people' && parts.length === 2) {
      const base = path.basename(parts[1], path.extname(parts[1]));
      if (base === 'owner') {
        const outRel = 'people/owner.webp';
        await convert(file, path.join(OUT_DIR, outRel), 600);
        manifest.people.owner = `/img/${outRel}`;
      } else {
        const m = base.match(/^story-(\d+)$/);
        if (!m) continue;
        const n = m[1];
        const outRel = `people/story-${n}.webp`;
        await convert(file, path.join(OUT_DIR, outRel), 600);
        manifest.people.stories ??= {};
        manifest.people.stories[n] = `/img/${outRel}`;
      }
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`Processed ${files.length} image(s) -> src/images.manifest.json`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
