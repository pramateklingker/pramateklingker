import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { blockRegistry, blockSchema, BLOCK_NAMES } from '../src/lib/blocks/registry.ts';

const blockRenderer = readFileSync(new URL('../src/components/blocks/BlockRenderer.astro', import.meta.url), 'utf8');
const homepageId = readFileSync(new URL('../src/content/homepage/home-id.md', import.meta.url), 'utf8');
const homepageEn = readFileSync(new URL('../src/content/homepage/home-en.md', import.meta.url), 'utf8');
const globalStyles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

const expectedBlockNames = [
  'hero',
  'service-list',
  'cta',
  'rich-text',
  'contact-panel',
  'content-section',
  'faq',
  'howto',
];

test('registry contains only active project blocks', () => {
  assert.deepEqual([...BLOCK_NAMES].sort(), expectedBlockNames.sort());
  assert.deepEqual(Object.keys(blockRegistry).sort(), [...expectedBlockNames].sort());
});

test('every registered block has a strict schema and renderer mapping', () => {
  for (const name of BLOCK_NAMES) {
    const entry = blockRegistry[name];
    assert.ok(entry.schema, `missing schema for ${name}`);
    assert.ok(entry.renderer, `missing renderer for ${name}`);
  }
});

test('every active registry identifier has an explicit Astro component and dispatch entry', () => {
  for (const name of BLOCK_NAMES) {
    const entry = blockRegistry[name];
    assert.match(
      blockRenderer,
      new RegExp(`from\\s+'\\./${entry.renderer}\\.astro'`),
      `missing import for ${entry.renderer}`,
    );
    const key = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    assert.match(
      blockRenderer,
      new RegExp(`['"]?${key}['"]?\\s*:\\s*${entry.renderer}`),
      `missing dispatch entry for ${name}`,
    );
  }
  assert.ok(blockRenderer.includes('blockSchema.parse(block)'), 'renderer must validate block data');
  assert.doesNotMatch(blockRenderer, /block\.component ===/, 'dispatcher must use the component map');
});

test('content-section requires description or items and comparison needs two items', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 3, component: 'content-section', title: 'Topik',
    description: 'Paragraf.',
  }));
  assert.throws(() => blockSchema.parse({
    id: 3, component: 'content-section', title: 'Topik',
  }));
  assert.throws(() => blockSchema.parse({
    id: 3, component: 'content-section', title: 'Bandingkan', layout: 'comparison',
    items: [{ title: 'Satu' }],
  }));
  assert.doesNotThrow(() => blockSchema.parse({
    id: 4, component: 'content-section', title: 'Daftar',
    items: [{ title: 'Satu' }, { title: 'Dua', description: 'Keterangan.' }],
  }));
});

test('faq requires question and answer for every item', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 5, component: 'faq',
    items: [{ question: 'Pertanyaan?', answer: 'Jawaban.' }],
  }));
  assert.throws(() => blockSchema.parse({
    id: 5, component: 'faq', items: [{ question: 'Pertanyaan?' }],
  }));
  assert.throws(() => blockSchema.parse({
    id: 5, component: 'faq', items: [],
  }));
});

test('howto requires at least two steps', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 6, component: 'howto', title: 'Proses',
    steps: [{ title: 'Satu' }, { title: 'Dua', description: 'Keterangan.' }],
  }));
  assert.throws(() => blockSchema.parse({
    id: 6, component: 'howto', title: 'Proses', steps: [{ title: 'Satu' }],
  }));
});

test('surface and cta variant enums reject unknown values', () => {
  assert.throws(() => blockSchema.parse({
    id: 7, component: 'faq', surface: 'blue',
    items: [{ question: 'Q?', answer: 'A.' }],
  }));
  assert.throws(() => blockSchema.parse({
    id: 8, component: 'cta', title: 'Hubungi', variant: 'outline',
  }));
});

test('new blocks reject block-level Schema.org declarations', () => {
  for (const block of [
    { id: 9, component: 'content-section', title: 'Topik', description: 'Teks.', schema: { type: 'FAQPage' } },
    { id: 10, component: 'faq', items: [{ question: 'Q?', answer: 'A.' }], schema: { type: 'FAQPage' } },
    { id: 11, component: 'howto', title: 'Proses', steps: [{ title: 'Satu' }, { title: 'Dua' }], schema: { type: 'HowTo' } },
  ]) {
    assert.throws(() => blockSchema.parse(block));
  }
});

test('hero accepts documented props and rejects unknown props', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 1, component: 'hero', title: 'Judul', image: { src: '/hero.webp', alt: 'Foto' },
  }));
  assert.throws(() => blockSchema.parse({
    id: 1, component: 'hero', title: 'Judul', surprise: true,
  }));
});

test('service-list requires at least one valid service ID', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 2, component: 'service-list', title: 'Layanan', serviceIds: [100, 102],
  }));
  assert.throws(() => blockSchema.parse({
    id: 2, component: 'service-list', title: 'Layanan', serviceIds: [],
  }));
});

test('decorative and CTA blocks reject unsupported Schema.org pairing', () => {
  assert.throws(() => blockSchema.parse({
    id: 1, component: 'hero', title: 'Judul', schema: { type: 'FAQPage' },
  }));
  assert.throws(() => blockSchema.parse({
    id: 3, component: 'cta', title: 'Hubungi', schema: { type: 'HowTo' },
  }));
});

test('unknown block and unknown props are rejected', () => {
  assert.throws(() => blockSchema.parse({ id: 9, component: 'unknown' }));
  assert.throws(() => blockSchema.parse({
    id: 3, component: 'cta', title: 'Hubungi', unregistered: 'value',
  }));
});

test('hero schema accepts optional eyebrow', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 1, component: 'hero', eyebrow: 'Website resmi', title: 'Pramatek',
  }));
});

const heroBlock = readFileSync(new URL('../src/components/blocks/HeroBlock.astro', import.meta.url), 'utf8');

test('homepage hero does not present a placeholder logo as final media', () => {
  assert.doesNotMatch(homepageId, /placeholder-logo\.svg/);
  assert.doesNotMatch(homepageEn, /placeholder-logo\.svg/);
  assert.ok(heroBlock.includes('hero__visual-panel'), 'hero decorative composition must exist');
  assert.ok(globalStyles.includes('color-mix(in srgb, var(--color-brand-primary)'), 'hero accents must derive from semantic brand tokens');
});
