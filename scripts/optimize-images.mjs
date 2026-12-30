import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve('src/assets/raw');
const OUT_DIR = path.resolve('public/images');

const DISH_SPECS = {
  'hero-biryani': { width: 1280, height: 720, thumb480: { width: 480, height: 270 }, mid800: { width: 800, height: 450 } },
  'banana-leaf-meals': { width: 1080, height: 810, thumb480: { width: 480, height: 360 }, mid800: { width: 800, height: 600 } },
  'grill-chicken': { width: 1080, height: 810, thumb480: { width: 480, height: 360 }, mid800: { width: 800, height: 600 } },
  'chicken-tikka': { width: 1080, height: 810, thumb480: { width: 480, height: 360 }, mid800: { width: 800, height: 600 } },
  'chicken-65': { width: 1080, height: 810, thumb480: { width: 480, height: 360 }, mid800: { width: 800, height: 600 } },
  'parotta-salna': { width: 1080, height: 810, thumb480: { width: 480, height: 360 }, mid800: { width: 800, height: 600 } },
  'idli-dosa-tiffin': { width: 1080, height: 810, thumb480: { width: 480, height: 360 }, mid800: { width: 800, height: 600 } },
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

  let filesWritten = 0;

  for (const [key, dims] of Object.entries(DISH_SPECS)) {
    const inputPath = rawByKey.get(key);
    if (!inputPath) throw new Error(`Missing raw image: ${key}`);

    // Full size (.webp + .jpg fallback)
    await sharp(inputPath)
      .resize(dims.width, dims.height, { fit: 'cover', position: 'centre' })
      .webp({ quality: 76, effort: 6 })
      .toFile(path.join(OUT_DIR, `${key}.webp`));

    await sharp(inputPath)
      .resize(dims.width, dims.height, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 78, mozjpeg: true })
      .toFile(path.join(OUT_DIR, `${key}.jpg`));

    // Responsive 800w WebP
    await sharp(inputPath)
      .resize(dims.mid800.width, dims.mid800.height, { fit: 'cover', position: 'centre' })
      .webp({ quality: 76, effort: 6 })
      .toFile(path.join(OUT_DIR, `${key}-800.webp`));

    // Responsive 480w WebP (menu cards & thumbnails)
    await sharp(inputPath)
      .resize(dims.thumb480.width, dims.thumb480.height, { fit: 'cover', position: 'centre' })
      .webp({ quality: 76, effort: 6 })
      .toFile(path.join(OUT_DIR, `${key}-480.webp`));

    filesWritten += 4;
    console.log(`Optimized responsive set for ${key}`);
  }

  // Brand emblem sized appropriately for 44px display (96x96 @ 2x DPR)
  const logoInput = rawByKey.get('murugan-logo');
  if (!logoInput) throw new Error('Missing raw image: murugan-logo');
  await sharp(logoInput)
    .resize(96, 96, { fit: 'cover', position: 'centre' })
    .webp({ quality: 82, effort: 6 })
    .toFile(path.join(OUT_DIR, 'murugan-logo.webp'));
  await sharp(logoInput)
    .resize(96, 96, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT_DIR, 'murugan-logo.jpg'));
  filesWritten += 2;

  console.log(`Done. Generated ${filesWritten} optimized files in public/images/.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
