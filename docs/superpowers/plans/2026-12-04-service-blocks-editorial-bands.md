# Implementation Plan — Service Block Expansion & Editorial Bands

> **Spec:** [2026-12-04-service-blocks-editorial-bands-design.md](../specs/2026-12-04-service-blocks-editorial-bands-design.md)
> **Status:** Ready for execution after owner approval of this plan
> **Branch:** `main` (project instruction; do not create a new branch)
> **Baseline:** 65 tests pass, `npm run validate` 0 issues, `npm run check` 0 errors

## Goal

Ship the approved block system and Editorial Bands presentation:

- 8 active blocks: `hero`, `service-list`, `cta`, `rich-text`, `contact-panel`, `content-section`, `faq`, `howto`.
- Six role-based surfaces: `canvas`, `surface`, `soft`, `brand`, `deep`, `accent`.
- One component file per block, dispatched from `BlockRenderer.astro`.
- Two substantive service pages migrated from one `rich-text` block into structured blocks, with copy preserved.
- Twelve stub service pages restyled, still `rich-text`, no invented copy.
- Documentation updated, all quality gates green.

## Non-negotiable constraints

1. **Copy is data.** Never add, remove, or rewrite a service sentence. Only Markdown markers may be dropped when moving prose into plain-text block fields.
2. **No new company facts, claims, images, CTA copy, certifications, or services.**
3. **Block IDs stay positive integers**, unique within the document.
4. **Block-level Schema.org stays disabled** for every block (`allowedSchemaTypes: []`). Do not add JSON-LD.
5. **No new dependencies.** `marked` and `yaml` are already present.
6. **Keep public class contracts tested today:** `hero`, `service-card`, `cta-section`, `rich-text`, `contact-panel__list`, `button-link`, `section-heading`, `container--reading`.
7. **Every commit must leave the repo green.** Run `npm test` before each commit. Run `npm run check` for commits that touch `.astro` or `.ts`.
8. **TDD:** add or update the test first, watch it fail for the expected reason, then implement.

## Working agreement

- Execute tasks in order. Do not start a later task while an earlier test is red.
- Commit after each task with the message given. Do not bundle unrelated changes.
- If `astro check` complains about dynamic component props in `BlockRenderer.astro`, use the documented fallback in Task 4 step 9. Do not weaken the schema types.
- Browser QA is attempted only if a browser automation tool is available. Otherwise record the manual checklist and do not claim it passed.

---

## Task 1 — Verify baseline and protect the current tree

**Files:** none.

1. Confirm branch and clean state:

```bash
git status --short
git branch --show-current
git log --oneline -3
```

Expected: `main`, no modified product files. The spec commit `docs(spec): add service block editorial bands design` is present.

2. Run the baseline gates and save the summary:

```bash
npm test
npm run validate
npm run check
```

Expected: 65 tests pass, 0 validation issues, 0 check errors. The existing slug-uniqueness messages are warnings, not errors.

3. Commit this approved plan before touching product code:

```bash
git add docs/superpowers/plans/2026-12-04-service-blocks-editorial-bands.md
git commit -m "docs(plan): add service blocks editorial bands implementation plan"
```

4. Do not commit anything else in this task.

---

## Task 2 — Add surface tokens and the block-section foundation

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts` (new)

**Step 1 — Write the failing test.** Create `tests/block-presentation.test.ts`:

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const globalStyles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

const SURFACES = ['canvas', 'surface', 'soft', 'brand', 'deep', 'accent'] as const;

test('surface tokens are semantic, not raw palette values', () => {
  for (const token of ['--color-surface-soft', '--color-surface-accent']) {
    assert.ok(globalStyles.includes(`${token}:`), `missing ${token}`);
  }
  assert.match(
    globalStyles,
    /--color-surface-soft:\s*color-mix\(in srgb,\s*var\(--color-brand-primary\)\s+14%,\s*var\(--color-bg-surface\)\)/,
  );
  assert.match(
    globalStyles,
    /--color-surface-accent:\s*color-mix\(in srgb,\s*var\(--color-soft-coral\)\s+22%,\s*var\(--color-bg-surface\)\)/,
  );
});

test('block-section defines one base rule and one modifier per surface', () => {
  assert.ok(globalStyles.includes('.block-section {'), 'missing .block-section base rule');
  for (const surface of SURFACES) {
    assert.ok(
      globalStyles.includes(`.block-section--${surface}`),
      `missing .block-section--${surface}`,
    );
  }
  for (const variable of ['--block-bg', '--block-fg', '--block-heading', '--block-muted', '--block-border', '--block-accent', '--block-accent-fg']) {
    assert.ok(globalStyles.includes(`${variable}:`), `missing ${variable}`);
  }
});
```

**Step 2 — Run it and watch it fail.**

```bash
node --import tsx --test tests/block-presentation.test.ts
```

Expected: fails on missing `--color-surface-soft`.

**Step 3 — Add the tokens.** Inside the existing `@theme { ... }` block in `src/styles/global.css`, after `--color-bg-subtle`, add:

```css
  --color-surface-soft: color-mix(in srgb, var(--color-brand-primary) 14%, var(--color-bg-surface));
  --color-surface-accent: color-mix(in srgb, var(--color-soft-coral) 22%, var(--color-bg-surface));
```

**Step 4 — Add the block foundation.** Replace the old `.content-section { ... }` rule (the width/margin rule near `/* Homepage prototype */`) with the following new section. Keep it before `/* Reusable block foundations */` so later component rules can override where intended.

```css
/* Block system — Editorial Bands */
.block-section {
  --block-bg: var(--color-bg-surface);
  --block-fg: var(--color-text-primary);
  --block-heading: var(--color-brand-character);
  --block-muted: var(--color-text-secondary);
  --block-border: var(--color-border-default);
  --block-accent: var(--color-brand-character);
  --block-accent-fg: var(--color-text-inverse);
  padding-block: clamp(3rem, 7vw, 5rem);
  background: var(--block-bg);
  color: var(--block-fg);
}

.block-section--canvas { --block-bg: var(--color-bg-canvas); }
.block-section--surface { --block-bg: var(--color-bg-surface); }
.block-section--soft {
  --block-bg: var(--color-surface-soft);
  --block-heading: var(--color-brand-character);
}
.block-section--brand {
  --block-bg: var(--color-brand-primary);
  --block-heading: var(--color-text-primary);
  --block-accent: var(--color-text-primary);
  --block-accent-fg: var(--color-bg-surface);
}
.block-section--deep {
  --block-bg: var(--color-brand-primary-strong);
  --block-fg: var(--color-text-inverse);
  --block-heading: var(--color-text-inverse);
  --block-muted: var(--color-text-inverse);
  --block-border: color-mix(in srgb, var(--color-text-inverse) 35%, transparent);
  --block-accent: var(--color-action-on-inverse-bg);
  --block-accent-fg: var(--color-text-primary);
}
.block-section--accent { --block-bg: var(--color-surface-accent); }

.block-section :is(h2, h3) { color: var(--block-heading); }
.block-section a { color: var(--color-text-link); }
.block-section--brand a { color: var(--color-text-primary); }
.block-section--deep a { color: var(--block-fg); }

.block-section--deep :focus-visible { outline-color: var(--color-action-on-inverse-bg); }
.block-section--brand :focus-visible { outline-color: var(--color-text-primary); }

.block-heading {
  max-width: var(--layout-content-reading);
  margin-bottom: var(--space-8);
}

.block-heading h2 {
  margin: 0;
  font-size: clamp(1.75rem, 3.4vw, 2.75rem);
  line-height: var(--line-height-heading);
  letter-spacing: -0.025em;
}

.block-eyebrow {
  margin: 0 0 var(--space-3);
  color: var(--block-heading);
  font-size: var(--font-size-sm);
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.block-description {
  margin-top: var(--space-4);
  color: var(--block-muted);
  font-size: clamp(1.05rem, 1.6vw, 1.2rem);
}

.block-description p,
.block-note p {
  margin: 0;
}

.block-description p + p,
.block-note p + p {
  margin-top: var(--space-4);
}

.block-note {
  margin-top: var(--space-8);
  padding-top: var(--space-4);
  border-top: 1px solid var(--block-border);
  color: var(--block-muted);
  font-size: var(--font-size-sm);
}
```

**Step 5 — Run the test.**

```bash
node --import tsx --test tests/block-presentation.test.ts
npm test
```

Expected: new test passes, all existing tests still pass.

**Step 6 — Commit.**

```bash
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(blocks): add editorial surface tokens and block foundation"
```

---

## Task 3 — Extend SectionHeading and ButtonLink primitives

**Files:**
- `src/components/ui/SectionHeading.astro`
- `src/components/ui/ButtonLink.astro`
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions** at the end of `tests/block-presentation.test.ts`:

