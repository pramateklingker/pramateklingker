# Project Block & Schema Registry

> **ID:** ARCH-BLOCK-001  
> **Version:** 1.0.0  
> **Status:** Active implementation baseline  
> **Normative reference:** [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro) — read-only

## 1. Purpose and authority

This document records the explicit subset of the PRD's block and Schema.org contracts adopted by this project. It does not replace or modify the PRD.

Authority order:
1. PRD Website Constitution and Content Contract.
2. PRD Validator Milestone 4 and component/block catalog.
3. Project Information Architecture and four active content collections.
4. This project registry and its tested implementation.

A block may be added only when its frontmatter contract, renderer, reference rules, and tests are delivered together. A visual UI component is not automatically a frontmatter block.

## 2. Active content contract

The project currently exposes four runtime collections: `homepage`, `menu`, `page`, and `service`. Article and category are not active public collections.

Every active document has a required `schema.type` whose value is constrained by its content kind:

| Content kind | Allowed `schema.type` | Mapping source |
|---|---|---|
| homepage | `WebPage` | `title` → `name`; `description` → `description`; canonical route → `url` |
| menu | `SiteNavigationElement` | `title` → `name` |
| page | `WebPage`, `AboutPage`, `ContactPage`, `CollectionPage` | `title` → `name`; `description` → `description`; canonical route → `url` |
| service | `Service` | `title` → `name`; `description` → `description`; provider → Organization |

`DefinedTerm` is not a page-level type. When a future glossary/definition page is approved, it must use a valid page-level type and declare `schema.mainEntity.type: DefinedTerm` with the PRD's semantic intro rules and a dedicated JSON-LD mapping. The current project has no such page, so it is not enabled in the active content schema.

Unknown page-level schema types and unknown properties are rejected by the active Zod schemas. The active registry deliberately does not claim support for all Schema.org types in the PRD catalog.

## 3. Active block registry

The current runtime registry is `src/lib/blocks/registry.ts`. Only these identifiers are currently accepted:

| Frontmatter `component` | Status/source | Required props | Optional props | Renderer |
|---|---|---|---|---|
| `hero` | PRD page-structure block | `id`, `title` | `description`, `image {src, alt}` | Hero branch in `BlockRenderer.astro` |
| `service-list` | PRD catalog block; project adapter | `id`, `title`, `serviceIds[]` | none | ServiceList branch in `BlockRenderer.astro` |
| `cta` | PRD catalog block | `id`, `title` | `description`, `action` | CTA branch in `BlockRenderer.astro` |
| `rich-text` | Retained project extension for existing Page/Service content; not claimed as a PRD catalog identifier | `id`, `content` | `schema: { type: WebPageElement }` | RichText branch in `BlockRenderer.astro` |
| `contact-panel` | PRD catalog block | `id`, `title` | `channels[]` | ContactPanel branch in `BlockRenderer.astro` |

### 3.1 Explicit project adapter: service-list

The PRD catalog records several source-specific APIs for `service-list`; there is no single universal props shape across those projects. This project adopts a small explicit adapter:

- `serviceIds` is an ordered array of numeric IDs referencing active Service documents in the same locale.
- The renderer resolves each ID to a Service document and renders its title, description, and locale-aware route.
- Missing or cross-locale IDs are validation errors; they are never silently omitted.
- The adapter does not copy service content into the homepage frontmatter.

This preserves the existing editorial selection of homepage services while using the PRD's `service-list` identifier. It is a project-specific API, not a claim that every PRD implementation uses `serviceIds`.

### 3.2 Case study grid

`case-study-grid` presents verified project or field-work documentation as responsive cards. Each item requires a title and factual description. Images are optional and should use repository-local assets; when omitted, the renderer uses a branded visual fallback. Tags are limited to four per item. `outcome` is optional and must describe a substantiated result; do not add invented performance figures or client claims. `href` is an optional detail-page URL.

## 3.3 Explicit project extension: rich-text

Existing Page and Service documents use `rich-text`. It is retained temporarily as a project extension so content is not lost during the transition. Its content is Markdown authored in the repository. It must not be used for arbitrary untrusted HTML. A later content migration may adopt a canonical PRD editorial block after its exact props contract is selected.

### 3.4 Strict behavior

