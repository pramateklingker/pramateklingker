import type { Locale } from '../validation/common';
import type { ContentKind } from '../validation/content-schemas';

export interface ContentDocument {
  kind: ContentKind;
  filePath: string;
  data: Record<string, unknown>;
  body: string;
}

export interface RouteEntry {
  path: string;
  kind: ContentKind;
  id: number;
  locale: Locale;
  slug: string;
}

export interface Alternate {
  locale: Locale;
  path: string;
}
