import fs from 'node:fs/promises';
import path from 'node:path';
import yaml from 'yaml';
import { contentSchemas, type ActiveContentKind } from '../validation/content-schemas';
import { buildRouteManifest } from '../../lib/content/routes';
import { findTranslation } from '../../lib/content/translations';
import { resolveSeo } from '../seo/metadata';
import { BASELINE_ROUTES, STATIC_ROUTES } from '../../config/route-manifest';
import type { ContentDocument, RouteEntry } from '../../lib/content/types';

export interface ValidationIssue {
  gate: string;
  file: string;
  field?: string;
  value?: unknown;
  message: string;
  action: string;
}

export interface ValidationResult {
  documents: ContentDocument[];
  routes: RouteEntry[];
  issues: ValidationIssue[];
}

const KINDS: ActiveContentKind[] = ['homepage', 'menu', 'page', 'service'];

export async function validateContent(
  rootDir: string,
  options?: { siteUrl?: string; publicDir?: string },
): Promise<ValidationResult> {
  const issues: ValidationIssue[] = [];
  const documents: ContentDocument[] = [];
  const siteUrl = options?.siteUrl ?? 'http://localhost:4321';
  const publicDir = options?.publicDir ?? path.join(rootDir, 'public');

  for (const kind of KINDS) {
    const dir = path.join(rootDir, 'src', 'content', kind);
    let entries: string[] = [];
    try {
      entries = await fs.readdir(dir);
    } catch {
      continue;
    }

    for (const entry of entries) {
      if (!entry.endsWith('.md')) continue;
      const filePath = path.join('src', 'content', kind, entry);
      const absPath = path.join(rootDir, filePath);
      const raw = await fs.readFile(absPath, 'utf8');

      const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n([\s\S]*))?$/.exec(raw);
      if (!match) {
        issues.push({
          gate: 'QG-01',
          file: filePath,
          message: 'Dokumen tidak memiliki frontmatter valid.',
          action: 'Tambahkan frontmatter YAML yang diapit oleh ---.',
        });
        continue;
      }

      let data: unknown;
      try {
        data = yaml.parse(match[1] ?? '');
      } catch (err) {
        issues.push({
          gate: 'QG-01',
          file: filePath,
          message: `Gagal mem-parse frontmatter YAML: ${err instanceof Error ? err.message : String(err)}`,
          action: 'Perbaiki sintaks YAML pada frontmatter.',
        });
        continue;
      }

      const body = match[2] ? match[2].trim() : '';

      const parsedResult = contentSchemas[kind].safeParse(data);
      if (!parsedResult.success) {
        for (const issue of parsedResult.error.issues) {
          const field = issue.path.join('.');
          issues.push({
            gate: 'QG-01',
            file: filePath,
            field,
            value: issue.message,
            message: `Skema tidak valid pada field "${field}": ${issue.message}`,
            action: 'Sesuaikan field dengan kontrak skema koleksi.',
          });
        }
        continue;
      }

      documents.push({
        kind,
        filePath,
        data: parsedResult.data as Record<string, unknown>,
        body,
      });
    }
  }

  // QG-02: global ID uniqueness
  const idMap = new Map<number, ContentDocument>();
  for (const doc of documents) {
    const id = doc.data.id as number;
    const existing = idMap.get(id);
    if (existing) {
      issues.push({
        gate: 'QG-02',
        file: doc.filePath,
        field: 'id',
        value: id,
        message: `ID ${id} duplikat dengan ${existing.filePath}.`,
        action: 'Tetapkan ID numerik positif yang unik secara global.',
      });
    } else {
      idMap.set(id, doc);
    }
  }

  // QG-03: block ID uniqueness per document
  for (const doc of documents) {
    const blocks = (doc.data.blocks as Array<{ id: number; component: string }>) ?? [];
    const blockIds = new Set<number>();
    for (const block of blocks) {
      if (blockIds.has(block.id)) {
        issues.push({
          gate: 'QG-03',
          file: doc.filePath,
          field: 'blocks',
          value: block.id,
          message: `ID block ${block.id} duplikat dalam dokumen ${doc.filePath}.`,
          action: 'Pastikan setiap block memiliki ID unik di dalam dokumen.',
        });
      } else {
        blockIds.add(block.id);
      }
    }
  }

  // QG-04: reserved slugs and slug format
  const RESERVED_SLUGS = new Set(['articles', 'services', 'en', '404']);
  for (const doc of documents) {
    const slug = doc.data.slug as string;
    if (doc.kind === 'page' && RESERVED_SLUGS.has(slug)) {
      issues.push({
        gate: 'QG-04',
        file: doc.filePath,
        field: 'slug',
        value: slug,
        message: `Slug "${slug}" dilarang karena mencadangkan route sistem.`,
        action: 'Gunakan slug lain untuk halaman ini.',
      });
    }
  }

  // QG-05: reference existence & translation reciprocity
  for (const doc of documents) {
    const data = doc.data;
    if (doc.kind === 'page' && typeof data.translationPageId === 'number') {
      const target = documents.find(
        (d) => d.kind === 'page' && d.data.id === data.translationPageId,
      );
      if (!target) {
        issues.push({
          gate: 'QG-05',
          file: doc.filePath,
          field: 'translationPageId',
          value: data.translationPageId,
          message: `translationPageId menunjuk ID ${data.translationPageId} yang tidak ditemukan.`,
          action: 'Perbaiki ID terjemahan atau pastikan dokumen target ada.',
        });
      } else {
        const reciprocal = findTranslation(doc, documents);
        if (!reciprocal) {
          issues.push({
            gate: 'QG-05',
            file: doc.filePath,
            field: 'translationPageId',
            value: data.translationPageId,
            message: `Terjemahan tidak resiprokal dengan ID ${data.translationPageId}.`,
            action: 'Pastikan dokumen target juga menunjuk kembali ke dokumen ini.',
          });
        }
      }
    }

    if (doc.kind === 'service' && typeof data.translationServiceId === 'number') {
      const reciprocal = findTranslation(doc, documents);
      if (!reciprocal) {
        issues.push({
          gate: 'QG-05',
          file: doc.filePath,
          field: 'translationServiceId',
          value: data.translationServiceId,
          message: `Terjemahan service tidak resiprokal dengan ID ${data.translationServiceId}.`,
          action: 'Pastikan service target menunjuk kembali.',
        });
      }
    }

    if (doc.kind === 'menu') {
      const checkItems = (items: Array<any>) => {
        for (const item of items) {
          if (typeof item.pageId === 'number') {
            const target = documents.find(
              (d) =>
                (d.kind === 'homepage' || d.kind === 'page' || d.kind === 'service') &&
                d.data.id === item.pageId &&
                d.data.locale === doc.data.locale,
            );
            if (!target) {
              issues.push({
                gate: 'QG-05',
                file: doc.filePath,
                field: 'items.pageId',
                value: item.pageId,
                message: `Menu pageId menunjuk ID ${item.pageId} yang tidak ditemukan pada collection homepage/page/service untuk locale "${String(doc.data.locale)}".`,
                action: 'Gunakan ID dokumen yang valid dan sesuai locale menu.',
              });
            }
          }
          if (item.children && Array.isArray(item.children)) {
            checkItems(item.children);
          }
        }
      };
      checkItems((data.items as Array<any>) ?? []);
    }
  }

  // QG-06: block reference integrity
  for (const doc of documents) {
    const blocks = (doc.data.blocks as Array<Record<string, any>>) ?? [];
    for (const block of blocks) {
      if (block.component === 'service-list') {
        for (const serviceId of block.serviceIds as number[]) {
          const target = documents.find(
            (candidate) =>
              candidate.kind === 'service' &&
              candidate.data.id === serviceId &&
              candidate.data.locale === doc.data.locale,
          );
          if (!target) {
            issues.push({
              gate: 'QG-06',
              file: doc.filePath,
              field: 'blocks.serviceIds',
              value: serviceId,
              message: `Service-list block references missing service ID ${serviceId} for locale ${String(doc.data.locale)}.`,
              action: 'Gunakan ID service yang tersedia pada locale dokumen ini.',
            });
          }
        }
      }

      if (block.component === 'cta' && typeof block.action?.pageId === 'number') {
        const target = documents.find(
          (candidate) =>
            (candidate.kind === 'page' || candidate.kind === 'homepage') &&
            candidate.data.id === block.action.pageId &&
            candidate.data.locale === doc.data.locale,
        );
        if (!target) {
          issues.push({
            gate: 'QG-06',
            file: doc.filePath,
            field: 'blocks.action.pageId',
            value: block.action.pageId,
            message: `CTA block references missing page ID ${block.action.pageId} for locale ${String(doc.data.locale)}.`,
            action: 'Gunakan ID homepage/page yang tersedia pada locale dokumen ini.',
          });
        }
      }
    }
  }

  // QG-07: SEO resolution check
  let routes: RouteEntry[] = [];
  try {
    routes = buildRouteManifest(documents);
  } catch (err) {
    issues.push({
      gate: 'QG-04',
      file: 'manifest',
      message: err instanceof Error ? err.message : String(err),
      action: 'Perbaiki duplikasi route.',
    });
  }

  for (const route of routes) {
    const doc = documents.find(
      (d) => d.kind === route.kind && d.data.id === route.id && d.data.locale === route.locale,
    );
    if (!doc) continue;
    try {
      resolveSeo(doc, route, siteUrl);
    } catch (err) {
      issues.push({
        gate: 'QG-07',
        file: doc.filePath,
        message: err instanceof Error ? err.message : String(err),
        action: 'Pastikan SEO title, description, dan canonical valid.',
      });
    }
  }

  // QG-09: Asset resolution check
  for (const doc of documents) {
    const data = doc.data;
    const featuredImage = data.featuredImage as { src?: string } | undefined;
    if (featuredImage && typeof featuredImage.src === 'string' && featuredImage.src.startsWith('/')) {
      const assetPath = path.join(publicDir, featuredImage.src);
      try {
        await fs.access(assetPath);
      } catch {
        issues.push({
          gate: 'QG-09',
          file: doc.filePath,
          field: 'featuredImage.src',
          value: featuredImage.src,
          message: `Aset featuredImage "${featuredImage.src}" tidak ditemukan di public/`,
          action: 'Sediakan file asset yang dirujuk.',
        });
      }
    }

    const blocks = (doc.data.blocks as Array<any>) ?? [];
    for (const block of blocks) {
      if (block.component === 'hero' && typeof block.image?.src === 'string' && block.image.src.startsWith('/')) {
        const assetPath = path.join(publicDir, block.image.src);
        try {
          await fs.access(assetPath);
        } catch {
          issues.push({
            gate: 'QG-09',
            file: doc.filePath,
            field: 'blocks.hero.image.src',
            value: block.image.src,
            message: `Hero image "${block.image.src}" tidak ditemukan di public/.`,
            action: 'Sediakan file image yang dirujuk atau hapus image dari block.',
          });
        }
      }

      if (block.component === 'image' && typeof block.src === 'string' && block.src.startsWith('/')) {
        const assetPath = path.join(publicDir, block.src);
        try {
          await fs.access(assetPath);
        } catch {
          issues.push({
            gate: 'QG-09',
            file: doc.filePath,
            field: 'blocks.image.src',
            value: block.src,
            message: `Aset image block "${block.src}" tidak ditemukan di public/`,
            action: 'Sediakan file asset pada public/.',
          });
        }
      }
      if (block.component === 'rich-text' && typeof block.content === 'string') {
        const mdLinks = [...block.content.matchAll(/\]\((\/[^)]+)\)/g)];
        for (const match of mdLinks) {
          const target = match[1];
          if (!target) continue;
          if (target.startsWith('/images/')) {
            const assetPath = path.join(publicDir, target);
            try {
              await fs.access(assetPath);
            } catch {
              issues.push({
                gate: 'QG-09',
                file: doc.filePath,
                field: 'blocks.rich-text',
                value: target,
                message: `Markdown link asset "${target}" tidak ditemukan di public/`,
                action: 'Sediakan file asset yang dirujuk.',
              });
            }
          } else {
            // Check route existence in the document manifest and static pages.
            const routeMatch =
              routes.some((r) => r.path === target) ||
              (STATIC_ROUTES as readonly string[]).includes(target);
            if (!routeMatch && target !== '/') {
              issues.push({
                gate: 'QG-09',
                file: doc.filePath,
                field: 'blocks.rich-text',
                value: target,
                message: `Markdown link route "${target}" tidak ditemukan pada route manifest.`,
                action: 'Perbaiki tautan internal.',
              });
            }
          }
        }
      }
    }
  }

  // QG-13: Baseline route check. Static pages are part of the public route
  // surface even though they are not generated from content documents.
  const routePaths = new Set([...routes.map((r) => r.path), ...STATIC_ROUTES]);
  for (const baseline of BASELINE_ROUTES) {
    if (!routePaths.has(baseline)) {
      issues.push({
        gate: 'QG-13',
        file: 'manifest',
        value: baseline,
        message: `Baseline route "${baseline}" wajib ada di manifest.`,
        action: 'Sediakan dokumen konten atau halaman statis yang menghasilkan baseline route tersebut.',
      });
    }
  }

  return { documents, routes, issues };
}
