import { z } from 'astro/zod';
import { imageSchema, positiveIntSchema, schemaObjectSchema } from '../validation/common';

/**
 * Project block registry.
 *
 * Keep this registry intentionally limited to blocks used by the active four
 * collections. Add a block only together with its renderer, strict props
 * contract, schema pairing (when applicable), and tests.
 */
export const BLOCK_NAMES = [
  'hero',
  'service-list',
  'cta',
  'rich-text',
  'contact-panel',
] as const;

export type BlockName = (typeof BLOCK_NAMES)[number];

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

export const blockRegistry: Record<BlockName, {
  schema: z.ZodTypeAny;
  allowedSchemaTypes: string[];
  renderer: string;
}> = {
  hero: { schema: heroSchema, allowedSchemaTypes: [], renderer: 'HeroBlock' },
  'service-list': { schema: serviceListSchema, allowedSchemaTypes: [], renderer: 'ServiceListBlock' },
  cta: { schema: ctaSchema, allowedSchemaTypes: [], renderer: 'CtaBlock' },
  'rich-text': {
    schema: richTextSchema,
    allowedSchemaTypes: ['WebPageElement'],
    renderer: 'RichTextBlock',
  },
  'contact-panel': { schema: contactPanelSchema, allowedSchemaTypes: [], renderer: 'ContactPanelBlock' },
};

export const blockSchema = z.discriminatedUnion('component', [
  heroSchema,
  serviceListSchema,
  ctaSchema,
  richTextSchema,
  contactPanelSchema,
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
