# Pramatek Astro Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a runnable local Astro prototype with six Markdown collections, 22 baseline routes plus article/category routes, static validators, SEO/JSON-LD, and accessible presentation.

**Architecture:** Astro static output reads content from Markdown frontmatter. Pure TypeScript modules own schemas, block registry, route/translation/SEO logic, and validation so Node tests and the CLI can use the same rules as the build. Astro pages only query data and render components.

**Tech Stack:** Node 22, npm 10, Astro (stable at install), TypeScript strict, Zod, YAML, tsx, marked, node:test.

**Spec:** `docs/superpowers/specs/2026-12-03-pramatek-astro-prototype-design.md`

**Design reference:** `docs/design/COLOR-SYSTEM.md` (standard warna v1.0; sumber kebenaran token warna)

## Global Constraints

- Node `v22.23.4`, npm `10.9.9`; pnpm is not available.
- Work on branch `main`; no branch changes unless the owner asks.
- Static output only; prototype site URL `http://localhost:4321`; no deploy, adapter, DNS, hosting, or CI/CD.
- Exactly six collections: `homepage`, `menu`, `page`, `service`, `article`, `category`.
- 26 baseline documents (2 homepage, 4 menu, 6 page, 14 service) plus 4 category documents and 4 article documents.
- 22 baseline routes plus `/articles`, `/en/articles`, article detail routes, and category archive routes. No `/services` or `/en/services` index.
- Locale values are only `id` and `en`; EN slugs are explicit and never derived from ID slugs.
- Content is authored in frontmatter `intro` and `blocks`; substantive page copy must not live in Markdown body, components, layouts, or config.
- Every document has a positive globally unique numeric `id`; every block has a positive `id` unique within its document.
- Every image is a local `public/images/*.svg` placeholder with non-empty descriptive `alt`; no external assets.
- Every page shows the banner `Prototipe — konten belum disetujui` and is not production-ready.
- All colors use the canonical tokens in `docs/design/COLOR-SYSTEM.md`; no new brand colors, no dark mode, no gradients, and no raw HEX in components outside `src/styles/global.css`.
- Contact form is display-only, disabled, and has no endpoint.
- Validator proves static checks QG-01 to QG-09 and QG-13 only; never claim QG-10/QG-11/QG-12 or production readiness.
- Seed content may use only facts recorded in `docs/`; otherwise label the text as unverified prototype placeholder.
- ADR-001 prototype fallback: `Layanan Kami` parent targets homepage through `pageId`; seven service documents are children. ADR-001 remains `Proposed`.
- No silent status change to `docs/architecture/IMPLEMENTATION-READINESS-REVIEW.md`; it stays `NOT READY`.

## Review Focus

1. **Article body-only authoring.** A document with Markdown body but no frontmatter `blocks` must fail validation and must not render as an article; expected behavior is a clear QG-01/QG-06 error, not a blank page.
2. **One-way translation FK.** A document whose `translation*Id` points to a target that does not point back must produce no language-switcher link and no `hreflang`; expected behavior is graceful omission, never a 404.
3. **Menu targets outside `page` collection.** `pageId` on menu items legitimately targets homepage, page, or service documents in this prototype; expected behavior is acceptance of those targets and rejection of missing IDs.
4. **Slug collision with static routes.** A `page` slug such as `articles`, `services`, `en`, or `404` must be rejected by QG-04 instead of silently shadowing a route.
5. **Links inside rich text.** Markdown links and image paths inside `rich-text` blocks must be checked, not only frontmatter `featuredImage`; expected behavior is a QG-09 error when the target is missing.
6. **Color token drift and contrast traps.** A component that hardcodes HEX or puts white text on Teal/Terracotta must fail review; expected behavior is semantic-token usage and the prohibited pairs called out in `docs/design/COLOR-SYSTEM.md:284-311`.

---

### Task 1: Scaffold the Astro project and verification scripts

**Files:**
- Create: `package.json`
- Create: `package-lock.json` (generated)
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `src/pages/index.astro`
- Create: `src/styles/global.css`

**Interfaces:**
- Consumes: nothing.
- Produces: npm scripts `dev`, `build`, `preview`, `check`, `test`, `validate`, `smoke:routes`; static build directory `dist/`.

- [ ] **Step 1: Create `package.json` with exact scripts and dependency groups**

```json
{
  "name": "pramatek-astro-prototype",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check",
    "test": "node --import tsx --test tests/*.test.ts",
    "validate": "tsx scripts/validate-content.ts",
    "smoke:routes": "tsx scripts/smoke-routes.ts"
  }
}
```

Run: `npm install astro zod yaml marked`
Run: `npm install -D @astrojs/check typescript tsx @types/node`
Expected: `package-lock.json` created; install exits 0. Record the installed Astro version from `package.json` in the completion report; if the content-collection API differs from Astro 5, adapt the config and note it.

- [ ] **Step 2: Create `astro.config.mjs`, `tsconfig.json`, and `.gitignore`**

`astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'http://localhost:4321',
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'never',
});
```

`tsconfig.json` extends `astro/tsconfigs/strict` and sets `"noUncheckedIndexedAccess": true`.

`.gitignore` contains `node_modules/`, `dist/`, `.astro/`, and `.DS_Store`.

`src/styles/global.css` contains a minimal reset and `:focus-visible` outline so the first build has a stylesheet.

- [ ] **Step 3: Create a minimal `src/pages/index.astro`**

It renders `<html lang="id">`, a skip link, `<main id="main">`, and `<h1>Prototipe Pramatek</h1>`. Import `../styles/global.css`.

- [ ] **Step 4: Verify the scaffold**

Run: `npm run build`
Expected: exit 0 and `dist/index.html` exists.

