import { test } from 'node:test';
import assert from 'node:assert/strict';

import { BASELINE_ROUTES } from '../src/config/route-manifest.ts';
import type { ContentKind } from '../src/lib/validation/content-schemas.ts';
import type { Locale } from '../src/lib/validation/common.ts';
import type { ContentDocument } from '../src/lib/content/types.ts';
import { buildRouteManifest, routePathFor } from '../src/lib/content/routes.ts';

function doc(kind: ContentKind, id: number, locale: Locale, slug: string): ContentDocument {
  return { kind, filePath: `${kind}/${slug}-${locale}.md`, data: { id, locale, slug }, body: '' };
}

const servicePairs: Array<[number, number, string, string]> = [
  [100, 101, 'konsultasi-perizinan-lingkungan', 'environmental-consulting-licensing'],
  [102, 103, 'laboratorium-lingkungan', 'environmental-laboratory'],
  [104, 105, 'pemantauan-kualitas-air-limbah', 'wastewater-quality-monitoring'],
  [
    106,
    107,
    'riksa-uji-k3-lingkungan-kerja',
    'occupational-health-safety-ohs-workplace-environmental-testing',
  ],
  [108, 109, 'biomonitoring', 'biomonitoring'],
  [110, 111, 'greenship-building-assessment', 'greenship-building-assessment'],
  [112, 113, 'rohs-soc-test', 'rohs-soc-testing'],
];

function baselineDocuments(): ContentDocument[] {
  const documents: ContentDocument[] = [
    doc('homepage', 1, 'id', 'home'),
    doc('homepage', 2, 'en', 'home'),
    doc('menu', 10, 'id', 'header-id'),
    doc('menu', 11, 'en', 'header-en'),
    doc('menu', 12, 'id', 'footer-id'),
    doc('menu', 13, 'en', 'footer-en'),
    doc('page', 20, 'id', 'about-us'),
    doc('page', 21, 'en', 'about-us'),
    doc('page', 22, 'id', 'certificate'),
    doc('page', 23, 'en', 'certificate'),
    doc('page', 24, 'id', 'contact-us'),
    doc('page', 25, 'en', 'contact-us'),
  ];

  for (const [idId, enId, idSlug, enSlug] of servicePairs) {
    documents.push(doc('service', idId, 'id', idSlug));
    documents.push(doc('service', enId, 'en', enSlug));
  }

  // Add article documents for /articles and /en/articles routes
  documents.push(doc('article', 1, 'id', '0001-posisi-kualitas-sebagai-talenta-kompetitif-en'));
  documents.push(doc('article', 2, 'en', '0002-environmental-documentation-standards-en'));

  return documents;
}

test('routePathFor maps each collection and locale', () => {
  assert.equal(routePathFor('homepage', 'id', 'home'), '/');
  assert.equal(routePathFor('homepage', 'en', 'home'), '/en');
  assert.equal(routePathFor('page', 'id', 'about-us'), '/about-us');
  assert.equal(routePathFor('page', 'en', 'about-us'), '/en/about-us');
  assert.equal(routePathFor('service', 'id', 'biomonitoring'), '/services/biomonitoring');
  assert.equal(routePathFor('menu', 'id', 'header-id'), null);
});

test('buildRouteManifest returns the updated baseline routes with articles', () => {
  const manifest = buildRouteManifest(baselineDocuments());
  const paths = manifest.map((route) => route.path);

  // 24 routes from documents: 22 original + 2 article detail routes
  assert.equal(manifest.length, 24);
  assert.equal(new Set(paths).size, 24);
  assert.equal(paths.length, paths.filter((path, index) => index === 0 || path > paths[index - 1]!)!.length);

  const expected = (BASELINE_ROUTES as readonly string[])
    .filter((path) => !['/services', '/en/services', '/articles', '/en/articles'].includes(path))
    .concat([
      '/articles/0001-posisi-kualitas-sebagai-talenta-kompetitif-en',
      '/en/articles/0002-environmental-documentation-standards-en',
    ])
    .sort();

  assert.deepEqual([...paths].sort(), expected);
});

test('buildRouteManifest excludes menus and service index routes', () => {
  const manifest = buildRouteManifest(baselineDocuments());
  const paths = manifest.map((route) => route.path);

  assert.ok(!paths.some((path) => path.includes('header-id')));
  assert.ok(!paths.some((path) => path.includes('footer-id')));
});
