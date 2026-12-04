import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const globalStyles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const contentSectionBlock = readFileSync(new URL('../src/components/blocks/ContentSectionBlock.astro', import.meta.url), 'utf8');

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

test('page and service headers no longer wrap blocks in constrained containers', () => {
  const headerRule = globalStyles.match(/\.page-template__header,\s*\n\.service-page__header\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.match(headerRule, /width:\s*min\(calc\(100% - 2 \* var\(--layout-gutter\)\), var\(--layout-content-reading\)\)/);
  assert.match(headerRule, /margin-inline:\s*auto/);
  assert.match(headerRule, /padding-block:\s*clamp\(2\.5rem, 6vw, 4\.5rem\)/);
});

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

test('faq uses a native details accordion with a CSS indicator', () => {
  assert.ok(globalStyles.includes('.faq-item'));
  assert.ok(globalStyles.includes('.faq-item__indicator'));
  assert.match(globalStyles, /\.faq-item\[open\]\s+\.faq-item__indicator/);
  assert.match(globalStyles, /\.faq-item summary\s*\{[\s\S]*?cursor:\s*pointer/);
});

test('howto provides default steps plus dedicated timeline and compact layouts', () => {
  assert.ok(globalStyles.includes('.howto-steps'), 'missing default steps layout');
  for (const layout of ['timeline', 'compact']) {
    assert.ok(globalStyles.includes(`.howto-block--${layout}`), `missing howto layout ${layout}`);
  }
  assert.ok(globalStyles.includes('.howto-step__number'));
});

test('howto provides default steps plus dedicated timeline and compact layouts', () => {
  assert.ok(globalStyles.includes('.howto-steps'), 'missing default steps layout');
  for (const layout of ['timeline', 'compact']) {
    assert.ok(globalStyles.includes(`.howto-block--${layout}`), `missing howto layout ${layout}`);
  }
  assert.ok(globalStyles.includes('.howto-step__number'));
});


const serviceContent = readFileSync(
  new URL('../src/content/service/konsultasi-perizinan-lingkungan-id.md', import.meta.url),
  'utf8',
);

test('environmental consulting service uses structured editorial blocks, not rich-text', () => {
  assert.doesNotMatch(serviceContent, /component:\s*rich-text/);
  for (const component of ['heading', 'paragraph', 'content-section', 'howto', 'faq', 'cta']) {
    assert.match(serviceContent, new RegExp('component:\\s*' + component));
  }
  assert.match(serviceContent, /layout:\s*bento/);
  assert.match(serviceContent, /layout:\s*timeline/);
});

test('service detail has responsive editorial hero and controlled reading rhythm', () => {
  assert.match(globalStyles, /\.service-page__header\s*\{[\s\S]*?grid-template-columns:/);
  assert.match(globalStyles, /\.service-page \.paragraph-block p\s*\{[\s\S]*?max-width:\s*68ch/);
  assert.match(globalStyles, /@media \(max-width: 48rem\)\s*\{[\s\S]*?\.service-page__header/);
});


test('environmental consulting service applies the approved brand color palette', () => {
  assert.match(globalStyles, /\.service-page__header\s*\{[\s\S]*?background:\s*var\(--color-bg-canvas\)/);
  assert.match(globalStyles, /\.service-page__eyebrow\s*\{[\s\S]*?background:\s*var\(--color-brand-primary\)/);
  assert.match(globalStyles, /\.service-page__header h1\s*\{[\s\S]*?color:\s*var\(--color-brand-character\)/);
  assert.match(globalStyles, /\.service-page \.heading-block h2\s*\{[\s\S]*?border-left:[\s\S]*?var\(--color-brand-primary\)/);
});


test('service cards and service detail blocks use the shared Pramatek card treatment', () => {
  assert.match(globalStyles, /\.service-card\s*\{[\s\S]*?background:[\s\S]*?var\(--color-bg-surface\)/);
  assert.match(globalStyles, /\.service-page \.content-items--bento \.content-item\s*\{[\s\S]*?var\(--color-brand-primary\)/);
  assert.match(globalStyles, /\.service-page \.content-items--feature \.content-item\s*\{[\s\S]*?var\(--color-brand-character\)/);
  assert.match(globalStyles, /\.service-page \.faq-item\[open\]\s*\{[\s\S]*?var\(--color-surface-soft\)/);
  assert.match(globalStyles, /\.service-page \.heading-block,\s*\n\.service-page \.paragraph-block\s*\{\s*background:\s*transparent/);
  assert.match(globalStyles, /prefers-reduced-motion:\s*reduce/);
});


test('feature-list content uses accessible teal icon markers and editorial feature rows', () => {
  assert.match(contentSectionBlock, /layout === 'feature-list'/);
  assert.match(contentSectionBlock, /<svg viewBox="0 0 24 24"/);
  assert.match(globalStyles, /\.service-page \.content-items--feature \.content-item__number[\s\S]*?background:\s*var\(--color-brand-primary\)/);
  assert.match(globalStyles, /\.service-page \.content-items--feature \.content-item p[\s\S]*?color:\s*var\(--color-text-secondary\)/);
});

test('case-study grid uses responsive cards and semantic Pramatek brand tokens', () => {
  for (const selector of ['.case-study-grid__list', '.case-study-card__inner', '.case-study-card__media', '.case-study-card__tags', '.case-study-card__outcome']) {
    assert.ok(globalStyles.includes(selector), `missing ${selector}`);
  }
  assert.match(globalStyles, /\.case-study-grid__list\s*\{[\s\S]*?repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(globalStyles, /@media \(max-width: 64rem\)[\s\S]*?\.case-study-grid__list \{ grid-template-columns: repeat\(2/);
  assert.match(globalStyles, /@media \(max-width: 42rem\)[\s\S]*?\.case-study-grid__list \{ grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(globalStyles, /\.case-study-card__content h3[\s\S]*?var\(--color-brand-character\)/);
  assert.match(globalStyles, /\.case-study-card__tags li[\s\S]*?var\(--color-brand-primary-strong\)/);
  assert.match(globalStyles, /prefers-reduced-motion:\s*reduce[\s\S]*?\.case-study-card__inner/);
});

test('values-split uses asymmetric desktop columns, teal markers, and mobile stacking', () => {
  assert.match(globalStyles, /\.content-section--values-split > \.container[\s\S]*?grid-template-columns:\s*minmax\(0, 0\.88fr\) minmax\(0, 1\.12fr\)/);
  assert.match(globalStyles, /\.content-items--values-split \.content-item__number[\s\S]*?border-radius:\s*50%/);
  assert.match(globalStyles, /\.content-items--values-split \.content-item__number[\s\S]*?var\(--color-brand-primary\)/);
  assert.match(globalStyles, /@media \(max-width: 48rem\)[\s\S]*?\.content-section--values-split > \.container[\s\S]*?grid-template-columns:\s*1fr/);
});


test('feature-list uses a centered intro and responsive three-column icon-led layout', () => {
  assert.match(globalStyles, /\.content-section--feature-list \.section-heading\s*\{[\s\S]*?text-align:\s*center/);
  assert.match(globalStyles, /\.content-section--feature-list \.content-items--feature\s*\{[\s\S]*?repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(globalStyles, /@media \(max-width: 64rem\)[\s\S]*?\.content-section--feature-list \.content-items--feature\s*\{[\s\S]*?repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(globalStyles, /@media \(max-width: 42rem\)[\s\S]*?\.content-section--feature-list \.content-items--feature\s*\{[\s\S]*?minmax\(0, 1fr\)/);
  assert.match(globalStyles, /\.content-section--feature-list \.content-item__number svg\s*\{[\s\S]*?stroke:\s*currentColor/);
});


test('timeline alternates milestones on desktop and stacks to one rail on mobile', () => {
  assert.match(globalStyles, /\.timeline-track::before[\s\S]*?left:\s*50%/);
  assert.match(globalStyles, /\.timeline-item:nth-child\(odd\)[\s\S]*?text-align:\s*right/);
  assert.match(globalStyles, /\.timeline-item:nth-child\(even\)[\s\S]*?transform:\s*translateY/);
  assert.match(globalStyles, /@media \(max-width: 48rem\)[\s\S]*?\.timeline-list\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0, 1fr\)/);
  assert.match(globalStyles, /\.timeline-item--highlight \.timeline-item__marker[\s\S]*?var\(--color-brand-primary\)/);
  assert.match(globalStyles, /prefers-reduced-motion:\s*reduce[\s\S]*?\.timeline-item/);
});


test('CTA panel has distinct brand surfaces, centered content, and responsive spacing', () => {
  for (const selector of ['.cta-section__panel', '.cta-section--primary', '.cta-section--secondary', '.cta-section--ghost', '.cta-section__actions']) {
    assert.ok(globalStyles.includes(selector), `missing CTA rule ${selector}`);
  }
  assert.match(globalStyles, /\.cta-section \.cta-section__panel\s*\{[\s\S]*?max-width|\.cta-section \.cta-section__panel\s*\{[\s\S]*?width:\s*min\(100%, 52rem\)/);
  assert.match(globalStyles, /@media \(max-width: 48rem\)[\s\S]*?\.cta-section \.cta-section__panel/);
  assert.match(globalStyles, /\.cta-section--primary\s*\{[\s\S]*?var\(--color-brand-character\)/);
  assert.match(globalStyles, /\.cta-section--secondary\s*\{[\s\S]*?var\(--color-brand-primary\)/);
});


test('simple blocks receive distinct editorial presentation rather than browser-default styling', () => {
  for (const selector of ['.heading-block h2', '.paragraph-block p', '.contact-panel__list li', '.rich-text blockquote', '.rich-text th']) {
    assert.ok(globalStyles.includes(selector), `missing presentation rule ${selector}`);
  }
  assert.match(globalStyles, /\.contact-panel__list\s*\{[\s\S]*?grid-template-columns:\s*repeat\(2/);
  assert.match(globalStyles, /@media \(max-width: 48rem\)[\s\S]*?\.contact-panel__list\s*\{\s*grid-template-columns:\s*minmax\(0, 1fr\)/);
});

test('FAQ, how-to, and timeline blocks use layered editorial cards and clear hierarchy', () => {
  for (const selector of ['.faq-item[open]', '.howto-step__number', '.timeline-item__content', '.timeline-item--highlight .timeline-item__content']) {
    assert.ok(globalStyles.includes(selector), `missing presentation rule ${selector}`);
  }
});
