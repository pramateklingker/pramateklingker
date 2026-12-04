import { z } from 'astro/zod';
import { blockSchema } from '../blocks/registry';
import {
  imageSchema,
  isoDateTimeSchema,
  localeSchema,
  menuItemSchema,
  positiveIntSchema,
  seoSchema,
  slugSchema,
} from './common';

export type ContentKind = 'homepage' | 'menu' | 'page' | 'service' | 'article' | 'category';
export type ActiveContentKind = ContentKind extends 'category' ? never : Exclude<ContentKind, 'category'>;

const baseIdentity = {
  id: positiveIntSchema,
  slug: slugSchema,
};

const blocksRequired = z.array(blockSchema).min(1);

const homepageSchemaObject = z.object({ type: z.literal('WebPage') }).strict();
const menuSchemaObject = z.object({ type: z.literal('SiteNavigationElement') }).strict();
const pageSchemaObject = z.object({
  type: z.enum(['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage']),
}).strict();
const serviceSchemaObject = z.object({ type: z.literal('Service') }).strict();
const articleSchemaObject = z.object({ type: z.literal('Article') }).strict();

export const homepageSchema = z.object({
  ...baseIdentity,
  title: z.string().min(1),
  description: z.string().min(1),
  schema: homepageSchemaObject,
  seo: seoSchema,
  blocks: blocksRequired,
  updatedDate: isoDateTimeSchema,
  locale: localeSchema,
  translationHomepageId: positiveIntSchema.optional(),
}).strict();

export const menuSchema = z.object({
  ...baseIdentity,
  title: z.string().min(1),
  schema: menuSchemaObject,
  location: z.enum(['header', 'footer', 'mobile', 'utility']),
  items: z.array(menuItemSchema).min(1),
  updatedDate: isoDateTimeSchema,
  locale: localeSchema,
}).strict();

export const pageSchema = z.object({
  ...baseIdentity,
  title: z.string().min(1),
  description: z.string().min(1),
  intro: z.string().min(1),
  schema: pageSchemaObject,
  seo: seoSchema,
  blocks: blocksRequired,
  updatedDate: isoDateTimeSchema,
  locale: localeSchema,
  translationPageId: positiveIntSchema.optional(),
  featuredImage: imageSchema.optional(),
  publishedDate: isoDateTimeSchema.optional(),
}).strict();

export const serviceSchema = z.object({
  ...baseIdentity,
  title: z.string().min(1),
  description: z.string().min(1),
  intro: z.string().min(1),
  schema: serviceSchemaObject,
  seo: seoSchema,
  blocks: blocksRequired,
  updatedDate: isoDateTimeSchema,
  locale: localeSchema,
  translationServiceId: positiveIntSchema.optional(),
  relatedServiceIds: z.array(positiveIntSchema).optional(),
  featuredImage: imageSchema.optional(),
}).strict();

export const articleSchema = z.object({
  ...baseIdentity,
  title: z.string().min(1),
  description: z.string().min(1),
  intro: z.string().min(1),
  schema: articleSchemaObject,
  seo: seoSchema,
  featuredImage: imageSchema.optional(),
  publishedDate: isoDateTimeSchema,
  updatedDate: isoDateTimeSchema,
  blocks: blocksRequired,
  locale: localeSchema,
  categoryIds: z.array(positiveIntSchema).optional(),
  translationArticleId: positiveIntSchema.optional(),
  relatedArticleIds: z.array(positiveIntSchema).optional(),
  relatedServiceId: positiveIntSchema.optional(),
}).strict();

export const categorySchema = z.object({
  ...baseIdentity,
  title: z.string().min(1),
  description: z.string().min(1),
  schema: z.object({ type: z.string().min(1) }).passthrough(),
  seo: seoSchema,
  updatedDate: isoDateTimeSchema,
  locale: localeSchema,
  translationCategoryId: positiveIntSchema.optional(),
  blocks: z.array(blockSchema).optional(),
}).strict();

export const contentSchemas: Record<ActiveContentKind, z.ZodTypeAny> = {
  homepage: homepageSchema,
  menu: menuSchema,
  page: pageSchema,
  service: serviceSchema,
  article: articleSchema,
};

export function parseContent(kind: ActiveContentKind, data: unknown) {
  return contentSchemas[kind].parse(data);
}