Run: `npm run check`
Expected: exit 0, no TypeScript errors.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json .gitignore src/pages/index.astro src/styles/global.css
git commit -m "chore: scaffold Astro prototype"
```

---

### Task 2: Define shared schemas and the block registry

**Files:**
- Create: `src/lib/validation/common.ts`
- Create: `src/lib/blocks/registry.ts`
- Create: `src/lib/validation/content-schemas.ts`
- Create: `tests/content-schemas.test.ts`

**Interfaces:**
- Consumes: `zod`.
- Produces:
  - `type Locale = 'id' | 'en'`
  - `type ContentKind = 'homepage' | 'menu' | 'page' | 'service' | 'article' | 'category'`
  - `type BlockName = 'hero' | 'rich-text' | 'service-grid' | 'parameter-list' | 'process' | 'document-list' | 'contact-panel' | 'cta' | 'article-list' | 'category-list' | 'faq' | 'image'`
  - `contentSchemas: Record<ContentKind, z.ZodTypeAny>`
  - `blockSchema: z.ZodTypeAny`
  - `blockRegistry: Record<BlockName, { schema: z.ZodTypeAny; allowedSchemaTypes: string[] }>`
  - `parseContent(kind: ContentKind, data: unknown)`

- [ ] **Step 1: Write failing schema tests**

`tests/content-schemas.test.ts` uses `node:test` and `node:assert/strict`. A valid article fixture has `id`, `slug`, `title`, `description`, `intro`, `schema: { type: 'Article' }`, `seo`, `featuredImage`, `publishedDate`, `updatedDate`, `categoryIds`, `locale`, `translationArticleId`, and one `rich-text` block. Assertions:

- valid article parses without throwing;
- missing `blocks` throws;
- unknown top-level field `foo` throws;
- `locale: 'fr'` throws;
- `blocks: [{ id: 1, component: 'unknown' }]` throws;
- menu item with both `pageId` and `url` throws;
- menu item with neither throws;
- ISO timestamp without `Z` throws.

Run: `npm test`
Expected: FAIL because `content-schemas.ts` does not exist.

- [ ] **Step 2: Implement common schemas in `src/lib/validation/common.ts`**

Export `localeSchema`, `isoDateTimeSchema` (regex `^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$`), `imageSchema` (`src`, `alt` non-empty), `seoSchema` (optional `title`, `description`, `canonical`, `robots`, `openGraph`, `twitter`, strict nested objects), `schemaObjectSchema` (`type` non-empty, passthrough for Schema.org properties), and `menuItemSchema` as a recursive `z.lazy` union with exactly one of `pageId` or `url`; `external` may be true only with `url`; `children` max depth 3.

- [ ] **Step 3: Implement the block registry in `src/lib/blocks/registry.ts`**

Every block has `id` (positive int), `component` literal, and optional `schema` object. Define the twelve components with these props:

| Component | Required props |
|---|---|
| `hero` | `title`; optional `description`, `image` |
| `rich-text` | `content` (Markdown string) |
| `service-grid` | `title`, `serviceIds` (positive int array) |
| `parameter-list` | `title`, `items` (`{ name, value? }[]`) |
| `process` | `title`, `steps` (`{ title, description }[]`) |
| `document-list` | `title`, `documents` (`{ title, url?, status? }[]`) |
| `contact-panel` | `title`; optional `channels` (`{ label, value, href? }[]`) |
| `cta` | `title`; optional `description`, `action` (`{ label, pageId? , url? }`) |
| `article-list` | `title`; optional `articleIds` |
| `category-list` | `title`; optional `categoryIds` |
| `faq` | `title`, `items` (`{ question, answer }[]`) |
| `image` | `src`, `alt`; optional `caption` |

Set `allowedSchemaTypes` to `[]` except `faq: ['FAQPage']` and `process: ['HowTo']`. Export `blockSchema` as a discriminated union on `component`.

- [ ] **Step 4: Implement content schemas in `src/lib/validation/content-schemas.ts`**

Use `.strict()` on every top-level object. Required fields per collection:

- `homepage`: `id`, `slug`, `title`, `description`, `schema`, `seo`, `blocks`, `updatedDate`, `locale`, `translationHomepageId` (optional).
- `menu`: `id`, `slug`, `title`, `schema`, `location` (`header|footer|mobile|utility`), `items`, `updatedDate`, `locale`.
- `page`: `id`, `slug`, `title`, `description`, `intro`, `schema`, `seo`, `blocks`, `updatedDate`, `locale`, `translationPageId` (optional), `featuredImage` (optional), `publishedDate` (optional).
- `service`: `id`, `slug`, `title`, `description`, `intro`, `schema`, `seo`, `blocks`, `updatedDate`, `locale`, `translationServiceId` (optional), `relatedServiceIds` (optional), `featuredImage` (optional).
- `article`: `id`, `slug`, `title`, `description`, `intro`, `schema`, `seo`, `featuredImage`, `publishedDate`, `updatedDate`, `blocks`, `locale`, `categoryIds` (min 1), `translationArticleId` (optional), `relatedArticleIds` (optional), `relatedServiceId` (optional).
- `category`: `id`, `slug`, `title`, `description`, `schema`, `seo`, `updatedDate`, `locale`, `translationCategoryId` (optional), `blocks` (optional).

`parseContent` calls the matching schema and returns its parsed value.

- [ ] **Step 5: Run tests**

Run: `npm test`
Expected: PASS.

Run: `npm run check`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/lib/validation/common.ts src/lib/blocks/registry.ts src/lib/validation/content-schemas.ts tests/content-schemas.test.ts
git commit -m "feat: add content schemas and block registry"
```

---

### Task 3: Add route, translation, SEO, and JSON-LD modules

