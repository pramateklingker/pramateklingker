import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { contentSchemas, type ContentKind } from './lib/validation/content-schemas';

const collectionsConfig = {} as Record<ContentKind, ReturnType<typeof defineCollection>>;

const kinds: ContentKind[] = ['homepage', 'menu', 'page', 'service', 'article', 'category'];

for (const kind of kinds) {
  collectionsConfig[kind] = defineCollection({
    loader: glob({ pattern: '**/*.md', base: `src/content/${kind}` }),
    schema: contentSchemas[kind],
  });
}

export const collections = collectionsConfig;
