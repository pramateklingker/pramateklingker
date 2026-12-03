import { test } from 'node:test';
import assert from 'node:assert/strict';

import type { ContentDocument } from '../src/lib/content/types.ts';
import { findTranslation, getAlternates } from '../src/lib/content/translations.ts';

function doc(
  kind: ContentDocument['kind'],
  id: number,
  locale: 'id' | 'en',
  slug: string,
  data: Record<string, unknown> = {},
): ContentDocument {
  return { kind, filePath: `${kind}/${slug}-${locale}.md`, data: { id, locale, slug, ...data }, body: '' };
}

const pageId = doc('page', 20, 'id', 'about-us', { translationPageId: 21 });
const pageEn = doc('page', 21, 'en', 'about-us', { translationPageId: 20 });

test('reciprocal page pair returns alternates for both documents', () => {
  const all = [pageId, pageEn];

  assert.deepEqual(getAlternates(pageId, all), [
    { locale: 'id', path: '/about-us' },
    { locale: 'en', path: '/en/about-us' },
  ]);
  assert.deepEqual(getAlternates(pageEn, all), [
    { locale: 'en', path: '/en/about-us' },
    { locale: 'id', path: '/about-us' },
  ]);
  assert.equal(findTranslation(pageId, all), pageEn);
  assert.equal(findTranslation(pageEn, all), pageId);
});

test('one-way translation link returns no alternates', () => {
  const oneWay = doc('page', 22, 'id', 'certificate', { translationPageId: 23 });
  const target = doc('page', 23, 'en', 'certificate');

  assert.deepEqual(getAlternates(oneWay, [oneWay, target]), []);
  assert.equal(findTranslation(oneWay, [oneWay, target]), undefined);
});

test('document with no translation field returns no alternates', () => {
  assert.deepEqual(getAlternates(pageId, [pageId]), []);
});

test('homepage, service, article, and category pairs use their own fields', () => {
  const pairs: ContentDocument[][] = [
    [
      doc('homepage', 1, 'id', 'home', { translationHomepageId: 2 }),
      doc('homepage', 2, 'en', 'home', { translationHomepageId: 1 }),
    ],
    [
      doc('service', 100, 'id', 'konsultasi-perizinan-lingkungan', { translationServiceId: 101 }),
      doc('service', 101, 'en', 'environmental-consulting-licensing', { translationServiceId: 100 }),
    ],
    [
      doc('article', 300, 'id', 'parameter-lingkungan', { translationArticleId: 301 }),
      doc('article', 301, 'en', 'environmental-parameters', { translationArticleId: 300 }),
    ],
    [
      doc('category', 200, 'id', 'panduan', { translationCategoryId: 201 }),
      doc('category', 201, 'en', 'guides', { translationCategoryId: 200 }),
    ],
  ];

  for (const [first, second] of pairs) {
    assert.ok(first);
    assert.ok(second);
    assert.equal(getAlternates(first, [first, second]).length, 2);
    assert.equal(getAlternates(second, [first, second]).length, 2);
  }
});

test('findTranslation never matches a document in a different collection', () => {
  const page = doc('page', 24, 'id', 'contact-us', { translationPageId: 301 });
  const article = doc('article', 301, 'en', 'environmental-parameters', { translationArticleId: 24 });

  assert.equal(findTranslation(page, [page, article]), undefined);
});