**Files:**
- Create: `src/config/route-manifest.ts`
- Create: `src/lib/content/types.ts`
- Create: `src/lib/content/routes.ts`
- Create: `src/lib/content/translations.ts`
- Create: `src/lib/content/links.ts`
- Create: `src/lib/seo/metadata.ts`
- Create: `src/lib/schema/jsonld.ts`
- Create: `tests/routes.test.ts`
- Create: `tests/translations.test.ts`
- Create: `tests/links.test.ts`
- Create: `tests/seo.test.ts`

**Interfaces:**
- Consumes: `ContentKind`, `Locale` from Task 2.
- Produces:
  - `BASELINE_ROUTES: string[]` (22 exact paths)
  - `RESERVED_PAGE_SLUGS: string[]` (`articles`, `services`, `en`, `404`)
  - `interface ContentDocument { kind: ContentKind; filePath: string; data: Record<string, unknown>; body: string }`
  - `interface RouteEntry { path: string; kind: ContentKind; id: number; locale: Locale; slug: string }`
  - `routePathFor(kind: ContentKind, locale: Locale, slug: string): string | null`
  - `buildRouteManifest(documents: ContentDocument[]): RouteEntry[]`
  - `findTranslation(document: ContentDocument, all: ContentDocument[]): ContentDocument | undefined`
  - `getAlternates(document: ContentDocument, all: ContentDocument[]): { locale: Locale; path: string }[]`
  - `resolveTargetPath(pageId: number, all: ContentDocument[]): string | null`
  - `isExternalUrl(url: string): boolean`
  - `resolveSeo(document, route, siteUrl): { title: string; description: string; canonical: string; alternates: { locale: Locale; path: string }[] }`
  - `buildJsonLd(input: { document; route; siteUrl; alternates }): Record<string, unknown>`

- [ ] **Step 1: Write failing route tests**

Assertions:

- `routePathFor('homepage','id','home') === '/'`
- `routePathFor('homepage','en','home') === '/en'`
- `routePathFor('page','id','about-us') === '/about-us'`
- `routePathFor('page','en','about-us') === '/en/about-us'`
- `routePathFor('service','id','biomonitoring') === '/services/biomonitoring'`
- `routePathFor('article','en','example') === '/en/articles/example'`
- `routePathFor('category','id','panduan') === '/articles/category/panduan'`
- `routePathFor('menu','id','header-id') === null`
- `buildRouteManifest` on a fixture with 26 baseline + 4 category + 4 article documents returns 30 document-backed routes and includes exactly one of each expected baseline path.
- The manifest contains no `/services` or `/en/services`.
- The two article listing routes (`/articles`, `/en/articles`) are derived pages with no content document and are therefore not part of the manifest.

- [ ] **Step 2: Write failing link-resolution tests**

Assertions:

- `resolveTargetPath(1, docs)` returns `/` when ID 1 is the ID homepage;
- `resolveTargetPath(20, docs)` returns `/about-us` for the page document;
- `resolveTargetPath(101, docs)` returns `/en/services/environmental-consulting-licensing` for the EN service;
- `resolveTargetPath(999, docs)` returns `null`;
- `isExternalUrl('https://example.com')` is true;
- `isExternalUrl('/about-us')` is false.

- [ ] **Step 3: Write failing translation tests**

Assertions:

- reciprocal page pair returns alternates for both documents;
- one-way `translationPageId` returns no alternates;
- document with no translation field returns no alternates;
- homepage, service, article, and category pairs work the same way;
- `findTranslation` never matches a document in a different collection.

- [ ] **Step 4: Write failing SEO/JSON-LD tests**

Assertions:

- `resolveSeo` falls back to document `title` and `description`;
- `resolveSeo` returns an absolute canonical using `new URL(route.path, siteUrl)`;
- explicit `seo.canonical` must be absolute and wins over fallback;
- JSON-LD for `article` has `@type: 'Article'`, `headline`, `datePublished`, `dateModified`, `image`, and `mainEntityOfPage`;
- JSON-LD for `service` has `@type: 'Service'` and `provider.name`;
- JSON-LD for `category` has `@type: 'CollectionPage'`;
- JSON-LD graph always includes `Organization`;
- JSON-LD contains no property whose value is `undefined`.

Run: `npm test`
Expected: FAIL because the modules do not exist.

- [ ] **Step 5: Implement the modules**

`src/config/route-manifest.ts` contains `BASELINE_ROUTES` as the 22 exact paths from `docs/architecture/INFORMATION-ARCHITECTURE.md:52-73` and `RESERVED_PAGE_SLUGS`.

`routes.ts` imports `BASELINE_ROUTES`; `buildRouteManifest` filters menus, maps documents to routes, sorts by path, and throws on duplicate paths.

`translations.ts` maps each collection to its translation field. Reciprocal means both target IDs exist, belong to the same collection, and point to each other.

`links.ts` resolves a numeric `pageId` to the target document's route or `null`; it accepts homepage, page, and service targets for the prototype menu.

`metadata.ts` implements the fallback rule and rejects a `seo.canonical` that is not absolute. It does not copy `intro` into metadata.

`jsonld.ts` builds an `@graph` with `Organization` plus one page/entity node. Use only fields present in the document. Escape `<` as `\u003c` before serialization in the Astro component later.

- [ ] **Step 6: Run tests**

