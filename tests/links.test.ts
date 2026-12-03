import { test } from 'node:test';
import assert from 'node:assert/strict';

import type { ContentDocument } from '../src/lib/content/types.ts';
import { isExternalUrl, resolveTargetPath } from '../src/lib/content/links.ts';

const documents: ContentDocument[] = [
  { kind: 'homepage', filePath: 'home-id.md', data: { id: 1, locale: 'id', slug: 'home' }, body: '' },
  { kind: 'page', filePath: 'about-us-id.md', data: { id: 20, locale: 'id', slug: 'about-us' }, body: '' },
  {
    kind: 'service',
    filePath: 'environmental-consulting-licensing-en.md',
    data: { id: 101, locale: 'en', slug: 'environmental-consulting-licensing' },
    body: '',
  },
];

test('resolveTargetPath resolves homepage, page, and service IDs', () => {
  assert.equal(resolveTargetPath(1, documents), '/');
  assert.equal(resolveTargetPath(20, documents), '/about-us');
  assert.equal(
    resolveTargetPath(101, documents),
    '/en/services/environmental-consulting-licensing',
  );
});

test('resolveTargetPath returns null for unknown or menu IDs', () => {
  assert.equal(resolveTargetPath(999, documents), null);
  assert.equal(
    resolveTargetPath(10, [
      { kind: 'menu', filePath: 'header-id.md', data: { id: 10, locale: 'id', slug: 'header-id' }, body: '' },
    ]),
    null,
  );
});

test('isExternalUrl distinguishes absolute and internal URLs', () => {
  assert.equal(isExternalUrl('https://example.com'), true);
  assert.equal(isExternalUrl('http://example.com'), true);
  assert.equal(isExternalUrl('/about-us'), false);
  assert.equal(isExternalUrl('#kontak'), false);
  assert.equal(isExternalUrl('mailto:halo@example.com'), false);
});
