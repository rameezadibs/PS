import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUTPUT_DIR = path.resolve(process.cwd(), 'public', 'images');

const IMAGES = [
  {
    name: 'service-kitchen',
    url: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-bathroom',
    url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-shop',
    url: 'https://images.unsplash.com/photo-1556742504-16b083241fab?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-painting',
    url: 'https://images.unsplash.com/photo-1652829069834-2c05031199c5?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-ceiling',
    url: 'https://images.unsplash.com/photo-1745242655021-d0b950c8b0da?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-flooring',
    url: 'https://images.unsplash.com/photo-1565535068096-76c74f9a5338?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-electrical',
    url: 'https://images.unsplash.com/photo-1635335874521-7987db781153?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-ac',
    url: 'https://images.unsplash.com/photo-1789820408217-914b0c326c97?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-pool',
    url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-water-heater',
    url: 'https://images.unsplash.com/photo-1776524039930-ea1ed83b0f97?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-ac-cleaning',
    url: 'https://images.unsplash.com/photo-1779210019780-852aa00368cd?auto=format&fit=crop&w=1600&q=85',
  },
  {
    name: 'service-roofing',
    url: 'https://images.unsplash.com/photo-1776653244534-69d59028af6c?auto=format&fit=crop&w=1600&q=85',
  },
];

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  for (const item of IMAGES) {
    console.log(`Fetching ${item.name}...`);
    const response = await fetch(item.url, {
      headers: { 'User-Agent': 'PS-Technical-Services-Asset-Pipeline/1.0' },
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch ${item.name} (${item.url}): HTTP ${response.status}`);
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    const pipeline1600 = sharp(buffer).resize({
      width: 1600,
      height: 1067,
      fit: 'cover',
      position: 'centre',
    });
    const pipeline800 = sharp(buffer).resize({
      width: 800,
      height: 534,
      fit: 'cover',
      position: 'centre',
    });

    await Promise.all([
      pipeline1600.clone().avif({ quality: 68, effort: 4 }).toFile(path.join(OUTPUT_DIR, `${item.name}.avif`)),
      pipeline1600.clone().webp({ quality: 82 }).toFile(path.join(OUTPUT_DIR, `${item.name}.webp`)),
      pipeline800.clone().avif({ quality: 64, effort: 4 }).toFile(path.join(OUTPUT_DIR, `${item.name}-800.avif`)),
      pipeline800.clone().webp({ quality: 80 }).toFile(path.join(OUTPUT_DIR, `${item.name}-800.webp`)),
    ]);

    console.log(`Optimized ${item.name} -> AVIF & WebP (1600w + 800w)`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