Run: `npm test`
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/config/route-manifest.ts src/lib/content src/lib/seo src/lib/schema tests/routes.test.ts tests/translations.test.ts tests/links.test.ts tests/seo.test.ts
git commit -m "feat: add route translation and schema helpers"
```

---

### Task 4: Implement the static content validator

**Files:**
- Create: `src/lib/validation/validate.ts`
- Create: `scripts/validate-content.ts`
- Create: `tests/validator.test.ts`

**Interfaces:**
- Consumes: `contentSchemas`, `blockRegistry`, `buildRouteManifest`, `getAlternates`, `resolveSeo`.
- Produces:
  - `interface ValidationIssue { gate: string; file: string; field?: string; value?: unknown; message: string; action: string }`
  - `interface ValidationResult { documents: ContentDocument[]; routes: RouteEntry[]; issues: ValidationIssue[] }`
  - `async function validateContent(rootDir: string, options?: { siteUrl?: string; publicDir?: string }): Promise<ValidationResult>`
  - CLI exit code 0 when `issues.length === 0`, otherwise 1.

- [ ] **Step 1: Write failing validator tests**

Each test creates a temporary directory with `src/content/<collection>/*.md`, a minimal `public/`, and writes frontmatter fixtures. Assertions:

- a valid fixture returns zero issues;
- missing frontmatter returns `QG-01`;
- duplicate document ID returns `QG-02`;
- duplicate block ID in one document returns `QG-03`;
- page slug `articles` returns `QG-04`;
- broken `translationPageId` returns `QG-05`;
- unknown block component returns `QG-06`;
- menu item nesting deeper than three levels returns `QG-06`;
- missing `seo` title and document title fallback returns `QG-07`;
- `schema.type: 'Banana'` returns `QG-08`;
- missing `public/images/example.svg` for `featuredImage` returns `QG-09`;
- rich-text link `[x](/missing)` returns `QG-09`;
- removing one baseline route returns `QG-13`;
- every issue includes a non-empty `gate`, `file`, `message`, and `action`.

Run: `npm test`
Expected: FAIL because `validateContent` does not exist.

- [ ] **Step 2: Implement `validateContent`**

Read only `src/content/{homepage,menu,page,service,article,category}/*.md`. Parse frontmatter with `yaml`:

```ts
const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n([\s\S]*))?$/.exec(raw);
```

Missing or unparsable frontmatter is QG-01. Validate with `contentSchemas[kind]`; map Zod paths to `field`. Store documents with kind, file path, data, and body.

Run cross-checks:

- QG-02: global ID map.
- QG-03: block IDs per document.
- QG-04: slug regex `^[a-z0-9]+(?:-[a-z0-9]+)*$`, reserved slugs `articles`, `services`, `en`, `404`, and duplicate paths.
- QG-05: target collection and existence for all translation, category, article, service, and menu `pageId` links; translation reciprocity; duplicate array IDs.
- QG-06: component exists; props validated by `blockSchema`; unknown props rejected; menu nesting depth never exceeds three levels including the root item.
- QG-07: resolved SEO title/description non-empty; canonical absolute; unknown nested SEO keys rejected by schema.
- QG-08: document `schema.type` is allowed for its collection; block `schema.type` is allowed for its component.
- QG-09: every `featuredImage.src`, `image` block `src`, `document-list` URL starting with `/`, `cta.action.url` starting with `/`, and Markdown link/image target starting with `/` resolves to a file in `public/` or a route in the manifest. Skip `#`, `mailto:`, `tel:`, and `http(s)://`.
- QG-13: manifest contains each of the 22 baseline routes exactly once; every additional route belongs to article or category; no `/services` or `/en/services`; every route has exactly one document.

Menu `pageId` targets are allowed in `homepage`, `page`, or `service`; this is the ADR-001 prototype fallback.

- [ ] **Step 3: Implement the CLI**

`scripts/validate-content.ts` calls `validateContent(process.cwd())`, prints each issue as `QG-XX <file> <field>=<value> — <message> -> <action>`, prints a summary `N documents, M routes, K issues`, and sets `process.exitCode`.

- [ ] **Step 4: Run tests and the CLI against a fixture**

Run: `npm test`
Expected: PASS.

Run: `npm run validate`
Expected: exit 1 with QG-13 baseline-route errors because seed content is not created yet; this is the expected intermediate state until Task 5.

- [ ] **Step 5: Commit**

```bash
git add src/lib/validation/validate.ts scripts/validate-content.ts tests/validator.test.ts
git commit -m "feat: add static content validator"
```

---

### Task 5: Add seed content and allocate IDs

**Files:**
- Create: `src/content/homepage/{home-id.md,home-en.md}`
- Create: `src/content/menu/{header-id.md,header-en.md,footer-id.md,footer-en.md}`
- Create: `src/content/page/{about-us-id.md,about-us-en.md,certificate-id.md,certificate-en.md,contact-us-id.md,contact-us-en.md}`
- Create: `src/content/service/*.md` (14 files)
- Create: `src/content/category/{panduan-id.md,guides-en.md,regulasi-id.md,regulations-en.md}`
- Create: `src/content/article/{parameter-lingkungan-id.md,environmental-parameters-en.md,dokumen-riksa-uji-id.md,ohs-documents-en.md}`
- Create: `public/images/placeholder-article.svg`
- Create: `public/images/placeholder-service.svg`
- Create: `public/images/placeholder-profile.svg`
- Create: `public/images/placeholder-logo.svg`
- Modify: `docs/architecture/CONTENT-ID-REGISTRY.md`

**Interfaces:**
- Consumes: schema and validator from Tasks 2 and 4.
- Produces: 34 Markdown documents with frontmatter only (empty body); a complete ID ledger; assets referenced by frontmatter.

- [ ] **Step 1: Create the ID ledger**

Update `docs/architecture/CONTENT-ID-REGISTRY.md` status to `Alokasi prototipe — 2026-12-03` and replace the placeholder ledger with these rows:

| IDs | Collection | Locale | Content key / file |
|---:|---|---|---|
| 1 | homepage | id | `home` / `home-id.md` |
| 2 | homepage | en | `home` / `home-en.md` |
| 10 | menu | id | `header-id` |
| 11 | menu | en | `header-en` |
| 12 | menu | id | `footer-id` |
| 13 | menu | en | `footer-en` |
| 20 | page | id | `about-us` / `about-us-id.md` |
| 21 | page | en | `about-us` / `about-us-en.md` |
| 22 | page | id | `certificate` / `certificate-id.md` |
| 23 | page | en | `certificate` / `certificate-en.md` |
| 24 | page | id | `contact-us` / `contact-us-id.md` |
| 25 | page | en | `contact-us` / `contact-us-en.md` |
| 100 | service | id | `konsultasi-perizinan-lingkungan` |
| 101 | service | en | `environmental-consulting-licensing` |
| 102 | service | id | `laboratorium-lingkungan` |
| 103 | service | en | `environmental-laboratory` |
| 104 | service | id | `pemantauan-kualitas-air-limbah` |
| 105 | service | en | `wastewater-quality-monitoring` |
| 106 | service | id | `riksa-uji-k3-lingkungan-kerja` |
| 107 | service | en | `occupational-health-safety-ohs-workplace-environmental-testing` |
| 108 | service | id | `biomonitoring` |
| 109 | service | en | `biomonitoring` |
| 110 | service | id | `greenship-building-assessment` |
| 111 | service | en | `greenship-building-assessment` |
| 112 | service | id | `rohs-soc-test` |
| 113 | service | en | `rohs-soc-testing` |
| 200 | category | id | `panduan` |
| 201 | category | en | `guides` |
| 202 | category | id | `regulasi` |
| 203 | category | en | `regulations` |
| 300 | article | id | `parameter-lingkungan` |
| 301 | article | en | `environmental-parameters` |
| 302 | article | id | `dokumen-riksa-uji` |
| 303 | article | en | `ohs-documents` |
| 304–305 | article | — | dicadangkan |

- [ ] **Step 2: Create all 34 Markdown files with empty bodies**

Every file starts with `---`, ends the frontmatter with `---`, and has no body text. Use `updatedDate: 2026-12-03T00:00:00Z`; articles also use `publishedDate: 2026-12-03T00:00:00Z`.

Use the exact IDs, slugs, locales, and translation IDs from the ledger. `translationHomepageId`, `translationPageId`, `translationServiceId`, `translationArticleId`, and `translationCategoryId` point to the paired ID. `categoryIds` on articles point to the matching category pair.

Document schema types:

- homepage: `WebPage`
- menu: `SiteNavigationElement`
- about-us: `AboutPage`
- certificate: `CollectionPage`
- contact-us: `ContactPage`
- service: `Service`
- article: `Article`
- category: `CollectionPage`

Content rules:

- Titles come from `docs/architecture/INFORMATION-ARCHITECTURE.md` and `docs/02-inventaris-konten.md`.
- Descriptions/intros are short factual summaries from the research docs; if a fact is not in the docs, write `Informasi ini belum diverifikasi untuk prototipe.` and do not invent specifics.
- `certificate` must not list documents that are not verified; use a rich-text block stating that final documents require owner/legal approval.
- `contact-us` may use the observed public contact details from `docs/02-inventaris-konten.md:88-91`; label them as observed public information.
- Every service has at least one `rich-text` block with a prototype-safe summary and one `cta` block to the contact page.
- Homepage has `hero`, `service-grid` with the seven ID service IDs (or EN IDs for the EN homepage), and `cta`.
- Menu header ID has `Beranda` (pageId 1), `Tentang Kami` (20), `Sertifikasi` (22), `Layanan Kami` (pageId 1) with seven service children (100, 102, 104, 106, 108, 110, 112), and `Kontak` (24). EN uses 2, 21, 23, 2, 101, 103, 105, 107, 109, 111, 113, 25.
- Footer menus use page targets and no service children.
- Categories use one `article-list` block with `title` and no `articleIds`; the archive page queries articles by category.
- Articles use `rich-text` and `cta` blocks; no technical or regulatory claims. Use the local `placeholder-article.svg` as `featuredImage`.
- Services use `placeholder-service.svg`; pages use `placeholder-profile.svg`.

- [ ] **Step 3: Create the four local SVG placeholders**

Each SVG is a simple abstract shape with `viewBox="0 0 1200 630"`, no external references, and no text that could be mistaken for a real certificate or logo.

- [ ] **Step 4: Run validation**

Run: `npm run validate`
Expected: `34 documents, 30 document-backed routes, 0 issues`; the site adds 2 derived listing routes for 32 pages total.

Run: `npm test`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content public/images docs/architecture/CONTENT-ID-REGISTRY.md
git commit -m "feat: add prototype content and allocate IDs"
```

---

### Task 6: Wire Astro content collections and query helpers

**Files:**
- Create: `src/content.config.ts`
- Create: `src/lib/content/load.ts`

**Interfaces:**
- Consumes: `contentSchemas`, `buildRouteManifest`, `ContentDocument`.
- Produces:
  - `getAllDocuments(): Promise<ContentDocument[]>`
  - `getHomepage(locale: Locale)`
  - `getPages(locale: Locale)`
  - `getPage(locale: Locale, slug: string)`
  - `getServices(locale: Locale)`
  - `getService(locale: Locale, slug: string)`
  - `getArticles(locale: Locale)`
  - `getArticle(locale: Locale, slug: string)`
  - `getCategories(locale: Locale)`
  - `getCategory(locale: Locale, slug: string)`
  - `getMenu(locale: Locale, location: 'header' | 'footer')`
  - `getRouteManifest(): Promise<RouteEntry[]>`

- [ ] **Step 1: Create `src/content.config.ts`**

Use `defineCollection` and `glob` from `astro/loaders`; one collection per kind, each with `schema: contentSchemas[kind]`. Patterns are `**/*.md` with the matching `base`.

- [ ] **Step 2: Implement `src/lib/content/load.ts`**

Use `getCollection` and map entries to `ContentDocument` with `kind`, `filePath: entry.filePath ?? entry.id`, `data: entry.data`, `body: entry.body ?? ''`. Query helpers filter by `data.locale`, `data.slug`, or `data.location`, and sort articles by `publishedDate` descending then `id` ascending.

- [ ] **Step 3: Verify**

Run: `npm run check`
Expected: PASS.

Run: `npm run validate`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/content.config.ts src/lib/content/load.ts
git commit -m "feat: wire Astro content collections"
```

