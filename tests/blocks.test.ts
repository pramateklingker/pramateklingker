import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { blockRegistry, blockSchema, BLOCK_NAMES } from '../src/lib/blocks/registry.ts';

const blockRenderer = readFileSync(new URL('../src/components/blocks/BlockRenderer.astro', import.meta.url), 'utf8');
const heroBlock = readFileSync(new URL('../src/components/blocks/HeroBlock.astro', import.meta.url), 'utf8');
const homepageId = readFileSync(new URL('../src/content/homepage/home-id.md', import.meta.url), 'utf8');
const homepageEn = readFileSync(new URL('../src/content/homepage/home-en.md', import.meta.url), 'utf8');
const globalStyles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

test('registry contains only active project blocks', () => {
  assert.deepEqual(BLOCK_NAMES, ['hero', 'service-list', 'cta', 'rich-text', 'contact-panel', 'content-section', 'case-study-grid', 'timeline', 'faq', 'howto', 'heading', 'paragraph']);
  assert.deepEqual(Object.keys(blockRegistry).sort(), [...BLOCK_NAMES].sort());
});

test('every registered block has a strict schema and renderer mapping', () => {
  for (const name of BLOCK_NAMES) {
    const entry = blockRegistry[name];
    assert.ok(entry.schema, `missing schema for ${name}`);
    assert.ok(entry.renderer, `missing renderer for ${name}`);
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

test('rich-text supports WebPageElement while decorative and CTA blocks reject schema types', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 1,
    component: 'rich-text',
    content: 'Isi yang terlihat di halaman.',
    schema: { type: 'WebPageElement' },
  }));
  assert.throws(() => blockSchema.parse({
    id: 1, component: 'rich-text', content: 'Isi', schema: { type: 'FAQPage' },
  }));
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

test('every active registry identifier has an explicit Astro renderer branch', () => {
  for (const name of BLOCK_NAMES) {
    assert.ok(
      blockRenderer.includes(`block.component === '${name}'`),
      `missing renderer branch for ${name}`,
    );
  }
  assert.ok(blockRenderer.includes('blockSchema.parse(block)'), 'renderer must validate block data before rendering');
});

test('hero schema accepts optional eyebrow for homepage art direction', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 1, component: 'hero', eyebrow: 'Website resmi', title: 'Pramatek',
  }));
});

test('homepage hero does not present a placeholder logo as final media', () => {
  assert.doesNotMatch(homepageId, /placeholder-logo\.svg/);
  assert.doesNotMatch(homepageEn, /placeholder-logo\.svg/);
  assert.ok(heroBlock.includes('hero__visual-panel'), 'hero decorative composition must exist');
  assert.ok(globalStyles.includes('color-mix(in srgb, var(--color-brand-primary)'), 'hero accents must derive from semantic brand tokens');
});

test('case-study-grid validates editorial project cards and rejects unknown item props', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 12, component: 'case-study-grid', eyebrow: 'Portofolio', title: 'Pekerjaan Terbaru',
    description: 'Dokumentasi pekerjaan kami.', items: [{
      title: 'Pemantauan kualitas air', description: 'Pengambilan dan analisis sampel air.',
      image: { src: '/images/environmental-laboratory-featured.jpg', alt: 'Laboratorium lingkungan' },
      tags: ['Laboratorium', 'Lingkungan'], outcome: 'Laporan hasil pengujian diterbitkan',
    }],
  }));
  assert.throws(() => blockSchema.parse({
    id: 12, component: 'case-study-grid', title: 'Pekerjaan', items: [{
      title: 'Proyek', description: 'Deskripsi', unverifiedMetric: '+38%',
    }],
  }));
  assert.throws(() => blockSchema.parse({
    id: 12, component: 'case-study-grid', title: 'Pekerjaan', items: [],
  }));
});

test('content-section values-split accepts an intro and principle list', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 14, component: 'content-section', title: 'Nilai Kami',
    description: 'Prinsip yang memandu setiap pekerjaan.',
    layout: 'values-split', surface: 'canvas',
    items: [
      { title: 'Integritas', description: 'Menjaga kejujuran dan objektivitas.' },
      { title: 'Kompetensi', description: 'Mengutamakan ketelitian dan mutu.' },
      { title: 'Tanggung jawab', description: 'Peduli keselamatan dan lingkungan.' },
    ],
  }));
});


test('timeline schema validates dated milestones and rejects unknown item properties', () => {
  assert.doesNotThrow(() => blockSchema.parse({
    id: 20, component: 'timeline', eyebrow: 'Perjalanan Kami', title: 'Sejarah Perusahaan',
    description: 'Tonggak perkembangan perusahaan.',
    items: [
      { date: '2019', title: 'Awal berdiri', description: 'Perusahaan mulai beroperasi.', icon: 'rocket' },
      { date: '2024', title: 'Pengembangan layanan', icon: 'award', highlight: true },
    ],
  }));
  assert.throws(() => blockSchema.parse({
    id: 20, component: 'timeline', title: 'Sejarah', items: [{ date: '2020', title: 'Milestone', inventedMetric: '99%' }],
  }));
  assert.throws(() => blockSchema.parse({
    id: 20, component: 'timeline', title: 'Sejarah', items: [],
  }));
});
