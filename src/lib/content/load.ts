import type { Locale } from '../validation/common';
import type { ContentDocument, RouteEntry } from './types';
import { buildRouteManifest } from './routes';
import { validateContent } from '../validation/validate';

export async function getAllDocuments(): Promise<ContentDocument[]> {
  const result = await validateContent(process.cwd());
  return result.documents;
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

export async function getArticles(locale: Locale): Promise<ContentDocument[]> {
  const docs = await getAllDocuments();
  return docs.filter((doc) => doc.kind === 'article' && doc.data.locale === locale);
}

export async function getPublishedArticles(locale: Locale): Promise<ContentDocument[]> {
  const articles = await getArticles(locale);
  return articles.filter((doc) => !doc.data.draft);
}

export async function getPublishedServices(locale: Locale): Promise<ContentDocument[]> {
  const services = await getServices(locale);
  return services.filter((doc) => !doc.data.draft);
}

export async function getService(locale: Locale, slug: string): Promise<ContentDocument | undefined> {
  const services = await getServices(locale);
  return services.find((doc) => doc.data.slug === slug);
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
