import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUTPUT_DIR = path.resolve(process.cwd(), 'public', 'images');

const IMAGES = [
  {
    name: 'about-craftsmanship',
    url: 'https://images.unsplash.com/photo-1520554704788-a6a2e7854290?auto=format&fit=crop&w=1800&q=85',
  },
  {
    name: 'about-plans',
    url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85',
  },
  {
    name: 'about-materials',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
  },
  {
    name: 'about-doorway',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85',
  },
];

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  for (const item of IMAGES) {
    console.log(`Fetching ${item.name}...`);
    const response = await fetch(item.url, {
      headers: {
        'User-Agent': 'PS-Technical-Services-Asset-Pipeline/1.0',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ${item.url}: HTTP ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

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
