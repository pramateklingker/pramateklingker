import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { contentSchemas } from './lib/validation/content-schemas';

export const collections = {
  homepage: defineCollection({
    loader: glob({ pattern: '**/*.md', base: 'src/content/homepage' }),
    schema: contentSchemas.homepage,
  }),
  menu: defineCollection({
    loader: glob({ pattern: '**/*.md', base: 'src/content/menu' }),
    schema: contentSchemas.menu,
  }),
  page: defineCollection({
    loader: glob({ pattern: '**/*.md', base: 'src/content/page' }),
    schema: contentSchemas.page,
  }),
  service: defineCollection({
    loader: glob({ pattern: '**/*.md', base: 'src/content/service' }),
    schema: contentSchemas.service,
  }),
  article: defineCollection({
    loader: glob({ pattern: '**/*.md', base: 'src/content/article' }),
    schema: contentSchemas.article,
  }),
};
