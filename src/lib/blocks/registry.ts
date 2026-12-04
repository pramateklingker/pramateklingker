import { z } from 'astro/zod';
import { imageSchema, positiveIntSchema, schemaObjectSchema } from '../validation/common';

export const BLOCK_NAMES = [
  'hero',
  'service-list',
  'cta',
  'rich-text',
  'contact-panel',
  'content-section',
  'faq',
  'howto',
  'heading',
  'paragraph',
] as const;

export type BlockName = (typeof BLOCK_NAMES)[number];

const idField = positiveIntSchema;
const schemaField = schemaObjectSchema.optional();

const headingSchema = z.object({
  id: idField,
  component: z.literal('heading'),
  level: z.number().int().min(1).max(6),
  text: z.string().trim().min(1),
}).strict();

const paragraphSchema = z.object({
  id: idField,
  component: z.literal('paragraph'),
  text: z.string().trim().min(1),
}).strict();

const heroSchema = z.object({
  id: idField,
  component: z.literal('hero'),
  schema: schemaField,
  title: z.string().trim().min(1),
  eyebrow: z.string().trim().min(1).optional(),
  description: z.string().trim().min(1).optional(),
  image: imageSchema.optional(),
}).strict();

const serviceListSchema = z.object({
  id: idField,
  component: z.literal('service-list'),
  schema: schemaField,
  title: z.string().trim().min(1),
  serviceIds: z.array(positiveIntSchema).min(1),
}).strict();

const ctaSchema = z.object({
  id: idField,
  component: z.literal('cta'),
  schema: schemaField,
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  action: z.object({
    label: z.string().trim().min(1),
    pageId: positiveIntSchema.optional(),
    url: z.string().trim().min(1).optional(),
  }).strict().optional(),
}).strict();

const richTextSchema = z.object({
  id: idField,
  component: z.literal('rich-text'),
  schema: schemaField,
  content: z.string().trim().min(1),
}).strict();

const contactPanelSchema = z.object({
  id: idField,
  component: z.literal('contact-panel'),
  schema: schemaField,
  title: z.string().trim().min(1),
  channels: z.array(z.object({
    label: z.string().trim().min(1),
    value: z.string().trim().min(1),
    href: z.string().trim().min(1).optional(),
  }).strict()).optional(),
}).strict();

const contentSectionSchema = z.object({
  id: idField,
  component: z.literal('content-section'),
  schema: schemaField,
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  items: z.array(z.object({
     title: z.string().trim().min(1),
     description: z.string().trim().min(1).optional(),
  }).strict()).optional(),
  note: z.string().trim().min(1).optional(),
  layout: z.string().optional(),
  surface: z.string().optional(),
  eyebrow: z.string().optional(),
}).strict();

const faqSchema = z.object({
  id: idField,
  component: z.literal('faq'),
  schema: schemaField,
  items: z.array(z.object({
    question: z.string().trim().min(1),
    answer: z.string().trim().min(1),
  }).strict()).min(1),
  title: z.string().optional(),
  description: z.string().optional(),
  surface: z.string().optional(),
}).strict();

const howtoSchema = z.object({
  id: idField,
  component: z.literal('howto'),
  schema: schemaField,
  title: z.string().trim().min(1),
  steps: z.array(z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1).optional(),
  }).strict()).min(2),
  note: z.string().trim().min(1).optional(),
  layout: z.string().optional(),
  surface: z.string().optional(),
  description: z.string().optional(),
}).strict();

export const blockRegistry: Record<BlockName, {
  schema: z.ZodTypeAny;
  allowedSchemaTypes: string[];
  renderer: string;
}> = {
  hero: { schema: heroSchema, allowedSchemaTypes: [], renderer: 'HeroBlock' },
  'service-list': { schema: serviceListSchema, allowedSchemaTypes: [], renderer: 'ServiceListBlock' },
  cta: { schema: ctaSchema, allowedSchemaTypes: [], renderer: 'CtaBlock' },
  'rich-text': { schema: richTextSchema, allowedSchemaTypes: ['WebPageElement'], renderer: 'RichTextBlock' },
  'contact-panel': { schema: contactPanelSchema, allowedSchemaTypes: [], renderer: 'ContactPanelBlock' },
  'content-section': { schema: contentSectionSchema, allowedSchemaTypes: [], renderer: 'ContentSectionBlock' },
  faq: { schema: faqSchema, allowedSchemaTypes: ['FAQPage'], renderer: 'FaqBlock' },
  howto: { schema: howtoSchema, allowedSchemaTypes: ['HowTo'], renderer: 'HowtoBlock' },
  heading: { schema: headingSchema, allowedSchemaTypes: [], renderer: 'HeadingBlock' },
  paragraph: { schema: paragraphSchema, allowedSchemaTypes: [], renderer: 'ParagraphBlock' },
};

export const blockSchema = z.discriminatedUnion('component', [
  heroSchema,
  serviceListSchema,
  ctaSchema,
  richTextSchema,
  contactPanelSchema,
  contentSectionSchema,
  faqSchema,
  howtoSchema,
  headingSchema,
  paragraphSchema,
]);