---

### Task 7: Build layout, navigation, SEO, and block components

**Files:**
- Create: `src/config/site.ts`
- Create: `src/config/ui.ts`
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/SEO.astro`
- Create: `src/components/JsonLd.astro`
- Create: `src/components/PrototypeBanner.astro`
- Create: `src/components/Header.astro`
- Create: `src/components/MenuItems.astro`
- Create: `src/components/Footer.astro`
- Create: `src/components/LanguageSwitcher.astro`
- Create: `src/components/Breadcrumbs.astro`
- Create: `src/components/BlockRenderer.astro`
- Create: `src/components/PageShell.astro`
- Create: `src/components/blocks/{Hero,RichText,ServiceGrid,ParameterList,Process,DocumentList,ContactPanel,Cta,ArticleList,CategoryList,Faq,ImageBlock}.astro`
- Modify: `src/styles/global.css`

**Interfaces:**
- Consumes: `ContentDocument`, `RouteEntry`, `resolveSeo`, `buildJsonLd`, `getMenu`, `getAlternates`.
- Produces: `BaseLayout` props `{ title, description, canonical, locale, alternates, jsonLd, menu, children }`; `PageShell` props `{ document, route, alternates, menu }`; `BlockRenderer` props `{ blocks }`.

- [ ] **Step 1: Create site/UI config**

`site.ts` exports `siteUrl = 'http://localhost:4321'`, `siteName = 'Pramatek (Prototipe)'`, `defaultLocale = 'id'`, `locales = ['id','en']`, and `organization = { name: 'PT Pramatek Andal Analitika', url: siteUrl }`.

`ui.ts` exports ID/EN labels for navigation, articles, categories, contact form, prototype banner, missing translation, and 404. No page-specific editorial copy.

`BASELINE_ROUTES` and `RESERVED_PAGE_SLUGS` already exist in `src/config/route-manifest.ts` from Task 3; consume them here rather than redefining them.

- [ ] **Step 2: Add canonical color tokens to `src/styles/global.css`**

Copy the canonical token values from `docs/design/COLOR-SYSTEM.md:163-193` and add the remaining semantic/status tokens. The `:root` block must contain exactly these values:

```css
:root {
  --color-warm-cream: #FFEFD2;
  --color-deep-charcoal: #263238;
  --color-pure-white: #FFFFFF;
  --color-soft-border: #E8E3DB;
  --color-teal: #6AB0AF;
  --color-burgundy: #8E1523;
  --color-terracotta: #CE4F2F;
  --color-deep-sage: #547C78;
  --color-sand-orange: #E29B6A;
  --color-soft-rose: #F3B6B6;
  --color-soft-coral: #F5A89A;
  --color-pastel-yellow: #FFF2A5;
  --color-warm-sand: #D8C3A5;

  --color-bg-canvas: var(--color-warm-cream);
  --color-bg-surface: var(--color-pure-white);
  --color-bg-surface-muted: var(--color-warm-sand);
  --color-bg-subtle: var(--color-soft-border);
  --color-text-primary: var(--color-deep-charcoal);
  --color-text-secondary: var(--color-deep-charcoal);
  --color-text-inverse: var(--color-pure-white);
  --color-text-link: var(--color-burgundy);
  --color-brand-primary: var(--color-teal);
  --color-brand-primary-strong: var(--color-deep-sage);
  --color-brand-character: var(--color-burgundy);
  --color-brand-secondary: var(--color-terracotta);
  --color-border-default: var(--color-soft-border);
  --color-focus-ring: var(--color-burgundy);
  --color-selection-bg: var(--color-pastel-yellow);
  --color-selection-text: var(--color-deep-charcoal);
  --color-status-info-bg: var(--color-teal);
  --color-status-info-fg: var(--color-deep-charcoal);
  --color-status-success-bg: var(--color-deep-sage);
  --color-status-success-fg: var(--color-pure-white);
  --color-status-warning-bg: var(--color-pastel-yellow);
  --color-status-warning-fg: var(--color-deep-charcoal);
  --color-status-danger-bg: var(--color-burgundy);
  --color-status-danger-fg: var(--color-pure-white);
}
```

Apply these rules:

- `body`: background `--color-bg-canvas`, text `--color-text-primary`, system font stack; no new font decision.
- Links: `--color-text-link` with visible underline and `--color-focus-ring` on focus.
- Header: white or canvas surface; active navigation gets a Teal accent **plus** underline, border, or weight change, never color alone.
- Primary button: `--color-brand-primary-strong` background with `--color-text-inverse` text; secondary button: Teal background with `--color-text-primary` text; destructive button: Burgundy background with white text.
- Disabled controls: `--color-bg-subtle` background, `--color-text-primary` text, `cursor: not-allowed`; do not rely on opacity alone.
- Form fields: white surface, charcoal text, Burgundy focus ring; errors include text, not only a colored border.
- Footer: Deep Charcoal or Burgundy field with white text if a dark field is used.
- Prototype banner: warning background/foreground tokens plus the text `Prototipe — konten belum disetujui`.
- No dark mode, gradients, or new brand colors. Raw HEX appears only in this `:root` block, never in components.
- Do not use white text on Teal or Terracotta, and do not use normal-size charcoal text on Terracotta (`docs/design/COLOR-SYSTEM.md:305-311`).
- Wrap non-essential transitions in `@media (prefers-reduced-motion: no-preference)`.

- [ ] **Step 3: Implement SEO and JSON-LD components**

`SEO.astro` renders `<title>`, meta description, canonical, OG, Twitter, and `hreflang` alternates. `JsonLd.astro` serializes the graph with `<` escaped as `\u003c`.

- [ ] **Step 4: Implement layout and navigation**

`BaseLayout.astro` renders `<html lang>`, skip link, prototype banner, header, main, and footer. `Header.astro` loads the header menu for the locale, loads all documents, and renders `MenuItems.astro` recursively using `resolveTargetPath` and `isExternalUrl` from Task 3. Use `<details><summary>` for items with children; parent label remains a link to its `pageId`. Add `aria-current="page"` to the active item. No client JavaScript for navigation.

`Footer.astro` loads the footer menu and renders it with the same link resolver. `LanguageSwitcher.astro` renders links only for alternates; otherwise render nothing. `Breadcrumbs.astro` renders an ordered list with `aria-label`.

- [ ] **Step 5: Implement block components**

Each block component renders semantic HTML and receives the typed block props. `RichText.astro` uses `marked.parse(content)` with `set:html`; content is trusted local Markdown. `ServiceGrid.astro` loads services by IDs and links to their routes. `ContactPanel.astro` renders channels and the display-only form with labels, a note, and `<button type="submit" disabled>`. `ImageBlock.astro` always renders non-empty `alt` and `loading="lazy"`. `Faq.astro` uses `<details>`. No block renders an `<h1>`.

`BlockRenderer.astro` maps component names to components and throws a descriptive error on an unknown name.

- [ ] **Step 6: Verify**

Run: `npm run check`
Expected: PASS.

Run: `npm run build`
Expected: PASS; `dist/index.html` exists.

Run: `grep -RInE "#[0-9A-Fa-f]{6}" src/components src/layouts src/pages`
Expected: no matches; all color literal values live only in `src/styles/global.css`.

Manual spot-check at 320 px and 1280 px: text contrast, focus ring, active navigation, disabled form button, and prototype banner remain readable. Record this as a limited prototype check, not a full WCAG audit.

- [ ] **Step 7: Commit**

```bash
git add src/config src/layouts src/components src/styles/global.css
git commit -m "feat: add accessible layout and block rendering"
```

---

### Task 8: Implement homepage, page, and service routes

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/pages/en/index.astro`
- Create: `src/pages/[slug].astro`
- Create: `src/pages/en/[slug].astro`
- Create: `src/pages/services/[slug].astro`
- Create: `src/pages/en/services/[slug].astro`
- Create: `src/pages/404.astro`

