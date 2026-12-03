import { z } from 'astro/zod';
import { imageSchema, positiveIntSchema, schemaObjectSchema } from '../validation/common';

export const BLOCK_NAMES = [
  'hero',
  'rich-text',
  'service-grid',
  'parameter-list',
  'process',
  'document-list',
  'contact-panel',
  'cta',
  'article-list',
  'category-list',
  'faq',
  'image',
] as const;

export type BlockName = (typeof BLOCK_NAMES)[number];

const idField = positiveIntSchema;
const schemaField = schemaObjectSchema.optional();

const heroSchema = z
  .object({
    id: idField,
    component: z.literal('hero'),
    schema: schemaField,
    title: z.string().min(1),
    description: z.string().min(1).optional(),
    image: imageSchema.optional(),
  })
  .strict();

const richTextSchema = z
  .object({
    id: idField,
    component: z.literal('rich-text'),
    schema: schemaField,
    content: z.string().min(1),
  })
  .strict();

const serviceGridSchema = z
  .object({
    id: idField,
    component: z.literal('service-grid'),
    schema: schemaField,
    title: z.string().min(1),
    serviceIds: z.array(positiveIntSchema).min(1),
  })
  .strict();

const parameterListSchema = z
  .object({
    id: idField,
    component: z.literal('parameter-list'),
    schema: schemaField,
    title: z.string().min(1),
    items: z
      .array(
        z
          .object({
            name: z.string().min(1),
            value: z.string().min(1).optional(),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const processSchema = z
  .object({
    id: idField,
    component: z.literal('process'),
    schema: schemaField,
    title: z.string().min(1),
    steps: z
      .array(
        z
          .object({
            title: z.string().min(1),
            description: z.string().min(1),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const documentListSchema = z
  .object({
    id: idField,
    component: z.literal('document-list'),
    schema: schemaField,
    title: z.string().min(1),
    documents: z
      .array(
        z
          .object({
            title: z.string().min(1),
            url: z.string().min(1).optional(),
            status: z.string().min(1).optional(),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const contactPanelSchema = z
  .object({
    id: idField,
    component: z.literal('contact-panel'),
    schema: schemaField,
    title: z.string().min(1),
    channels: z
      .array(
        z
          .object({
            label: z.string().min(1),
            value: z.string().min(1),
            href: z.string().min(1).optional(),
          })
          .strict(),
      )
      .optional(),
  })
  .strict();

const ctaSchema = z
  .object({
    id: idField,
    component: z.literal('cta'),
    schema: schemaField,
    title: z.string().min(1),
    description: z.string().min(1).optional(),
    action: z
      .object({
        label: z.string().min(1),
        pageId: positiveIntSchema.optional(),
        url: z.string().min(1).optional(),
      })
      .strict()
      .optional(),
  })
  .strict();

const articleListSchema = z
  .object({
    id: idField,
    component: z.literal('article-list'),
    schema: schemaField,
    title: z.string().min(1),
    articleIds: z.array(positiveIntSchema).optional(),
  })
  .strict();

const categoryListSchema = z
  .object({
    id: idField,
    component: z.literal('category-list'),
    schema: schemaField,
    title: z.string().min(1),
    categoryIds: z.array(positiveIntSchema).optional(),
  })
  .strict();

const faqSchema = z
  .object({
    id: idField,
    component: z.literal('faq'),
    schema: schemaField,
    title: z.string().min(1),
    items: z
      .array(
        z
          .object({
            question: z.string().min(1),
            answer: z.string().min(1),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const imageBlockSchema = z
  .object({
    id: idField,
    component: z.literal('image'),
    schema: schemaField,
    src: z.string().min(1),
    alt: z.string().min(1),
    caption: z.string().min(1).optional(),
  })
  .strict();

export const blockRegistry: Record<BlockName, { schema: z.ZodTypeAny; allowedSchemaTypes: string[] }> = {
  hero: { schema: heroSchema, allowedSchemaTypes: [] },
  'rich-text': { schema: richTextSchema, allowedSchemaTypes: [] },
  'service-grid': { schema: serviceGridSchema, allowedSchemaTypes: [] },
  'parameter-list': { schema: parameterListSchema, allowedSchemaTypes: [] },
  process: { schema: processSchema, allowedSchemaTypes: ['HowTo'] },
  'document-list': { schema: documentListSchema, allowedSchemaTypes: [] },
  'contact-panel': { schema: contactPanelSchema, allowedSchemaTypes: [] },
  cta: { schema: ctaSchema, allowedSchemaTypes: [] },
  'article-list': { schema: articleListSchema, allowedSchemaTypes: [] },
  'category-list': { schema: categoryListSchema, allowedSchemaTypes: [] },
  faq: { schema: faqSchema, allowedSchemaTypes: ['FAQPage'] },
  image: { schema: imageBlockSchema, allowedSchemaTypes: [] },
};

export const blockSchema = z.discriminatedUnion('component', [
  heroSchema,
  richTextSchema,
  serviceGridSchema,
  parameterListSchema,
  processSchema,
  documentListSchema,
  contactPanelSchema,
  ctaSchema,
  articleListSchema,
  categoryListSchema,
  faqSchema,
  imageBlockSchema,
]);
