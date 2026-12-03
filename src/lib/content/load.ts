import { getCollection } from 'astro:content';
import type { Locale } from '../validation/common';
import type { ContentKind } from '../validation/content-schemas';
import type { ContentDocument, RouteEntry } from './types';
import { buildRouteManifest } from './routes';

const KINDS: ContentKind[] = ['homepage', 'menu', 'page', 'service', 'article', 'category'];

export async function getAllDocuments(): Promise<ContentDocument[]> {
  const documents: ContentDocument[] = [];

  for (const kind of KINDS) {
    const entries = await getCollection(kind);
    for (const entry of entries) {
      documents.push({
        kind,
        filePath: entry.filePath ?? `${kind}/${entry.id}.md`,
        data: entry.data as Record<string, unknown>,
        body: entry.body ?? '',
      });
    }
  }

  return documents;
}

export async function getHomepage(locale: Locale): Promise<ContentDocument | undefined> {
  const docs = await getAllDocuments();
  return docs.find((doc) => doc.kind === 'homepage' && doc.data.locale === locale);
}

export async function getPages(locale: Locale): Promise<ContentDocument[]> {
  const docs = await getAllDocuments();
  return docs.filter((doc) => doc.kind === 'page' && doc.data.locale === locale);
}

export async function getPage(locale: Locale, slug: string): Promise<ContentDocument | undefined> {
  const pages = await getPages(locale);
  return pages.find((doc) => doc.data.slug === slug);
}

export async function getServices(locale: Locale): Promise<ContentDocument[]> {
  const docs = await getAllDocuments();
  return docs.filter((doc) => doc.kind === 'service' && doc.data.locale === locale);
}

export async function getService(locale: Locale, slug: string): Promise<ContentDocument | undefined> {
  const services = await getServices(locale);
  return services.find((doc) => doc.data.slug === slug);
}

export async function getArticles(locale: Locale): Promise<ContentDocument[]> {
  const docs = await getAllDocuments();
  const articles = docs.filter((doc) => doc.kind === 'article' && doc.data.locale === locale);

  articles.sort((left, right) => {
    const leftDate = String(left.data.publishedDate ?? '');
    const rightDate = String(right.data.publishedDate ?? '');
    if (leftDate !== rightDate) {
      return rightDate.localeCompare(leftDate);
    }
    const leftId = Number(left.data.id ?? 0);
    const rightId = Number(right.data.id ?? 0);
    return leftId - rightId;
  });

  return articles;
}

export async function getArticle(locale: Locale, slug: string): Promise<ContentDocument | undefined> {
  const articles = await getArticles(locale);
  return articles.find((doc) => doc.data.slug === slug);
}

export async function getCategories(locale: Locale): Promise<ContentDocument[]> {
  const docs = await getAllDocuments();
  return docs.filter((doc) => doc.kind === 'category' && doc.data.locale === locale);
}

export async function getCategory(locale: Locale, slug: string): Promise<ContentDocument | undefined> {
  const categories = await getCategories(locale);
  return categories.find((doc) => doc.data.slug === slug);
}

export async function getMenu(locale: Locale, location: 'header' | 'footer'): Promise<ContentDocument | undefined> {
  const docs = await getAllDocuments();
  return docs.find(
    (doc) => doc.kind === 'menu' && doc.data.locale === locale && doc.data.location === location,
  );
}

export async function getRouteManifest(): Promise<RouteEntry[]> {
  const docs = await getAllDocuments();
  return buildRouteManifest(docs);
}
