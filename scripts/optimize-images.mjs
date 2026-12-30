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
};

const ILLUSTRATION_SPECS = {
  'banana-leaf-meals': {
    title: 'Traditional Banana Leaf Meals',
    subtitle: 'Sambar · Kara Kuzhambu · Rasam · Poriyal · Curd',
    bgTop: '#FFF5E9',
    bgBottom: '#F5E4CE',
    accent: '#1F7A4C',
    motif: `
      <path d="M180 560 C230 290, 520 210, 1020 250 C970 540, 680 650, 180 560 Z" fill="#1F7A4C" opacity="0.92"/>
      <path d="M210 545 C420 420, 720 340, 995 270" stroke="#74B788" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="600" cy="480" rx="135" ry="95" fill="#FFFEFA"/>
      <circle cx="430" cy="340" r="54" fill="#E7A33E"/>
      <circle cx="560" cy="315" r="50" fill="#B7472A"/>
      <circle cx="690" cy="325" r="50" fill="#8D3B24"/>
      <circle cx="815" cy="365" r="46" fill="#D9822B"/>
      <circle cx="385" cy="470" r="44" fill="#F2D7A0"/>
      <circle cx="805" cy="485" r="48" fill="#FFFDF8" stroke="#D9C7B2" stroke-width="4"/>
    `,
  },
  'grill-chicken': {
    title: 'Flame-Grilled Chicken',
    subtitle: 'Char-Roasted Masala · Mint Chutney · Onion Rings',
    bgTop: '#FFF5E9',
    bgBottom: '#F5DFC8',
    accent: '#B7472A',
    motif: `
      <ellipse cx="600" cy="450" rx="280" ry="185" fill="#FFFEFA" stroke="#E0CDBA" stroke-width="8"/>
      <ellipse cx="565" cy="445" rx="145" ry="98" fill="#B7472A"/>
      <path d="M475 405 L535 485 M525 385 L585 485 M575 385 L635 475 M625 395 L675 465" stroke="#4E1F13" stroke-width="10" stroke-linecap="round" opacity="0.65"/>
      <circle cx="770" cy="390" r="48" fill="#1F7A4C"/>
      <circle cx="770" cy="390" r="36" fill="#469D6C"/>
      <circle cx="420" cy="515" r="30" fill="none" stroke="#8C385E" stroke-width="8"/>
      <circle cx="455" cy="535" r="24" fill="none" stroke="#8C385E" stroke-width="7"/>
    `,
  },
  'chicken-shawarma': {
    title: 'Chicken Shawarma Roll',
    subtitle: 'Spiced Rotisserie Chicken · Garlic Sauce · Flatbread',
    bgTop: '#FFF5E9',
    bgBottom: '#F4E3CE',
    accent: '#B7472A',
    motif: `
      <rect x="330" y="340" width="540" height="200" rx="95" fill="#E8BA7A" transform="rotate(-10 600 440)"/>
      <path d="M350 420 Q470 365 600 410 T850 385" stroke="#C58E49" stroke-width="8" fill="none"/>
      <circle cx="455" cy="445" r="48" fill="#B7472A"/>
      <circle cx="520" cy="435" r="42" fill="#1F7A4C"/>
      <circle cx="580" cy="445" r="38" fill="#FFFDF8"/>
      <path d="M320 530 Q600 585 880 510" stroke="#D7C3AE" stroke-width="14" fill="none" stroke-linecap="round"/>
    `,
  },
  'chicken-65': {
    title: 'Crispy Chicken 65',
    subtitle: 'Curry Leaves · Green Chillies · Tamil Nadu Spice',
    bgTop: '#FFF5E9',
    bgBottom: '#F6DFCA',
    accent: '#B7472A',
    motif: `
      <path d="M250 535 C300 315, 580 250, 950 295 C900 520, 650 610, 250 535 Z" fill="#1F7A4C" opacity="0.92"/>
      <circle cx="485" cy="430" r="52" fill="#A9301C"/>
      <circle cx="575" cy="395" r="56" fill="#C43B24"/>
      <circle cx="670" cy="430" r="50" fill="#9E2B18"/>
      <circle cx="545" cy="485" r="52" fill="#B7341E"/>
      <circle cx="635" cy="495" r="46" fill="#CC432A"/>
      <ellipse cx="525" cy="365" rx="22" ry="10" fill="#2A8C56" transform="rotate(-25 525 365)"/>
      <ellipse cx="645" cy="375" rx="22" ry="10" fill="#2A8C56" transform="rotate(20 645 375)"/>
      <ellipse cx="730" cy="455" rx="24" ry="9" fill="#4DB35D" transform="rotate(-15 730 455)"/>
    `,
  },
  'parotta-salna': {
    title: 'Flaky Parotta & Salna',
    subtitle: 'Layered Madurai-Style Parotta · Rich Aromatic Salna',
    bgTop: '#FFF5E9',
    bgBottom: '#F3DFC8',
    accent: '#B7472A',
    motif: `
      <path d="M210 545 C265 320, 560 250, 980 285 C930 515, 650 615, 210 545 Z" fill="#1F7A4C" opacity="0.92"/>
      <circle cx="475" cy="445" r="115" fill="#F6DFB8" stroke="#C99B5E" stroke-width="6"/>
      <path d="M415 415 Q475 375 535 415 M405 450 Q475 410 545 450 M420 485 Q475 455 530 485" stroke="#B77E3E" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="725" cy="435" r="95" fill="#FFFEFA" stroke="#D7C3AE" stroke-width="8"/>
      <circle cx="725" cy="435" r="76" fill="#9E3B1F"/>
      <circle cx="705" cy="420" r="18" fill="#E7A33E" opacity="0.7"/>
      <circle cx="745" cy="450" r="22" fill="#7D2912" opacity="0.8"/>
    `,
  },
  'idli-dosa-tiffin': {
    title: 'Idli, Dosa & Chutneys',
    subtitle: 'Crisp Golden Dosa · Steamed Idlis · Coconut & Kara Chutney',
    bgTop: '#FFF5E9',
    bgBottom: '#F4E4CE',
    accent: '#E7A33E',
    motif: `
      <path d="M220 550 C275 315, 565 250, 975 290 C925 520, 645 615, 220 550 Z" fill="#1F7A4C" opacity="0.92"/>
      <polygon points="330,490 610,335 660,515" fill="#E7A33E" stroke="#B87721" stroke-width="6"/>
      <circle cx="740" cy="470" r="62" fill="#FFFEFA" stroke="#E8DDD0" stroke-width="4"/>
      <circle cx="825" cy="430" r="56" fill="#FFFEFA" stroke="#E8DDD0" stroke-width="4"/>
      <circle cx="460" cy="340" r="42" fill="#FFFEFA" stroke="#D7C3AE" stroke-width="5"/>
      <circle cx="565" cy="325" r="42" fill="#B7472A" stroke="#D7C3AE" stroke-width="5"/>
      <circle cx="670" cy="325" r="42" fill="#D9822B" stroke="#D7C3AE" stroke-width="5"/>
    `,
  },
  'south-indian-beverages': {
    title: 'Filter Coffee & Fresh Coolers',
    subtitle: 'Brass Davara Degree Coffee · Fresh Lime Mint',
    bgTop: '#FFF5E9',
    bgBottom: '#F5E1CA',
    accent: '#5C3A21',
    motif: `
      <path d="M405 330 L555 330 L535 510 L425 510 Z" fill="#E7A33E" stroke="#B5741D" stroke-width="6"/>
      <ellipse cx="480" cy="330" rx="75" ry="18" fill="#5C3A21"/>
      <ellipse cx="480" cy="326" rx="64" ry="13" fill="#EFE0CC"/>
      <path d="M385 480 L575 480 L555 545 L405 545 Z" fill="#D89432" stroke="#B5741D" stroke-width="6"/>
      <rect x="655" y="310" width="130" height="230" rx="16" fill="#E6F4EA" stroke="#1F7A4C" stroke-width="6"/>
      <rect x="667" y="360" width="106" height="168" rx="10" fill="#A6D9B2"/>
      <circle cx="720" cy="360" r="24" fill="#1F7A4C"/>
    `,
  },
};

function escapeXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildPlaceholderSvg(key, width, height) {
  const spec = ILLUSTRATION_SPECS[key];
  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${spec.bgTop}" />
          <stop offset="100%" stop-color="${spec.bgBottom}" />
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#bg)" />
      <circle cx="600" cy="430" r="340" fill="#FFFEFA" opacity="0.45" />
      ${spec.motif}
      <text x="600" y="705" text-anchor="middle" font-family="Georgia, serif" font-size="44" font-weight="700" fill="#29211D">${escapeXml(spec.title)}</text>
      <text x="600" y="756" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#5C514B">${escapeXml(spec.subtitle)}</text>
      <rect x="370" y="790" width="460" height="44" rx="22" fill="#FFFEFA" stroke="#E8DDD0" stroke-width="2" />
      <text x="600" y="819" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="600" fill="#B7472A">DEMO ILLUSTRATION · REPLACE WITH OWNER PHOTO</text>
    </svg>
  `;
}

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

  let optimizedReal = 0;
  let generatedFallback = 0;

  for (const [key, dims] of Object.entries(TARGET_DIMENSIONS)) {
    const webpOut = path.join(OUT_DIR, `${key}.webp`);
    const jpgOut = path.join(OUT_DIR, `${key}.jpg`);

    if (rawByKey.has(key)) {
      const inputPath = rawByKey.get(key);
      await sharp(inputPath)
        .resize(dims.width, dims.height, { fit: 'cover', position: 'centre' })
        .webp({ quality: 82 })
        .toFile(webpOut);

      await sharp(inputPath)
        .resize(dims.width, dims.height, { fit: 'cover', position: 'centre' })
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(jpgOut);

      optimizedReal += 1;
      console.log(`Optimized photo ${key} -> ${dims.width}x${dims.height} (.webp + .jpg)`);
    } else if (ILLUSTRATION_SPECS[key]) {
      const svgBuffer = Buffer.from(buildPlaceholderSvg(key, dims.width, dims.height));
      await sharp(svgBuffer)
        .resize(dims.width, dims.height)
        .webp({ quality: 85 })
        .toFile(webpOut);

      await sharp(svgBuffer)
        .resize(dims.width, dims.height)
        .jpeg({ quality: 85, mozjpeg: true })
        .toFile(jpgOut);

      generatedFallback += 1;
      console.log(`Generated placeholder illustration ${key} -> ${dims.width}x${dims.height} (.webp + .jpg)`);
    }
  }

  console.log(`Done. Optimized ${optimizedReal} photo(s) and generated ${generatedFallback} illustration placeholder(s).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
