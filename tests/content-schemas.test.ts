import { test } from 'node:test';
import assert from 'node:assert/strict';

import { articleSchema, homepageSchema, menuSchema, pageSchema, serviceSchema } from '../src/lib/validation/content-schemas.ts';
import { blockSchema } from '../src/lib/blocks/registry.ts';
import { menuItemSchema } from '../src/lib/validation/common.ts';

const richTextBlock = {
  id: 1,
  component: 'rich-text',
  content: 'Ringkasan prototipe yang belum disetujui.',
};

const validArticle = {
  id: 300,
  slug: 'parameter-lingkungan',
  title: 'Parameter Lingkungan',
  description: 'Ringkasan parameter lingkungan untuk prototipe.',
  intro: 'Pengantar singkat.',
  schema: { type: 'Article' },
  seo: { title: 'Parameter Lingkungan', description: 'Ringkasan parameter lingkungan.' },
  featuredImage: { src: '/images/placeholder-article.svg', alt: 'Ilustrasi abstrak' },
  publishedDate: '2026-12-03T00:00:00Z',
  updatedDate: '2026-12-03T00:00:00Z',
  blocks: [richTextBlock],
  locale: 'id',
  categoryIds: [200],
  translationArticleId: 301,
};

test('valid article parses without throwing', () => {
  assert.doesNotThrow(() => articleSchema.parse(validArticle));
});

test('article without blocks throws', () => {
  const { blocks: _blocks, ...withoutBlocks } = validArticle;
  assert.throws(() => articleSchema.parse(withoutBlocks));
});

test('unknown top-level field throws', () => {
  assert.throws(() => articleSchema.parse({ ...validArticle, foo: 'bar' }));
});

test('unknown locale throws', () => {
  assert.throws(() => articleSchema.parse({ ...validArticle, locale: 'fr' }));
});

test('unknown block component throws', () => {
  assert.throws(() => articleSchema.parse({ ...validArticle, blocks: [{ id: 1, component: 'unknown' }] }));
});

test('service-list block accepts the active project extension props', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 2, component: 'service-list', title: 'Layanan', serviceIds: [100, 102],
  }));
});

test('legacy service-grid identifier is rejected', () => {
  assert.throws(() => blockSchema.parse({
    id: 2, component: 'service-grid', title: 'Layanan', serviceIds: [100],
  }));
});

test('CTA action must have exactly one target', () => {
  assert.throws(() => blockSchema.parse({
    id: 3, component: 'cta', title: 'Hubungi kami',
    action: { label: 'Kontak', pageId: 24, url: 'https://example.com' },
  }));
  assert.throws(() => blockSchema.parse({
    id: 3, component: 'cta', title: 'Hubungi kami',
    action: { label: 'Kontak' },
  }));
});

test('active document schemas restrict page-level Schema.org types', () => {
  const base = {
    id: 1, slug: 'home', title: 'Beranda', description: 'Ringkasan',
    seo: { title: 'Beranda', description: 'Ringkasan' }, blocks: [richTextBlock],
    updatedDate: '2026-12-03T00:00:00Z', locale: 'id',
  };
  assert.doesNotThrow(() => homepageSchema.parse({ ...base, schema: { type: 'WebPage' } }));
  assert.throws(() => homepageSchema.parse({ ...base, schema: { type: 'DefinedTerm' } }));
  assert.doesNotThrow(() => pageSchema.parse({ ...base, intro: 'Pengantar', schema: { type: 'AboutPage' } }));
  assert.throws(() => pageSchema.parse({ ...base, intro: 'Pengantar', schema: { type: 'DefinedTerm' } }));
  assert.doesNotThrow(() => serviceSchema.parse({ ...base, intro: 'Pengantar', schema: { type: 'Service' } }));
  assert.throws(() => serviceSchema.parse({ ...base, intro: 'Pengantar', schema: { type: 'WebPage' } }));
  assert.doesNotThrow(() => menuSchema.parse({
    id: 2, slug: 'main-navigation', title: 'Menu', schema: { type: 'SiteNavigationElement' },
    location: 'header', items: [{ label: 'Beranda', pageId: 1 }],
    updatedDate: '2026-12-03T00:00:00Z', locale: 'id',
  }));
});

test('menu item with both pageId and url throws', () => {
  assert.throws(() => menuItemSchema.parse({ label: 'Beranda', pageId: 1, url: 'https://example.com' }));
});

test('menu item with neither pageId nor url throws', () => {
  assert.throws(() => menuItemSchema.parse({ label: 'Beranda' }));
});

test('menu item nested deeper than three levels throws', () => {
  assert.throws(() => menuItemSchema.parse({
    label: 'Layanan Kami', pageId: 1,
    children: [{
      label: 'Level 2', pageId: 2,
      children: [{
        label: 'Level 3', pageId: 3,
        children: [{ label: 'Level 4', pageId: 4 }],
      }],
    }],
  }));
});

test('ISO timestamp without Z throws', () => {
  assert.throws(() => articleSchema.parse({ ...validArticle, updatedDate: '2026-12-03T00:00:00' }));
});

test('service accepts the structured editorial blocks', () => {
  const base = {
    id: 100,
    slug: 'contoh-layanan',
    title: 'Contoh Layanan',
    description: 'Ringkasan.',
    intro: 'Pengantar.',
    schema: { type: 'Service' },
    seo: { title: 'Contoh Layanan', description: 'Ringkasan.' },
    updatedDate: '2026-12-04T00:00:00Z',
    locale: 'id',
  };
  assert.doesNotThrow(() => serviceSchema.parse({
    ...base,
    blocks: [
      { id: 1, component: 'content-section', title: 'Topik', items: [{ title: 'Satu' }, { title: 'Dua' }] },
      { id: 2, component: 'howto', title: 'Proses', steps: [{ title: 'Satu' }, { title: 'Dua' }] },
      { id: 3, component: 'faq', items: [{ question: 'Q?', answer: 'A.' }] },
    ],
  }));
});
