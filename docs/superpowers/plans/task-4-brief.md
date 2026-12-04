docs/superpowers/plans/task-4-brief.md
plit the renderer into block components

This is one atomic change because the repo requires schema, renderer, and tests to land together.

**Files:**
- `src/lib/blocks/registry.ts`
- `src/components/blocks/BlockRenderer.astro`
- `src/components/blocks/HeroBlock.astro` (new)
- `src/components/blocks/ServiceListBlock.astro` (new)
- `src/components/blocks/CtaBlock.astro` (new)
- `src/components/blocks/RichTextBlock.astro` (new)
- `src/components/blocks/ContactPanelBlock.astro` (new)
- `src/components/blocks/ContentSectionBlock.astro` (new)
- `src/components/blocks/FaqBlock.astro` (new)
- `src/components/blocks/HowtoBlock.astro` (new)
- `tests/blocks.test.ts`
- `tests/content-schemas.test.ts`
- `tests/block-presentation.test.ts`
- `tests/color-system.test.ts`

### Step 1 — Update `tests/blocks.test.ts`

Replace the registry and renderer assertions with the expanded contract. Keep the existing hero, CTA-target, and unknown-block tests; update them where noted.

```ts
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
  assert.deepEqual([...BLOCK_NAMES], expectedBlockNames);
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
```

Keep the existing tests:
- `hero accepts documented props and rejects unknown props`
- `service-list requires at least one valid service ID`
- `decorative and CTA blocks reject unsupported Schema.org pairing`
- `unknown block and unknown props are rejected`
- `hero schema accepts optional eyebrow`

Also update the media test so it reads the split hero component instead of the dispatcher:

```ts
const heroBlock = readFileSync(new URL('../src/components/blocks/HeroBlock.astro', import.meta.url), 'utf8');

test('homepage hero does not present a placeholder logo as final media', () => {
  assert.doesNotMatch(homepageId, /placeholder-logo\.svg/);
  assert.doesNotMatch(homepageEn, /placeholder-logo\.svg/);
  assert.ok(heroBlock.includes('hero__visual-panel'), 'hero decorative composition must exist');
  assert.ok(globalStyles.includes('color-mix(in srgb, var(--color-brand-primary)'), 'hero accents must derive from semantic brand tokens');
});
```

### Step 2 — Update `tests/content-schemas.test.ts`

Add:

```ts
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
```

### Step 3 — Add `tests/block-components.test.ts`

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

import { BLOCK_NAMES, blockRegistry } from '../src/lib/blocks/registry.ts';

const blocksDir = new URL('../src/components/blocks/', import.meta.url);
const readBlock = (renderer: string) => readFileSync(new URL(`${renderer}.astro`, blocksDir), 'utf8');

test('every registry renderer exists as its own Astro component', () => {
  for (const name of BLOCK_NAMES) {
    const entry = blockRegistry[name];
    const path = new URL(`${entry.renderer}.astro`, blocksDir);
    assert.ok(existsSync(path), `missing component ${entry.renderer}.astro for ${name}`);
  }
});

test('every block component uses the shared band wrapper', () => {
  for (const name of BLOCK_NAMES) {
    const source = readBlock(blockRegistry[name].renderer);
    assert.match(source, /block-section/, `${name} must use .block-section`);
    assert.match(source, /block-section--/, `${name} must apply a surface modifier`);
  }
});

test('only the homepage hero emits an H1', () => {
  for (const name of BLOCK_NAMES) {
    const source = readBlock(blockRegistry[name].renderer);
    if (name === 'hero') {
      assert.match(source, /<h1/);
    } else {
      assert.doesNotMatch(source, /<h1\b/, `${name} must not emit an H1`);
    }
  }
});

