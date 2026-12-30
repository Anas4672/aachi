import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve('src/assets/raw');
const OUT_DIR = path.resolve('public/images');

const TARGET_DIMENSIONS = {
  'hero-biryani': { width: 1408, height: 792 },
  'banana-leaf-meals': { width: 1200, height: 900 },
  'grill-chicken': { width: 1200, height: 900 },
  'chicken-tikka': { width: 1200, height: 900 },
  'chicken-shawarma': { width: 1200, height: 900 },
  'chicken-65': { width: 1200, height: 900 },
  'parotta-salna': { width: 1200, height: 900 },
  'idli-dosa-tiffin': { width: 1200, height: 900 },
  'south-indian-beverages': { width: 1200, height: 900 },
  'south-indian-tea': { width: 1200, height: 900 },
  'murugan-logo': { width: 256, height: 256 },
};

async function run() {
  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(OUT_DIR, { recursive: true });

  const rawFiles = await fs.readdir(RAW_DIR);
  const rawByKey = new Map();

  for (const file of rawFiles) {
    const ext = path.extname(file).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp', '.avif'].includes(ext)) continue;
    rawByKey.set(path.basename(file, ext), path.join(RAW_DIR, file));
  }

  let optimizedCount = 0;

  for (const [key, dims] of Object.entries(TARGET_DIMENSIONS)) {
    const inputPath = rawByKey.get(key);
    if (!inputPath) {
      throw new Error(`Missing raw image for key "${key}" inside src/assets/raw/`);
    }

    const webpOut = path.join(OUT_DIR, `${key}.webp`);
    const jpgOut = path.join(OUT_DIR, `${key}.jpg`);

    await sharp(inputPath)
      .resize(dims.width, dims.height, { fit: 'cover', position: 'centre' })
      .webp({ quality: 84 })
      .toFile(webpOut);

    await sharp(inputPath)
      .resize(dims.width, dims.height, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(jpgOut);

    optimizedCount += 1;
    console.log(`Optimized ${key} -> ${dims.width}x${dims.height} (.webp + .jpg)`);
  }

  console.log(`Done. Optimized ${optimizedCount} real photo/logo assets into public/images/.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
