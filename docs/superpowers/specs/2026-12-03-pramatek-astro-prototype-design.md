# Design — Prototipe Situs Astro Pramatek (lokal)

> Status: **Disetujui pemilik — 2026-12-03**
> Tanggal: 2026-12-03
> Tahap: prototipe sebelum implementasi produksi
> Terkait: `docs/architecture/IMPLEMENTATION-READINESS-REVIEW.md` (tetap **NOT READY** untuk produksi)

## 1. Intent dan alasan

Membangun kerangka situs Astro yang benar-benar dapat dijalankan di lokal untuk membuktikan model konten, routing bilingual, relasi, block registry, dan validator dasar. Prototipe juga menambahkan artikel dan kategori karena pemilik menilai ketiadaan artikel adalah kekurangan situs lama, dan karena sintesis kompetitor mencatat gap parameter/metode, tahapan layanan, dan rujukan regulasi (`docs/26-sintesis-dan-penutupan-tahap-4.md`).

Prototipe ini bukan implementasi produksi, bukan bukti quality gate lengkap, dan tidak mengubah status IRR.

## 2. Keputusan scope baru: artikel dan kategori

- **Alasan:** arahan pemilik 2026-12-03; gap situs lama; peluang menutup G1, G2, G4 dari sintesis kompetitor.
- **Dampak:** menambah collection `article` dan `category`, route listing/detail/arsip kategori, kebutuhan reviewer ahli, serta pembaruan IA, PRD, RTM, dan registry ID.
- **Status:** arah disetujui pemilik; rincian pelaksanaan menunggu persetujuan design ini.
- **Batas:** artikel tidak boleh memuat klaim teknis/regulasi yang belum ditinjau ahli. Seed artikel prototipe hanya contoh struktural, bukan konten siap publikasi.
- **Konsekuensi dokumen:** `INFORMATION-ARCHITECTURE.md:13`, `PRD.md:64`, dan `CONTENT-MODEL.md:25-26` harus diperbarui sebagai keputusan proyek, bukan diubah diam-diam.

## 3. Goals, non-goals, anti-goals

**Goals**
- Astro berjalan lokal di `http://localhost:4321`.
- Enam collection: `homepage`, `menu`, `page`, `service`, `article`, `category`.
- 22 route baseline ID–EN tetap ada, ditambah route artikel dan kategori.
- Konten substantif berasal dari Markdown + frontmatter.
- Relasi ID/FK, slug/route, block registry, dan aset/link divalidasi otomatis.
- Build produksi sukses dan halaman utama dapat dirender.

**Non-goals**
- Deploy produksi, domain kanonis, DNS, hosting, adapter, CI/CD.
- Backend form, penerima, privasi, retensi, anti-spam.
- Aset asli, logo, atau dokumen sertifikasi sebelum hak pakai disahkan.
- Approval editorial/legal dan klaim teknis final.
- Analytics, CMS, login, pembayaran.

**Anti-goals**
- Menaruh konten substantif di komponen/layout.
- Mengarang fakta perusahaan, layanan, sertifikasi, atau regulasi.
- Menyatakan READY, accessible, aman, atau siap produksi tanpa bukti.

## 4. Batasan

- Node `v22.23.4`, npm `10.9.9`; pnpm tidak tersedia.
- Output Astro statis; site URL lokal `http://localhost:4321`.
- Kerja di branch `main` sesuai `AGENTS.md`.
- Tidak ada aset eksternal; gunakan placeholder SVG lokal.
- Warna mengikuti `docs/design/COLOR-SYSTEM.md` v1.0; token semantik, tanpa dark mode atau warna brand baru.
- Semua konten diberi banner "Prototipe — konten belum disetujui".
- Form hanya tampilan, tombol nonaktif, tanpa endpoint.
- Validator prototipe hanya membuktikan pemeriksaan statis, bukan QG-10/QG-11/QG-12 penuh.

## 5. Pendekatan yang dipertimbangkan

1. **Astro + content collections Markdown (dipilih).** Menguji arsitektur PRD, relasi, routing, dan validator. Lebih banyak file, tetapi hasilnya bisa dilanjutkan.
2. **Mockup HTML statis.** Cepat untuk tampilan, tetapi tidak menguji kontrak konten, relasi, atau routing. Ditolak sebagai fondasi.
3. **Langsung produksi penuh.** Menuntut keputusan P0 (hosting, form, approver, hak aset) yang belum ada. Ditolak.

## 6. Desain

### 6.1 Stack

