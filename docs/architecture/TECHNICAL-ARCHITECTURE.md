# Technical Architecture — Pramatek Astro

> Status: **Draft arsitektur; belum menjadi persetujuan implementasi**
> Versi: 0.1
> Tahap: 5.3/5
> Standar: PRD Situs Astro — Technical Architecture 0.3, Constitution 1.4, Content Contract 1.6, Quality Gates

## 1. Tujuan dan batas

Dokumen ini menerjemahkan kebutuhan situs Pramatek ke rancangan teknis Astro. Ini adalah spesifikasi rancangan, bukan implementasi, bukan pemilihan vendor, dan bukan klaim bahwa kapabilitas telah tersedia. Keputusan yang memerlukan akses atau persetujuan pemilik tetap berstatus pending.

## 2. Keputusan arsitektur dan status

| Area | Rancangan saat ini | Status/ketergantungan |
|---|---|---|
| Framework | Astro sesuai arahan proyek | Arah proyek; versi belum dipilih |
| Rendering | Utamakan pre-render/static untuk halaman informasi yang kontennya disimpan saat build | Rekomendasi; hosting dan kebutuhan runtime perlu konfirmasi |
| Data konten | Markdown + frontmatter, Astro Content Collections dengan schema per kind | Wajib mengikuti PRD |\n| Package manager | npm 10.9.0; package-lock.json sebagai satu-satunya lockfile | Ditetapkan dan diverifikasi dengan npm ci pada GitHub Actions |
| Collection baseline | homepage, menu, page, service | Ditetapkan pada model konten; artikel/kategori tidak digunakan |
| Bahasa | Route ID root, EN prefix `/en`; slug mapping eksplisit | Berdasar URL teramati |
| Route | Dibentuk deterministik dari kind + locale + slug; homepage memakai route khusus | Detail trailing slash/host menunggu keputusan |
| Form | Endpoint server/function atau provider yang disetujui; tidak ada endpoint dipilih | Blocker: penerima, privasi, hosting/runtime, anti-spam |
| Dokumen sertifikasi | File lokal atau URL eksternal hanya setelah izin/versi final disetujui | Blocker hak tayang, status, dan kebijakan penyimpanan |
| Peta | Embed/map link dari koordinat/alamat yang disahkan | Provider dan koordinat belum diputuskan |
| Analytics/cookie | Tidak diaktifkan secara default sebelum kebutuhan dan privasi disetujui | Pending |
| Deployment | CI build + deploy ke hosting terpilih | Provider, DNS, SSL, adapter, secrets dan rollback belum diketahui |

## 3. Struktur repository aplikasi yang diusulkan

Struktur berikut adalah rancangan target, bukan file yang sudah dibuat.

```text
src/
  content/
    config.ts                 # schema per collection; bukan konten halaman
    homepage/
    menu/
    page/
    service/
  components/
    layout/
    navigation/
    blocks/
    services/
    certificates/
    contact/
    seo/
  layouts/
    SiteLayout.astro
  pages/
    index.astro
    en/
      index.astro
    [...slug].astro           # bila strategi catch-all dipilih setelah evaluasi
  lib/
    content/
      load-content.ts
      resolve-relations.ts
      route-manifest.ts
    seo/
      metadata.ts
      jsonld.ts
    validation/
      ids.ts
      relations.ts
      routes.ts
      assets.ts
      links.ts
  config/
    site.ts                   # site URL, locale, label UI generik, integrasi
    route-policy.ts           # aturan route/host/slash yang disetujui
scripts/
  validate-content.*
  validate-relations.*
  validate-routes.*
  validate-assets.*
  validate-links.*
  validate-schema.*
docs/
  architecture/
```

Aturan:
- Nama collection harus konsisten dengan Content Contract.
- Tidak menyimpan copy halaman, daftar layanan, FAQ, atau teks CTA spesifik di komponen/config.
- Hindari catch-all route bila route file eksplisit lebih aman; pilih strategi setelah evaluasi route Astro dan uji collision. Daftar path tetap harus dapat dibandingkan dengan manifest IA.
- Package manager baseline ditetapkan npm 10.9.0 dan satu package-lock.json; npm ci menjadi install gate. Versi runtime Node untuk CI ditetapkan 22.23.4 agar memenuhi minimum Astro 7.4.13 (`>=22.23.4`). Adapter dan provider deployment tetap menunggu bukti lingkungan hosting.

## 4. Content collections dan skema

### 4.1 Collection

| Collection | File sumber | Route | Field proyek yang diperlukan |
|---|---|---|---|
| homepage | Markdown per locale | `/`, `/en` | `locale`, `translationHomepageId` |
| menu | Markdown per locale dan location | Tidak | `locale`, `location`, `items` sesuai kontrak |
| page | Markdown per halaman dan locale | `/{slug}`, `/en/{slug}` | `locale`, `translationPageId` |
| service | Markdown per layanan dan locale | `/services/{slug}`, `/en/services/{slug}` | `locale`, `translationServiceId`, `relatedServiceIds` opsional |