**Interfaces:**
- Consumes: query helpers, `PageShell`, `BaseLayout`, `resolveSeo`, `buildJsonLd`.
- Produces: 22 baseline routes plus `/404`.

- [ ] **Step 1: Implement homepage routes**

Each homepage route loads the locale homepage, builds its route, resolves SEO, builds JSON-LD, loads the header/footer menus, and passes them to `BaseLayout` with `PageShell`. The page renders the document `title` as the only `<h1>`, then the blocks.

- [ ] **Step 2: Implement page and service routes**

`src/pages/[slug].astro` and `src/pages/en/[slug].astro` use `getStaticPaths` over `getPages(locale)` and return `params.slug`. `src/pages/services/[slug].astro` and the EN equivalent do the same over `getServices(locale)`. Each renders `PageShell` with the document, route, alternates, and menu.

Reject any page whose slug is in `RESERVED_PAGE_SLUGS` during `getStaticPaths`; validator already fails the build data, but the route must not create a shadowing page.

- [ ] **Step 3: Implement 404**

`404.astro` uses `BaseLayout` with the 404 UI label and a link home. It is `noindex`.

- [ ] **Step 4: Verify baseline routes**

Run: `npm run build`
Expected: PASS.

Run: `find dist -name index.html | sort`
Expected: 22 baseline route files plus `dist/404.html`.

