import fs from 'node:fs';
import path from 'node:path';
import { BASELINE_ROUTES } from '../src/config/route-manifest.ts';

const distDir = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
  console.error('Build output "dist/" tidak ditemukan. Jalankan "npm run build" terlebih dahulu.');
  process.exit(1);
}

const missing = [];

for (const route of BASELINE_ROUTES) {
  const normalized = route.replace(/^\/+|\/+$/g, '');
  const candidates = normalized
    ? [path.join(distDir, `${normalized}.html`), path.join(distDir, normalized, 'index.html')]
    : [path.join(distDir, 'index.html')];

  if (!candidates.some((candidate) => fs.existsSync(candidate))) {
    missing.push(route);
  }
}

if (missing.length > 0) {
  console.error(`\n${missing.length} baseline route belum dihasilkan oleh build:`);
  for (const route of missing) console.error(`- ${route}`);
  console.error('\nPeriksa implementasi src/pages dan getStaticPaths().');
  process.exit(1);
}

console.log(`OK: seluruh ${BASELINE_ROUTES.length} baseline route ditemukan pada dist/.`);
