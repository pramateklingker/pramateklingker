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
