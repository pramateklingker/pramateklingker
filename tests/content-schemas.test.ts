import { test } from 'node:test';
import assert from 'node:assert/strict';

import { parseContent } from '../src/lib/validation/content-schemas.ts';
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
  assert.doesNotThrow(() => parseContent('article', validArticle));
});

test('article without blocks throws', () => {
  const { blocks: _blocks, ...withoutBlocks } = validArticle;
  assert.throws(() => parseContent('article', withoutBlocks));
});

test('unknown top-level field throws', () => {
  assert.throws(() => parseContent('article', { ...validArticle, foo: 'bar' }));
});

test('unknown locale throws', () => {
  assert.throws(() => parseContent('article', { ...validArticle, locale: 'fr' }));
});

test('unknown block component throws', () => {
  assert.throws(() =>
    parseContent('article', {
      ...validArticle,
      blocks: [{ id: 1, component: 'unknown' }],
    }),
  );
});

test('menu item with both pageId and url throws', () => {
  assert.throws(() =>
    menuItemSchema.parse({ label: 'Beranda', pageId: 1, url: 'https://example.com' }),
  );
});

test('menu item with neither pageId nor url throws', () => {
  assert.throws(() => menuItemSchema.parse({ label: 'Beranda' }));
});

test('menu item nested deeper than three levels throws', () => {
  assert.throws(() =>
    menuItemSchema.parse({
      label: 'Layanan Kami',
      pageId: 1,
      children: [
        {
          label: 'Level 2',
          pageId: 2,
          children: [
            {
              label: 'Level 3',
              pageId: 3,
              children: [{ label: 'Level 4', pageId: 4 }],
            },
          ],
        },
      ],
    }),
  );
});

test('ISO timestamp without Z throws', () => {
  assert.throws(() =>
    parseContent('article', { ...validArticle, updatedDate: '2026-12-03T00:00:00' }),
  );
});