### 4.2 Field dan kontrak proyek

Field `locale`, `translation*Id`, serta struktur data kontak/dokumen adalah field tambahan proyek, bukan field universal PRD. Sebelum konten final ditulis:
- daftarkan seluruh field pada Content Contract proyek;
- definisikan schema ketat dan enum;
- tetapkan relasi, kardinalitas, optionality, dan perilaku target hilang;
- pastikan validator referensi/extension contract mendukungnya atau dokumentasikan validator proyek yang diperlukan.

Jangan menambahkan field tak dikenal lalu mengabaikannya.

### 4.3 ID dan relasi

- ID dokumen numerik positif unik global lintas semua collection.
- ID block unik di dalam dokumen.
- Registry: `docs/architecture/CONTENT-ID-REGISTRY.md`.
- Validator membangun indeks ID sekali, lalu memeriksa FK sesuai target kind.
- Translation FK harus reciprocal, 1:1, locale berbeda, dan kind sama.
- Relasi service terkait harus editorial, unik, bukan self-reference.
- Target yang hilang/salah kind/duplikat menggagalkan quality gate.

## 5. Strategi routing

Path dihitung dari field terstruktur dan kebijakan route yang disepakati:

- Homepage: ID `/`; EN `/en`.
- Page: ID `/{slug}`; EN `/en/{slug}`.
- Service: ID `/services/{slug}`; EN `/en/services/{slug}`.
- Menu internal menggunakan FK dokumen, bukan menyimpan path duplikat.
- Language switcher menggunakan FK translation; jika kosong, tidak menghasilkan tautan ke halaman yang tidak ada sampai fallback policy diputuskan.
- Route validator menolak collision lintas collection/locale dan slug yang tidak kanonis.
- Route manifest pada dokumen IA menjadi acceptance baseline dan dibandingkan dengan route hasil build.

Host canonical, trailing slash, www/non-www, redirect chain, serta aturan parameter URL ditetapkan pada ADR setelah akses DNS/server dan kebutuhan SEO diperoleh.

## 6. Komponen, block registry, dan layout

Lapisan presentasi yang dibutuhkan secara konseptual:
- Global shell: header, footer, navigation, language switcher.
- Page composition: hero, section, media, CTA, daftar layanan.
- Service content: kelompok ruang lingkup/parameter, proses, dokumen/prasyarat bila disahkan, related services.
- Certificate: kategori dan daftar dokumen yang telah disahkan.
- Contact: informasi kontak, map, form.
- SEO: metadata dan JSON-LD graph.

Nama block dan props belum ditetapkan. Sebelum authoring, ambil nama dan kontrak dari Component Block Catalog/registry PRD yang berlaku dan susun project block registry. Jangan memakai nama konseptual sebagai component resmi. Block tak dikenal atau props salah harus menggagalkan validasi.

## 7. SEO, metadata, dan structured data

Per dokumen route:
- SEO title dan description yang unik dan sesuai isi.
- Canonical absolut berdasarkan host final.
- Open Graph/Twitter metadata sesuai kontrak nested yang ketat.
- Alternate hreflang hanya untuk pasangan terjemahan yang benar-benar tersedia dan approved.
- Sitemap hanya berisi route aktif, canonical, indexable; robots.txt tidak memblokir aset penting.
- Redirect map untuk setiap perubahan route/host.

Schema.org:
- Page-level schema sesuai jenis halaman (misalnya WebPage/AboutPage/ContactPage/CollectionPage bila registry mengizinkan).
- Service page memakai tipe yang tepat sesuai Schema Registry dan konten nyata.
- Organization identity harus bersumber dari data yang disahkan; jangan menambahkan alamat/nomor/status sertifikat yang belum diverifikasi.
- Satu graph JSON-LD koheren dengan @id stabil berbasis canonical; tidak ada node duplikat atau klaim tersembunyi.
- Validasi struktur Schema.org terpisah dari eligibility rich results.

Anomali title crawl yang tercatat di docs/07 harus diperiksa dari source HTML sebelum dianggap sebagai nilai tag title aktual.

## 8. Asset dan dokumen

- Inventaris URL lama menjadi referensi penelusuran, bukan izin menyalin.
- Sebelum asset dimasukkan ke repository baru, konfirmasi hak pakai, file master, alt, kredit, dan status final.
- Gunakan path lokal yang stabil untuk aset yang telah diserahkan/disetujui; validasi keberadaan file dan alt.
- Sertifikat/registrasi: simpan metadata yang disetujui, jangan menyimpulkan penerbit dari nama file, jangan menghitung status “berlaku” otomatis, dan hormati batas reproduksi dokumen.
- Dokumen yang belum disahkan tidak ditampilkan sebagai bukti publik.
- Gambar hero/layanan harus diperiksa kecocokan visual, resolusi, crop mobile, ukuran dan format sebelum optimasi.

