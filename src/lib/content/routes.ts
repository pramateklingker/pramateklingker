import type { Locale } from '../validation/common';
import type { ContentKind } from '../validation/content-schemas';
import type { ContentDocument, RouteEntry } from './types';

export function routePathFor(kind: ContentKind, locale: Locale, slug: string): string | null {
  if (kind === 'menu') {
    return null;
  }

  if (kind === 'homepage') {
    return locale === 'id' ? '/' : '/en';
  }

  const prefix = locale === 'id' ? '' : '/en';

  switch (kind) {
    case 'page':
      return `${prefix}/${slug}`;
    case 'service':
      return `${prefix}/services/${slug}`;
    case 'article':
      return `${prefix}/articles/${slug}`;
    case 'category':
      return `${prefix}/articles/category/${slug}`;
  }
}

function readIdentity(document: ContentDocument): { id: number; locale: Locale; slug: string } {
  const { id, locale, slug } = document.data;

  if (typeof id !== 'number' || !Number.isInteger(id) || id <= 0) {
    throw new Error(`${document.filePath}: document id must be a positive integer.`);
  }
  if (locale !== 'id' && locale !== 'en') {
    throw new Error(`${document.filePath}: locale must be "id" or "en".`);
  }
  if (typeof slug !== 'string' || slug.length === 0) {
    throw new Error(`${document.filePath}: slug must be a non-empty string.`);
  }

  return { id, locale, slug };
}

export function buildRouteManifest(documents: ContentDocument[]): RouteEntry[] {
  const routes: RouteEntry[] = [];

  for (const document of documents) {
    if (document.kind === 'menu') {
      continue;
    }

    const { id, locale, slug } = readIdentity(document);
    const path = routePathFor(document.kind, locale, slug);

    if (path === null) {
      continue;
    }

    routes.push({ path, kind: document.kind, id, locale, slug });
  }

  routes.sort((left, right) => (left.path < right.path ? -1 : left.path > right.path ? 1 : 0));

  const seen = new Map<string, RouteEntry>();
  for (const route of routes) {
    const duplicate = seen.get(route.path);
    if (duplicate) {
      throw new Error(
        `Duplicate route ${route.path}: ${duplicate.kind} #${duplicate.id} and ${route.kind} #${route.id}.`,
      );
    }
    seen.set(route.path, route);
  }

  return routes;
}
