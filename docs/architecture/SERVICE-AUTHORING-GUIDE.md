# Service Authoring & Frontmatter Schema Guide — Pramatek

> **ID dokumen:** ARCH-GUIDE-001  
> **Versi:** 1.1.0  
> **Status:** Active authoring standard  
> **Acuan normatif:** [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro) — read-only  
> **Arah arsitektur modular:** [Service Block-Driven Content Architecture](SERVICE-BLOCK-DRIVEN-CONTENT-ARCHITECTURE.md)

## 1. Tujuan dan prinsip

Panduan ini menjelaskan cara menulis dokumen layanan sebagai Markdown + YAML frontmatter. Konten layanan tersusun dari array `blocks` berurutan; setiap block memiliki kontrak props yang ketat dan dirender oleh Astro.

Prinsip utama:
1. Frontmatter adalah sumber konten; jangan menanam salinan isi layanan ke layout atau route.
2. Setiap dokumen layanan wajib memakai `schema.type: Service`.
3. Setiap block wajib memiliki `id` integer positif yang unik di dalam dokumen dan `component` yang terdaftar.
4. Semua block memakai Zod strict schema. Properti yang tidak dikenal ditolak.
5. Jangan mengarang informasi perusahaan, standar/regulasi, ruang lingkup, persyaratan, durasi, biaya, hasil, sertifikasi, atau klaim keunggulan.
6. Jangan menggunakan gambar placeholder sebagai media terbitan. Gambar hanya boleh ditambahkan setelah sumber, hak penggunaan, konteks, dan alt text diverifikasi.

## 2. Kontrak frontmatter Service saat ini

Berdasarkan `src/lib/validation/content-schemas.ts`, field berikut wajib:
- `id`: integer positif dan unik global lintas collection.
- `slug`: slug URL.
- `title`: nama layanan.
- `description`: ringkasan layanan.
- `intro`: paragraf pembuka substantif.
- `schema`: object dengan `type: Service`.
- `seo`: metadata SEO sesuai schema bersama.
- `blocks`: array minimal satu block.
- `updatedDate`: datetime ISO.
- `locale`: `id` atau `en`.

Field opsional yang diterima Service saat ini:
- `translationServiceId`: ID numerik dokumen terjemahan.
- `relatedServiceIds`: array ID layanan terkait.
- `featuredImage`: object gambar sesuai `imageSchema`; gunakan hanya jika aset telah diverifikasi.

Catatan: PRD memiliki field tambahan pada kontrak Service yang tidak semuanya diadopsi oleh subset proyek saat ini. Jangan menambahkan `providerId`, `categoryIds`, atau field lain sebelum schema proyek mengadopsinya secara eksplisit.

## 3. Block registry yang aktif saat ini

| `component` | Props wajib | Props opsional |
|---|---|---|
| `hero` | `id`, `title` | `description`, `eyebrow`, `image {src, alt}` |
| `service-list` | `id`, `title`, `serviceIds[]` | — |
| `cta` | `id`, `title` | `description`, `action` |
| `rich-text` | `id`, `content` | — |
| `contact-panel` | `id`, `title` | `channels[]` |

Kontrak sumber: `src/lib/blocks/registry.ts`. Renderer: `src/components/blocks/BlockRenderer.astro`.

**Penting:** `content-section`, `faq`, dan `howto` adalah block yang direncanakan pada arsitektur modular, tetapi belum termasuk registry runtime aktif. Jangan menggunakannya dalam konten produksi sampai schema Zod, renderer, dan tests telah di-merge. Rencana kontrak dan enum layout/surface tercatat pada dokumen arsitektur modular.

## 4. Contoh Service valid dengan block aktif

Contoh berikut bersifat ilustratif untuk menjelaskan bentuk kontrak; bukan konten layanan faktual yang siap dipublikasikan. ID dokumen harus dialokasikan dari registry ID proyek. Isi, slug, SEO, dan tanggal final harus diverifikasi.

```yaml
---
id:  # alokasikan dari docs/CONTENT-ID-REGISTRY.md
slug:  # slug yang disetujui
title:  # nama layanan resmi
description:  # ringkasan layanan yang telah diverifikasi
intro:  # paragraf pembuka substantif yang telah diverifikasi
schema:
  type: Service
seo:
  title:  # judul SEO
  description:  # deskripsi SEO
blocks:
  - id: 1
    component: hero
    eyebrow: Layanan
    title:  # nama layanan
    description:  # deskripsi pengantar yang telah diverifikasi

  - id: 2
    component: rich-text
    content: |
      ## Ruang lingkup
      Uraian hanya boleh diisi berdasarkan dokumen atau informasi layanan yang telah disetujui.

  - id: 3
    component: cta
    title:  # ajakan yang sesuai
    description:  # tanpa janji hasil atau SLA yang belum disahkan
    action:
      label:  # label tautan
      url: "/contact"
updatedDate: "YYYY-MM-DDTHH:mm:ssZ"
locale: "id"
---
```

Contoh CTA di atas menggunakan `url`. Alternatifnya gunakan `pageId` numerik yang benar-benar menunjuk Page/Homepage aktif dengan locale yang sama. Isi tepat satu target; jangan mengisi `pageId` dan `url` bersamaan.

## 5. Aturan relasi dan validasi

1. `id` dokumen unik global lintas collection.
2. `id` block positif dan unik di dalam dokumen.
3. `translationServiceId` harus menunjuk Service pasangan yang valid.
4. `relatedServiceIds[]` harus menunjuk Service aktif pada locale yang sesuai.
5. CTA `pageId` harus menunjuk Page/Homepage aktif pada locale yang sama.
6. CTA harus memiliki tepat satu target: `pageId` atau `url`.
7. Block dan properti yang tidak terdaftar ditolak.
8. Page/Service memerlukan `intro` substantif sebelum block; `description` bukan pengganti intro.
9. Schema.org block hanya boleh digunakan jika pasangan component–schema telah diizinkan registry dan mapping JSON-LD sudah tersedia serta diuji.

## 6. Perluasan Modular Block-Driven

Arah pengembangan halaman layanan adalah:
- `content-section`: item terstruktur `title` + `description`, layout `editorial`, `bento`, `highlight`, `numbered-grid`, `feature-list`, atau `comparison`.
- `faq`: item `question` + `answer`; Schema.org `FAQPage` hanya bila mapping dan visible-content parity tersedia.
- `howto`: langkah `title` + `description`, layout `steps`, `timeline`, atau `compact`; Schema.org `HowTo` hanya bila mapping dan konten prosedural memenuhi kontrak.
- Surface semantic: `white`, `blue`, `navy`, `mint`, `coral`, `cream`, dipetakan ke design tokens dan tidak menerima CSS/hex bebas.

Implementasi dilakukan secara bersamaan pada registry Zod, renderer Astro, styling responsif/aksesibel, dokumentasi, dan tests. Lihat dokumen arsitektur modular untuk kontrak dan checklist implementasi.

## 7. Quality gates

Sebelum perubahan dianggap selesai, jalankan:

```bash
npm test
npm run validate
npm run check
npm run build
```

CI juga menjalankan route smoke tests. Catat hasil aktual; jangan mengklaim lolos sebelum workflow untuk commit terkait selesai. Browser QA desktop/tablet/mobile dan pemeriksaan keyboard/accessibility tetap merupakan tahap tersendiri.
