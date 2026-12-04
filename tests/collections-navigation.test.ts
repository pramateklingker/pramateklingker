import { test } from 'node:test';
import assert from 'node:assert/strict';

import { menuItemSchema } from '../src/lib/validation/common.ts';
import { routePathFor } from '../src/lib/content/routes.ts';

test('service collection menu items resolve to clickable localized collection URLs', () => {
  assert.deepEqual(menuItemSchema.parse({ label: 'Layanan Kami', url: '/services/' }), {
    label: 'Layanan Kami',
    url: '/services/',
  });
  assert.deepEqual(menuItemSchema.parse({ label: 'Services', url: '/en/services/' }), {
    label: 'Services',
    url: '/en/services/',
  });
});

test('article collection menu items resolve to localized collection URLs', () => {
  assert.equal(menuItemSchema.parse({ label: 'Artikel', url: '/articles/' }).url, '/articles/');
  assert.equal(menuItemSchema.parse({ label: 'Articles', url: '/en/articles/' }).url, '/en/articles/');
});

test('article detail routes are generated for both locales', () => {
  assert.equal(routePathFor('article', 'id', 'panduan-amdal'), '/articles/panduan-amdal');
  assert.equal(routePathFor('article', 'en', 'amdal-guide'), '/en/articles/amdal-guide');
});
