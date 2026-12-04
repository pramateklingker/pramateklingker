import type { ContentDocument, RouteEntry } from '../content/types';

const ORGANIZATION_NAME = 'PT Pramatek Andal Analitika';

export interface JsonLdInput {
  document: ContentDocument;
  route: RouteEntry;
  siteUrl: string;
  alternates: Array<{ locale: string; path: string }>;
}

export interface BlockJsonLdInput {
  id: number;
  component: string;
  schema?: { type: string };
  content?: string;
}

function stripUndefined(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stripUndefined);
  }
  if (value && typeof value === 'object') {
    const entries = Object.entries(value)
      .filter(([, nested]) => nested !== undefined)
      .map(([key, nested]) => [key, stripUndefined(nested)]);
    return Object.fromEntries(entries);
  }
  return value;
}

function absoluteUrl(siteUrl: string, path: string): string {
  return new URL(path, siteUrl).toString();
}

/**
 * Build Schema.org only for block types with an explicit registry mapping.
 * rich-text/WebPageElement maps its visible editorial text to CreativeWork.text.
 */
export function buildBlockJsonLd(
  block: BlockJsonLdInput,
  pageUrl: string,
): Record<string, unknown> | undefined {
  if (
    block.component !== 'rich-text'
    || block.schema?.type !== 'WebPageElement'
    || typeof block.content !== 'string'
    || block.content.trim().length === 0
  ) {
    return undefined;
  }

  const canonicalPageUrl = new URL(pageUrl).toString();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPageElement',
    '@id': `${canonicalPageUrl}#block-${block.id}`,
    isPartOf: { '@id': canonicalPageUrl },
    text: block.content.trim(),
  };
}

export function buildJsonLd(input: JsonLdInput): Record<string, unknown> {
  const { document, route, siteUrl, alternates } = input;
  const data = document.data;
  const url = absoluteUrl(siteUrl, route.path);
  const locale = typeof data.locale === 'string' ? data.locale : 'id';

  const organization = {
    '@type': 'Organization',
    '@id': absoluteUrl(siteUrl, '/#organization'),
    name: ORGANIZATION_NAME,
    url: siteUrl,
  };

  const schema = typeof data.schema === 'object' && data.schema !== null ? (data.schema as Record<string, unknown>) : {};
  const declaredType = typeof schema.type === 'string' && schema.type.length > 0 ? schema.type : undefined;

  const common: Record<string, unknown> = {
    '@id': `${url}#${document.kind}`,
    name: data.title,
    description: data.description,
    url,
    inLanguage: locale,
  };

  const workTranslation = alternates
    .filter((alternate) => alternate.locale !== locale)
    .map((alternate) => absoluteUrl(siteUrl, alternate.path));
  if (workTranslation.length > 0) {
    common['workTranslation'] = workTranslation;
  }

  let entity: Record<string, unknown>;

  switch (document.kind) {
    case 'article': {
      const image = typeof data.featuredImage === 'object' && data.featuredImage !== null
        ? (data.featuredImage as Record<string, unknown>).src
        : undefined;
      entity = {
        ...common,
        '@type': 'Article',
        headline: data.title,
        datePublished: data.publishedDate,
        dateModified: data.updatedDate,
        image: typeof image === 'string' ? absoluteUrl(siteUrl, image) : undefined,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
      };
      break;
    }
    case 'service':
      entity = {
        ...common,
        '@type': 'Service',
        provider: {
          '@type': 'Organization',
          name: ORGANIZATION_NAME,
          url: siteUrl,
        },
      };
      break;
    case 'category':
      entity = {
        ...common,
        '@type': 'CollectionPage',
      };
      break;
    case 'homepage':
    case 'page':
      entity = {
        ...common,
        '@type': declaredType ?? 'WebPage',
      };
      break;
    case 'menu':
      entity = {
        ...common,
        '@type': declaredType ?? 'SiteNavigationElement',
      };
      break;
  }

  return stripUndefined({
    '@context': 'https://schema.org',
    '@graph': [organization, entity],
  }) as Record<string, unknown>;
}
