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
] as const;

export type BlockName = (typeof BLOCK_NAMES)[number];

export const SURFACE_NAMES = ['canvas', 'surface', 'soft', 'brand', 'deep', 'accent'] as const;
export type SurfaceName = (typeof SURFACE_NAMES)[number];
export const surfaceSchema = z.enum(SURFACE_NAMES);

const idField = positiveIntSchema;
const schemaField = schemaObjectSchema.optional();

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
  surface: surfaceSchema.optional(),
  eyebrow: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1),
  serviceIds: z.array(positiveIntSchema).min(1),
}).strict();

const ctaSchema = z.object({
  id: idField,
  component: z.literal('cta'),
  schema: schemaField,
  variant: z.enum(['primary', 'secondary', 'ghost']).optional(),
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
  surface: surfaceSchema.optional(),
  content: z.string().trim().min(1),
}).strict();

const contactPanelSchema = z.object({
  id: idField,
  component: z.literal('contact-panel'),
  schema: schemaField,
  surface: surfaceSchema.optional(),
  title: z.string().trim().min(1),
  channels: z.array(z.object({
    label: z.string().trim().min(1),
    value: z.string().trim().min(1),
    href: z.string().trim().min(1).optional(),
  }).strict()).optional(),
}).strict();

const contentSectionLayoutSchema = z.enum([
  'numbered-grid',
  'editorial',
  'bento',
  'highlight',
  'feature-list',
  'comparison',
]);

const contentSectionItemSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
}).strict();

const contentSectionSchema = z.object({
  id: idField,
  component: z.literal('content-section'),
  schema: schemaField,
  layout: contentSectionLayoutSchema.optional(),
  surface: surfaceSchema.optional(),
  eyebrow: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  items: z.array(contentSectionItemSchema).min(1).optional(),
  note: z.string().trim().min(1).optional(),
}).strict();

const faqSchema = z.object({
  id: idField,
  component: z.literal('faq'),
  schema: schemaField,
  surface: surfaceSchema.optional(),
  title: z.string().trim().min(1).optional(),
  description: z.string().trim().min(1).optional(),
  items: z.array(z.object({
    question: z.string().trim().min(1),
    answer: z.string().trim().min(1),
  }).strict()).min(1),
}).strict();

const howtoSchema = z.object({
  id: idField,
  component: z.literal('howto'),
  schema: schemaField,
  layout: z.enum(['steps', 'timeline', 'compact']).optional(),
  surface: surfaceSchema.optional(),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  steps: z.array(z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1).optional(),
    image: imageSchema.optional(),
  }).strict()).min(2),
  note: z.string().trim().min(1).optional(),
}).strict();

export type HeroBlockData = z.infer<typeof heroSchema>;
export type ServiceListBlockData = z.infer<typeof serviceListSchema>;
export type CtaBlockData = z.infer<typeof ctaSchema>;
export type RichTextBlockData = z.infer<typeof richTextSchema>;
export type ContactPanelBlockData = z.infer<typeof contactPanelSchema>;
export type ContentSectionBlockData = z.infer<typeof contentSectionSchema>;
export type FaqBlockData = z.infer<typeof faqSchema>;
export type HowtoBlockData = z.infer<typeof howtoSchema>;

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
  faq: { schema: faqSchema, allowedSchemaTypes: [], renderer: 'FaqBlock' },
  howto: { schema: howtoSchema, allowedSchemaTypes: [], renderer: 'HowtoBlock' },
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
]).superRefine((block, ctx) => {
  if (block.component === 'cta' && block.action) {
    const hasPageId = block.action.pageId !== undefined;
    const hasUrl = block.action.url !== undefined;
    if (hasPageId === hasUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['action'],
        message: 'CTA action harus memiliki tepat satu target: pageId atau url.',
      });
    }
  }

  if (block.component === 'content-section') {
    if (!block.description && !block.items) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['description'],
        message: 'content-section memerlukan description atau items.',
      });
    }
    if (block.layout === 'comparison' && (!block.items || block.items.length < 2)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['items'],
        message: 'layout comparison memerlukan minimal 2 item.',
      });
    }
  }

  if (block.schema) {
    const allowed = blockRegistry[block.component as BlockName].allowedSchemaTypes;
    if (!allowed.includes(block.schema.type)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['schema', 'type'],
        message: `Schema.org type "${block.schema.type}" tidak diizinkan untuk block "${block.component}".`,
      });
    }
  }
});
