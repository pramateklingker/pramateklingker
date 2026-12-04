import type { Locale } from '../validation/common';
import type { ContentKind } from '../validation/content-schemas';
import type { ContentDocument } from './types';
import { routePathFor } from './routes';

const RESOLVABLE_MENU_TARGETS = new Set(['homepage', 'page', 'service']);

interface ResolvableDocument {
  kind: string;
  data: Record<string, any>;
}

interface MenuResolutionContext {
  locale: Locale;
  pages: ResolvableDocument[];
  services: ResolvableDocument[];
  homepages: ResolvableDocument[];
}

export function resolveTargetPath(pageId: number, all: ContentDocument[]): string | null {
  const target = all.find(
    (document) => document.data.id === pageId && RESOLVABLE_MENU_TARGETS.has(document.kind),
  );

  if (!target) {
    return null;
  }

  const { locale, slug } = target.data;
  if ((locale !== 'id' && locale !== 'en') || typeof slug !== 'string') {
    return null;
  }

  return routePathFor(target.kind, locale, slug);
}

/**
 * Resolve a menu entry to a clickable href. Explicit `url` targets win; content
 * `pageId` targets are resolved against the documents for the active locale
 * only. An unresolvable entry returns `#` so the failure is visible in QA.
 */
export function resolveMenuHref(
  item: { pageId?: number; url?: string },
  context: MenuResolutionContext,
): string {
  if (typeof item.url === 'string' && item.url.length > 0) {
    return item.url;
  }

  if (typeof item.pageId !== 'number') {
    return '#';
  }

  const target = [...context.homepages, ...context.pages, ...context.services].find(
    (entry) =>
      Number(entry.data.id) === item.pageId &&
      entry.data.locale === context.locale &&
      RESOLVABLE_MENU_TARGETS.has(entry.kind),
  );

  if (!target) {
    return '#';
  }

  const slug = target.data.slug;
  if (typeof slug !== 'string' || slug.length === 0) {
    return '#';
  }

  return routePathFor(target.kind as ContentKind, context.locale, slug) ?? '#';
}

export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