```ts
const sectionHeading = readFileSync(new URL('../src/components/ui/SectionHeading.astro', import.meta.url), 'utf8');
const buttonLink = readFileSync(new URL('../src/components/ui/ButtonLink.astro', import.meta.url), 'utf8');

test('SectionHeading supports a left-aligned editorial variant', () => {
  assert.match(sectionHeading, /align\?:\s*'left'\s*\|\s*'center'/);
  assert.ok(globalStyles.includes('.section-heading--left'));
});

test('ButtonLink supports a ghost variant for band CTAs', () => {
  assert.match(buttonLink, /'primary'\s*\|\s*'secondary'\s*\|\s*'ghost'/);
  assert.ok(globalStyles.includes('.button-link--ghost'));
});
```

Run and watch fail.

**Step 2 — Update `SectionHeading.astro`:**

```astro
---
interface Props {
  title: string;
  eyebrow?: string;
  description?: string;
  id?: string;
  align?: 'left' | 'center';
}
const { title, eyebrow, description, id, align = 'center' } = Astro.props as Props;
---
<header class:list={['section-heading', `section-heading--${align}`]}>
  {eyebrow && <p class="section-heading__eyebrow">{eyebrow}</p>}
  <h2 id={id}>{title}</h2>
  {description && <p class="section-heading__description">{description}</p>}
</header>
```

**Step 3 — Update `ButtonLink.astro`:**

```astro
---
interface Props {
  href: string;
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  external?: boolean;
}
const { href, label, variant = 'primary', external = false } = Astro.props as Props;
---
<a
  class:list={['button-link', `button-link--${variant}`]}
  href={href}
  target={external ? '_blank' : undefined}
  rel={external ? 'noopener noreferrer' : undefined}
>
  {label}
</a>
```

**Step 4 — Add CSS** after `.section-heading__description` and after `.button-link--secondary:hover`:

```css
.section-heading--left {
  text-align: left;
}

.section-heading--left .section-heading__description {
  margin-inline: 0;
}

.button-link--ghost {
  min-height: auto;
  padding: var(--space-2) 0;
  border: 0;
  border-bottom: 2px solid currentColor;
  border-radius: 0;
  background: transparent;
  color: inherit;
}

.button-link--ghost:hover {
  transform: none;
  border-bottom-color: var(--block-accent, var(--color-brand-primary));
}
```

**Step 5 — Run tests and commit.**

```bash
npm test
git add src/components/ui/SectionHeading.astro src/components/ui/ButtonLink.astro src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(ui): add editorial heading alignment and ghost button variant"
```

---

## Task 4 — Expand the registry and split the renderer into block components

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
---
import Container from '../ui/Container.astro';
import type { HeroBlockData } from '../../lib/blocks/registry';

interface Props { block: HeroBlockData }
const { block } = Astro.props as Props;
const headingId = `block-${block.id}-title`;
---
<section class="hero block-section block-section--canvas" aria-labelledby={headingId}>
  <Container width="wide">
    <div class="hero__inner">
      <div class="hero__content">
        {block.eyebrow && <p class="hero__eyebrow">{block.eyebrow}</p>}
        <h1 id={headingId}>{block.title}</h1>
        {block.description && <p class="hero__description">{block.description}</p>}
      </div>
      <div class="hero__visual" aria-hidden={block.image ? undefined : 'true'}>
        <div class="hero__visual-orbit"></div>
        <div class="hero__visual-panel"></div>
        <span class="hero__visual-dot"></span>
        {block.image && (
          <img
            src={block.image.src}
            alt={block.image.alt}
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
        )}
      </div>
    </div>
  </Container>
</section>
```

**`src/components/blocks/ServiceListBlock.astro`**

```astro
---
import Container from '../ui/Container.astro';
import SectionHeading from '../ui/SectionHeading.astro';
import ServiceCard from '../ui/ServiceCard.astro';
import type { ServiceListBlockData } from '../../lib/blocks/registry';

interface Props {
  block: ServiceListBlockData;
  services: Array<{ data: Record<string, any> }>;
  locale: 'id' | 'en';
}
const { block, services, locale } = Astro.props as Props;
const surface = block.surface ?? 'canvas';
const localePrefix = locale === 'en' ? '/en' : '';
const headingId = `block-${block.id}-title`;
const serviceById = new Map(services.map((entry) => [Number(entry.data.id), entry]));

function getService(serviceId: number) {
  const service = serviceById.get(serviceId);
  if (!service) throw new Error(`Service-list block references unknown service ID ${serviceId}.`);
  return service;
}
---
<section class:list={['block-section', `block-section--${surface}`, 'service-list-block']} aria-labelledby={headingId}>
  <Container width="wide">
    <SectionHeading id={headingId} title={block.title} eyebrow={block.eyebrow} align="left" />
    <div class="service-grid">
      {block.serviceIds.map((serviceId) => {
        const service = getService(serviceId);
        return (
          <ServiceCard
            title={service.data.title}
            description={service.data.description}
            href={`${localePrefix}/services/${service.data.slug}`}
            actionLabel={locale === 'en' ? 'Learn more' : 'Selengkapnya'}
          />
        );
      })}
    </div>
  </Container>
</section>
```

**`src/components/blocks/CtaBlock.astro`**

```astro
---
import Container from '../ui/Container.astro';
import SectionHeading from '../ui/SectionHeading.astro';
import ButtonLink from '../ui/ButtonLink.astro';
import type { CtaBlockData } from '../../lib/blocks/registry';

interface Props {
  block: CtaBlockData;
  pages: Array<{ data: Record<string, any> }>;
  locale: 'id' | 'en';
}
const { block, pages, locale } = Astro.props as Props;
const variant = block.variant ?? 'primary';
const surface = { primary: 'deep', secondary: 'brand', ghost: 'canvas' }[variant];
const localePrefix = locale === 'en' ? '/en' : '';
const headingId = `block-${block.id}-title`;
const pageById = new Map(pages.map((entry) => [Number(entry.data.id), entry]));

function getPageUrl(pageId: number): string {
  const page = pageById.get(pageId);
  if (!page) throw new Error(`CTA block references unknown page ID ${pageId}.`);
  return `${localePrefix}/${page.data.slug}`;
}
---
<section
  class:list={['block-section', `block-section--${surface}`, 'cta-section', `cta-section--${variant}`]}
  aria-labelledby={headingId}
>
  <Container width="reading">
    <div class="cta-section__inner">
      <SectionHeading id={headingId} title={block.title} description={block.description} />
      {block.action && (
        <ButtonLink
          href={block.action.url || getPageUrl(block.action.pageId as number)}
          label={block.action.label}
          variant={variant === 'ghost' ? 'ghost' : 'primary'}
          external={Boolean(block.action.url?.startsWith('http'))}
        />
      )}
    </div>
  </Container>
</section>
```

**`src/components/blocks/RichTextBlock.astro`**

```astro
---
import { marked } from 'marked';
import Container from '../ui/Container.astro';
import type { RichTextBlockData } from '../../lib/blocks/registry';

interface Props { block: RichTextBlockData }
const { block } = Astro.props as Props;
const surface = block.surface ?? 'surface';
const html = marked.parse(block.content, { async: false }) as string;
---
<div class:list={['block-section', `block-section--${surface}`, 'rich-text-block']}>
  <Container width="reading">
    <div class="rich-text" set:html={html} />
  </Container>
</div>
```

**`src/components/blocks/ContactPanelBlock.astro`**

```astro
---
import Container from '../ui/Container.astro';
import SectionHeading from '../ui/SectionHeading.astro';
import type { ContactPanelBlockData } from '../../lib/blocks/registry';

interface Props { block: ContactPanelBlockData }
const { block } = Astro.props as Props;
const surface = block.surface ?? 'canvas';
const headingId = `block-${block.id}-title`;
---
<section class:list={['block-section', `block-section--${surface}`, 'contact-panel']} aria-labelledby={headingId}>
  <Container width="wide">
    <SectionHeading id={headingId} title={block.title} align="left" />
    <ul class="contact-panel__list">
      {(block.channels || []).map((channel) => (
        <li>
          <strong>{channel.label}</strong>
          {channel.href
            ? <a href={channel.href}>{channel.value}</a>
            : <span>{channel.value}</span>}
        </li>
      ))}
    </ul>
  </Container>
</section>
```

**`src/components/blocks/ContentSectionBlock.astro`**

```astro
---
import Container from '../ui/Container.astro';
import type { ContentSectionBlockData } from '../../lib/blocks/registry';

interface Props { block: ContentSectionBlockData }
const { block } = Astro.props as Props;
const surface = block.surface ?? 'surface';
const layout = block.layout ?? (block.items?.length ? 'numbered-grid' : 'editorial');
const items = block.items ?? [];
const headingId = `block-${block.id}-title`;
const widths = {
  'numbered-grid': 'wide',
  editorial: 'reading',
  bento: 'wide',
  highlight: 'reading',
  'feature-list': 'reading',
  comparison: 'wide',
} as const;
const paragraphs = (text: string) =>
  text.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
