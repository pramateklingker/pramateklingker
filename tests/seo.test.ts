import { test } from 'node:test';
import assert from 'node:assert/strict';

import type { ContentDocument } from '../src/lib/content/types.ts';
import type { RouteEntry } from '../src/lib/content/types.ts';
import { resolveSeo } from '../src/lib/seo/metadata.ts';
import { buildBlockJsonLd, buildJsonLd } from '../src/lib/schema/jsonld.ts';

const siteUrl = 'http://localhost:4321';

const article: ContentDocument = {
  kind: 'article',
  filePath: 'article/parameter-lingkungan-id.md',
  body: '',
  data: {
    id: 300,
    locale: 'id',
    slug: 'parameter-lingkungan',
    title: 'Parameter Lingkungan',
    description: 'Ringkasan parameter lingkungan.',
    schema: { type: 'Article' },
    seo: {},
    featuredImage: { src: '/images/placeholder-article.svg', alt: 'Ilustrasi abstrak' },
    publishedDate: '2026-12-03T00:00:00Z',
    updatedDate: '2026-12-04T00:00:00Z',
  },
};

const articleRoute: RouteEntry = {
  path: '/articles/parameter-lingkungan',
  kind: 'article',
  id: 300,
  locale: 'id',
  slug: 'parameter-lingkungan',
};

const service: ContentDocument = {
  kind: 'service',
  filePath: 'service/laboratorium-lingkungan-id.md',
  body: '',
  data: {
    id: 102,
    locale: 'id',
    slug: 'laboratorium-lingkungan',
    title: 'Laboratorium Lingkungan',
    description: 'Ringkasan layanan laboratorium.',
    schema: { type: 'Service' },
    seo: {},
  },
};

const serviceRoute: RouteEntry = {
  path: '/services/laboratorium-lingkungan',
  kind: 'service',
  id: 102,
  locale: 'id',
  slug: 'laboratorium-lingkungan',
};

const category: ContentDocument = {
  kind: 'category',
  filePath: 'category/panduan-id.md',
  body: '',
  data: {
    id: 200,
    locale: 'id',
    slug: 'panduan',
    title: 'Panduan',
    description: 'Kumpulan panduan.',
    schema: { type: 'CollectionPage' },
    seo: {},
  },
};

const categoryRoute: RouteEntry = {
  path: '/articles/category/panduan',
  kind: 'category',
  id: 200,
  locale: 'id',
  slug: 'panduan',
};

function graphNode(jsonLd: Record<string, unknown>, type: string): Record<string, unknown> {
  const graph = jsonLd['@graph'] as Array<Record<string, unknown>>;
  const node = graph.find((item) => item['@type'] === type);
  assert.ok(node, `missing JSON-LD node ${type}`);
  return node;
}

test('resolveSeo falls back to document title and description', () => {
  const result = resolveSeo(article, articleRoute, siteUrl);
  assert.equal(result.title, 'Parameter Lingkungan');
  assert.equal(result.description, 'Ringkasan parameter lingkungan.');
});

test('resolveSeo builds an absolute canonical from the route', () => {
  const result = resolveSeo(article, articleRoute, siteUrl);
  assert.equal(result.canonical, 'http://localhost:4321/articles/parameter-lingkungan');
});

test('explicit absolute seo.canonical wins and relative canonical throws', () => {
  const explicit: ContentDocument = {
    ...article,
    data: { ...article.data, seo: { canonical: 'https://pramatek.example/articles/parameter-lingkungan' } },
  };
  assert.equal(
    resolveSeo(explicit, articleRoute, siteUrl).canonical,
    'https://pramatek.example/articles/parameter-lingkungan',
  );

  const relative: ContentDocument = {
    ...article,
    data: { ...article.data, seo: { canonical: '/articles/parameter-lingkungan' } },
  };
  assert.throws(() => resolveSeo(relative, articleRoute, siteUrl));
});

test('article JSON-LD exposes article properties', () => {
  const jsonLd = buildJsonLd({ document: article, route: articleRoute, siteUrl, alternates: [] });
  const node = graphNode(jsonLd, 'Article');

  assert.equal(node['headline'], 'Parameter Lingkungan');
  assert.equal(node['datePublished'], '2026-12-03T00:00:00Z');
  assert.equal(node['dateModified'], '2026-12-04T00:00:00Z');
  assert.equal(node['image'], 'http://localhost:4321/images/placeholder-article.svg');
  assert.deepEqual(node['mainEntityOfPage'], {
    '@type': 'WebPage',
    '@id': 'http://localhost:4321/articles/parameter-lingkungan',
  });
});

test('rich-text block emits a stable WebPageElement node linked to its page', () => {
  const node = buildBlockJsonLd({
    id: 1,
    component: 'rich-text',
    schema: { type: 'WebPageElement' },
    content: 'Layanan pengujian laboratorium lingkungan.',
  }, 'https://pramatek.example/services/laboratorium-lingkungan');

  assert.deepEqual(node, {
    '@context': 'https://schema.org',
    '@type': 'WebPageElement',
    '@id': 'https://pramatek.example/services/laboratorium-lingkungan#block-1',
    isPartOf: { '@id': 'https://pramatek.example/services/laboratorium-lingkungan' },
    text: 'Layanan pengujian laboratorium lingkungan.',
  });
});

test('block JSON-LD is omitted when no approved mapping is declared', () => {
  assert.equal(buildBlockJsonLd({
    id: 1,
    component: 'hero',
    content: 'Isi',
  }, 'https://pramatek.example/services/laboratorium-lingkungan'), undefined);
});

test('service JSON-LD exposes provider name', () => {
  const jsonLd = buildJsonLd({ document: service, route: serviceRoute, siteUrl, alternates: [] });
  const node = graphNode(jsonLd, 'Service');
  const provider = node['provider'] as Record<string, unknown>;

  assert.equal(provider['name'], 'PT Pramatek Andal Analitika');
});

test('category JSON-LD is a CollectionPage', () => {
  const jsonLd = buildJsonLd({ document: category, route: categoryRoute, siteUrl, alternates: [] });
  assert.doesNotThrow(() => graphNode(jsonLd, 'CollectionPage'));
});

test('JSON-LD graph always includes Organization', () => {
  const jsonLd = buildJsonLd({ document: article, route: articleRoute, siteUrl, alternates: [] });
  assert.doesNotThrow(() => graphNode(jsonLd, 'Organization'));
});

test('JSON-LD contains no undefined property values', () => {
  const jsonLd = buildJsonLd({ document: article, route: articleRoute, siteUrl, alternates: [] });
  const serialized = JSON.stringify(jsonLd);

  assert.equal(serialized.includes('undefined'), false);

  const walk = (value: unknown): void => {
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    if (value && typeof value === 'object') {
      for (const nested of Object.values(value)) {
        assert.notEqual(nested, undefined);
        walk(nested);
      }
    }
  };
  walk(jsonLd);
});
