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

test('case-study-grid renders image fallbacks, tags, outcomes, and optional detail links', () => {
  const source = readBlock('CaseStudyGridBlock');
  assert.match(source, /item\.image/);
  assert.match(source, /case-study-card__visual/);
  assert.match(source, /item\.tags/);
  assert.match(source, /item\.outcome/);
  assert.match(source, /item\.href/);
  assert.match(source, /aria-labelledby=/);
});

test('content-section values-split places its heading beside numbered principles', () => {
  const source = readBlock('ContentSectionBlock');
  assert.match(source, /isValuesSplit/);
  assert.match(source, /content-section--values-split/);
  assert.match(source, /content-items--values-split/);
  assert.match(source, /itemsLayout/);
});


test('content-section feature-list centers its heading and renders an icon-led grid variant', () => {
  const source = readBlock('ContentSectionBlock');
  assert.match(source, /isFeatureList/);
  assert.match(source, /content-section--feature-list/);
  assert.match(source, /align=\{isFeatureList \? 'center' : 'left'\}/);
  assert.match(source, /layout === 'feature-list'/);
});


test('timeline renderer uses a semantic ordered list, configurable milestone icons, and an accessible section heading', () => {
  const source = readBlock('TimelineBlock');
  assert.match(source, /<ol class="timeline-list">/);
  assert.match(source, /<time class="timeline-item__date">/);
  assert.match(source, /item\.highlight/);
  assert.match(source, /item\.icon/);
  assert.match(source, /aria-labelledby=/);
});


test('CTA renderer uses a centered panel, semantic heading, and one action region', () => {
  const source = readBlock('CtaBlock');
  assert.match(source, /cta-section__panel/);
  assert.match(source, /SectionHeading/);
  assert.match(source, /cta-section__actions/);
  assert.match(source, /aria-labelledby=/);
  assert.match(source, /block\.action/);
});