- Astro versi stabil yang terpasang saat instalasi; versi aktual dicatat di `package.json` dan lockfile.
- npm, TypeScript strict, CSS biasa tanpa framework UI.
- `zod` untuk schema bersama; `yaml` + `tsx` untuk validator dan test Node.
- `marked` untuk merender Markdown di dalam block `rich-text`.
- `@astrojs/check` + `typescript` untuk typecheck.

### 6.2 Collection dan field

Mengikuti Content Contract PRD 1.6 dan tambahan field proyek:

| Collection | Field proyek tambahan | Route |
|---|---|---|
| `homepage` | `locale`, `translationHomepageId` | `/`, `/en` |
| `menu` | `locale`, `location` | tidak berroute |
| `page` | `locale`, `translationPageId` | `/{slug}`, `/en/{slug}` |
| `service` | `locale`, `translationServiceId`, `relatedServiceIds` | `/services/{slug}`, `/en/services/{slug}` |
| `article` | `locale`, `translationArticleId`, `categoryIds`, `relatedArticleIds`, `relatedServiceId` | `/articles/{slug}`, `/en/articles/{slug}` |
| `category` | `locale`, `translationCategoryId` | `/articles/category/{slug}`, `/en/articles/category/{slug}` |

Schema koleksi strict: field tidak dikenal ditolak. `locale` hanya `id`/`en`.

### 6.3 Route

- Baseline 22 route mengikuti `docs/architecture/INFORMATION-ARCHITECTURE.md:52-73`.
- Tambahan:
  - `/articles`, `/en/articles` (listing, `CollectionPage`)
  - `/articles/[slug]`, `/en/articles/[slug]` (detail, `Article`/`TechArticle`/`NewsArticle` sesuai isi)
  - `/articles/category/[slug]`, `/en/articles/category/[slug]` (arsip kategori)
- Tidak membuat `/services` dan `/en/services`.
- Slug EN eksplisit, tidak dibentuk otomatis dari slug ID.
- **Sumber konten halaman listing dan arsip:** `/articles` memakai label generik dari `src/config/ui.ts` dan data collection `article`; arsip kategori memakai `title`, `description`, dan `seo` dari dokumen `category` terkait. Listing bukan dokumen konten baru dan tidak memakai ID dokumen. Tidak ada teks editorial substantif di komponen.
- **Hreflang:** hanya dipancarkan untuk pasangan terjemahan yang reciprocal dan lolos validasi FK. Language switcher tidak menampilkan tautan bila pasangan belum ada, agar tidak menghasilkan 404. Validator ikut memeriksa konsistensi pasangan ini.

### 6.4 Alokasi ID

Registry ID diisi blok prototipe dan dicatat di `docs/architecture/CONTENT-ID-REGISTRY.md`:

| Rentang | Penggunaan |
|---|---|
| 1–2 | Homepage ID/EN |
| 10–11 | Menu header ID/EN |
| 12–13 | Menu footer ID/EN |
| 20–25 | Page ID/EN |
| 100–113 | Service ID/EN |
| 200–203 | Category ID/EN |
| 300–305 | Article ID/EN (300–303 dipakai; 304–305 dicadangkan) |

Halaman listing `/articles` dan arsip kategori tidak dialokasikan ID karena bukan dokumen konten; keduanya route turunan dari collection.

### 6.5 Block registry

Komponen minimum yang didaftarkan di `src/components/blocks.ts`:

`hero`, `rich-text`, `service-grid`, `parameter-list`, `process`, `document-list`, `contact-panel`, `cta`, `article-list`, `category-list`, `faq`, `image`.

Setiap komponen punya schema props, aturan wajib/opsional, dan dukungan schema block. Nama ini adalah keputusan proyek prototipe, bukan nama final PRD.

**Target parent menu "Layanan Kami":** untuk prototipe dipakai opsi 1 dari ADR-001, yaitu parent mengarah ke homepage lewat `pageId` dan tujuh layanan menjadi children. Tidak ada route `/services` baru. ADR-001 tetap berstatus `Proposed`; pilihan ini dicatat sebagai fallback prototipe dan dapat diganti tanpa mengubah struktur data menu.

### 6.6 Validator

`scripts/validate-content.ts` menjalankan pemeriksaan statis:

- QG-01 frontmatter wajib/tipe/enum.
- QG-02 ID dokumen unik global.
- QG-03 ID block unik per dokumen.
- QG-04 slug dan collision route.
- QG-05 FK valid, target benar, kardinalitas, duplikasi.
- QG-06 component terdaftar dan props dikenal.
- QG-07 SEO fallback dan canonical absolut.
- QG-08 tipe schema terdaftar di schema registry prototipe.
- QG-09 aset lokal ada dan link internal resolve.
- QG-13 route manifest tercakup.