test('headless blocks avoid unlabeled section landmarks', () => {
  for (const name of BLOCK_NAMES) {
    const source = readBlock(blockRegistry[name].renderer);
    if (name === 'rich-text') {
      assert.doesNotMatch(source, /<section\b/, 'rich-text has no guaranteed heading and must use a div');
      continue;
    }
    assert.match(source, /aria-labelledby=/, `${name} must label its section`);
  }
});

test('faq and howto use native, JavaScript-free structures', () => {
  assert.match(readBlock('FaqBlock'), /<details/);
  assert.match(readBlock('FaqBlock'), /<summary/);
  assert.match(readBlock('HowtoBlock'), /<ol/);
  assert.doesNotMatch(readBlock('FaqBlock'), /<script/);
  assert.doesNotMatch(readBlock('HowtoBlock'), /<script/);
});

test('content-section renders every item without slicing', () => {
  const source = readBlock('ContentSectionBlock');
  assert.doesNotMatch(source, /\.slice\(/);
  assert.match(source, /block\.items/);
});
```

### Step 4 — Rewrite `src/lib/blocks/registry.ts`

Full replacement:

```ts
import { z } from 'astro/zod';
import { imageSchema, positiveIntSchema, schemaObjectSchema } from '../validation/common';

export const BLOCK_NAMES = [
  'hero',
  'service-list',
  'cta',
  'rich-text',
  'contact-panel',
  'content-section',
  'faq',
  'howto',
] as const;

export type BlockName = (typeof BLOCK_NAMES)[number];

export const SURFACE_NAMES = ['canvas', 'surface', 'soft', 'brand', 'deep', 'accent'] as const;
export type SurfaceName = (typeof SURFACE_NAMES)[number];
export const surfaceSchema = z.enum(SURFACE_NAMES);

const idField = positiveIntSchema;
const schemaField = schemaObjectSchema.optional();

const heroSchema = z.object({
  id: idField,
  component: z.literal('hero'),
  schema: schemaField,
  title: z.string().trim().min(1),
  eyebrow: z.string().trim().min(1).optional(),
  description: z.string().trim().min(1).optional(),
  image: imageSchema.optional(),
}).strict();

const serviceListSchema = z.object({
  id: idField,
  component: z.literal('service-list'),
  schema: schemaField,
  surface: surfaceSchema.optional(),
  eyebrow: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1),
  serviceIds: z.array(positiveIntSchema).min(1),
}).strict();

const ctaSchema = z.object({
  id: idField,
  component: z.literal('cta'),
  schema: schemaField,
  variant: z.enum(['primary', 'secondary', 'ghost']).optional(),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  action: z.object({
    label: z.string().trim().min(1),
    pageId: positiveIntSchema.optional(),
    url: z.string().trim().min(1).optional(),
  }).strict().optional(),
}).strict();

const richTextSchema = z.object({
  id: idField,
  component: z.literal('rich-text'),
  schema: schemaField,
  surface: surfaceSchema.optional(),
  content: z.string().trim().min(1),
}).strict();

const contactPanelSchema = z.object({
  id: idField,
  component: z.literal('contact-panel'),
  schema: schemaField,
  surface: surfaceSchema.optional(),
  title: z.string().trim().min(1),
  channels: z.array(z.object({
    label: z.string().trim().min(1),
    value: z.string().trim().min(1),
    href: z.string().trim().min(1).optional(),
  }).strict()).optional(),
}).strict();

const contentSectionLayoutSchema = z.enum([
  'numbered-grid',
  'editorial',
  'bento',
  'highlight',
  'feature-list',
  'comparison',
]);

const contentSectionItemSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
}).strict();

const contentSectionSchema = z.object({
  id: idField,
  component: z.literal('content-section'),
  schema: schemaField,
  layout: contentSectionLayoutSchema.optional(),
  surface: surfaceSchema.optional(),
  eyebrow: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  items: z.array(contentSectionItemSchema).min(1).optional(),
  note: z.string().trim().min(1).optional(),
}).strict();

