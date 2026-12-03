import type { ContentDocument, RouteEntry } from '../content/types';

export interface ResolvedSeo {
  title: string;
  description: string;
  canonical: string;
}

function readNonEmptyString(value: unknown, field: string, filePath: string): string {
  if (typeof value !== 'string' || value.length === 0) {
    throw new Error(`${filePath}: ${field} must be a non-empty string.`);
  }
  return value;
}

function isAbsoluteHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function resolveSeo(
  document: ContentDocument,
  route: RouteEntry,
  siteUrl: string,
): ResolvedSeo {
  const data = document.data;
  const seo = typeof data.seo === 'object' && data.seo !== null ? (data.seo as Record<string, unknown>) : {};

  const fallbackTitle = readNonEmptyString(data.title, 'title', document.filePath);
  const fallbackDescription = readNonEmptyString(data.description, 'description', document.filePath);

  const title =
    typeof seo.title === 'string' && seo.title.length > 0 ? seo.title : fallbackTitle;
  const description =
    typeof seo.description === 'string' && seo.description.length > 0
      ? seo.description
      : fallbackDescription;

  let canonical: string;
  if (typeof seo.canonical === 'string' && seo.canonical.length > 0) {
    if (!isAbsoluteHttpUrl(seo.canonical)) {
      throw new Error(
        `${document.filePath}: seo.canonical must be an absolute http(s) URL, received "${seo.canonical}".`,
      );
    }
    canonical = seo.canonical;
  } else {
    canonical = new URL(route.path, siteUrl).toString();
  }

  return { title, description, canonical };
}
