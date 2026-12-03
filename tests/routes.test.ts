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

  return documents;
}

const articleAndCategoryDocuments: ContentDocument[] = [
  doc('category', 200, 'id', 'panduan'),
  doc('category', 201, 'en', 'guides'),
  doc('category', 202, 'id', 'regulasi'),
  doc('category', 203, 'en', 'regulations'),
  doc('article', 300, 'id', 'parameter-lingkungan'),
  doc('article', 301, 'en', 'environmental-parameters'),
  doc('article', 302, 'id', 'dokumen-riksa-uji'),
  doc('article', 303, 'en', 'ohs-documents'),
];

test('routePathFor maps each collection and locale', () => {
  assert.equal(routePathFor('homepage', 'id', 'home'), '/');
  assert.equal(routePathFor('homepage', 'en', 'home'), '/en');
  assert.equal(routePathFor('page', 'id', 'about-us'), '/about-us');
  assert.equal(routePathFor('page', 'en', 'about-us'), '/en/about-us');
  assert.equal(routePathFor('service', 'id', 'biomonitoring'), '/services/biomonitoring');
  assert.equal(routePathFor('article', 'en', 'example'), '/en/articles/example');
  assert.equal(routePathFor('category', 'id', 'panduan'), '/articles/category/panduan');
  assert.equal(routePathFor('menu', 'id', 'header-id'), null);
});

test('buildRouteManifest returns 30 document-backed routes for the full fixture', () => {
  const manifest = buildRouteManifest([...baselineDocuments(), ...articleAndCategoryDocuments]);
  const paths = manifest.map((route) => route.path);

  assert.equal(manifest.length, 30);
  assert.equal(new Set(paths).size, 30);
  assert.equal(paths.length, paths.filter((path, index) => index === 0 || path > paths[index - 1]!).length);

  const baselineSet: Set<string> = new Set(BASELINE_ROUTES);
  assert.equal(paths.filter((path) => baselineSet.has(path)).length, 22);

  for (const extra of paths.filter((path) => !baselineSet.has(path))) {
    assert.match(extra, /^\/(en\/)?articles\/(category\/)?[a-z0-9-]+$/);
  }
});

test('buildRouteManifest excludes menus and service index routes', () => {
  const manifest = buildRouteManifest([...baselineDocuments(), ...articleAndCategoryDocuments]);
  const paths = manifest.map((route) => route.path);

  assert.ok(!paths.includes('/services'));
  assert.ok(!paths.includes('/en/services'));
  assert.ok(!paths.some((path) => path.includes('header-id')));
  assert.ok(!paths.some((path) => path.includes('footer-id')));
});

test('buildRouteManifest throws on duplicate paths', () => {
  assert.throws(() =>
    buildRouteManifest([doc('page', 20, 'id', 'about-us'), doc('page', 26, 'id', 'about-us')]),
  );
});
