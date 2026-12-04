import { test } from 'node:test';
import assert from 'node:assert/strict';

import type { Locale } from '../src/lib/validation/common.ts';
import { getAllDocuments } from '../src/lib/content/load.ts';
import { resolveMenuHref } from '../src/lib/content/links.ts';

interface MenuItem {
  label: string;
  pageId?: number;
  url?: string;
  children?: MenuItem[];
}

function assertNoDeadLinks(items: MenuItem[], context: Parameters<typeof resolveMenuHref>[1], trail: string) {
  for (const item of items) {
    const label = `${trail} > ${item.label}`;
    assert.notEqual(resolveMenuHref(item, context), '#', `menu item tanpa tujuan: ${label}`);
    if (item.children?.length) {
      assertNoDeadLinks(item.children, context, label);
    }
  }
}

test('setiap item menu header dapat di-resolve menjadi tautan yang bisa diklik', async () => {
  const documents = await getAllDocuments();

  for (const locale of ['id', 'en'] as Locale[]) {
    const menu = documents.find(
      (document) =>
        document.kind === 'menu' &&
        document.data.locale === locale &&
        document.data.location === 'header',
    );
    assert.ok(menu, `menu header ${locale} harus ada`);

    const context = {
      locale,
      pages: documents.filter((document) => document.kind === 'page' && document.data.locale === locale),
      services: documents.filter(
        (document) => document.kind === 'service' && document.data.locale === locale,
      ),
      homepages: documents.filter(
        (document) => document.kind === 'homepage' && document.data.locale === locale,
      ),
    };

    assertNoDeadLinks(menu.data.items as MenuItem[], context, locale);
  }
});

test('menu daftar layanan dan artikel menunjuk route indeks yang benar', async () => {
  const documents = await getAllDocuments();

  const expected: Array<[Locale, string, string]> = [
    ['id', 'Layanan Kami', '/services'],
    ['id', 'Artikel', '/articles'],
    ['en', 'Services', '/en/services'],
    ['en', 'Articles', '/en/articles'],
  ];

  for (const [locale, label, href] of expected) {
    const menu = documents.find(
      (document) =>
        document.kind === 'menu' &&
        document.data.locale === locale &&
        document.data.location === 'header',
    );
    assert.ok(menu);

    const item = (menu.data.items as MenuItem[]).find((entry) => entry.label === label);
    assert.ok(item, `item menu "${label}" (${locale}) harus ada`);

    const context = {
      locale,
      pages: documents.filter((document) => document.kind === 'page' && document.data.locale === locale),
      services: documents.filter(
        (document) => document.kind === 'service' && document.data.locale === locale,
      ),
      homepages: documents.filter(
        (document) => document.kind === 'homepage' && document.data.locale === locale,
      ),
    };

    assert.equal(resolveMenuHref(item, context), href);
  }
});
