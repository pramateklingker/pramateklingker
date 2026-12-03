import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function source(path: string): string {
  return readFileSync(new URL(path, import.meta.url), 'utf8');
}

test('SiteLayout owns the single main landmark', () => {
  const layout = source('../src/layouts/SiteLayout.astro');
  assert.match(layout, /<main id="main">/);
});

test('page and service templates do not nest main landmarks', () => {
  const routes = [
    '../src/pages/[slug].astro',
    '../src/pages/en/[slug].astro',
    '../src/pages/services/[slug].astro',
    '../src/pages/en/services/[slug].astro',
  ];

  for (const route of routes) {
    const markup = source(route);
    assert.doesNotMatch(markup, /<main(?:\s|>)/, route);
    assert.match(markup, /<article(?:\s|>)/, route);
  }
});

test('English homepage fallback contains no unverified company capability claims', () => {
  const homepage = source('../src/pages/en/index.astro');
  assert.match(homepage, /Homepage content is not available yet\./);
  assert.doesNotMatch(
    homepage,
    /Integrated Workplace OHS Testing|Environmental Laboratory|Permitting Consulting/,
  );
});

test('service footer context is descriptive rather than a generated service claim', () => {
  const footer = source('../src/components/navigation/SiteFooter.astro');
  assert.match(footer, /Service page: \$\{serviceTitle\}/);
  assert.doesNotMatch(footer, /provides integrated environmental|menyediakan layanan jasa lingkungan/);
});