Error menyebut kode gate, file, field, nilai, dan tindakan. Batas: tidak menguji render HTML, browser, atau approval editorial.

### 6.7 SEO dan JSON-LD

- `src/config/site.ts` menyimpan nama situs, site URL lokal, locale, dan identitas organisasi minimal.
- Komponen SEO menghasilkan title, description, canonical, OG, Twitter, dan `hreflang` hanya untuk pasangan translation yang valid.
- JSON-LD graph dasar: `WebPage`/`Article`/`Service`/`CollectionPage`, `Organization`, `BreadcrumbList` untuk layanan.
- Tidak menambah properti yang tidak didukung konten.

### 6.8 UI dan aksesibilitas

- Layout global: header, menu, language switcher, footer.
- Semantik HTML, satu H1, skip link, focus state, label form, kontras cukup.
- Warna memakai semantic token dari `docs/design/COLOR-SYSTEM.md`; tidak ada warna brand baru, dark mode, gradient, atau HEX mentah di komponen.
- Responsive tanpa JavaScript client untuk navigasi dasar.
- Placeholder image berupa SVG lokal dengan alt deskriptif.
- Banner status prototipe di semua halaman.

### 6.9 Seed konten

- 26 dokumen baseline (2 homepage, 4 menu, 6 page, 14 service) dengan ringkasan dari docs riset.
- 2 kategori ID/EN dan 2 artikel ID/EN sebagai contoh struktural; ID artikel 304–305 dicadangkan.
- Artikel seed hanya menjelaskan struktur/contoh, tidak memuat klaim teknis atau regulasi.
- Semua konten ditandai belum disetujui lewat banner situs, bukan field schema baru.

### 6.10 Struktur file

```text
src/
  content.config.ts
  content/{homepage,menu,page,service,article,category}/
  components/{blocks/,BlockRenderer.astro,SEO.astro,JsonLd.astro}
  layouts/BaseLayout.astro
  pages/...
  config/{site.ts,ui.ts,route-manifest.ts}
  lib/{content,validation,schema,blocks}/
  styles/global.css
public/images/*.svg
scripts/validate-content.ts
scripts/smoke-routes.ts
tests/*.test.ts
```

### 6.11 Keputusan builder selama review

1. Parent menu "Layanan Kami" memakai opsi 1 ADR-001 (homepage `pageId`), bukan route baru atau anchor yang belum punya host final.
2. Halaman listing dan arsip tidak memakai dokumen konten/ID baru; judul generik dari `ui.ts`, data dari collection, dan metadata kategori dari dokumen `category`.
3. `hreflang` dan language switcher hanya muncul untuk pasangan terjemahan reciprocal yang valid; tidak ada tautan ke halaman yang tidak ada.
4. Upstream document updates (`INFORMATION-ARCHITECTURE.md`, `PRD.md`, `CONTENT-MODEL.md`, RTM, `CONTENT-ID-REGISTRY.md`) adalah bagian dari delivery yang sama, tetapi bukan perubahan status IRR.
5. **Body Markdown tanpa frontmatter tidak dipakai untuk konten substantif.** Mengikuti Constitution §3.1 dan §7.1, konten halaman berasal dari frontmatter (`intro` dan `blocks`). Body Markdown diizinkan untuk dokumentasi internal di `docs/`, bukan untuk dokumen collection.

## 7. Verifikasi

Perintah yang harus berhasil:

```bash
npm test
npm run check
npm run validate
npm run build
npm run smoke:routes
```

Bukti yang dilaporkan: output tiap perintah, jumlah dokumen/route, dan daftar gate yang benar-benar dijalankan. Tidak ada klaim QG-10/QG-11/QG-12 penuh.

## 8. Risiko dan batas

- Perbedaan versi Astro dapat mengubah API content collections; builder menyesuaikan dan mencatat versi.
- Tidak ada browser audit; aksesibilitas hanya diperiksa statis/manual terbatas.
- Konten seed belum disetujui dan tidak boleh dipublikasikan.
- Host kanonis dan trailing slash belum ditetapkan; canonical lokal hanya untuk prototipe.
- Artikel nyata tetap membutuhkan reviewer ahli.

## 9. Yang diserahkan ke builder

- Styling detail dan komposisi visual.
- Kedalaman validator di luar gate yang tercantum.
- Jumlah dan isi seed artikel selama tidak mengarang klaim.
- Pemilihan nama komponen internal selama registry konsisten.

## 10. Persetujuan

Prototipe boleh dimulai setelah pemilik menyetujui dokumen ini. Persetujuan ini tidak mengubah status IRR dan tidak memberi izin deploy produksi.
