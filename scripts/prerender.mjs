import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SERVICE_DETAILS } from '../src/data/serviceDetails.js';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SERVER_DIR = path.join(DIST_DIR, 'server');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

const SERVICE_SLUGS = Object.keys(SERVICE_DETAILS);

const ROUTES_TO_PRERENDER = [
  { url: '/', outputPath: path.join(DIST_DIR, 'index.html') },
  { url: '/about', outputPath: path.join(DIST_DIR, 'about', 'index.html') },
  { url: '/services', outputPath: path.join(DIST_DIR, 'services', 'index.html') },
  { url: '/blogs', outputPath: path.join(DIST_DIR, 'blogs', 'index.html') },
  { url: '/contact', outputPath: path.join(DIST_DIR, 'contact', 'index.html') },
  ...SERVICE_SLUGS.map((slug) => ({
    url: `/services/${slug}`,
    outputPath: path.join(DIST_DIR, 'services', slug, 'index.html'),
  })),
  { url: '/404', outputPath: path.join(DIST_DIR, '404.html') },
];

async function prerender() {
  const template = await fs.readFile(TEMPLATE_PATH, 'utf-8');
  const serverEntryUrl = pathToFileURL(path.join(SERVER_DIR, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);

  for (const route of ROUTES_TO_PRERENDER) {
    const { html, head, htmlAttributes } = render(route.url);

    const output = template
      .replace('<html lang="en">', `<html ${htmlAttributes || 'lang="en"'}>`)
      .replace('<!--app-head-->', head)
      .replace('<!--app-html-->', html);

    await fs.mkdir(path.dirname(route.outputPath), { recursive: true });
    await fs.writeFile(route.outputPath, output, 'utf-8');
    console.log(`Static pre-rendering complete for ${route.url} -> ${path.relative(process.cwd(), route.outputPath)}`);
  }

  await fs.rm(SERVER_DIR, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