const faqSchema = z.object({
  id: idField,
  component: z.literal('faq'),
  schema: schemaField,
  surface: surfaceSchema.optional(),
  title: z.string().trim().min(1).optional(),
  description: z.string().trim().min(1).optional(),
  items: z.array(z.object({
    question: z.string().trim().min(1),
    answer: z.string().trim().min(1),
  }).strict()).min(1),
}).strict();

const howtoSchema = z.object({
  id: idField,
  component: z.literal('howto'),
  schema: schemaField,
  layout: z.enum(['steps', 'timeline', 'compact']).optional(),
  surface: surfaceSchema.optional(),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  steps: z.array(z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1).optional(),
    image: imageSchema.optional(),
  }).strict()).min(2),
  note: z.string().trim().min(1).optional(),
}).strict();

export type HeroBlockData = z.infer<typeof heroSchema>;
export type ServiceListBlockData = z.infer<typeof serviceListSchema>;
export type CtaBlockData = z.infer<typeof ctaSchema>;
export type RichTextBlockData = z.infer<typeof richTextSchema>;
export type ContactPanelBlockData = z.infer<typeof contactPanelSchema>;
export type ContentSectionBlockData = z.infer<typeof contentSectionSchema>;
export type FaqBlockData = z.infer<typeof faqSchema>;
export type HowtoBlockData = z.infer<typeof howtoSchema>;

export const blockRegistry: Record<BlockName, {
  schema: z.ZodTypeAny;
  allowedSchemaTypes: string[];
  renderer: string;
}> = {
  hero: { schema: heroSchema, allowedSchemaTypes: [], renderer: 'HeroBlock' },
  'service-list': { schema: serviceListSchema, allowedSchemaTypes: [], renderer: 'ServiceListBlock' },
  cta: { schema: ctaSchema, allowedSchemaTypes: [], renderer: 'CtaBlock' },
  'rich-text': { schema: richTextSchema, allowedSchemaTypes: [], renderer: 'RichTextBlock' },
  'contact-panel': { schema: contactPanelSchema, allowedSchemaTypes: [], renderer: 'ContactPanelBlock' },
  'content-section': { schema: contentSectionSchema, allowedSchemaTypes: [], renderer: 'ContentSectionBlock' },
  faq: { schema: faqSchema, allowedSchemaTypes: [], renderer: 'FaqBlock' },
  howto: { schema: howtoSchema, allowedSchemaTypes: [], renderer: 'HowtoBlock' },
};

export const blockSchema = z.discriminatedUnion('component', [
  heroSchema,
  serviceListSchema,
  ctaSchema,
  richTextSchema,
  contactPanelSchema,
  contentSectionSchema,
  faqSchema,
  howtoSchema,
]).superRefine((block, ctx) => {
  if (block.component === 'cta' && block.action) {
    const hasPageId = block.action.pageId !== undefined;
    const hasUrl = block.action.url !== undefined;
    if (hasPageId === hasUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['action'],
        message: 'CTA action harus memiliki tepat satu target: pageId atau url.',
      });
    }
  }

  if (block.component === 'content-section') {
    if (!block.description && !block.items) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['description'],
        message: 'content-section memerlukan description atau items.',
      });
    }
    if (block.layout === 'comparison' && (!block.items || block.items.length < 2)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['items'],
        message: 'layout comparison memerlukan minimal 2 item.',
      });
    }
  }

  if (block.schema) {
    const allowed = blockRegistry[block.component as BlockName].allowedSchemaTypes;
    if (!allowed.includes(block.schema.type)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['schema', 'type'],
        message: `Schema.org type "${block.schema.type}" tidak diizinkan untuk block "${block.component}".`,
      });
    }
  }
});
```

> **Important:** do not attach `.superRefine()` to `contentSectionSchema`. Zod discriminated unions require plain `ZodObject` members; cross-field checks belong in the top-level `blockSchema.superRefine`.

### Step 5 — Create the block components

**`src/components/blocks/HeroBlock.astro`**

```astro
