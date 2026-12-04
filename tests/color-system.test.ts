import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const globalStyles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const homepage = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
const siteLayout = readFileSync(new URL('../src/layouts/SiteLayout.astro', import.meta.url), 'utf8');
const siteHeader = readFileSync(new URL('../src/components/navigation/SiteHeader.astro', import.meta.url), 'utf8');
const breadcrumb = readFileSync(new URL('../src/components/navigation/Breadcrumb.astro', import.meta.url), 'utf8');
const menuItem = readFileSync(new URL('../src/components/navigation/MenuItem.astro', import.meta.url), 'utf8');
const siteFooter = readFileSync(new URL('../src/components/navigation/SiteFooter.astro', import.meta.url), 'utf8');
const blockRenderer = readFileSync(new URL('../src/components/blocks/BlockRenderer.astro', import.meta.url), 'utf8');
const serviceCard = readFileSync(new URL('../src/components/ui/ServiceCard.astro', import.meta.url), 'utf8');
const buttonLink = readFileSync(new URL('../src/components/ui/ButtonLink.astro', import.meta.url), 'utf8');
const sectionHeading = readFileSync(new URL('../src/components/ui/SectionHeading.astro', import.meta.url), 'utf8');
const container = readFileSync(new URL('../src/components/ui/Container.astro', import.meta.url), 'utf8');
const renderedShell = [homepage, siteLayout, siteHeader, siteFooter, blockRenderer, serviceCard, buttonLink, sectionHeading, container, breadcrumb, menuItem].join('\n');

const canonicalColors = [
  '#FFEFD2',
  '#263238',
  '#FFFFFF',
  '#E8E3DB',
  '#6AB0AF',
  '#8E1523',
  '#CE4F2F',
  '#547C78',
  '#E29B6A',
  '#F3B6B6',
  '#F5A89A',
  '#FFF2A5',
  '#D8C3A5',
];

test('global styles define every canonical color in the approved palette', () => {
  for (const color of canonicalColors) {
    assert.ok(globalStyles.includes(color), `missing canonical color ${color}`);
  }
});

test('global styles expose the required semantic color tokens', () => {
  const semanticTokens = [
    '--color-bg-canvas',
    '--color-bg-surface',
    '--color-bg-surface-muted',
    '--color-bg-subtle',
    '--color-text-primary',
    '--color-text-secondary',
    '--color-text-inverse',
    '--color-text-link',
    '--color-brand-primary',
    '--color-brand-primary-strong',
    '--color-brand-character',
    '--color-brand-secondary',
    '--color-border-default',
    '--color-focus-ring',
    '--color-selection-bg',
    '--color-selection-text',
    '--color-status-info',
    '--color-status-success',
    '--color-status-warning',
    '--color-status-danger',
  ];

  for (const token of semanticTokens) {
    assert.ok(globalStyles.includes(`${token}:`), `missing semantic token ${token}`);
  }
});

test('homepage uses shared presentation components and no inline color styles', () => {
  assert.doesNotMatch(homepage, /\bstyle\s*=/i);
  assert.doesNotMatch(homepage, /#[\da-f]{3,8}\b/i);

  for (const className of [
    'site-header',
    'site-nav',
    'hero',
    'service-card',
    'cta-section',
    'site-footer',
    'skip-link',
  ]) {
    assert.ok(renderedShell.includes(`class="${className}"`), `rendered shell is missing ${className}`);
    assert.ok(globalStyles.includes(`.${className}`), `styles are missing .${className}`);
  }

  assert.ok(siteHeader.includes('items.map'), 'header must render the menu collection');
  assert.ok(siteFooter.includes('items.map'), 'footer must render the footer menu collection');
});

test('global styles include mobile and reduced-motion adaptations', () => {
  assert.ok(globalStyles.includes('@media (max-width: 42rem)'));
  assert.ok(globalStyles.includes('@media (prefers-reduced-motion: reduce)'));
});


test('component styles consume semantic color tokens instead of palette references', () => {
  const componentStyles = globalStyles.slice(globalStyles.indexOf('/* Homepage prototype */'));
  assert.doesNotMatch(componentStyles, /var\(--color-(?:warm-cream|deep-charcoal|pure-white|soft-border|teal|burgundy|terracotta|deep-sage|sand-orange|soft-rose|soft-coral|pastel-yellow|warm-sand)\)/);
  for (const token of ['--color-bg-inverse','--color-accent-warm','--color-action-primary-bg','--color-action-primary-text','--color-action-secondary-bg','--color-action-secondary-text','--color-text-inverse-muted']) assert.ok(globalStyles.includes(token + ':'), 'missing semantic token ' + token);
  assert.ok(globalStyles.includes('.cta-section .button-link:focus-visible'));
  assert.ok(globalStyles.includes('.cta-section .button-link--primary'));
  assert.ok(siteFooter.includes('site-footer__context'));
  assert.doesNotMatch(siteFooter, /text-slate-400/);
});
