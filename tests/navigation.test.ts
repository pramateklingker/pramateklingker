import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const header = readFileSync(new URL('../src/components/navigation/SiteHeader.astro', import.meta.url), 'utf8');
const footer = readFileSync(new URL('../src/components/navigation/SiteFooter.astro', import.meta.url), 'utf8');
const menuItem = readFileSync(new URL('../src/components/navigation/MenuItem.astro', import.meta.url), 'utf8');
const siteConfig = readFileSync(new URL('../src/config/site.ts', import.meta.url), 'utf8');

test('desktop and mobile navigation render the menu collection recursively', () => {
  assert.ok(header.includes("items.map"), 'header must map menu items');
  assert.ok(menuItem.includes('Astro.self'), 'nested menu must use recursive renderer');
  assert.ok(header.includes('class="site-nav"'), 'desktop navigation must exist');
  assert.ok(header.includes('<details class="mobile-menu">'), 'mobile disclosure must exist');
});

test('mobile navigation supports Escape and restores focus to summary', () => {
  assert.ok(header.includes("event.key !== 'Escape'"), 'Escape key handler is required');
  assert.ok(header.includes('mobileMenu.open = false'), 'Escape must close the menu');
  assert.ok(header.includes("querySelector('summary')?.focus()"), 'focus must return to the summary');
});

test('site identity is centralized for header and footer', () => {
  assert.ok(siteConfig.includes("name: 'PT Pramatek Andal Analitika'"));
  assert.ok(header.includes("import { siteConfig }"));
  assert.ok(footer.includes("import { siteConfig }"));
  assert.ok(footer.includes('siteConfig.name'));
});