Run: `test ! -e dist/services/index.html`
Expected: exit 0.

- [ ] **Step 5: Commit**

```bash
git add src/pages
git commit -m "feat: add homepage page and service routes"
```

---

### Task 9: Implement article and category routes

**Files:**
- Create: `src/pages/articles/index.astro`
- Create: `src/pages/en/articles/index.astro`
- Create: `src/pages/articles/[slug].astro`
- Create: `src/pages/en/articles/[slug].astro`
- Create: `src/pages/articles/category/[slug].astro`
- Create: `src/pages/en/articles/category/[slug].astro`
- Create: `src/components/ArticleCard.astro`
- Create: `src/components/CategoryCard.astro`

**Interfaces:**
- Consumes: `getArticles`, `getArticle`, `getCategories`, `getCategory`, `PageShell`, `BaseLayout`.
- Produces: 2 listing routes, 4 article detail routes, and 4 category archive routes.

- [ ] **Step 1: Implement listing pages**

`/articles` and `/en/articles` use the generic labels from `ui.ts` for the H1 and intro, query articles for the locale sorted newest first, and render `ArticleCard` for each. They use `CollectionPage` JSON-LD. They do not create a content document or allocate an ID.

- [ ] **Step 2: Implement article detail pages**

Use `getStaticPaths` over `getArticles(locale)`. Render `PageShell` with the article document, `Article` JSON-LD, featured image, published/updated dates, category links, related articles, and related service when present. The article body is rendered from `blocks`; the Markdown body is not rendered.

- [ ] **Step 3: Implement category archives**

Use `getStaticPaths` over `getCategories(locale)`. The H1 and metadata come from the category document `title`, `description`, and `seo`. Query articles whose `categoryIds` include the category ID and render `ArticleCard`. Use `CollectionPage` JSON-LD.

- [ ] **Step 4: Verify**

Run: `npm run build`
Expected: PASS.

Run: `find dist -name index.html | wc -l`
Expected: `32`; `dist/404.html` exists separately.

- [ ] **Step 5: Commit**

```bash
git add src/pages/articles src/pages/en/articles src/components/ArticleCard.astro src/components/CategoryCard.astro
git commit -m "feat: add article and category routes"
```