## 9. Form kontak dan integrasi

Form UI yang teramati memiliki nama, email, telepon, pesan. Implementasi belum boleh memilih endpoint/pihak ketiga sebelum keputusan berikut tersedia:
- penerima dan pemilik proses inquiry;
- field wajib, validasi, pesan sukses/gagal, dan SLA respons yang boleh dijanjikan;
- tujuan data (email/API/CRM), lokasi penyimpanan, retensi, akses, dan penghapusan;
- dasar/pemberitahuan privasi dan consent bila diperlukan;
- anti-spam, rate limiting, abuse handling, logging dan secret management;
- runtime/hosting yang mendukung handler atau provider pilihan.

Sebelum keputusan itu dibuat, spesifikasi hanya mengakui form sebagai kebutuhan UI; tidak menyatakan bahwa pengiriman aktif. Telepon, WhatsApp, email dan peta harus diverifikasi kembali sebelum dipasang.

## 10. Accessibility, performance, security

Acceptance minimum:
- Semantic HTML, satu H1 utama, heading hierarchy, label eksplisit, accessible names, focus state dan keyboard navigation.
- Menu dropdown/mobile dapat dioperasikan keyboard dan screen reader; tidak bergantung pada hover saja.
- Alt gambar informatif deskriptif; dekoratif menggunakan alt kosong sesuai implementasi.
- Kontras warna, zoom, reflow, target sentuh dan status form diperiksa.
- Gambar dioptimasi dengan ukuran/resolusi tepat; lazy-load non-critical images; hero tidak di-lazy-load bila merusak LCP.
- Batasi JavaScript client; gunakan island hanya untuk interaksi yang memerlukannya.
- Validasi input di server; sanitasi; secrets tidak masuk client; dependency dan headers sesuai threat model hosting.
- Uji hasil render, bukan hanya frontmatter.

## 11. Quality gates dan CI

Perintah final disesuaikan package manager, tetapi gate harus mencakup setara dengan:
```bash
npm run validate:content
npm run validate:relations
npm run validate:routes
npm run validate:assets
npm run validate:links
npm run validate:schema
npm run build
```

Tambahkan pada proyek:
- route smoke test untuk 22 baseline routes;
- rendered metadata/canonical/hreflang assertions;
- link/CTA/download target checks;
- accessibility automated scan + manual keyboard review;
- browser/E2E test untuk menu, language switcher, form states, dan responsive breakpoints;
- visual review desktop/mobile;
- form integration test hanya setelah backend/provider disetujui;
- production deploy smoke test dan rollback evidence.

Validator statis bukan pengganti build, browser tests, legal review, atau approval editorial.

## 12. Deployment dan operasi

Belum dipilih:
- canonical host/domain dan DNS;
- static hosting atau server/edge runtime;
- adapter Astro;
- build environment, Node/runtime version, package manager;
- CI provider, deploy target, environment variables/secrets;
- email/form provider, analytics dan cookie management;
- cache, headers, backup, monitoring, logging dan rollback.

Sebelum pemilihan, inventaris akses dan batasan infrastruktur harus diperoleh. Jangan mengasumsikan hosting lama kompatibel dengan kebutuhan form.

## 13. Keputusan yang wajib dicatat sebagai ADR

| ADR | Topik | Opsi/pertanyaan | Pemicu keputusan |
|---|---|---|---|
| ADR-001 | Target parent menu “Layanan Kami” | PageId homepage + children, URL anchor jika kontrak mengizinkan, atau perubahan struktur navigasi | Validasi menu contract dan persetujuan UX |
| ADR-002 | Host canonical dan trailing slash | www/non-www; slash/no-slash | Akses DNS, analytics/Search Console, redirect existing |
| ADR-003 | Form runtime/provider | Server endpoint, function, email provider, CRM | Penerima, privacy, hosting, biaya |
| ADR-004 | Penyimpanan dokumen sertifikasi | File lokal atau URL eksternal; metadata model page vs extension | Hak reproduksi, lifecycle, persetujuan dokumen |
| ADR-005 | Strategy rendering/deployment | Static output vs hybrid/server | Form, hosting, runtime, update frequency |
| ADR-006 | Organization/contact source of truth | Contact page structured fields vs extension organization | Schema/extension registry, kebutuhan reuse |

## 14. Status

Rancangan arsitektur mengikuti PRD dan tidak memulai implementasi. Keputusan deployment, form, host, block registry, extension fields, dokumen dan hak tayang masih pending. Semua blocker ditransfer ke 5.4/5 dan 5.5/5 untuk PRD/traceability dan readiness review.
