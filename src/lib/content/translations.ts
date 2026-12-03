import type { Locale } from '../validation/common';
import type { ContentKind } from '../validation/content-schemas';
import type { Alternate, ContentDocument } from './types';
import { routePathFor } from './routes';

const TRANSLATION_FIELD: Partial<Record<ContentKind, string>> = {
  homepage: 'translationHomepageId',
  page: 'translationPageId',
  service: 'translationServiceId',
  article: 'translationArticleId',
  category: 'translationCategoryId',
};

function documentPath(document: ContentDocument): string | null {
  const { locale, slug } = document.data;
  if ((locale !== 'id' && locale !== 'en') || typeof slug !== 'string') {
    return null;
  }
  return routePathFor(document.kind, locale, slug);
}

export function findTranslation(
  document: ContentDocument,
  all: ContentDocument[],
): ContentDocument | undefined {
  const field = TRANSLATION_FIELD[document.kind];
  if (!field) {
    return undefined;
  }

  const targetId = document.data[field];
  if (typeof targetId !== 'number') {
    return undefined;
  }

  const target = all.find(
    (candidate) => candidate.kind === document.kind && candidate.data.id === targetId,
  );
  if (!target) {
    return undefined;
  }

  const targetField = TRANSLATION_FIELD[target.kind];
  if (!targetField || target.data[targetField] !== document.data.id) {
    return undefined;
  }

  return target;
}

export function getAlternates(document: ContentDocument, all: ContentDocument[]): Alternate[] {
  const target = findTranslation(document, all);
  if (!target) {
    return [];
  }

  const selfPath = documentPath(document);
  const targetPath = documentPath(target);
  if (!selfPath || !targetPath) {
    return [];
  }

  const selfLocale = document.data.locale as Locale;
  const targetLocale = target.data.locale as Locale;

  return [
    { locale: selfLocale, path: selfPath },
    { locale: targetLocale, path: targetPath },
  ];
}