---

### Task 10: Add route smoke tests and run full verification

**Files:**
- Create: `scripts/smoke-routes.ts`
- Create: `tests/smoke-routes.test.ts`
- Modify: `package.json` only if a script name differs.

**Interfaces:**
- Consumes: `validateContent`, `buildRouteManifest`.
- Produces: `expectedDistFile(route: RouteEntry): string`; CLI exit code 1 on any missing file or HTML assertion failure.

- [ ] **Step 1: Write failing smoke helper tests**

Assertions:

- `/` maps to `dist/index.html`;
- `/about-us` maps to `dist/about-us/index.html`;
- `/en/articles/example` maps to `dist/en/articles/example/index.html`;
- a path with a trailing slash normalizes before mapping.

- [ ] **Step 2: Implement the smoke script**

Run `validateContent` to get the route manifest. For each route, assert the expected file exists, then assert the HTML contains:

- `<html lang="id"` or `<html lang="en"`;
- exactly one `<h1`;
- a non-empty `<title>`;
- `<link rel="canonical" href="http://localhost:4321`;
- the prototype banner text.

Also assert `dist/services/index.html` and `dist/en/services/index.html` do not exist, and print `32 routes checked` (30 document-backed routes plus 2 article listings).

- [ ] **Step 3: Run the full verification chain**

Run: `npm test`
Expected: PASS.

Run: `npm run check`
Expected: PASS.

Run: `npm run validate`
Expected: `34 documents, 30 document-backed routes, 0 issues`; the site adds 2 derived listing routes for 32 pages total.

Run: `npm run build`
Expected: PASS.

Run: `npm run smoke:routes`
Expected: `32 routes checked`, exit 0.

Record the exact output in the completion report.

- [ ] **Step 4: Commit**

```bash
git add scripts/smoke-routes.ts tests/smoke-routes.test.ts
git commit -m "test: add built route smoke checks"
```

---

### Task 11: Update scope documents and add a prototype readiness note

**Files:**
- Modify: `docs/architecture/INFORMATION-ARCHITECTURE.md`
- Modify: `docs/PRD.md`
- Modify: `docs/architecture/CONTENT-MODEL.md`
- Modify: `docs/architecture/REQUIREMENTS-TRACEABILITY-MATRIX.md`
- Modify: `docs/architecture/IMPLEMENTATION-READINESS-REVIEW.md`

**Interfaces:**
- Consumes: owner decision 2026-12-03 and the prototype design/plan.
- Produces: documents that consistently describe the new article/category scope while keeping production status `NOT READY`.

- [ ] **Step 1: Update the IA**

Replace `INFORMATION-ARCHITECTURE.md:13` (no blog/articles/categories) with a dated owner decision: articles and categories are added for the local prototype, with `/articles`, `/en/articles`, detail routes, and category archives. Keep `/services` and `/en/services` excluded. Add the prototype route table next to the 22 baseline routes; label it `Perluasan prototipe — bukan baseline produksi`.

- [ ] **Step 2: Update PRD and content model**

In `PRD.md` §4.3, replace the sentence that excludes articles/categories with: articles and categories are a prototype scope decision dated 2026-12-03; production baseline still requires separate approval. In `CONTENT-MODEL.md:11-12,25-26`, change `article` and `category` from `Tidak pada baseline` to `Ya — prototipe`, state the owner decision, and keep the production caveat.

- [ ] **Step 3: Update the RTM**

Change PAA-19 to require intent and evidence for any additional collection; record the 2026-12-03 owner decision as the intent/evidence for article/category in the prototype. Add rows for article listing, article detail, category archive, article schema, and category schema, each naming its verification as `VALIDATOR`, `CONTRACT`, `PROJECT`, or `MANUAL`.

- [ ] **Step 4: Add the IRR prototype note**

Add a dated note near the top of `IMPLEMENTATION-READINESS-REVIEW.md`: the owner authorized a local prototype with a local domain on 2026-12-03; the prototype does not change the `NOT READY` production status; blockers remain as listed. Do not check any P0 blocker as closed.

- [ ] **Step 5: Verify documentation consistency**

Run: `grep -RIn "Tidak pada baseline\|tidak termasuk baseline\|Tidak menambahkan blog" docs/architecture docs/PRD.md`
Expected: no stale statement that articles/categories are excluded; remaining occurrences must be explicitly about production baseline.

Run: `npm run validate`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add docs/architecture/INFORMATION-ARCHITECTURE.md docs/PRD.md docs/architecture/CONTENT-MODEL.md docs/architecture/REQUIREMENTS-TRACEABILITY-MATRIX.md docs/architecture/IMPLEMENTATION-READINESS-REVIEW.md
git commit -m "docs: record article scope and prototype readiness note"
```

---

## Final Verification Checklist

- [ ] `npm test` passes.
- [ ] `npm run check` passes.
- [ ] `npm run validate` reports 34 documents, 30 document-backed routes, 0 issues.
- [ ] `npm run build` passes.
- [ ] `npm run smoke:routes` reports 32 routes checked.
- [ ] `dist/services/index.html` and `dist/en/services/index.html` do not exist.
- [ ] No content document has a non-empty Markdown body.
- [ ] No `src/content` file lacks frontmatter.
- [ ] Every image path points to an existing `public/images/*.svg`.
- [ ] Every page contains exactly one `<h1>` and the prototype banner.
- [ ] All color values in `:root` match `docs/design/COLOR-SYSTEM.md`; no raw HEX exists in components, layouts, or pages.
- [ ] No white text on Teal/Terracotta and no normal-size charcoal text on Terracotta.
- [ ] Language switcher and `hreflang` only appear for reciprocal translations.
- [ ] `IMPLEMENTATION-READINESS-REVIEW.md` still says `NOT READY`.
- [ ] No production deployment, hosting, form backend, or approval claim was made.
