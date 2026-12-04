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

test('static listing pages use the shared site layout', () => {
  for (const route of ['../src/pages/services/index.astro', '../src/pages/en/services/index.astro']) {
    const markup = source(route);
    assert.match(markup, /import SiteLayout/, route);
    assert.match(markup, /<SiteLayout/, route);
  }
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

test('Page templates render the optional intro from content frontmatter', () => {
  for (const route of ['../src/pages/[slug].astro', '../src/pages/en/[slug].astro']) {
    const markup = source(route);
    assert.match(markup, /page\.data\.intro/);
    assert.match(markup, /page-template__intro/);
  }
});

test('Service templates use the menu collection for a non-route breadcrumb parent', () => {
  for (const route of ['../src/pages/services/[slug].astro', '../src/pages/en/services/[slug].astro']) {
    const markup = source(route);
    assert.match(markup, /import Breadcrumb/);
    assert.match(markup, /serviceMenuGroup/);
    assert.match(markup, /<Breadcrumb/);
  }
});

test('Breadcrumb component exposes navigation and current-page semantics', () => {
  const breadcrumb = source('../src/components/navigation/Breadcrumb.astro');
  assert.match(breadcrumb, /<nav class="breadcrumbs"/);
  assert.match(breadcrumb, /aria-label=/);
  assert.match(breadcrumb, /aria-current=/);
});

test('unverified contact details and placeholder profile images are not rendered as approved content', () => {
  const contentFiles = [
    '../src/content/page/about-us-id.md',
    '../src/content/page/about-us-en.md',
    '../src/content/page/contact-us-id.md',
    '../src/content/page/contact-us-en.md',
    '../src/content/page/certificate-id.md',
    '../src/content/page/certificate-en.md',
  ];

  for (const file of contentFiles) {
    const content = source(file);
    assert.doesNotMatch(content, /placeholder-profile\.svg/);
    assert.doesNotMatch(content, /\+62 21 1234 5678|info@pramatek\.co\.id|Jl\. Dr\. Setiabudi No\. 123/);
  }
});