---
<section
  class:list={['block-section', `block-section--${surface}`, 'content-section-block', `content-section-block--${layout}`]}
  aria-labelledby={headingId}
>
  <Container width={widths[layout]}>
    <header class="block-heading">
      {block.eyebrow && <p class="block-eyebrow">{block.eyebrow}</p>}
      <h2 id={headingId}>{block.title}</h2>
      {block.description && (
        <div class="block-description">
          {paragraphs(block.description).map((paragraph) => <p>{paragraph}</p>)}
        </div>
      )}
    </header>

    {layout === 'numbered-grid' && items.length > 0 && (
      <ol class="content-items content-items--numbered">
        {items.map((item, index) => (
          <li class="content-item">
            <span class="content-item__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
          </li>
        ))}
      </ol>
    )}

    {layout === 'editorial' && items.length > 0 && (
      <ol class="content-items content-items--editorial">
        {items.map((item, index) => (
          <li class="content-item">
            <span class="content-item__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{item.title}</h3>
              {item.description && <p>{item.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    )}

    {layout === 'bento' && items.length > 0 && (
      <ul class="content-items content-items--bento">
        {items.map((item) => (
          <li class="content-item">
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
          </li>
        ))}
      </ul>
    )}

    {layout === 'highlight' && items.length > 0 && (
      <ul class="content-items content-items--highlight">
        {items.map((item) => (
          <li class="content-item">
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
          </li>
        ))}
      </ul>
    )}

    {layout === 'feature-list' && items.length > 0 && (
      <ul class="content-items content-items--feature">
        {items.map((item) => (
          <li class="content-item">
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
          </li>
        ))}
      </ul>
    )}

    {layout === 'comparison' && items.length > 0 && (
      <div class="content-items content-items--comparison">
        {items.map((item) => (
          <article class="content-item">
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
          </article>
        ))}
      </div>
    )}

    {block.note && (
      <div class="block-note">
        {paragraphs(block.note).map((paragraph) => <p>{paragraph}</p>)}
      </div>
    )}
  </Container>
</section>
```

**`src/components/blocks/FaqBlock.astro`**

```astro
---
import Container from '../ui/Container.astro';
import type { FaqBlockData } from '../../lib/blocks/registry';

interface Props {
  block: FaqBlockData;
  locale: 'id' | 'en';
}
const { block, locale } = Astro.props as Props;
const surface = block.surface ?? 'soft';
const headingId = `block-${block.id}-title`;
const title = block.title ?? (locale === 'en' ? 'Frequently asked questions' : 'Pertanyaan yang sering diajukan');
const paragraphs = (text: string) =>
  text.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
---
<section class:list={['block-section', `block-section--${surface}`, 'faq-block']} aria-labelledby={headingId}>
  <Container width="reading">
    <header class="block-heading">
      <h2 id={headingId}>{title}</h2>
      {block.description && (
        <div class="block-description">
          {paragraphs(block.description).map((paragraph) => <p>{paragraph}</p>)}
        </div>
      )}
    </header>
    <div class="faq-list">
      {block.items.map((item) => (
        <details class="faq-item">
          <summary>
            <h3>{item.question}</h3>
            <span class="faq-item__indicator" aria-hidden="true"></span>
          </summary>
          <div class="faq-item__answer">
            {paragraphs(item.answer).map((paragraph) => <p>{paragraph}</p>)}
          </div>
        </details>
      ))}
    </div>
  </Container>
</section>
```

**`src/components/blocks/HowtoBlock.astro`**

```astro
---
import Container from '../ui/Container.astro';
import type { HowtoBlockData } from '../../lib/blocks/registry';

interface Props { block: HowtoBlockData }
const { block } = Astro.props as Props;
const surface = block.surface ?? 'surface';
const layout = block.layout ?? 'steps';
const headingId = `block-${block.id}-title`;
const paragraphs = (text: string) =>
  text.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
---
<section
  class:list={['block-section', `block-section--${surface}`, 'howto-block', `howto-block--${layout}`]}
  aria-labelledby={headingId}
>
  <Container width="reading">
    <header class="block-heading">
      <h2 id={headingId}>{block.title}</h2>
      {block.description && (
        <div class="block-description">
          {paragraphs(block.description).map((paragraph) => <p>{paragraph}</p>)}
        </div>
      )}
    </header>
    <ol class="howto-steps">
      {block.steps.map((step, index) => (
        <li class="howto-step">
          <span class="howto-step__number" aria-hidden="true">{index + 1}</span>
          <div class="howto-step__body">
            <h3>{step.title}</h3>
            {step.description && (
              <div class="howto-step__description">
                {paragraphs(step.description).map((paragraph) => <p>{paragraph}</p>)}
              </div>
            )}
            {step.image && <img src={step.image.src} alt={step.image.alt} loading="lazy" decoding="async" />}
          </div>
        </li>
      ))}
    </ol>
    {block.note && (
      <div class="block-note">
        {paragraphs(block.note).map((paragraph) => <p>{paragraph}</p>)}
      </div>
    )}
  </Container>
</section>
```

### Step 6 — Rewrite `src/components/blocks/BlockRenderer.astro`

```astro
---
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { blockSchema, type BlockName } from '../../lib/blocks/registry';
import HeroBlock from './HeroBlock.astro';
import ServiceListBlock from './ServiceListBlock.astro';
import CtaBlock from './CtaBlock.astro';
import RichTextBlock from './RichTextBlock.astro';
import ContactPanelBlock from './ContactPanelBlock.astro';
import ContentSectionBlock from './ContentSectionBlock.astro';
import FaqBlock from './FaqBlock.astro';
import HowtoBlock from './HowtoBlock.astro';

interface Props {
  blocks: unknown[];
  services: Array<{ data: Record<string, any> }>;
  pages: Array<{ data: Record<string, any> }>;
  locale: 'id' | 'en';
}

const { blocks = [], services = [], pages = [], locale } = Astro.props as Props;
const parsedBlocks = blocks.map((block) => blockSchema.parse(block));

const blockComponents: Record<BlockName, AstroComponentFactory> = {
  hero: HeroBlock,
  'service-list': ServiceListBlock,
  cta: CtaBlock,
  'rich-text': RichTextBlock,
  'contact-panel': ContactPanelBlock,
  'content-section': ContentSectionBlock,
  faq: FaqBlock,
  howto: HowtoBlock,
};
---

{parsedBlocks.map((block) => {
  const Component = blockComponents[block.component];
  return <Component block={block} services={services} pages={pages} locale={locale} />;
})}
```

### Step 7 — Update `tests/color-system.test.ts`

1. Add the new component files to `renderedShell`:

```ts
const blockHero = readFileSync(new URL('../src/components/blocks/HeroBlock.astro', import.meta.url), 'utf8');
const blockServiceList = readFileSync(new URL('../src/components/blocks/ServiceListBlock.astro', import.meta.url), 'utf8');
const blockCta = readFileSync(new URL('../src/components/blocks/CtaBlock.astro', import.meta.url), 'utf8');
const blockRichText = readFileSync(new URL('../src/components/blocks/RichTextBlock.astro', import.meta.url), 'utf8');
const blockContactPanel = readFileSync(new URL('../src/components/blocks/ContactPanelBlock.astro', import.meta.url), 'utf8');
const blockContentSection = readFileSync(new URL('../src/components/blocks/ContentSectionBlock.astro', import.meta.url), 'utf8');
const blockFaq = readFileSync(new URL('../src/components/blocks/FaqBlock.astro', import.meta.url), 'utf8');
const blockHowto = readFileSync(new URL('../src/components/blocks/HowtoBlock.astro', import.meta.url), 'utf8');

const renderedShell = [
  homepage, siteLayout, siteHeader, siteFooter, blockRenderer,
  blockHero, blockServiceList, blockCta, blockRichText, blockContactPanel,
  blockContentSection, blockFaq, blockHowto,
  serviceCard, buttonLink, sectionHeading, container, breadcrumb, menuItem,
].join('\n');
```

2. Replace the exact-class loop with a token-aware check so multiple classes still pass:

```ts
  for (const className of [
    'site-header',
    'site-nav',
    'hero',
    'service-card',
    'cta-section',
    'site-footer',
    'skip-link',
  ]) {
    const escaped = className.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    assert.match(
      renderedShell,
      new RegExp(`(?:class="[^"]*\\b${escaped}\\b|['"\`]${escaped}['"\`])`),
      `rendered shell is missing ${className}`,
    );
    assert.ok(globalStyles.includes(`.${className}`), `styles are missing .${className}`);
  }
```

3. Add the new contrast pairs to the existing pairs array:

```ts
    ['--color-text-primary', '--color-surface-soft', 4.5],
    ['--color-text-primary', '--color-surface-accent', 4.5],
    ['--color-text-link', '--color-surface-soft', 4.5],
    ['--color-text-link', '--color-surface-accent', 4.5],
    ['--color-text-inverse', '--color-brand-character', 4.5],
    ['--color-text-primary', '--color-action-on-inverse-bg', 4.5],
    ['--color-text-inverse', '--color-brand-primary-strong', 4.5],
```

The `--color-text-inverse` on `--color-brand-primary-strong` pair already exists; keep one copy only.

4. Add action-on-inverse focus contrast next to the existing focus test:

```ts
  const deepFocusRatio = contrastRatio('--color-action-on-inverse-bg', '--color-brand-primary-strong');
  assert.ok(deepFocusRatio >= 3, `deep surface focus indicator is only ${deepFocusRatio.toFixed(2)}:1`);
```

### Step 8 — Run the full suite.

```bash
npm test
npm run validate
npm run check
```

Expected: all tests pass, validation 0 issues, check 0 errors. If `astro check` rejects dynamic component props, apply step 9.

### Step 9 — Documented fallback for dynamic props only

If (and only if) `astro check` reports that the union of block types is not assignable to the component props, change the dispatch line to:

```astro
  return <Component block={block as any} services={services} pages={pages} locale={locale} />;
```

Do **not** remove the schema-derived prop types inside each block component and do **not** loosen the registry schemas. Add a short comment explaining the cast is for Astro's dynamic component typing.

### Step 10 — Commit.

```bash
git add src/lib/blocks/registry.ts src/components/blocks tests/blocks.test.ts tests/content-schemas.test.ts tests/block-components.test.ts tests/block-presentation.test.ts tests/color-system.test.ts
git commit -m "feat(blocks): register content-section, faq, and howto with component renderers"
```

---

## Task 5 — Restyle the hero, service list, and homepage bands

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing presentation assertions:**

```ts
test('hero uses an editorial line label instead of a full pill', () => {
  const eyebrowRule = globalStyles.match(/\.hero__eyebrow\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.match(eyebrowRule, /border-left:\s*2px solid var\(--color-brand-character\)/);
  assert.match(eyebrowRule, /border-radius:\s*0/);
  assert.doesNotMatch(eyebrowRule, /border-radius:\s*999px/);
});

test('service cards keep their hover and reduced-motion guards', () => {
  assert.match(globalStyles, /\.service-card:hover/);
  assert.match(globalStyles, /\.service-card:focus-within/);
});

test('homepage bands stack without double gutters', () => {
  assert.match(globalStyles, /\.block-section\s*\{[\s\S]*?padding-block:/);
  assert.match(globalStyles, /\.container\s*\{[\s\S]*?margin-inline:\s*auto/);
});
```

**Step 2 — Update the hero label.** Replace the `.hero__eyebrow` rule with:

```css
.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  margin: 0 0 var(--space-4);
  padding: 0 0 0 var(--space-3);
  border-left: 2px solid var(--color-brand-character);
  border-radius: 0;
  color: var(--color-brand-character);
  font-size: var(--font-size-sm);
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
```

**Step 3 — Keep the hero gradient but ensure the section padding is not doubled.** The hero keeps `padding-block` from `.hero`; `.block-section` also sets `padding-block`. The later `.hero` rule wins because it appears after the block foundation. Confirm the file order: block foundation is before the homepage art direction section. Do not add another padding rule.

**Step 4 — Restyle service cards** by adding an editorial numbered card treatment after the existing `.service-card` hover rules:

```css
.service-list-block .service-grid {
  counter-reset: service-card;
  gap: clamp(1.25rem, 2.4vw, 2rem);
}

.service-list-block .service-card {
  position: relative;
  padding: clamp(1.5rem, 2.4vw, 2rem);
  border: 1px solid var(--block-border);
  border-top: 3px solid var(--color-brand-primary);
  border-radius: var(--radius-card);
  background: var(--color-bg-surface);
  box-shadow: none;
}

.service-list-block .service-card::before {
  counter-increment: service-card;
  content: counter(service-card, decimal-leading-zero);
  display: block;
  margin-bottom: var(--space-4);
  color: var(--block-heading);
  font-size: var(--font-size-sm);
  font-weight: 800;
  letter-spacing: 0.12em;
}

.service-list-block .service-card h3 {
  font-size: clamp(1.15rem, 1.4vw, 1.35rem);
}

.service-list-block .service-card:hover,
.service-list-block .service-card:focus-within {
  border-top-color: var(--block-heading);
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-3px);
}

@media (prefers-reduced-motion: reduce) {
  .service-list-block .service-card,
  .service-list-block .service-card:hover,
  .service-list-block .service-card:focus-within {
    transition: none;
    transform: none;
  }
}
```

**Step 5 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(homepage): apply editorial bands to hero and service list"
```

---

## Task 6 — Restyle rich text, contact panel, and Page/Service headers

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions:**

```ts
test('wide page and service shells no longer constrain block bands', () => {
  const shellRule = globalStyles.match(/\.page-template,\s*\n\.service-page\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.match(shellRule, /width:\s*100%/);
  assert.doesNotMatch(shellRule, /width:\s*min\(/);
});

test('rich-text keeps its reading-container contract and gains long-form spacing', () => {
  const richTextRule = globalStyles.match(/\.rich-text\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.match(richTextRule, /width:\s*auto/);
  assert.match(richTextRule, /margin-inline:\s*0/);
  assert.match(globalStyles, /\.rich-text > :first-child/);
  assert.match(globalStyles, /\.rich-text blockquote/);
});
```

**Step 2 — Make the content shells full-width.** Replace the `.page-template, .service-page` rule:

```css
.page-template,
.service-page {
  width: 100%;
  margin-inline: 0;
  padding-block: 0;
}
```

Update the header rule to keep a reading column with its own gutter:

```css
.page-template__header,
.service-page__header {
  width: min(calc(100% - 2 * var(--layout-gutter)), var(--layout-content-reading));
  margin-inline: auto;
  padding-block: clamp(2.5rem, 6vw, 4.5rem) var(--space-8);
  border-bottom: 1px solid var(--color-border-default);
}
```

**Step 3 — Add long-form rich-text rules** after the existing `.rich-text li + li` rule. The block wrapper now owns vertical band padding, so the inner rich text no longer adds its own:

```css
.rich-text {
  padding-block: 0;
}

.rich-text p,
.rich-text ul,
.rich-text ol,
.rich-text blockquote {
  max-width: 68ch;
}

.rich-text h2 {
  font-size: clamp(1.6rem, 2.8vw, 2.25rem);
  letter-spacing: -0.02em;
}

.rich-text h3 {
  font-size: clamp(1.2rem, 1.8vw, 1.45rem);
}

.rich-text blockquote {
  margin-inline: 0;
  padding: var(--space-4) var(--space-6);
  border-left: 3px solid var(--color-brand-primary);
  background: color-mix(in srgb, var(--color-brand-primary) 8%, transparent);
}

.rich-text code {
  padding: 0.1em 0.35em;
  border-radius: 0.25rem;
  background: var(--color-bg-subtle);
}

.rich-text table {
  display: block;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
}

.rich-text th,
.rich-text td {
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border-default);
  text-align: left;
}
```

**Step 4 — Tighten the contact panel** after the existing `.contact-panel__list strong` rule:

```css
.contact-panel .contact-panel__list li {
  padding: clamp(1.25rem, 2vw, 1.75rem);
  border: 1px solid var(--block-border);
  background: var(--color-bg-surface);
}
```

**Step 5 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(layout): apply editorial bands to content shells and rich text"
```

---

## Task 7 — Style the CTA variants as full-width bands

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions:**

```ts
test('CTA variants map to distinct bands', () => {
  assert.ok(globalStyles.includes('.cta-section--primary'));
  assert.ok(globalStyles.includes('.cta-section--secondary'));
  assert.ok(globalStyles.includes('.cta-section--ghost'));
  assert.match(globalStyles, /\.cta-section--secondary\s*\{[\s\S]*?--block-bg:\s*var\(--color-brand-primary\)/);
});

test('CTA text colors follow the band, not one hardcoded inverse color', () => {
  assert.match(globalStyles, /\.cta-section--primary \.section-heading h2/);
  assert.match(globalStyles, /\.cta-section--secondary \.section-heading h2/);
});
```

**Step 2 — Remove the old contained-CTA overrides.** Delete the existing rules:

```css
.cta-section {
  width: min(calc(100% - 2 * var(--layout-gutter)), var(--layout-container-wide));
  margin-inline: auto;
  border-radius: var(--radius-panel);
}
```

the earlier `.cta-section { margin-top: ...; padding: ...; background: ...; color: ...; text-align: center; }` block, and the hardcoded heading color rule:

```css
.cta-section .section-heading h2,
.cta-section .section-heading__description {
  color: var(--color-text-inverse);
}
```

Replace them with:

```css
.cta-section {
  text-align: center;
}

.cta-section--primary { --block-bg: var(--color-brand-primary-strong); }
.cta-section--secondary { --block-bg: var(--color-brand-primary); }
.cta-section--ghost { --block-bg: var(--color-bg-canvas); }

.cta-section__inner {
  max-width: var(--layout-content-reading);
  margin-inline: auto;
}

.cta-section .section-heading {
  margin-bottom: var(--space-6);
}

.cta-section--primary .section-heading h2,
.cta-section--primary .section-heading__description {
  color: var(--color-text-inverse);
}

.cta-section--secondary .section-heading h2,
.cta-section--secondary .section-heading__description {
  color: var(--color-text-primary);
}

.cta-section--ghost {
  border-block: 1px solid var(--block-border);
  padding-block: clamp(2.5rem, 5vw, 4rem);
}

.cta-section--ghost .section-heading h2,
.cta-section--ghost .section-heading__description {
  color: var(--color-text-primary);
}

.cta-section--ghost .button-link--ghost {
  color: var(--color-text-link);
}
```

**Step 3 — Keep the existing focus and inverse-button rules.** Keep `.cta-section .button-link--primary` and `.cta-section .button-link:focus-visible`. Add the secondary overrides:

```css
.cta-section--secondary .button-link--primary {
  border-color: var(--color-text-primary);
  background: transparent;
  color: var(--color-text-primary);
}

.cta-section--secondary .button-link:focus-visible {
  outline-color: var(--color-text-primary);
}
```

**Step 4 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(cta): add primary, secondary, and ghost band variants"
```

---

## Task 8 — Style the six content-section layouts

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions:**

```ts
test('all content-section layouts have dedicated rules', () => {
  const layoutSelectors: Record<string, string> = {
    'numbered-grid': '.content-items--numbered',
    editorial: '.content-items--editorial',
    bento: '.content-items--bento',
    highlight: '.content-items--highlight',
    'feature-list': '.content-items--feature',
    comparison: '.content-items--comparison',
  };
  for (const [layout, selector] of Object.entries(layoutSelectors)) {
    assert.ok(globalStyles.includes(selector), `missing layout rule for ${layout}`);
  }
  assert.ok(globalStyles.includes('.content-item__number'));
  assert.ok(globalStyles.includes('.content-items--feature'));
});

test('content-section grids collapse on mobile', () => {
  assert.match(globalStyles, /@media \(max-width: 64rem\)/);
  assert.match(globalStyles, /@media \(max-width: 48rem\)/);
});
```

**Step 2 — Add the layout CSS** after the `.block-note` rules:

```css
.content-items {
  margin: 0;
  padding: 0;
  list-style: none;
}

.content-item h3 {
  margin: 0 0 var(--space-2);
  color: var(--block-heading);
  font-size: clamp(1.1rem, 1.5vw, 1.3rem);
  line-height: 1.3;
}

.content-item p {
  margin: 0;
  color: var(--block-muted);
}

/* Numbered grid */
.content-items--numbered {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-8) var(--space-12);
}

.content-items--numbered .content-item {
  padding-top: var(--space-4);
  border-top: 1px solid var(--block-border);
}

.content-item__number {
  display: block;
  margin-bottom: var(--space-3);
  color: var(--block-accent);
  font-size: var(--font-size-sm);
  font-weight: 800;
  letter-spacing: 0.12em;
}

/* Editorial */
.content-items--editorial {
  margin-top: var(--space-8);
}

.content-items--editorial .content-item {
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr);
  gap: var(--space-4);
  padding-block: var(--space-6);
  border-top: 1px solid var(--block-border);
}

.content-items--editorial .content-item__number {
  margin: 0;
  font-size: clamp(1.5rem, 2.4vw, 2rem);
}

/* Bento */
.content-items--bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.content-items--bento .content-item {
  padding: clamp(1.5rem, 2.4vw, 2rem);
  border: 1px solid var(--block-border);
  border-radius: var(--radius-card);
  background: color-mix(in srgb, var(--block-bg) 55%, var(--color-bg-surface));
}

.content-items--bento .content-item:first-child {
  grid-column: span 2;
  grid-row: span 2;
}

.content-items--bento .content-item:first-child h3 {
  font-size: clamp(1.4rem, 2.2vw, 1.8rem);
}

/* Highlight */
.content-items--highlight {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-6);
  padding-left: var(--space-6);
  border-left: 3px solid var(--block-accent);
}

/* Feature list */
.content-items--feature {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5) var(--space-8);
}

.content-items--feature .content-item {
  position: relative;
  padding-left: var(--space-5);
}

.content-items--feature .content-item::before {
  position: absolute;
  top: 0.7em;
  left: 0;
  width: 0.75rem;
  height: 1px;
  background: var(--block-accent);
  content: "";
}

/* Comparison */
.content-items--comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: var(--space-4);
}

.content-items--comparison .content-item {
  padding: clamp(1.5rem, 2.4vw, 2rem);
  border: 1px solid var(--block-border);
  border-radius: var(--radius-card);
  background: var(--color-bg-surface);
}

@media (max-width: 64rem) {
  .content-items--bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .content-items--bento .content-item:first-child {
    grid-column: span 2;
    grid-row: auto;
  }
}

@media (max-width: 48rem) {
  .content-items--numbered,
  .content-items--bento,
  .content-items--feature {
    grid-template-columns: 1fr;
  }

  .content-items--numbered .content-item:first-child,
  .content-items--bento .content-item:first-child {
    grid-column: auto;
  }

  .content-items--editorial .content-item {
    grid-template-columns: 1fr;
  }
}
```

Add `--space-5: 1.25rem;` to the `:root` spacing scale because the rules above use it.

**Step 3 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(content-section): style six editorial layouts"
```

---

## Task 9 — Style the FAQ accordion

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions:**

```ts
test('faq uses a native details accordion with a CSS indicator', () => {
  assert.ok(globalStyles.includes('.faq-item'));
  assert.ok(globalStyles.includes('.faq-item__indicator'));
  assert.match(globalStyles, /\.faq-item\[open\]\s+\.faq-item__indicator/);
  assert.match(globalStyles, /\.faq-item summary\s*\{[\s\S]*?cursor:\s*pointer/);
});
```

**Step 2 — Add CSS** after the content-section rules:

```css
.faq-list {
  border-top: 1px solid var(--block-border);
}

.faq-item {
  border-bottom: 1px solid var(--block-border);
}

.faq-item summary {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-6);
  padding-block: var(--space-6);
  cursor: pointer;
  list-style: none;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item summary h3 {
  margin: 0;
  color: var(--block-heading);
  font-size: clamp(1.05rem, 1.5vw, 1.25rem);
  line-height: 1.4;
}

.faq-item__indicator {
  position: relative;
  flex: 0 0 auto;
  width: 1rem;
  height: 1rem;
  margin-top: 0.25rem;
}

.faq-item__indicator::before,
.faq-item__indicator::after {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--block-heading);
  content: "";
}

.faq-item__indicator::after {
  transform: rotate(90deg);
  transition: transform 160ms ease;
}

.faq-item[open] .faq-item__indicator::after {
  transform: rotate(0deg);
}

.faq-item__answer {
  padding: 0 0 var(--space-6);
  color: var(--block-muted);
}

.faq-item__answer p {
  margin: 0;
  max-width: 68ch;
}

.faq-item__answer p + p {
  margin-top: var(--space-4);
}

@media (prefers-reduced-motion: reduce) {
  .faq-item__indicator::after {
    transition: none;
  }
}
```

**Step 3 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(faq): style accessible native accordion"
```

---

## Task 10 — Style the how-to layouts

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions:**

```ts
test('howto provides default steps plus dedicated timeline and compact layouts', () => {
  assert.ok(globalStyles.includes('.howto-steps'), 'missing default steps layout');
  for (const layout of ['timeline', 'compact']) {
    assert.ok(globalStyles.includes(`.howto-block--${layout}`), `missing howto layout ${layout}`);
  }
  assert.ok(globalStyles.includes('.howto-step__number'));
});
```

**Step 2 — Add CSS:**

```css
.howto-steps {
  margin: 0;
  padding: 0;
  list-style: none;
}

.howto-step {
  display: grid;
  grid-template-columns: 2.75rem minmax(0, 1fr);
  gap: var(--space-4);
  padding-block: var(--space-6);
  border-top: 1px solid var(--block-border);
}

.howto-step__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  background: var(--block-accent);
  color: var(--block-accent-fg);
  font-weight: 800;
}

.howto-step__body h3 {
  margin: 0 0 var(--space-2);
  color: var(--block-heading);
  font-size: clamp(1.1rem, 1.5vw, 1.3rem);
  line-height: 1.3;
}

.howto-step__description {
  color: var(--block-muted);
}

.howto-step__description p {
  margin: 0;
  max-width: 68ch;
}

.howto-step__description p + p {
  margin-top: var(--space-4);
}

.howto-step img {
  margin-top: var(--space-4);
  border-radius: var(--radius-card);
}

/* Timeline */
.howto-block--timeline .howto-steps {
  position: relative;
}

.howto-block--timeline .howto-steps::before {
  position: absolute;
  top: 1.5rem;
  bottom: 1.5rem;
  left: 1.125rem;
  width: 2px;
  background: var(--block-border);
  content: "";
}

.howto-block--timeline .howto-step {
  position: relative;
}

.howto-block--timeline .howto-step__number {
  position: relative;
  z-index: 1;
}

/* Compact */
.howto-block--compact .howto-step {
  grid-template-columns: 1.75rem minmax(0, 1fr);
  padding-block: var(--space-3);
}

.howto-block--compact .howto-step__number {
  width: 1.5rem;
  height: 1.5rem;
  font-size: var(--font-size-xs);
}

.howto-block--compact .howto-step__body h3 {
  font-size: var(--font-size-base);
}
```

**Step 3 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(howto): style steps, timeline, and compact layouts"
```

---

## Task 11 — Migrate the Indonesian substantive service page

**File:** `src/content/service/konsultasi-perizinan-lingkungan-id.md`

**Step 1 — Replace only the `blocks:` value.** Keep `id`, `slug`, `title`, `description`, `intro`, `schema`, `seo`, `updatedDate`, `locale`, `translationServiceId`, and `relatedServiceIds` untouched. Replace the two existing blocks with:

```yaml
blocks:
  - id: 1
    component: content-section
    layout: editorial
    surface: canvas
    title: Mulai dari kebutuhan dan karakteristik kegiatan
    description: |
      Pemenuhan kewajiban lingkungan perlu dimulai dengan memahami jenis kegiatan, skala atau kapasitas, lokasi, proses operasional, serta potensi dampaknya. Hasil penapisan tersebut menjadi dasar untuk mengidentifikasi dokumen dan persetujuan yang relevan.

      Tidak semua usaha wajib menyusun AMDAL. Kebutuhan AMDAL, UKL-UPL, atau SPPL ditentukan berdasarkan kriteria dan ketentuan yang berlaku untuk masing-masing jenis usaha dan/atau kegiatan.

  - id: 2
    component: content-section
    layout: bento
    surface: surface
    title: Dokumen lingkungan yang dapat dikonsultasikan
    items:
      - title: AMDAL
        description: Analisis Mengenai Dampak Lingkungan untuk rencana usaha dan/atau kegiatan yang memenuhi kriteria wajib AMDAL. Proses penyusunannya dapat mencakup Kerangka Acuan, ANDAL, serta RKL-RPL sesuai ketentuan.
      - title: UKL-UPL
        description: Upaya Pengelolaan Lingkungan Hidup dan Upaya Pemantauan Lingkungan Hidup bagi rencana usaha dan/atau kegiatan yang masuk kriteria wajib UKL-UPL.
      - title: SPPL
        description: Surat Pernyataan Kesanggupan Pengelolaan dan Pemantauan Lingkungan Hidup untuk kegiatan yang tidak wajib AMDAL atau UKL-UPL, sesuai kriteria yang berlaku.
      - title: DELH dan DPLH
        description: Dokumen Evaluasi Lingkungan Hidup dan Dokumen Pengelolaan Lingkungan Hidup untuk kondisi usaha dan/atau kegiatan yang telah berjalan, apabila memenuhi persyaratan penggunaan instrumen tersebut.

  - id: 3
    component: content-section
    layout: feature-list
    surface: soft
    title: Persetujuan teknis dan dokumen pendukung
    description: |
      Bergantung pada karakteristik kegiatan dan sumber dampaknya, kebutuhan konsultasi juga dapat mencakup:
    items:
      - title: RKL-RPL Rinci
        description: rincian rencana pengelolaan dan pemantauan lingkungan untuk konteks kegiatan yang mensyaratkannya.
      - title: Persetujuan Teknis Air Limbah (PERTEK BMAL)
        description: materi teknis terkait pemenuhan baku mutu air limbah sesuai jenis kegiatan.
      - title: Persetujuan Teknis Emisi (PERTEK BME)
        description: materi teknis terkait pemenuhan ketentuan emisi dari sumber yang relevan.
      - title: Rincian Teknis Limbah B3
        description: materi teknis pengelolaan limbah B3 sesuai karakteristik limbah dan fasilitas.
      - title: Analisis Dampak Lalu Lintas (ANDALALIN)
        description: kajian lalu lintas bagi kegiatan yang memenuhi kriteria kewajibannya.
      - title: Surat Kelayakan Operasional (SLO)
        description: instrumen yang dapat dipersyaratkan bagi fasilitas atau kegiatan tertentu.
      - title: Pemantauan dan pelaporan lingkungan
        description: dukungan sesuai kewajiban, dokumen persetujuan, dan ruang lingkup yang disepakati.
    note: |
      Jenis dokumen di atas merupakan instrumen yang berbeda dan tidak otomatis dibutuhkan secara bersamaan oleh setiap perusahaan.

  - id: 4
    component: howto
    layout: timeline
    surface: canvas
    title: Bagaimana proses konsultasi dimulai?
    steps:
      - title: Penyampaian informasi awal.
        description: Perusahaan menjelaskan jenis kegiatan, lokasi, kapasitas, tahapan usaha, dan kebutuhan yang sedang dihadapi.
      - title: Penelaahan awal.
        description: Informasi dan dokumen yang tersedia ditinjau untuk memahami konteks serta mengidentifikasi hal yang masih perlu dilengkapi.
      - title: Penapisan kebutuhan.
        description: Kewajiban dan kemungkinan dokumen lingkungan dipetakan dengan mengacu pada kriteria serta peraturan yang relevan.
      - title: Pembahasan ruang lingkup.
        description: Kebutuhan pekerjaan, data pendukung, keluaran, jadwal, dan tanggung jawab dibahas sebelum penawaran disusun.
      - title: Penyusunan dan pendampingan.
        description: Pekerjaan dilakukan berdasarkan ruang lingkup yang telah disepakati dan ketentuan yang berlaku.
    note: |
      Tahapan aktual dapat berbeda menurut jenis kegiatan, kondisi dokumen, dan persyaratan instansi berwenang. Konsultasi tidak berarti persetujuan pemerintah pasti diterbitkan.

  - id: 5
    component: content-section
    layout: feature-list
    surface: surface
    title: Informasi awal yang sebaiknya disiapkan
    description: |
      Untuk membantu pembahasan awal, perusahaan dapat menyiapkan informasi yang tersedia, seperti:
    items:
      - title: Identitas badan usaha dan NIB.
      - title: Uraian kegiatan utama dan kegiatan pendukung.
      - title: Lokasi kegiatan, alamat, serta informasi koordinat bila tersedia.
      - title: Kapasitas produksi atau skala kegiatan.
      - title: Diagram proses, bahan baku, bahan penolong, dan utilitas.
      - title: Informasi penggunaan air, air limbah, emisi, dan pengelolaan limbah.
      - title: Dokumen lingkungan atau persetujuan yang sudah dimiliki, jika ada.
      - title: Rencana pembangunan, perubahan, atau pengembangan kegiatan.
    note: |
      Dokumen yang diperlukan akan disesuaikan dengan kasus. Tidak semua informasi di atas harus tersedia pada tahap konsultasi pertama.

  - id: 6
    component: faq
    surface: soft
    title: Pertanyaan yang sering diajukan
    items:
      - question: Apakah setiap perusahaan wajib memiliki AMDAL?
        answer: |
          Tidak. Kewajiban AMDAL, UKL-UPL, atau SPPL ditentukan melalui penapisan berdasarkan jenis dan karakteristik usaha dan/atau kegiatan serta kriteria yang berlaku.
      - question: Apakah AMDAL sama dengan UKL-UPL dan SPPL?
        answer: |
          Tidak. Ketiganya merupakan instrumen yang berbeda dengan kriteria penerapan masing-masing. Penentuan instrumen perlu merujuk pada ketentuan resmi dan karakteristik kegiatan.
      - question: Apakah konsultasi menjamin persetujuan lingkungan diterbitkan?
        answer: |
          Tidak. Keputusan dan penerbitan persetujuan berada pada kewenangan instansi pemerintah sesuai ketentuan. Konsultan dapat membantu penyiapan dokumen dan pendampingan sesuai ruang lingkup pekerjaan, tetapi tidak dapat menjamin keputusan instansi.
      - question: Apakah persetujuan teknis selalu diperlukan?
        answer: |
          Tidak selalu. Kebutuhannya bergantung pada jenis kegiatan, sumber dampak, media lingkungan, dan persyaratan yang berlaku.
      - question: Bisakah perusahaan berkonsultasi jika kegiatan sudah berjalan?
        answer: |
          Perusahaan dapat menyampaikan kondisi dan dokumen yang dimiliki untuk ditelaah. Kemungkinan instrumen yang relevan, termasuk DELH atau DPLH, harus diperiksa berdasarkan persyaratan dan kondisi kasus; penggunaannya tidak otomatis berlaku untuk semua kegiatan.

  - id: 7
    component: content-section
    layout: highlight
    surface: canvas
    title: Diskusikan kebutuhan kegiatan Anda
    description: |
      Sampaikan gambaran awal usaha dan dokumen lingkungan yang telah dimiliki. Tim dapat membantu membahas informasi yang perlu ditelaah untuk menentukan ruang lingkup konsultasi berikutnya.

  - id: 8
    component: cta
    title: Perlu membahas kebutuhan dokumen lingkungan?
    description: Mulai dengan menyampaikan jenis kegiatan, lokasi, dan kondisi dokumen yang saat ini tersedia.
    action:
      label: Hubungi Pramatek
      pageId: 24
```

**Step 2 — Verify copy mechanically.** Compare the new frontmatter against the old `rich-text` content:

```bash
git diff -- src/content/service/konsultasi-perizinan-lingkungan-id.md
```

Check every old sentence appears once. Markdown markers (`##`, `###`, `**`, `-`, `1.`) may be gone; no word may be added or removed.

**Step 3 — Run validation and tests.**

```bash
npm run validate
npm test
```

Expected: 0 validation issues, all tests pass.

**Step 4 — Commit.**

```bash
git add src/content/service/konsultasi-perizinan-lingkungan-id.md
git commit -m "content(service): migrate Indonesian licensing page to editorial blocks"
```

---

## Task 12 — Migrate the English substantive page and add the structure test

**Files:**
- `src/content/service/environmental-consulting-licensing-en.md`
- `tests/service-blocks.test.ts` (new)

**Step 1 — Replace the English `blocks:` value** with the mirrored structure. Keep every other frontmatter field.

```yaml
blocks:
  - id: 1
    component: content-section
    layout: editorial
    surface: canvas
    title: Start with your activity and its environmental context
    description: |
      Understanding environmental obligations begins with reviewing the type of business activity, its scale or capacity, location, operating processes, and potential environmental impacts. This initial screening helps identify which environmental documents and approvals may be relevant.

      Not every business is required to prepare an AMDAL. The applicable instrument—AMDAL, UKL-UPL, or SPPL—is determined by the criteria and regulations relevant to each business and/or activity.

  - id: 2
    component: content-section
    layout: bento
    surface: surface
    title: Environmental documents covered by the consultation
    items:
      - title: AMDAL — Environmental Impact Assessment
        description: AMDAL (Analisis Mengenai Dampak Lingkungan) is an environmental impact assessment for proposed businesses and/or activities that meet the applicable AMDAL criteria. Depending on the requirements, its preparation may include the Terms of Reference (KA-ANDAL), the Environmental Impact Analysis (ANDAL), and the Environmental Management and Monitoring Plans (RKL-RPL).
      - title: UKL-UPL — Environmental Management and Monitoring Efforts
        description: UKL-UPL (Upaya Pengelolaan Lingkungan Hidup dan Upaya Pemantauan Lingkungan Hidup) applies to proposed businesses and/or activities that fall within the UKL-UPL criteria. It sets out the relevant environmental management and monitoring commitments.
      - title: SPPL — Statement of Environmental Management and Monitoring Commitment
        description: SPPL (Surat Pernyataan Kesanggupan Pengelolaan dan Pemantauan Lingkungan Hidup) is a statement of commitment for activities that are not required to prepare AMDAL or UKL-UPL, subject to the applicable criteria.
      - title: DELH and DPLH — Environmental Evaluation and Management Documents
        description: DELH (Dokumen Evaluasi Lingkungan Hidup) and DPLH (Dokumen Pengelolaan Lingkungan Hidup) may be relevant to existing businesses and/or activities when the specific conditions and requirements for using these instruments are met. Their applicability must be assessed case by case.

  - id: 3
    component: content-section
    layout: feature-list
    surface: soft
    title: Technical approvals and supporting documents
    description: |
      Depending on the activity, its potential sources of impact, and applicable requirements, the consultation may also cover:
    items:
      - title: Detailed RKL-RPL
        description: detailed environmental management and monitoring plans where required for the relevant activity.
      - title: Wastewater Technical Approval (PERTEK BMAL)
        description: technical materials concerning wastewater quality standards and relevant discharge or management requirements.
      - title: Emission Technical Approval (PERTEK BME)
        description: technical materials concerning emission requirements for relevant sources.
      - title: B3 Hazardous Waste Technical Details (RINTEK Limbah B3)
        description: technical details for managing hazardous and toxic waste based on its characteristics and the relevant facilities.
      - title: Traffic Impact Analysis (ANDALALIN)
        description: a traffic impact study for activities that meet the applicable criteria.
      - title: Operational Feasibility Certificate (SLO)
        description: an instrument that may be required for certain facilities or activities.
      - title: Environmental monitoring and reporting
        description: support aligned with applicable obligations, existing approvals, and the agreed scope of work.
    note: |
      These are distinct instruments. They are not automatically required together for every business.

  - id: 4
    component: howto
    layout: timeline
    surface: canvas
    title: How does the consultation process begin?
    steps:
      - title: Initial information.
        description: The business shares an overview of its activities, location, capacity, project stage, and current concerns.
      - title: Preliminary review.
        description: Available information and documents are reviewed to understand the context and identify information that may still be needed.
      - title: Requirements screening.
        description: Potential environmental obligations and relevant documents are mapped against applicable criteria and regulations.
      - title: Scope discussion.
        description: The proposed work, supporting data, deliverables, schedule, and responsibilities are discussed before a proposal is prepared.
      - title: Document preparation and assistance.
        description: Work proceeds in accordance with the agreed scope and applicable requirements.
    note: |
      The actual steps may vary depending on the activity, the condition of existing documents, and the requirements of the competent authorities. Consultation does not guarantee that a government approval will be issued.

  - id: 5
    component: content-section
    layout: feature-list
    surface: surface
    title: Information to prepare for an initial discussion
    description: |
      To make the initial discussion more productive, a business may prepare whatever information is available, such as:
    items:
      - title: Company details and Business Identification Number (NIB), if available.
      - title: Description of the main and supporting activities.
      - title: Project location, address, and coordinates, if available.
      - title: Production capacity or activity scale.
      - title: Process flow diagrams, raw materials, auxiliary materials, and utilities.
      - title: Information on water use, wastewater, emissions, and waste management.
      - title: Existing environmental documents or approvals, if any.
      - title: Plans for new development, changes, or expansion of the activity.
    note: |
      The documents required will depend on the specific case. Not all of the information above needs to be available at the first consultation.

  - id: 6
    component: faq
    surface: soft
    title: Frequently asked questions
    items:
      - question: Does every company need an AMDAL?
        answer: |
          No. Whether an activity requires AMDAL, UKL-UPL, or SPPL is determined through screening based on the type and characteristics of the business and/or activity and the applicable criteria.
      - question: Are AMDAL, UKL-UPL, and SPPL the same?
        answer: |
          No. They are different environmental instruments, each with its own applicability criteria. The appropriate instrument should be identified by considering the activity and the relevant official requirements.
      - question: Does consultation guarantee that an environmental approval will be issued?
        answer: |
          No. Decisions and the issuance of approvals are the responsibility of the competent government authorities. A consultant may assist with document preparation and related support within the agreed scope, but cannot guarantee an authority's decision.
      - question: Are technical approvals always required?
        answer: |
          Not necessarily. Their applicability depends on the type of activity, its impact sources, the environmental media involved, and the requirements that apply to the specific case.
      - question: Can a business seek consultation after operations have started?
        answer: |
          A business may share its current operating conditions and available documents for review. The possible use of instruments such as DELH or DPLH must be assessed against the applicable requirements and circumstances; these instruments do not automatically apply to every existing business.

  - id: 7
    component: content-section
    layout: highlight
    surface: canvas
    title: Discuss your environmental documentation needs
    description: |
      Share an overview of your business activities and any environmental documents you already have. The initial discussion can help identify the information that should be reviewed and define the next consultation steps.

  - id: 8
    component: cta
    title: Need to discuss your environmental documentation?
    description: Start by sharing your business activity, location, and the environmental documents currently available.
    action:
      label: Contact Pramatek
      pageId: 25
```

**Step 2 — Create `tests/service-blocks.test.ts`:**

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';

const serviceDir = new URL('../src/content/service/', import.meta.url);

function frontmatter(file: string): Record<string, any> {
  const text = readFileSync(new URL(file, serviceDir), 'utf8');
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(match, `${file} must start with YAML frontmatter`);
  return parse(match[1]) as Record<string, any>;
}

const migrated = [
  'konsultasi-perizinan-lingkungan-id.md',
  'environmental-consulting-licensing-en.md',
];

const expectedComponents = [
  'content-section',
  'content-section',
  'content-section',
  'howto',
  'content-section',
  'faq',
  'content-section',
  'cta',
];

test('substantive service pages use the approved block sequence', () => {
  for (const file of migrated) {
    const data = frontmatter(file);
    assert.deepEqual(
      data.blocks.map((block: any) => block.component),
      expectedComponents,
      `${file} block sequence`,
    );
    assert.ok(!data.blocks.some((block: any) => block.component === 'rich-text'), `${file} still has rich-text`);
  }
});

test('migrated pages keep the approved item and step counts', () => {
  const counts = [
    { index: 1, items: 4 },
    { index: 2, items: 7 },
    { index: 3, steps: 5 },
    { index: 4, items: 8 },
    { index: 5, items: 5 },
  ];

  for (const file of migrated) {
    const data = frontmatter(file);
    for (const count of counts) {
      const block = data.blocks[count.index];
      if ('items' in count) {
        assert.equal(block.items.length, count.items, `${file} block ${count.index} item count`);
      }
      if ('steps' in count) {
        assert.equal(block.steps.length, count.steps, `${file} block ${count.index} step count`);
      }
    }
  }
});

test('stub service pages stay on one rich-text block and invent no sections', () => {
  const files = readdirSync(serviceDir).filter((file) => file.endsWith('.md') && !migrated.includes(file));
  assert.equal(files.length, 12, 'expected twelve stub service documents');

  for (const file of files) {
    const data = frontmatter(file);
    assert.deepEqual(
      data.blocks.map((block: any) => block.component),
      ['rich-text'],
      `${file} must keep exactly one rich-text block`,
    );
  }
});
```

**Step 3 — Run validation and the full suite.**

```bash
npm run validate
npm test
```

Expected: 0 validation issues; all tests pass, including the new structure test.

**Step 4 — Commit.**

```bash
git add src/content/service/environmental-consulting-licensing-en.md tests/service-blocks.test.ts
git commit -m "content(service): migrate English licensing page and lock block structure"
```

---

## Task 13 — Update architecture and authoring documentation

**Files:**
- `docs/architecture/BLOCK-AND-SCHEMA-REGISTRY.md`
- `docs/architecture/SERVICE-AUTHORING-GUIDE.md`
- `docs/architecture/SERVICE-BLOCK-DRIVEN-CONTENT-ARCHITECTURE.md`
- `docs/FRONTEND-ROADMAP.md`
- `docs/superpowers/specs/2026-12-04-service-blocks-editorial-bands-design.md`

**Step 1 — Update `BLOCK-AND-SCHEMA-REGISTRY.md`:**
- Change the registry table to 8 rows. Add `surface` to `service-list`, `rich-text`, `contact-panel`; add `variant` to `cta`; add the three new blocks with their props and renderers.
- Replace "Hero branch in `BlockRenderer.astro`" renderer cells with `HeroBlock.astro`, etc.
- Add a short "Surface enum" subsection listing `canvas`, `surface`, `soft`, `brand`, `deep`, `accent` and stating they map to semantic tokens, never raw colors.
- Keep the block-level Schema.org rule and name `content-section`, `faq`, `howto` as still having no approved mapping.
- Update the implementation map file list with the per-block components and the new test files.

**Step 2 — Update `SERVICE-AUTHORING-GUIDE.md`:**
- Bump version to `1.2.0`.
- Replace the block table with all 8 blocks and exact props.
- Delete the "`content-section`, `faq`, dan `howto` ... belum termasuk registry runtime aktif" note.
- Add sections for:
  - plain-text fields and blank-line paragraph separation;
  - `content-section` layouts and the `description`-or-`items` rule;
  - `faq` default localized title and explicit-title recommendation for migrated pages;
  - `howto` minimum two steps;
  - surface names and the no-hex rule;
  - `cta` variants.
- Replace the old TNV surface names (`white`, `blue`, `navy`, `mint`, `coral`, `cream`) in section 6 with the six project surfaces.
- Add a migration note: two substantive pages are structured; twelve stubs remain `rich-text` until approved copy exists.

**Step 3 — Update `SERVICE-BLOCK-DRIVEN-CONTENT-ARCHITECTURE.md`:**
- Change `content-section`, `faq`, `howto` status from `Planned` to `Active`.
- Replace the surface enum with the six project surfaces.
- Tick the implementation checklist items that are now delivered (schemas, renderers, styles, tests) and leave content expansion for the 12 stubs unchecked.
- Add a "Implementation deviations" note: role-based surface names instead of the catalog's color names; 12 stubs remain `rich-text`.

**Step 4 — Update `docs/FRONTEND-ROADMAP.md`:**
- Add a dated progress note under the relevant frontend stage: block registry expanded, service pages migrated, tests/gates evidence, and the remaining stub-copy dependency.

**Step 5 — Approve the spec:**
- Change the status line to `Approved untuk implementasi — 4 Desember 2026` and add a short "Approval" note recording owner approval.

**Step 6 — Run docs checks (there is no docs linter; verify links):**

```bash
grep -rn "belum termasuk registry runtime aktif\|Planned" docs/architecture/BLOCK-AND-SCHEMA-REGISTRY.md docs/architecture/SERVICE-AUTHORING-GUIDE.md docs/architecture/SERVICE-BLOCK-DRIVEN-CONTENT-ARCHITECTURE.md || true
```

Expected: no stale "not active" statement remains.

**Step 7 — Commit.**

```bash
git add docs/architecture/BLOCK-AND-SCHEMA-REGISTRY.md docs/architecture/SERVICE-AUTHORING-GUIDE.md docs/architecture/SERVICE-BLOCK-DRIVEN-CONTENT-ARCHITECTURE.md docs/FRONTEND-ROADMAP.md docs/superpowers/specs/2026-12-04-service-blocks-editorial-bands-design.md
git commit -m "docs(blocks): record active registry, surfaces, and migration status"
```

---

## Task 14 — Full verification, HTML inspection, and completion report

**Files:** none committed unless a verification fix is needed.

**Step 1 — Run every gate:**

```bash
npm test
npm run validate
npm run check
npm run build
npm run smoke:routes
```

Expected: all pass; smoke reports every baseline route in `dist/`.

**Step 2 — Inspect built HTML for structural contracts:**

```bash
grep -Rno "<h1" dist/index.html dist/services/konsultasi-perizinan-lingkungan/index.html dist/en/services/environmental-consulting-licensing/index.html
grep -Rno "aria-labelledby" dist/services/konsultasi-perizinan-lingkungan/index.html | head
grep -Rno "<details" dist/services/konsultasi-perizinan-lingkungan/index.html | head
grep -Rno 'href="#"' dist || true
```

Expected:
- Exactly one `<h1>` per page.
- Each structured section has `aria-labelledby`.
- Five `<details>` elements on each migrated page.
- No `href="#"`.

**Step 3 — Manual/browser QA if tooling exists:**
- Desktop ≥1280px, tablet 768–1024px, mobile 360–430px.
- Open/close every FAQ item with Tab + Enter/Space.
- Confirm visible focus on links, buttons, and summaries.
- Confirm no horizontal overflow.
- Compare ID and EN pages for equivalent structure.
- Check surface contrast with a contrast tool.

If no browser tool is available, record the checklist as **not executed** and state it explicitly in the completion report. Never claim it passed.

**Step 4 — Final commit if QA required a fix:**

```bash
git add <changed files>
git commit -m "fix(blocks): resolve QA finding in editorial bands"
```

**Step 5 — Write the completion report** using the AGENTS.md table: scope, status, artifacts, decisions, evidence, blockers, checks run, git branch/SHA, next step. State clearly that the 12 stub pages are restyled but not content-complete.

---

## Dependency order

```
Task 1
Task 2
Task 3
Task 4  (registry + components + dispatcher)
Task 5 → Task 6 → Task 7 → Task 8 → Task 9 → Task 10  (presentation)
Task 11 → Task 12                                      (migration + structure test)
Task 13                                                (docs)
Task 14                                                (verification)
```

Tasks 5–10 are independent styling slices but should be done in order so each test file grows predictably.

## Acceptance checklist (mirrors the spec)

- [ ] 8 blocks registered with strict schemas and component files.
- [ ] Six surfaces implemented and AA-tested.
- [ ] Six content-section layouts, three howto layouts, three CTA variants styled.
- [ ] FAQ uses native `<details>/<summary>` and works without JavaScript.
- [ ] Two substantive service pages use the approved block sequence with copy preserved.
- [ ] Twelve stub pages still use one `rich-text` block.
- [ ] One H1 per page; no nested `<main>`.
- [ ] No new company facts, images, or claims.
- [ ] `npm test`, `npm run validate`, `npm run check`, `npm run build`, `npm run smoke:routes` pass.
- [ ] Documentation no longer calls the new blocks inactive.
- [ ] Browser/manual QA recorded honestly.
