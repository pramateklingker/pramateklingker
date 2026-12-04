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
const heroBlock = readFileSync(new URL('../src/components/blocks/HeroBlock.astro', import.meta.url), 'utf8');
const ctaBlock = readFileSync(new URL('../src/components/blocks/CtaBlock.astro', import.meta.url), 'utf8');
const serviceCard = readFileSync(new URL('../src/components/ui/ServiceCard.astro', import.meta.url), 'utf8');
const buttonLink = readFileSync(new URL('../src/components/ui/ButtonLink.astro', import.meta.url), 'utf8');
const sectionHeading = readFileSync(new URL('../src/components/ui/SectionHeading.astro', import.meta.url), 'utf8');
const container = readFileSync(new URL('../src/components/ui/Container.astro', import.meta.url), 'utf8');
const renderedShell = [homepage, siteLayout, siteHeader, siteFooter, blockRenderer, heroBlock, ctaBlock, serviceCard, buttonLink, sectionHeading, container, breadcrumb, menuItem].join('\n');

const themeBlock = globalStyles.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';
const themeTokens = new Map<string, string>();
for (const match of themeBlock.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
  const name = match[1];
  const value = match[2];
  if (name && value) themeTokens.set(name, value.trim());
}

function resolveThemeColor(token: string, seen: Set<string> = new Set()): string {
  const value = themeTokens.get(token);
  if (value === undefined) throw new Error(`missing color token ${token}`);
  if (seen.has(token)) throw new Error(`circular color token reference at ${token}`);
  seen.add(token);
  const reference = /^var\((--[\w-]+)\)$/.exec(value);
  if (reference?.[1]) return resolveThemeColor(reference[1], seen);
  const mix = /^color-mix\(in srgb,\s*var\((--[\w-]+)\)\s+([\d.]+)%,\s*var\((--[\w-]+)\)\)$/i.exec(value);
  if (mix?.[1] && mix[2] && mix[3]) {
    const first = resolveThemeColor(mix[1], new Set(seen));
    const second = resolveThemeColor(mix[3], new Set(seen));
    const firstChannels = [1, 3, 5].map((offset) => Number.parseInt(first.slice(offset, offset + 2), 16)) as [number, number, number];
    const secondChannels = [1, 3, 5].map((offset) => Number.parseInt(second.slice(offset, offset + 2), 16)) as [number, number, number];
    const weight = Number(mix[2]) / 100;
    const mixedChannels = [
      (firstChannels[0] * weight) + (secondChannels[0] * (1 - weight)),
      (firstChannels[1] * weight) + (secondChannels[1] * (1 - weight)),
      (firstChannels[2] * weight) + (secondChannels[2] * (1 - weight)),
    ];
    return '#' + mixedChannels.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('');
  }
  return value;
}

function relativeLuminance(hex: string): number {
  assert.match(hex, /^#[\da-f]{6}$/i, `expected resolved sRGB HEX, received ${hex}`);
  const channels = [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255) as [number, number, number];
  const linear = channels.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4) as [number, number, number];
  return (0.2126 * linear[0]) + (0.7152 * linear[1]) + (0.0722 * linear[2]);
}

function contrastRatio(foregroundToken: string, backgroundToken: string): number {
  const foreground = relativeLuminance(resolveThemeColor(foregroundToken));
  const background = relativeLuminance(resolveThemeColor(backgroundToken));
  const lighter = Math.max(foreground, background);
  const darker = Math.min(foreground, background);
  return (lighter + 0.05) / (darker + 0.05);
}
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
    assert.ok(className === 'hero' ? renderedShell.includes('class="hero ') : className === 'cta-section' ? ctaBlock.includes('cta-section') : renderedShell.includes(`class="${className}"`), `rendered shell is missing ${className}`);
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

test('semantic text and action token pairs meet WCAG AA contrast thresholds', () => {
  const pairs: Array<[string, string, number]> = [
    ['--color-text-primary', '--color-bg-canvas', 4.5],
    ['--color-text-primary', '--color-bg-surface', 4.5],
    ['--color-text-link', '--color-bg-canvas', 4.5],
    ['--color-text-link', '--color-bg-surface', 4.5],
    ['--color-text-primary', '--color-brand-primary', 4.5],
    ['--color-action-primary-text', '--color-action-primary-bg', 4.5],
    ['--color-action-secondary-text', '--color-action-secondary-bg', 4.5],
    ['--color-action-on-inverse-text', '--color-action-on-inverse-bg', 4.5],
    ['--color-text-inverse', '--color-bg-inverse', 4.5],
    ['--color-text-inverse', '--color-brand-primary-strong', 4.5],
    ['--color-text-inverse-muted', '--color-bg-inverse', 4.5],
  ];

  for (const [foreground, background, minimum] of pairs) {
    const ratio = contrastRatio(foreground, background);
    assert.ok(ratio >= minimum, `${foreground} on ${background} is ${ratio.toFixed(2)}:1; expected at least ${minimum}:1`);
  }
});

test('focus indicator color meets non-text contrast on light canvas and surface', () => {
  for (const background of ['--color-bg-canvas', '--color-bg-surface']) {
    const ratio = contrastRatio('--color-focus-ring', background);
    assert.ok(ratio >= 3, `focus ring on ${background} is only ${ratio.toFixed(2)}:1`);
  }
  const inverseSurfaceRatio = contrastRatio('--color-text-inverse', '--color-action-primary-bg');
  assert.ok(inverseSurfaceRatio >= 3, `inverse focus ring on CTA surface is only ${inverseSurfaceRatio.toFixed(2)}:1`);
  assert.ok(globalStyles.includes('.cta-section .button-link:focus-visible'));
});

test('interaction styles support pressed, increased-contrast, and forced-color modes', () => {
  assert.ok(globalStyles.includes('.button-link:active'));
  assert.ok(globalStyles.includes('@media (prefers-contrast: more)'));
  assert.ok(globalStyles.includes('@media (forced-colors: active)'));
  assert.ok(globalStyles.includes('outline-color: Highlight'));
  assert.ok(globalStyles.includes('border: 1px solid CanvasText'));
});

 
test('rich text uses its reading container without applying a second gutter', () => {
  const richTextRule = globalStyles.match(/\.rich-text\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.match(richTextRule, /width:\s*auto/);
  assert.match(richTextRule, /margin-inline:\s*0/);
  assert.ok(globalStyles.includes('.container--reading'));
});
