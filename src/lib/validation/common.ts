import { z } from 'astro/zod';

export const localeSchema = z.enum(['id', 'en']);
export type Locale = z.infer<typeof localeSchema>;

export const positiveIntSchema = z.number().int().positive();

export const slugSchema = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug hanya boleh huruf kecil, angka, dan tanda hubung.');

export const isoDateTimeSchema = z.union([
  z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/),
  z.date(),
]).transform(val => {
  if (typeof val === 'string') return val;
  return val.toISOString();
});

export const imageSchema = z
  .object({
    src: z.string().min(1),
    alt: z.string().min(1),
    caption: z.string().trim().min(1).optional(),
  })
  .strict();

export const seoSchema = z
  .object({
    title: z.string().min(1).optional(),
    description: z.string().min(1).optional(),
    canonical: z.string().min(1).optional(),
    robots: z.string().min(1).optional(),
    openGraph: z
      .object({
        title: z.string().min(1).optional(),
        description: z.string().min(1).optional(),
        image: z.string().min(1).optional(),
        type: z.string().min(1).optional(),
        url: z.string().min(1).optional(),
      })
      .strict()
      .optional(),
    twitter: z
      .object({
        card: z.string().min(1).optional(),
        title: z.string().min(1).optional(),
        description: z.string().min(1).optional(),
        image: z.string().min(1).optional(),
      })
      .strict()
      .optional(),
  })
  .strict();

export const schemaObjectSchema = z
  .object({
    type: z.string().min(1),
  })
  .passthrough();

export type MenuItem = {
  label: string;
  pageId?: number;
  url?: string;
  external?: boolean;
  group?: string;
  children?: MenuItem[];
};

const MENU_MAX_DEPTH = 3;

function menuSubtreeDepth(item: MenuItem): number {
  if (!item.children || item.children.length === 0) {
    return 1;
  }
  return 1 + Math.max(...item.children.map(menuSubtreeDepth));
}

export const menuItemSchema: z.ZodType<MenuItem> = z.lazy(() =>
  z
    .object({
      label: z.string().min(1),
      pageId: positiveIntSchema.optional(),
      url: z.string().min(1).optional(),
      external: z.boolean().optional(),
      group: z.string().min(1).optional(),
      children: z.array(menuItemSchema).optional(),
    })
    .strict()
    .superRefine((item, ctx) => {
      const hasPageId = item.pageId !== undefined;
      const hasUrl = item.url !== undefined;

      if (hasPageId === hasUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Item menu harus memiliki tepat satu dari pageId atau url.',
        });
      }

      if (item.external === true && !hasUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Item menu external wajib memiliki url.',
        });
      }

      if (menuSubtreeDepth(item) > MENU_MAX_DEPTH) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Item menu maksimal ${MENU_MAX_DEPTH} level termasuk item akar.`,
        });
      }
    }),
);
