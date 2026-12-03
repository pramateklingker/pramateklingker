import type { ContentDocument } from './types';
import { routePathFor } from './routes';

const RESOLVABLE_MENU_TARGETS = new Set(['homepage', 'page', 'service']);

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

export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