- Block IDs are positive integers and unique within their owning document.
- The discriminator is `component`; unknown identifiers fail Zod validation.
- Each block object is strict; unknown props fail validation.
- The renderer parses each block against the same registry before rendering.
- The renderer has an explicit branch for every registered identifier; no generic silent fallback exists.
- Block order is the original frontmatter array order.
- Block-level Schema.org is opt-in and registry-controlled; it is separate from the owning page's `schema.type`.
- The current approved mapping is `rich-text` → `WebPageElement`, with visible block content mapped to `text`, a stable `@id` derived from the canonical page URL and block ID, and `isPartOf` pointing to the page URL.
- `hero`, `service-list`, `cta`, and `contact-panel` currently have no block-level Schema.org mapping. Unsupported declarations fail Zod validation.
- Do not assign generic `Thing` to decorative or structural blocks. Add future FAQ/HowTo/ItemList mappings only with a matching content contract, visible-content parity, and tests.

## 4. Cross-reference rules

The content validator additionally verifies:
- `service-list.serviceIds[]` points to an active Service document with the same locale.
- `cta.action.pageId` points to an active Page or Homepage document with the same locale.
- Each CTA action has exactly one target: `pageId` or `url`.

## 5. Implementation map

| Concern | File |
|---|---|
| Block identifier, strict props schemas, renderer mapping, allowed block schema types | `src/lib/blocks/registry.ts` |
| Block-level JSON-LD generation | `src/lib/schema/jsonld.ts` |
| Active document schemas and page-level Schema.org type constraints | `src/lib/validation/content-schemas.ts` |
| Cross-document reference checks | `src/lib/validation/validate.ts` |
| Shared page shell | `src/layouts/SiteLayout.astro` |
| Menu rendering from content | `src/components/navigation/MenuItem.astro`, `SiteHeader.astro`, `SiteFooter.astro` |
| Shared UI primitives | `src/components/ui/Container.astro`, `SectionHeading.astro`, `ServiceCard.astro`, `ButtonLink.astro` |
| Brand/site configuration | `src/config/site.ts` |
| Astro block renderer | `src/components/blocks/BlockRenderer.astro` |
| Homepage source documents | `src/content/homepage/home-id.md`, `home-en.md` |
| Registry/schema tests | `tests/blocks.test.ts`, `tests/content-schemas.test.ts` |

## 6. PRD references

- [Content Contract 1.6](https://github.com/skyforgged/prd-situs-astro/blob/main/content-contract/CONTENT-CONTRACT.md)
- [Frontmatter Templates 1.4](https://github.com/skyforgged/prd-situs-astro/blob/main/content-contract/FRONTMATTER-TEMPLATES.md)
- [Astro Component & Block Catalog](https://github.com/skyforgged/prd-situs-astro/blob/main/catalog/ASTRO-COMPONENT-BLOCK-CATALOG.md)
- [Validator Milestone 4](https://github.com/skyforgged/prd-situs-astro/blob/main/VALIDATOR-MILESTONE-4.md)


### Values split layout

The `content-section` block supports `layout: values-split` for a two-column values/principles section. The introduction (eyebrow, title, description) occupies the left column and the ordered principle list occupies the right. Each list item uses the existing required title and optional description fields. The layout stacks on narrow screens and uses the shared brand tokens; it does not introduce a separate block schema.


### Feature list presentation

The `content-section` block supports `layout: feature-list` for an icon-led feature grid. Its heading and description are centered; each item places a teal-toned icon beside its title and description without a card surface. The grid uses three columns on desktop, two on tablet, and one on narrow mobile screens. It reuses the existing item contract and does not add a separate block schema.


### Timeline block

The `timeline` block presents a chronological sequence of verified company or project milestones. It requires a section title and at least one item; each item requires a date label and title, with optional description, a constrained icon (`rocket`, `globe`, `star`, `award`, or `check`), and a boolean `highlight` flag. Desktop uses alternating columns around a central rail; mobile uses one left-aligned rail. The ordered list remains semantic, the rail is decorative CSS, and no Schema.org type is assigned by default. Dates and claims must be factually verified before publication.


### CTA panel presentation

The existing `cta` block uses a centered, single-action panel inspired by an editorial call-to-action pattern. It keeps the existing strict data contract (`title`, optional `description`, and optional `action` with exactly one page or URL target). The renderer provides a constrained reading width, balanced heading and description, and a centered action area. Variants map to the approved brand system: `primary` uses burgundy, `secondary` uses teal, and `ghost` uses the canvas surface with a subtle border. The panel stacks naturally on mobile and does not require client-side JavaScript.
