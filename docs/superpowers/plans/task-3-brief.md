docs/superpowers/plans/task-3-brief.md
 ButtonLink primitives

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
