# Frontend Enhancement Roadmap & Progress Tracker

> **Proyek:** Pramatek Lingker  
> **Repository:** `pramateklingker/pramateklingker`  
> **Branch kerja:** `main`  
> **Dokumen:** `docs/FRONTEND-ROADMAP.md`  
> **Status keseluruhan:** In progress — halaman layanan Konsultasi & Perizinan Lingkungan ID/EN tersedia; arsitektur Article editorial AMDAL dan relasi tunggal ke layanan telah ditetapkan pada ADR-002. Implementasi Article, Footer kontekstual, review konten, QA browser, aset, dan data perusahaan masih pending  
> **Terakhir diperbarui:** 2026-12-04

Dokumen ini adalah sumber pelacakan pekerjaan penyempurnaan frontend. Checklist hanya boleh ditandai selesai jika pekerjaan benar-benar dilakukan dan buktinya dapat ditunjukkan. Perubahan status harus disertai catatan commit, hasil pemeriksaan, atau alasan blocker.

## 1. Tujuan dan batas pekerjaan

Meningkatkan situs dari prototipe sederhana menjadi website perusahaan yang profesional, meyakinkan, konsisten, responsif, mudah diakses, cepat, dan mudah dikembangkan.

Pekerjaan mencakup audit, art direction, design system, fondasi UI, homepage, template halaman yang memang dibutuhkan oleh Information Architecture (IA), interaksi, optimasi, dan quality assurance.

### 1.1 Batas dan aturan yang tidak boleh dilanggar

1. Implementasi tetap mengikuti [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro). Repository PRD tersebut bersifat **read-only** untuk pekerjaan ini.
2. Patuhi instruksi repository `AGENTS.md`, Website Constitution, Content Contract, Content & Information Architecture, Technical Architecture, Quality Gates, serta dokumen proyek yang relevan.
3. Konten substantif halaman harus bersumber dari Markdown/frontmatter sesuai kontrak. Jangan menanam salinan konten halaman ke komponen atau layout.
4. Komponen bertanggung jawab atas presentasi dan perilaku; layout bertanggung jawab atas kerangka; urutan dan isi section mengikuti data konten.
5. Jangan membuat halaman, collection, fitur, klaim perusahaan, sertifikasi, testimoni, statistik, atau detail layanan yang tidak memiliki dasar/bukti.
6. Keputusan IA menentukan template halaman yang dibangun. Daftar template pada roadmap adalah kandidat sesuai kebutuhan, bukan kewajiban membuat semuanya.
7. **Palet warna yang sudah disepakati tidak dibuka ulang tanpa alasan dan persetujuan:** Teal sebagai identitas utama, Burgundy sebagai warna karakter, dan Warm Cream sebagai fondasi. Rujukan nilai dan pemakaian warna adalah [`docs/design/COLOR-SYSTEM.md`](design/COLOR-SYSTEM.md).
8. Jangan menambahkan teknologi atau dependency hanya karena sedang populer. Setiap penambahan harus punya kebutuhan, manfaat, dampak bundle/performa, aksesibilitas, dan biaya pemeliharaan yang jelas.
9. Tahap implementasi ini merupakan penyempurnaan **prototipe terbatas**. Penyelesaian roadmap frontend tidak dengan sendirinya menyatakan Implementation Readiness Review telah disetujui atau situs siap produksi.
10. Jangan mengklaim test, build, browser audit, WCAG, Core Web Vitals, atau deployment berhasil sebelum pemeriksaan aktual dijalankan dan hasilnya dicatat.

## 2. Sistem status checklist

Gunakan penanda berikut pada setiap item:

- [ ] **Belum dikerjakan** — belum ada pekerjaan/bukti.
- [~] **Sebagian / sedang dikerjakan** — pekerjaan sudah dimulai tetapi keluaran atau verifikasinya belum lengkap.
- [x] **Selesai** — keluaran tersedia dan acceptance criteria item terpenuhi.
- [!] **Blocked** — tidak dapat dilanjutkan; alasan, dampak, dan langkah pembukaan blocker wajib dicatat.
- [N/A] **Tidak berlaku** — wajib disertai alasan dan persetujuan/keputusan yang mendasari.

Status tahap:
- **Not started**
- **In progress**
- **Blocked**
- **Ready for review**
- **Approved**
- **Rework required**

Sebuah tahap hanya boleh berstatus **Approved** setelah seluruh sub-tahap yang berlaku selesai, acceptance criteria terpenuhi, bukti dicatat, dan hasilnya ditinjau. Checklist bukan pengganti bukti.

## 3. Ringkasan progres

| Tahap | Nama | Status |
|---|---|---|
| 1/8 | Audit frontend dan penetapan baseline | **In progress** |
| 2/8 | Art direction dan sistem desain profesional | **In progress** |
| 3/8 | Fondasi UI dan komponen global | **In progress** |
| 4/8 | Redesain homepage | **In progress** |
| 5/8 | Pembangunan template halaman | **In progress** |
| 6/8 | Interaksi, animasi, dan UX | Not started |
| 7/8 | Optimasi media, SEO, dan performa | Not started |
| 8/8 | Quality assurance dan serah terima | Not started |

### 3.1 Status awal berdasarkan pekerjaan yang sudah tercatat

Pemeriksaan statis repository pada 4 Desember 2026 telah menghasilkan baseline dan temuan formal di docs/FRONTEND-AUDIT.md. Audit browser dan runtime belum dapat dijalankan pada environment sesi ini.

- [x] Sistem palet warna master telah ditetapkan dan didokumentasikan.
- [x] Token warna dan pemakaian awal palet telah diterapkan pada prototipe homepage.
- [x] Pemeriksaan statis awal atas konsistensi palet/homepage pernah dilakukan.
- [x] Struktur repository, stack, konfigurasi, scripts, dependency, lockfile, dan branch/HEAD telah diinventarisasi secara statis.
- [x] Seluruh file route Astro aktual diperiksa dan dibandingkan dengan IA serta route manifest; hanya homepage ID memiliki file route pada baseline audit.
- [x] Audit source homepage, CSS, content model, SEO, test files, dan aset lokal telah didokumentasikan.
- [~] Audit browser desktop/tablet/mobile, eksekusi test/type check/validator/build, serta pengukuran performa belum dapat dilakukan pada environment sesi ini; checkout lokal gagal karena DNS github.com tidak dapat di-resolve.
- [x] Membandingkan PRD read-only dengan IA/Technical Architecture proyek; memilih subset empat collection sesuai IA dan mencatat keputusan pada ADR-001 (Adopted).
- [x] Menyelaraskan registrasi Astro, validator, route resolver, loader, dan route tests ke empat collection aktif.
- [x] Mengarsipkan delapan seed article/category di docs/archive/CONTENT-SEEDS-NON-PUBLIC.md; ID 200–203 dan 300–303 tetap dicadangkan.
- [x] Menambahkan workflow GitHub Actions untuk test, content validation, Astro check, dan production build.
- [x] Menambahkan scripts/smoke-routes.ts untuk memeriksa seluruh 22 baseline route setelah build; setelah dynamic routes ditambahkan, smoke kini menjadi gate CI.
- [x] Temuan, prioritas, acceptance criteria, risiko, dan urutan tindak lanjut tersedia di docs/FRONTEND-AUDIT.md.

Catatan: audit source code tidak menggantikan hasil npm test, npm run check, npm run validate, npm run build, browser test, maupun audit aksesibilitas.

---

# 4. Rencana kerja terperinci

## Tahap 1/8 — Audit frontend dan penetapan baseline

**Status:** In progress  
**Tujuan:** mengetahui kondisi aktual, gap, dependensi, dan urutan pekerjaan sebelum perubahan desain besar.

### Checklist pekerjaan

- [x] **1.1 — Audit repository dan stack**
  - [x] Memeriksa instruksi repository dan standar PRD yang menjadi acuan.
  - [x] Menginventarisasi struktur direktori, konfigurasi Astro/Tailwind/TypeScript, scripts, dependency, versi deklaratif, dan lockfile.
  - [x] Memeriksa branch main, HEAD, status perlindungan branch, dan riwayat commit terbaru.
  - [x] Mengidentifikasi ketidaksesuaian awal package-lock.json dan pnpm-lock.yaml terhadap package.json (temuan historis audit; telah diselesaikan pada tindak lanjut). Ini belum memenuhi reproducible clean install.
  - [x] npm ditetapkan sebagai satu-satunya package manager melalui package.json `packageManager: npm@10.9.9`.
  - [x] package-lock.json diregenerasi melalui npm install di CI; @tailwindcss/vite dan tailwindcss kini tercatat.
  - [x] pnpm-lock.yaml dihapus setelah lock npm tervalidasi.
  - [x] Clean install reproducible diverifikasi menggunakan `npm ci --no-audit --no-fund` pada GitHub Actions.
- [x] **1.2 — Audit halaman, route, dan IA**
  - [x] Memeriksa seluruh isi src/pages pada HEAD terkini; hanya index.astro tersedia.
  - [x] Membandingkan route aktual dengan IA dan src/config/route-manifest.ts.
  - [x] Menginventarisasi 34 seed konten pada enam collection pada baseline audit; setelah keputusan scope, 26 dokumen aktif dipertahankan dan delapan seed article/category dipindahkan ke arsip non-runtime.
  - [x] Mencatat dampak route: halaman umum, layanan, dan homepage EN belum tersedia sebagai route Astro aktual. Article/category bukan bagian scope publik dan telah diarsipkan.
- [x] **1.3 — Audit homepage dan implementasi visual (source-level)**
  - [x] Meninjau komposisi hero, navigasi, kartu layanan, CTA, footer, heading, dan metadata.
  - [x] Meninjau pemisahan tanggung jawab halaman, layout, komponen, block renderer, dan CSS.
  - [x] Mencatat gap visual/UX dan praktik aksesibilitas yang sudah ada.
  - [~] Inspeksi pixel-level dan interaksi browser masih menunggu screenshot serta environment browser.
- [~] **1.4 — Audit aset**
  - [x] Memeriksa seluruh aset lokal di public/images; empat file placeholder memiliki blob identik.
  - [x] Mencocokkan aset lokal dengan inventaris URL sumber eksternal di docs/04-inventaris-aset.md.
  - [x] Mengidentifikasi kekosongan logo final, foto, hero, sertifikasi, favicon, font, dan ikon lokal.
  - [ ] Verifikasi lisensi/hak penggunaan, dimensi, byte, rasio, crop, dan persetujuan pemilik.
- [~] **1.5 — Audit kualitas pengalaman dan teknis**
  - [x] Audit source-level semantic HTML, skip link, focus-visible, reduced motion, alt text, struktur heading, dan metadata homepage.
  - [x] Mencatat gap navigasi mobile, state aktif, canonical/hreflang/OG, optimasi gambar, dan JSON-LD.
  - [ ] Uji responsive layout desktop/tablet/mobile melalui browser.
  - [ ] Uji keyboard, screen reader, contrast, dan accessibility automation.
  - [ ] Jalankan baseline performa/Lighthouse/Core Web Vitals setelah build tersedia.
  - [x] Mencatat batasan alat dan bukti yang belum dapat diperoleh.
- [x] **1.6 — Prioritas dan rencana eksekusi**
  - [x] Mengelompokkan temuan P0, P1, dan P2.
  - [x] Mencatat dampak dan acceptance criteria setiap temuan.
  - [x] Menyusun urutan tindak lanjut berdasarkan dependensi.
  - [x] Menerbitkan docs/FRONTEND-AUDIT.md sebagai hasil audit statis.
  - [x] Memeriksa PRD read-only: Content Contract/validator mendukung enam kind inti, sementara Technical Architecture proyek menyebut empat kind; ketidaksesuaian dicatat.
  - [x] Membuat docs/decisions/ADR-001-CONTENT-COLLECTION-SCOPE.md dan mengadopsi empat collection baseline sesuai IA.
  - [x] Mengarsipkan delapan seed article/category secara verbatim; menghapusnya dari src/content aktif setelah arsip dibuat.
  - [x] Menyelaraskan src/content.config.ts, ContentKind/contentSchemas aktif, validator, route resolver, loader, dan test route ke homepage/menu/page/service.
  - [x] Mempertahankan articleSchema/categorySchema sebagai ekspor kontrak PRD tanpa mengaktifkannya sebagai collection proyek.
  - [x] Memutakhirkan Content ID Registry termasuk ID arsip yang tidak boleh digunakan ulang.
  - [x] Menambahkan .github/workflows/frontend-quality.yml untuk mengotomasi test, validator, Astro check, dan build.
  - [x] Memperbaiki target script smoke:routes dengan menambahkan scripts/smoke-routes.ts; verifikasi 22 route masih menunggu implementasi dynamic routes.

### Keluaran wajib

- `docs/FRONTEND-AUDIT.md`
- Inventaris halaman/route dan aset.
- Daftar temuan terurut beserta bukti dan acceptance criteria.
- Rencana implementasi yang tidak menduplikasi dokumen ini.

### Gate Tahap 1

- [x] Struktur dan stack aktual terinventarisasi secara statis.
- [x] Semua file route Astro yang ada telah diperiksa dan dibandingkan dengan IA.
- [~] Gap visual dan UX source-level terdokumentasi; bukti screenshot/browser masih terbuka.
- [~] Aset lokal dan referensi eksternal terpetakan; metadata file dan hak penggunaan belum diverifikasi.
- [x] Risiko, dependensi, prioritas, dan acceptance criteria diketahui.
- [x] Audit statis serta prioritas tersimpan di docs/FRONTEND-AUDIT.md.
- [x] GitHub Actions quality gates lulus pada commit `dbfc589ae5d20846bf5a16efecb8520480710ef7`: npm ci, npm test (34/34), npm run validate (26 dokumen aktif, 22 route, 0 issue), npm run check, dan npm run build.
- [ ] Browser validation desktop/tablet/mobile, keyboard, contrast, dan aksesibilitas selesai.
- [x] Scope empat collection diputuskan dan dicatat pada ADR-001 berdasarkan IA; implementasi collection dan validator sudah diselaraskan.
- [x] Package manager npm, package-lock, dan workflow npm ci sudah diselaraskan.
- [x] Smoke test seluruh 22 baseline route lulus setelah build pada GitHub Actions run `47224940097`.

---

## Tahap 2/8 — Art direction dan sistem desain profesional

**Status:** In progress  
**Tujuan:** menghasilkan bahasa visual yang khas dan konsisten untuk seluruh situs.

### Checklist pekerjaan

- [x] **2.1 — Art direction**
  - [x] Menetapkan karakter visual warm technical editorial: profesional, hangat, presisi, dan mudah didekati.
  - [x] Menetapkan prinsip komposisi, hierarchy, whitespace, variasi section, dan evidence-led presentation.
  - [x] Menetapkan referensi pendekatan editorial corporate, technical service, warm minimalism, dan evidence-led tanpa menyalin kompetitor.
- [~] **2.2 — Tipografi**
  - [x] Menetapkan system UI sans-serif sebagai baseline tanpa dependency/font eksternal.
  - [x] Menetapkan type scale, bobot, line-height, dan aturan measure.
  - [ ] Memilih font brand final setelah sumber dan lisensi dapat diverifikasi; tidak memblokir baseline system stack.
- [x] **2.3 — Layout dan grid**
  - [x] Menetapkan container wide, reading width, hero copy width, dan gutter fluid.
  - [x] Menetapkan grid responsif, spacing scale berbasis 4px, dan breakpoint kerja.
  - [x] Menetapkan penggunaan CSS Grid, Flexbox, clamp(), minmax(), dan wrapping sesuai kebutuhan.
- [x] **2.4 — Visual primitives**
  - [x] Menetapkan radius kontrol/card/panel, border, elevation, divider, overlay, button, dan card.
  - [x] Menetapkan target sentuh minimum 44px sebagai aturan komponen.
- [x] **2.5 — Semantic design tokens**
  - [x] Mempertahankan palet kanonis dari `docs/design/COLOR-SYSTEM.md`.
  - [x] Menambahkan token tipografi, spacing, layout, radius, dan elevation pada `src/styles/global.css`.
  - [x] Mempertahankan semantic color tokens yang sudah ada dan melarang hard-coded color baru.
  - [ ] Menguji kontras pada seluruh rendered state ketika komponen dan halaman sudah tersedia.
- [~] **2.6 — Art direction media**
  - [x] Menetapkan arah fotografi dokumenter/autentik, ilustrasi teknis, ikon, rasio, dan alt text.
  - [ ] Memverifikasi aset aktual, lisensi, crop, dan persetujuan pemilik; tidak menggunakan placeholder sebagai aset final.
- [x] **2.7 — Spesifikasi dan dokumentasi**
  - [x] Membuat `docs/design/ART-DIRECTION-DESIGN-SYSTEM.md`.
  - [x] Mencatat keputusan awal, batasan, acceptance criteria, dan hubungan ke PRD.
  - [x] Menetapkan hubungan sistem desain dengan block/frontmatter PRD tanpa mengasumsikan component atau props baru.

### Keluaran wajib

- `docs/design/ART-DIRECTION-DESIGN-SYSTEM.md`
- Token tipografi, layout, spacing, radius, dan elevation pada `src/styles/global.css`.
- Pedoman visual, media, responsive behavior, dan penerapan lintas halaman.

### Gate Tahap 2

- [x] Identitas visual konsisten dengan palet kanonis.
- [x] Tipografi baseline, skala, layout, grid, dan spacing memiliki aturan jelas.
- [x] Token nonwarna tersedia dan tidak menduplikasi warna kanonis.
- [x] Keputusan desain penting terdokumentasi dan dapat diterapkan lintas halaman.
- [~] Font brand final dan aset berlisensi belum tersedia; system stack dan arah media menjadi baseline sementara.
- [ ] Contrast check serta responsive visual review pada rendered UI selesai.

---

## Tahap 3/8 — Fondasi UI dan komponen global

**Status:** In progress  
**Tujuan:** membangun shell UI, komponen reusable, serta sistem block yang secara eksplisit mengikuti kontrak Markdown/frontmatter PRD.

**Urutan implementasi block:** registry, strict props schema, renderer, schema pairing, dan test dimulai di Tahap 3/8. Penerapan komposisi homepage dilakukan pada Tahap 4/8. Penambahan block untuk template halaman dilakukan pada Tahap 5/8. Konten dan urutan section tetap dikendalikan Markdown/frontmatter.

### Checklist pekerjaan

- [x] **3.1 — Global layout**
  - [x] Ekstrak kerangka halaman ke `src/layouts/SiteLayout.astro`.
  - [x] Integrasikan global stylesheet dan design tokens.
  - [x] Tetapkan semantic header/main/footer landmark, skip link, dan metadata title/description.
- [x] **3.2 — Header desktop**
  - [x] Bangun brand area dan reusable recursive menu item renderer.
  - [x] Render navigasi dari collection `menu`, bukan hard-coded daftar tautan.
  - [x] Tetapkan active state, hover, focus, dan submenu untuk desktop.
- [~] **3.3 — Navigasi mobile**
  - [x] Gunakan native `details/summary` disclosure agar menu tetap bekerja tanpa JavaScript.
  - [x] Sediakan nested menu dan focus state yang terlihat.
  - [x] Tangani Escape untuk menutup menu dan mengembalikan fokus ke summary; ditambah source-level regression test.
  - [ ] Uji screen reader dan viewport perangkat aktual di browser.
- [x] **3.4 — Footer**
  - [x] Render tautan footer dari collection `menu` lokasi `footer`.
  - [x] Gunakan tahun copyright dinamis.
  - [x] Pindahkan nama brand dan theme color ke `src/config/site.ts`.
  - [ ] Data kontak footer belum ditampilkan karena data kontak saat ini masih menunggu verifikasi pemilik.
- [~] **3.5 — Komponen dasar**
  - [x] Terapkan primitive awal hero, service card/list, CTA, rich text, dan contact panel.
  - [x] Ekstrak Container, SectionHeading, ServiceCard, dan ButtonLink sebagai komponen reusable serta gunakan pada BlockRenderer.
  - [ ] Tambahkan Divider/Breadcrumb dan form field hanya pada halaman yang membutuhkannya.
- [~] **3.6 — Komponen media**
  - [x] Terapkan media hero dengan alt text, eager loading, dan decoding eksplisit.
  - [ ] Bangun pola picture/srcset responsif dan strategi ukuran media.
  - [ ] Verifikasi aset aktual, dimensi, lisensi, dan crop.
- [~] **3.7 — Pengujian komponen**
  - [x] Tambahkan test strict registry, block props, dan schema frontmatter aktif.
  - [x] Tambahkan test bahwa setiap identifier registry memiliki cabang renderer Astro eksplisit.
  - [x] Tambahkan regression test navigasi menu, mobile disclosure, Escape, dan focus restore.
  - [x] Validasi content dan referensi block lintas dokumen; 26 dokumen, 22 route, 0 issue.
  - [ ] Tambahkan browser test visual/rendered interaction untuk setiap block.
  - [ ] Jalankan keyboard/focus, screen reader, dan responsive browser test.
- [~] **3.8 — Block registry dan renderer berbasis frontmatter**
  - [x] Audit block yang benar-benar digunakan oleh empat collection aktif.
  - [x] Cocokkan identifier `hero`, `cta`, `contact-panel`, dan `service-list` dengan katalog PRD.
  - [x] Menandai `rich-text` secara eksplisit sebagai project extension yang dipertahankan untuk konten Page/Service lama.
  - [x] Menghapus identifier `service-grid`, `article-list`, dan `category-list` dari registry aktif; konten homepage memakai `service-list`.
  - [x] Definisikan strict props schema untuk lima block aktif.
  - [x] Petakan kelima identifier ke Astro BlockRenderer dengan cabang eksplisit.
  - [x] Tolak component dan props yang tidak dikenal; renderer tidak memakai silent fallback.
  - [x] Pertahankan urutan array `blocks` dan ID unik per dokumen.
  - [x] Batasi page-level Schema.org type per collection aktif; tipe `DefinedTerm` tidak diaktifkan sebelum semantic validator dan JSON-LD mapping tersedia.
  - [x] Dokumentasikan project Block & Schema Registry serta adapter `serviceIds` yang spesifik proyek.
  - [x] Tambahkan pemeriksaan referensi service-list dan CTA ke dokumen target dengan locale yang sama.
  - [x] Block-level Schema.org tidak diaktifkan untuk lima block ini karena belum ada pasangan type/mapping yang relevan; registry menolak schema yang tidak disetujui.
  - [x] Unit test registry/schema, UI shell, navigasi, renderer mapping, content validation, Astro check, serta production build lulus pada commit `5cc8c78a34fbedb62a82b8c38e1f17fecfa8a04a`.
  - [x] 50/50 unit test lulus; validasi 26 dokumen, 22 route, 0 issue.
  - [ ] Render/browser test, screen reader, dan responsive visual QA masih menunggu.

### Keluaran wajib

- `src/components/blocks/BlockRenderer.astro`
- `src/lib/blocks/registry.ts`
- `src/lib/validation/content-schemas.ts`
- `src/layouts/SiteLayout.astro`
- `src/components/navigation/`
- `docs/architecture/BLOCK-AND-SCHEMA-REGISTRY.md`
- Test registry, strict props, schema, referensi, dan rendering.

### Gate Tahap 3

- [x] Kerangka Astro layout reusable tersedia dan homepage menggunakannya.
- [x] Header/footer membaca collection menu; footer data organisasi masih menunggu verifikasi/config.
- [ ] Navigasi mobile lolos keyboard, screen reader, dan responsive browser test.
- [ ] Setiap block aktif memiliki strict schema dan renderer yang diuji.
- [ ] Semua referensi lintas dokumen valid dan locale-consistent.
- [ ] Komponen responsive dan dapat diakses.
- [x] Quality gates CI lulus pada commit `a7f841bac1759ee3a7efe7ee33dbeb4633ecc8b5` (run `47209381039`); 50/50 tests, 26 dokumen, 22 route, 0 issue, Astro check, dan build.
- [x] Tidak ada dependency baru yang ditambahkan.

---

## Tahap 4/8 — Redesain homepage

**Status:** In progress  
**Tujuan:** mengubah homepage dari susunan sederhana menjadi pengalaman editorial profesional, tanpa menambah klaim atau bukti yang tidak tersedia.

### Checklist pekerjaan

- [~] **4.1 — Struktur dan hero**
  - [x] Mempertahankan urutan konten dari frontmatter: hero → service-list → CTA.
  - [x] Membuat hero editorial dua kolom desktop dan satu kolom mobile.
  - [x] Menambahkan eyebrow "Website resmi / Official website" yang didukung konteks dokumen homepage.
  - [x] Menghapus logo placeholder dari hero; menggunakan komposisi geometris CSS sampai aset final diverifikasi.
  - [x] Menggunakan aksen yang bersumber dari token palet kanonis, bukan nilai warna baru.
  - [ ] Meninjau copy final dan CTA dengan pemilik konten.
  - [x] Mencatat seluruh kebutuhan copy/aset yang belum tersedia di `docs/CONTENT-OWNER-INPUTS.md`.
- [ ] **4.2 — Pengenalan perusahaan**
  - [ ] Rancang section pengenalan dari sumber konten Page yang telah disetujui.
  - [ ] Jangan menggandakan intro halaman Tentang Kami atau menambah klaim baru.
- [~] **4.3 — Penyajian layanan**
  - [x] Menggunakan service-list yang mengambil data Service berdasarkan ID dan locale dari frontmatter.
  - [x] Menyajikan layanan sebagai card grid responsif dengan jalur ke halaman detail.
  - [x] Memperhalus border accent, hover/focus state, spacing, dan reduced-motion behavior pada service card.
  - [ ] Memperhalus pembeda dan deskripsi layanan setelah konten bisnis diverifikasi.
- [ ] **4.4 — Kredibilitas**
  - [ ] Gunakan sertifikasi, pengalaman, proyek, atau testimoni hanya jika file/data asli diserahkan dan disetujui.
  - [ ] Jangan mengisi kekosongan bukti dengan statistik, logo, atau testimonial rekaan.
- [ ] **4.5 — Proses/keunggulan**
  - [ ] Tambahkan proses atau keunggulan hanya jika tersedia sumber bisnis yang valid.
- [~] **4.6 — Conversion path**
  - [x] Mempertahankan CTA utama yang menuju halaman kontak berdasarkan page ID.
  - [x] Memvalidasi target CTA terhadap collection Page dan locale.
  - [ ] Tinjau label/tujuan CTA dengan pemilik konten.
- [~] **4.7 — Responsive refinement**
  - [x] Menyediakan perubahan hero dari dua kolom ke satu kolom.
  - [x] Menyediakan service grid adaptif, hero breakpoint, dan CTA panel dengan ukuran fluid.
  - [x] Menghormati prefers-reduced-motion pada interaksi card.
  - [ ] Browser review desktop/tablet/mobile dan uji judul panjang masih menunggu.
- [ ] **4.8 — Homepage acceptance**
  - [ ] Periksa visual akhir pada browser.
  - [ ] Periksa aksesibilitas, link, dan konsistensi design system.
  - [ ] Catat screenshot/evidence bila fasilitas tersedia.

### Keluaran wajib

- Homepage dengan hero editorial, service-list yang dikendalikan konten, dan CTA.
- CSS responsif yang memakai token design system.
- Test/regression checks dan bukti visual.

### Gate Tahap 4

- [x] Urutan section dan data tetap berasal dari frontmatter.
- [x] Tidak ada gambar placeholder logo yang ditampilkan sebagai aset hero final.
- [x] Semua CTA dan service links dibentuk dari ID/slug konten dan locale yang benar.
- [x] Mencatat input pemilik yang dibutuhkan untuk pengenalan, layanan, kredibilitas, proses, kontak, media, dan domain pada `docs/CONTENT-OWNER-INPUTS.md`.
- [ ] Pengenalan perusahaan dan credibility proof hanya ditambahkan setelah sumber disetujui.
- [ ] Tampilan desktop/tablet/mobile diperiksa pada browser.
- [ ] Homepage acceptance dan visual evidence selesai.

---

## Tahap 5/8 — Pembangunan template halaman

**Status:** In progress  
**Tujuan:** menerapkan kualitas desain dan pola interaksi yang konsisten ke seluruh jenis halaman yang benar-benar dibutuhkan.

### Checklist pekerjaan

- [~] **5.1 — Pemetaan template**
  - [x] Cocokkan kebutuhan awal dengan IA, empat collection aktif, dan manifest 22 route.
  - [x] Gunakan pola dynamic route terpisah untuk homepage EN, Page ID/EN, dan Service ID/EN.
  - [x] Hindari route artikel/kategori dan service index yang tidak termasuk scope IA.
  - [ ] Review seluruh 22 URL hasil build dan konsistensi navigasinya.
- [~] **5.2 — Halaman profil/tentang perusahaan**
  - [x] Implementasikan sebagai Page template ID/EN sesuai enam route Page pada IA.
  - [x] Render title, intro opsional, dan blocks dari frontmatter melalui BlockRenderer.
  - [x] Tahan klaim profil dan gambar placeholder sampai copy/aset disetujui pemilik.
  - [ ] Lengkapi konten profil setelah owner verification dan lakukan browser review.
- [ ] **5.3 — Listing layanan**
  - [ ] Bangun listing jika dibutuhkan.
  - [ ] Pastikan card dan urutan berasal dari query konten.
- [~] **5.4 — Detail layanan**
  - [x] Bangun dynamic route ID/EN berdasarkan `getStaticPaths()` dan koleksi Service.
  - [x] Render judul, intro, dan blocks dari frontmatter melalui BlockRenderer.
  - [x] Gunakan SiteLayout bersama serta konteks footer yang netral pada halaman layanan.
  - [ ] Verifikasi seluruh halaman layanan hasil build, relasi CTA, dan detail konten.
- [~] **5.5 — Kontak**
  - [x] Pertahankan route Contact ID/EN sebagai Page template berbasis frontmatter.
  - [x] Menahan alamat, nomor telepon, dan email yang belum diverifikasi; konten menampilkan status menunggu owner verification.
  - [ ] Tampilkan kanal kontak yang disahkan pemilik.
  - [ ] Verifikasi tujuan pengiriman, backend, anti-spam, dan mekanisme privasi sebelum mengaktifkan form.
- [ ] **5.6 — Artikel/kategori**
  - [ ] Bangun listing/detail artikel atau kategori jika IA membutuhkannya.
  - [ ] Pastikan metadata, tanggal, kategori, dan relasi benar.
- [ ] **5.7 — Halaman pendukung**
  - [ ] Implementasikan template lain yang disahkan IA.
  - [ ] Catat alasan untuk template yang tidak berlaku.
- [~] **5.8 — Integrasi konten**
  - [x] Dynamic page/service templates membaca Content Collections dan frontmatter.
  - [x] Page intro, service intro, dan blocks dirender dari dokumen konten.
  - [x] Template menggunakan BlockRenderer untuk blocks dan mempertahankan kontrak registry aktif.
  - [x] Seluruh 22 route baseline telah lulus smoke test pada CI sebelum penyempurnaan Page/Service terbaru.
  - [ ] Jalankan ulang CI setelah perubahan template dan konten terbaru.
- [~] **5.9 — Konsistensi lintas halaman**
  - [x] Seluruh route memakai SiteLayout, header, dan footer bersama.
  - [x] Terapkan pola Page/Service header dan breadcrumb layanan yang responsif melalui token CSS.
  - [ ] Audit typography, spacing, CTA, dan active navigation lintas template di browser.
  - [ ] Audit tampilan responsif melalui browser.

### Keluaran wajib

- Seluruh template yang dibutuhkan IA.
- Integrasi konten dan pengujian route/template.

### Gate Tahap 5

- [~] Template homepage EN, Page ID/EN, dan Service ID/EN tersedia; pola visual Page/Service telah diperhalus dan perlu verifikasi ulang.
- [x] Tidak menambahkan route article/category atau service index di luar scope.
- [x] Konten halaman dan layanan dibaca dari Content Collections/frontmatter.
- [x] 22 route lulus smoke test pada CI run 47225203349 sebelum perubahan template terbaru.
- [ ] CI ulang untuk commit template terbaru harus lulus.
- [ ] Kualitas visual konsisten lintas halaman dan browser QA selesai.

---

### Keputusan tambahan — Article editorial AMDAL dan konteks layanan

- [x] Memperjelas bahwa Article adalah tipe editorial mandiri, bukan Service panjang atau gabungan topik; keputusan dicatat pada ADR-002.
- [x] Menetapkan artikel pertama berfokus khusus pada AMDAL dan tidak membuat article/category listing atau artikel topik lain pada tahap ini.
- [x] Menetapkan relasi tunggal `relatedServiceId`; artikel AMDAL ID terhubung ke Service ID 100 (Konsultasi & Perizinan Lingkungan).
- [x] Menetapkan pola Article long-form yang lebih mendalam daripada Service serta template terpisah.
- [x] Menetapkan Footer kontekstual mengambil data layanan dari relasi Article, bukan hard-coded.
- [ ] Mengaktifkan Article collection/schema dan validator relasi lintas dokumen.
- [ ] Membangun route dan template Article editorial serta related-service panel.
- [ ] Mengimplementasikan Footer kontekstual berbasis objek Service ter-resolve.
- [x] Menulis naskah editorial UKL-UPL di `docs/examples/ARTICLE-UKL-UPL.md`, terhubung ke Service ID 100; belum dipublikasikan karena runtime Article belum aktif.\n- [ ] Menulis/memfinalisasi artikel AMDAL, memeriksa sumber regulasi kedua artikel, dan melakukan review pemilik konten.
- [ ] Menjalankan test, validate, check, build, dan route smoke setelah implementasi.

Dokumen acuan:
- `docs/decisions/ADR-002-ARTICLE-EDITORIAL-SERVICE-RELATIONSHIP.md`
- `docs/architecture/ARTICLE-EDITORIAL-AND-SERVICE-RELATIONSHIP.md`

---

## Tahap 6/8 — Interaksi, animasi, dan pengalaman pengguna

**Status:** Not started  
**Tujuan:** menambahkan perilaku yang membantu pemahaman dan penggunaan, bukan dekorasi yang mengganggu.

### Checklist pekerjaan

- [ ] **6.1 — State interaksi**
  - [ ] Definisikan hover, focus-visible, active, disabled, dan loading state.
  - [ ] Pastikan state tidak hanya dibedakan melalui warna.
- [ ] **6.2 — Navigasi**
  - [ ] Sempurnakan menu mobile dan perilaku keyboard.
  - [ ] Periksa focus management dan Escape behavior.
- [ ] **6.3 — Micro-interactions**
  - [ ] Tambahkan feedback halus pada tombol, link, card, dan form jika bermanfaat.
  - [ ] Hindari animasi yang memperlambat tugas pengguna.
- [ ] **6.4 — Scroll/reveal animation**
  - [ ] Gunakan secara selektif.
  - [ ] Pastikan konten tetap terlihat jika animasi tidak berjalan.
- [ ] **6.5 — Page transitions**
  - [ ] Evaluasi native View Transitions/progressive enhancement.
  - [ ] Pastikan navigasi tetap berfungsi dan tidak mengganggu assistive technology.
- [ ] **6.6 — Form feedback**
  - [ ] Tampilkan validasi, error, success, dan status proses yang jelas.
  - [ ] Jangan menyatakan form berhasil sebelum layanan pengiriman benar-benar mengonfirmasi.
- [ ] **6.7 — Motion accessibility**
  - [ ] Dukung `prefers-reduced-motion`.
  - [ ] Batasi gerakan yang berpotensi memicu ketidaknyamanan.
- [ ] **6.8 — Interaksi test**
  - [ ] Uji keyboard, pointer, touch, dan state error.
  - [ ] Tambahkan regresi untuk interaksi kritis.

### Keluaran wajib

- Interaksi yang terdokumentasi dan diuji.
- Tidak ada ketergantungan animasi yang tidak diperlukan.

### Gate Tahap 6

- [ ] Setiap interaksi memiliki tujuan UX.
- [ ] Keyboard dan touch dapat digunakan.
- [ ] Reduced motion dihormati.
- [ ] Tidak ada interaksi palsu atau kontrol tanpa fungsi.
- [ ] Animasi tidak menutupi konten atau menghambat performa.

---

## Tahap 7/8 — Optimasi media, SEO, dan performa

**Status:** Not started  
**Tujuan:** memastikan kualitas visual tidak mengorbankan kecepatan, aksesibilitas, dan keterindeksan.

### Checklist pekerjaan

- [ ] **7.1 — Optimasi gambar**
  - [ ] Evaluasi Astro Image/`<Image>`/`<Picture>` sesuai konfigurasi dan sumber gambar.
  - [ ] Gunakan format modern yang didukung dan fallback yang tepat.
  - [ ] Tentukan dimensi, responsive srcset, sizes, dan aspect ratio.
  - [ ] Atur eager/lazy loading sesuai prioritas visual.
- [ ] **7.2 — Font**
  - [ ] Optimalkan WOFF2 dan subset bila diperlukan.
  - [ ] Gunakan preload secara selektif.
  - [ ] Periksa fallback dan layout shift.
- [ ] **7.3 — CSS/JavaScript**
  - [ ] Kurangi CSS/JS yang tidak terpakai.
  - [ ] Hindari hydration/island jika tidak ada kebutuhan interaktif.
  - [ ] Evaluasi bundle dan dependency.
- [ ] **7.4 — SEO teknis**
  - [ ] Verifikasi title, description, canonical, robots, Open Graph, dan Twitter metadata.
  - [ ] Verifikasi heading dan semantic HTML.
  - [ ] Verifikasi sitemap dan robots.txt sesuai arsitektur/deployment.
- [ ] **7.5 — Structured data**
  - [ ] Implementasikan JSON-LD hanya untuk data yang benar-benar tersedia dan terlihat.
  - [ ] Validasi tipe, properti, dan relasi terhadap konten.
  - [ ] Jangan menjanjikan rich result hanya karena JSON-LD tersedia.
- [ ] **7.6 — Performa**
  - [ ] Ukur Core Web Vitals/lab metrics dengan alat yang tersedia.
  - [ ] Identifikasi LCP, CLS, INP, ukuran transfer, dan bottleneck.
  - [ ] Catat lingkungan, perangkat, dan metode pengukuran.
- [ ] **7.7 — Integritas situs**
  - [ ] Periksa link internal, route, asset path, dan error console.
  - [ ] Periksa halaman 404 dan fallback yang dibutuhkan.
- [ ] **7.8 — Dokumentasi hasil**
  - [ ] Catat baseline dan hasil optimasi.
  - [ ] Catat item yang belum bisa diukur dan alasannya.

### Keluaran wajib

- Media dan aset yang dioptimalkan.
- Metadata/SEO dan structured data yang sesuai.
- Laporan performa dengan metode pengukuran.

### Gate Tahap 7

- [ ] Tidak ada aset rusak atau referensi lokal yang hilang.
- [ ] Gambar/font dimuat dengan strategi yang sesuai.
- [ ] Metadata hasil render tervalidasi.
- [ ] Structured data didukung konten.
- [ ] Hasil pengukuran performa tercatat dan temuan kritis ditangani.

---

## Tahap 8/8 — Quality assurance dan serah terima

**Status:** Not started  
**Tujuan:** membuktikan kualitas implementasi dan mencatat sisa risiko secara transparan.

### Checklist pekerjaan

- [ ] **8.1 — Visual QA desktop**
  - [ ] Periksa seluruh template pada viewport desktop.
  - [ ] Periksa hierarchy, spacing, typography, media, dan alignment.
- [ ] **8.2 — Visual QA tablet**
  - [ ] Periksa breakpoint dan komposisi tablet.
  - [ ] Periksa navigasi dan grid.
- [ ] **8.3 — Visual QA mobile**
  - [ ] Periksa viewport kecil, overflow, wrapping, touch target, dan urutan konten.
- [ ] **8.4 — Accessibility QA**
  - [ ] Audit semantic structure, landmarks, heading, label, alt text, dan keyboard.
  - [ ] Audit contrast sesuai WCAG 2.2 AA.
  - [ ] Audit focus visibility, reduced motion, dan status dinamis.
  - [ ] Catat metode, alat, dan temuan manual/otomatis.
- [ ] **8.5 — Functional QA**
  - [ ] Uji seluruh navigasi, CTA, link, form, dan interaksi.
  - [ ] Uji route valid, route tidak ditemukan, dan halaman tanpa data bila relevan.
- [ ] **8.6 — Automated checks**
  - [ ] Jalankan test suite.
  - [ ] Jalankan type check/lint bila tersedia.
  - [ ] Jalankan validator konten/route yang berlaku.
  - [ ] Jalankan production build.
  - [ ] Catat command, commit SHA, tanggal, dan output ringkas.
- [ ] **8.7 — SEO/performance QA**
  - [ ] Periksa HTML hasil build/render.
  - [ ] Periksa metadata, canonical, sitemap, dan structured data.
  - [ ] Catat hasil pengukuran performa.
- [ ] **8.8 — Perbaikan dan regression**
  - [ ] Prioritaskan temuan berdasarkan severity.
  - [ ] Perbaiki blocker/critical.
  - [ ] Jalankan ulang pemeriksaan terdampak.
- [ ] **8.9 — Serah terima**
  - [ ] Buat laporan akhir dan daftar bukti.
  - [ ] Catat known issues, risiko, dan pekerjaan lanjutan.
  - [ ] Catat status review/approval manusia yang memang diperlukan.

### Keluaran wajib

- Laporan QA dan serah terima.
- Bukti test/build/browser/accessibility/performance sesuai pemeriksaan yang benar-benar dilakukan.
- Daftar known issues dan keputusan yang masih menunggu.

### Gate Tahap 8

- [ ] Seluruh template yang berlaku telah diuji pada desktop/tablet/mobile.
- [ ] Tidak ada blocker atau critical issue yang belum ditangani/diterima secara eksplisit.
- [ ] Test, validator, dan production build yang relevan berhasil atau kegagalannya terdokumentasi.
- [ ] Hasil accessibility dan performance memiliki bukti.
- [ ] Known issues dan batas verifikasi dinyatakan.
- [ ] Serah terima ditinjau dan status persetujuan dicatat.

---

## 5. Teknologi dan kriteria pemilihan

Teknologi di bawah ini adalah kandidat evaluasi, bukan kewajiban memasukkan seluruhnya ke proyek.

| Teknologi/pendekatan | Tujuan evaluasi | Kriteria penggunaan |
|---|---|---|
| Astro | Framework utama | Dipertahankan; ikuti Technical Architecture PRD |
| Tailwind CSS v4 | Utility styling dan token | Gunakan jika versi/config aktual kompatibel dan tidak menduplikasi sistem CSS |
| Modern CSS: Grid/Flexbox/`clamp()` | Layout responsif | Gunakan native browser capability sebelum menambah library |
| CSS container queries | Komponen adaptif terhadap container | Gunakan pada komponen yang memang membutuhkan adaptasi lokal |
| Astro Image/Picture | Optimasi gambar | Gunakan sesuai sumber gambar dan adapter/build target |
| Native View Transitions | Transisi antarhalaman | Progressive enhancement; sediakan fallback |
| CSS animations | Micro-interactions | Prioritaskan animasi ringan dan reduced-motion support |
| SVG | Ikon/ilustrasi | Utamakan aset yang konsisten, accessible, dan memiliki sumber jelas |
| Self-hosted WOFF2 | Kontrol font dan loading | Periksa lisensi, subset, fallback, dan performa |
| TypeScript | Kontrak props dan tipe | Pertahankan/tingkatkan sesuai struktur proyek |
| Automated tests | Regresi | Tambahkan pada perilaku dan kontrak yang kritis |
| Browser automation/visual testing | QA lintas viewport | Evaluasi sesuai ketersediaan tooling dan manfaat pemeliharaan |

### 5.1 Prinsip dependency

- Jangan menambahkan React/Vue/Svelte hanya untuk komponen statis.
- Jangan menambahkan GSAP/Framer Motion atau library animasi besar tanpa kebutuhan yang tidak dapat dipenuhi CSS/native browser secara memadai.
- Jangan menambahkan UI framework besar jika design system proyek memerlukan kontrol visual khusus dan komponen yang dibutuhkan relatif sedikit.
- Pertimbangkan bundle size, client JavaScript, maintenance, aksesibilitas, keamanan, lisensi, dan kompatibilitas Astro.
- Setiap dependency baru harus dicatat beserta alasan, versi, alternatif, dan konsekuensi.

### 5.2 Referensi dokumentasi primer

- [Astro documentation](https://docs.astro.build/)
- [Astro Images](https://docs.astro.build/en/guides/images/)
- [Astro View Transitions](https://docs.astro.build/en/guides/view-transitions/)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)

Periksa dokumentasi versi aktual saat implementasi; jangan mengasumsikan contoh API dari versi lama masih berlaku.

## 6. Aturan commit dan pelacakan

1. Kerjakan pada branch yang telah ditentukan pengguna; baseline saat dokumen ini dibuat adalah `main`.
2. Setiap commit menyelesaikan unit pekerjaan yang terukur dan tidak mencampur perubahan tak terkait.
3. Gunakan pesan commit deskriptif, misalnya:
   - `docs(frontend): add enhancement roadmap tracker`
   - `docs(frontend): record audit findings`
   - `feat(design): establish frontend design tokens`
   - `feat(ui): build responsive site navigation`
4. Setelah commit, perbarui bagian progres di dokumen ini jika status checklist atau bukti berubah.
5. Jangan membuat commit yang hanya mengulang penjelasan yang sudah ada tanpa perubahan artefak yang berguna.
6. Untuk setiap tahap, catat commit SHA/tautan, hasil test, bukti visual bila ada, dan blocker.
7. Jika ada perubahan ruang lingkup, catat alasan dan dampaknya sebelum mengubah roadmap.
8. Jangan menandai item selesai hanya karena file telah dibuat; verifikasi acceptance criteria terlebih dahulu.

### 6.1 Log commit

| Tanggal | Tahap/subtahap | Commit SHA / tautan | Ringkasan | Verifikasi |
|---|---|---|---|---|
| 2026-12-04 | Roadmap | `bf7e789db7af8d4e33a69462cd579c6f40fa850d` | Menambahkan roadmap dan checklist pelacakan | File diverifikasi pada branch main |
| 2026-12-04 | Tahap 1/8 — audit | `0b1a00160efb005a7d6f176f70dd87a2b509784e` | Menerbitkan audit frontend statis | File audit dibaca ulang dari main |
| 2026-12-04 | Tahap 1/8 — tracking | `bf7e789db7af8d4e33a69462cd579c6f40fa850d` | Mengisi checklist awal berdasarkan bukti audit | Checklist diverifikasi pada main |
| 2026-12-04 | ADR-001 | `57812260f27e8f26c1756d0df159c09bb27addf9` | Mencatat konflik scope collection dan opsi keputusan | ADR dibuat; status Pending approval |
| 2026-12-04 | Audit lanjutan | `4af7d701668ab3d64574fba82f219f8f9bc8f8d6` | Menambahkan temuan PRD, lockfile, dan CI | Audit dibaca ulang dari main |
| 2026-12-04 | CI dan smoke route | `33962c9a0d471dbdf5e769bd94b2148a69486dfa` | Menambahkan workflow quality gates dan memperbaiki script smoke:routes yang hilang | File diverifikasi di main; workflow run dipantau |
| 2026-12-04 | Scope implementation | `142ff3c7033097cc594baaad6be47a5bcada8cd4` | Membatasi collection aktif ke empat jenis dan menguji route manifest 22 path | Source/test berubah; hasil CI menunggu |
| 2026-12-04 | Archive and ID registry | `273ec1f04eeda7b7d70d038fe1249e7d048809b3` | Mengarsipkan seed non-publik dan mencatat ID aktif/arsip | Delapan seed dipertahankan di docs/archive; registry path diverifikasi |
| 2026-12-04 | npm lockfile sync | `e9e6336ff443e09bc39803e6a04d91551359791e` | Meregenerasi package-lock.json melalui CI | Root dependencies Tailwind tercatat; lockfile terverifikasi |
| 2026-12-04 | npm clean install | `dbfc589ae5d20846bf5a16efecb8520480710ef7` | Menetapkan npm@10.9.0, menghapus pnpm lock, dan mengubah CI ke npm ci | Workflow quality run sukses |
| 2026-12-04 | Audit follow-up | `f56c337a1aa60b2132bf96e94b79b8f4ce483ff5` | Mencatat status pasca implementasi dan bukti CI | Audit follow-up tersedia |
| 2026-12-04 | Technical Architecture | `e2b0575ac127339fa2deb5f4ff6326780c4fb088` | Memutakhirkan package manager dan Node CI baseline | Architecture mencatat npm 10.9.9 dan Node 22.12.0 |
| 2026-12-04 | ADR-001 | `46ac7601ce998b835da48dc73ca973607be84b2a` | Mengadopsi empat collection dan mencatat implementasi/arsip | Status Adopted; delapan seed dipindahkan ke arsip, ID dipertahankan |

| 2026-12-04 | Tahap 2/8 — art direction | `c66bce2cbe07ecaf116be83590bc1300157f1963` dan `2fe3c4f85ac5edbec256c1c7fbe2249a42c1cdc9` | Menetapkan art direction, design system, dan token nonwarna | Dokumen dan CSS diverifikasi; quality workflow menunggu hasil commit terakhir |

| 2026-12-04 | Tahap 2/8 — token correction | `b91d561deac3926d1fe7b7c1d5440a9ca9dcada9` | Memastikan token tipografi/layout benar-benar terdefinisi pada :root dan heading memakai font token | CSS dibaca ulang; quality workflow menunggu hasil commit terakhir |
| 2026-12-04 | Tahap 3/8 — registry dan schema | `488228fc8bd7893cd60be4c1efcbfe2f391a86d7`, `25e36d66479bcf0ae224ac9401744cf665df2244` | Menyempitkan registry ke lima block aktif dan membatasi schema.type per collection aktif | Source ditulis; menunggu quality workflow |
| 2026-12-04 | Tahap 3/8 — renderer dan tests | `b84e210d4987886824a4b9a1467f1ac8c7bb64de`, `485ef57605ea165e7fc0697a91ac0a1c61a449d9`, `4bef715be0c0b835f0c7a410e977bbc412a68849` | Menambahkan Astro BlockRenderer, schema tests, dan registry regression tests | Source dibaca ulang; CI menunggu |
| 2026-12-04 | Tahap 3/8 — homepage wiring | `04dc4a115848d8f67f9481b94b7fc40b2a0e9b95`, `656d5864bea298eb1998cdd0ab0d6343f5233e85`, `18b6208c3fdc1064ec12d1ebb3e016d872168061` | Mengganti service-grid menjadi service-list dan menghubungkan homepage ke renderer | Konten dan route wiring diperbarui |
| 2026-12-04 | Tahap 3/8 — reference validation dan styling | `82bdc72bbd9b338c723ccf9bdc7ca8fea280ae9c`, `2a37602e7df14f36382fb60c767c5ec27b066260` | Menambahkan validasi referensi block serta primitive CSS rich text/contact | CI menunggu |
| 2026-12-04 | Tahap 3/8 — registry docs | `791e3b636cb0fd72cce15f12559eb5aad9afd955` | Mendokumentasikan Block Registry, Schema Registry, project extensions, dan batas dukungan Schema.org | Dokumen diterbitkan |
| 2026-12-04 | Tahap 3/8 — hardening | `67cf65b3f16ed3ae5f2bf3fe86c62bf5133a1b9a`, `e4733b6b1d967a8629eb0b371c272a9d555cb013`, `bfc5dde28692edc29a4c487a2339bc2df4c61deb`, `7a0aa52fc9d2f25cbb01e759c1cd88041d3341b6`, `9373b82b649591be67ee92b3cfb56502f2e2035d` | Menangani locale links, strict CTA target, test registry, larangan DefinedTerm yang belum didukung, dan hero asset validation | Menunggu CI final |

| 2026-12-04 | Tahap 3/8 — registry discriminated union fix | `1cfd41158b12708a97555795831b2ac7a9f007fa` | Memindahkan refinement CTA ke union-level agar seluruh discriminator tetap berupa Zod object | Source diperbaiki; menunggu CI |
| 2026-12-04 | Tahap 3/8 — site shell dan navigation | `6500f82175eea677efbe91e5aeee77a1d738bddb`, `bd523c9e2b15bd714b713986396532324d62a627`, `4c574f5cef83d9ad4c5fd00214f4790a215132c1`, `ec21194548c87bfbc12fc169d8cb7c595f541703`, `8a42d0ff5037d4ab047a3b4203f38a2cf44818cc`, `36a99673132b5e6b9ba404071a77f365988027a4` | Menambahkan recursive menu item, header desktop/mobile, footer, SiteLayout, wiring homepage, dan CSS navigasi responsif | Source diverifikasi; CI menunggu |
| 2026-12-04 | Tahap 3/8 — shared content typing | `2df4c06e1cd10c3c6c77c9d5e30145c0fdadc7ce`, `51c2a606ebef89af48dd18a3cf4de609046552b5`, `fdd2f183c7c28c0dd08c9899b46f11d180a8a6e0`, `c5c6deadfdf7bee052941da09067f23c9632091d` | Menyamakan tipe props navigasi/layout dengan model ContentDocument yang dipakai loader | Source dibaca ulang; CI queued |

| 2026-12-04 | Tahap 3/8 — quality verification | `8f4cca9d879d8b25d9419831f788e131817c5c54` | Memperbaiki regression test setelah shell dipindahkan dari index ke layout/component; seluruh gate lulus: npm ci, npm test (44/44), validate (26 dokumen, 22 route, 0 issue), Astro check, dan build | [GitHub Actions run 47207101082](https://github.com/pramateklingker/pramateklingker/actions/runs/47207101082) sukses |
| 2026-12-04 | Tahap 3/8 — reusable UI primitives | `08189961683fd13f8c2bf12d569198eaa8c42545`, `8f6b406119cacf6e3396c858c404ae8fd02ef4c1`, `d84737666ae66ee7948e7ec7b57672216a3498ea`, `fea9608cfca03ac30831aebae77af124eb1112ba`, `ada20128692aed9606ba477815c3b9590d100da7`, `3806fd0a1b3d928e296bccd7cb482ac5eec044ec`, `585c245814985bcdc2099d96ceac563ea05ceaf4` | Menambahkan Container, SectionHeading, ServiceCard, ButtonLink, mengintegrasikan ke BlockRenderer, dan menjaga kontras CTA | Source terverifikasi; CI berikutnya lulus |
| 2026-12-04 | Tahap 3/8 — UI regression test | `eac2528de2ab4fbc8bb344f750b703d3e4dafd91` | Memperbarui test agar mengikuti pemisahan homepage ke layout, navigasi, block renderer, dan UI primitives | [GitHub Actions run 47207592576](https://github.com/pramateklingker/pramateklingker/actions/runs/47207592576) sukses: 44/44 tests, 26 dokumen, 22 routes, 0 issues, Astro check, build |
| 2026-12-04 | Tahap 3/8 — site config dan mobile accessibility | `261db35dcf480de2688ae58351ec80c52ae7f7bf`, `4d0faa39532bf353e1318be1b7db827df977e1fe`, `27405ad98e55d490f59fc7277ff900ca089e447c`, `f3cbbcd7005bb122c1774a19c6cc6c51f1ab63e6`, `e293abf23febf9693fa7081cb7353553307459c3` | Memusatkan nama brand/theme color, menghubungkan konfigurasi ke layout/header/footer, dan menambahkan Escape close dengan focus return | Source diverifikasi; test ditambahkan |
| 2026-12-04 | Tahap 3/8 — navigation tests and CI | `81c9d6bd356bf7f8707dfef45f58606a45b9e1e2`, `e5d8b3db1a04ffc8f11d675a5a7c6161949a2879` | Menambahkan test recursive menu, mobile disclosure, Escape, focus restore, dan brand config | [GitHub Actions run 47207967914](https://github.com/pramateklingker/pramateklingker/actions/runs/47207967914) sukses: 47/47 tests, 26 dokumen, 22 route, 0 issue, Astro check, build |
| 2026-12-04 | Merge PR #2 | `e9fe1a49ebc9fca0e917b4e1de55dc0e5a2070e5` | Merge upgrade Astro 7.4.13, dynamic Page/Service routes ID/EN, homepage EN, dan service-aware footer | PR #2 merged; PR CI 50/50 test dan validasi 26 dokumen/22 route/0 issue lulus, tetapi Astro check gagal karena Node CI 22.12.0 di bawah minimum 22.23.4 |
| 2026-12-04 | Toolchain follow-up | `27fbe34a445069aabab8b8d847d848fbc288630c` | Menyamakan Node CI dengan minimum Astro 7.4.13 (22.23.4) | Workflow diperbarui; verifikasi ulang menunggu |
| 2026-12-04 | Tahap 5/8 — route template baseline | `0c4f1924423c14e1248ced206328dd8d4ac841a5`, `5e85f9868f03842f999512368a00a1c41396eb4a`, `921a7649c67476b7ed67d3014737384b84d8d7e2`, `5eebdf408fb52dbb096c841c752bbd2788e62f9d` | Menambahkan Page dan Service dynamic routes ID/EN; memperbaiki nested main landmark menjadi article di bawah main SiteLayout | Source inspection; CI/build/smoke test menunggu |
| 2026-12-04 | Tahap 3/5 — factual content guard | `cfd8faece17c80a4238dcac7a44b8851e68385cf`, `089609b7c7ecf15091e18e07fc81227a8375b43c` | Menghapus klaim kemampuan fallback homepage EN yang belum disahkan dan membuat footer hanya menampilkan konteks halaman layanan secara netral | Source inspection; regression tests ditambahkan |
| 2026-12-04 | Quality gate hardening | `1fee2f5fd5d2089468504bcbc24f9bc194c5277b`, `3fabcd168a06006496c335677718d31f9c715fb4` | Menambahkan route smoke test ke CI dan regression tests untuk landmarks serta factual fallback copy | [GitHub Actions run 47224940097](https://github.com/pramateklingker/pramateklingker/actions/runs/47224940097) sukses: Node 22.23.4, npm 10.9.9, 54/54 tests, 26 dokumen, 22 route, 0 issue, Astro check, build, dan seluruh 22 route smoke test |
| 2026-12-04 | PR #3 — toolchain and roadmap verification | `038b6204ed3a2e25fce245f52215380f128137ce`, `962277d90a7f746813077334a3d62a4a522b6a78` | Memperbarui roadmap dan Technical Architecture setelah hasil CI, serta menyelaraskan deklarasi packageManager ke npm 10.9.9 yang benar-benar dipakai Node 22.23.4 | [PR #3](https://github.com/pramateklingker/pramateklingker/pull/3); run `47224940097` lulus; run ulang pada perubahan metadata menunggu |
| 2026-12-04 | PR #3 merged | `a8c9cf4f7d7e9ab2a3cbb7ec93db197f73a6b04a` | Merge dokumentasi toolchain/roadmap dan metadata npm 10.9.9 | [GitHub Actions run 47225203349](https://github.com/pramateklingker/pramateklingker/actions/runs/47225203349) sukses: 54/54 tests, 26 dokumen, 22 route, 0 issue, Astro check, build, dan smoke 22 route |
| 2026-12-04 | Tahap 5/8 — Page/Service presentation | `19f8016ff176bc6b8e415c71fe80b32b1b2a1cbf`, `08f378fa204392c02bbd1b83551d72b803c25969`, `248c794e44eeaaec9220c580a3b16dcc527ee65e`, `f4053a08c07325405e99179b2fec3a39ba3c60ca`, `288a6452b1067e3a0cc40ace83ba1c7e4d7dc433`, `ebe31a62537d38c74de1f504f083ceb5fc125fc0` | Menambahkan Breadcrumb aksesibel, intro Page, hierarki judul Service, dan styling template berbasis token | Source inspection; CI dan browser QA menunggu |
| 2026-12-04 | Tahap 5/8 — content safeguards | `e06d04c8d44689fac6fa02434b592acc0b5f0f54`, `6a012c6192dc230387d2892ae69626d77a102949`, `6a95fece3d516ddc3852e1e0edcfd7487355bbf2`, `22b3d32386c1755c432901b5a973dae5a8d413c9`, `db8235cc7cd503093ed5e7ee30380fb704fc137f`, `2308bcfa0fb00d0e4f89be470399d1c82ef6ee97`, `45eb897fe72f027b505a3c2f58209b17ba49fd8b`, `1489e21cccffed5884d697a5ef5324ee5af89e3d`, `4e65dce9c32831faee43ca812e95e291caac86c0`, `9a942aff980e13875dd839ab8cb0712ddebe2cf6` | Menahan data kontak dan klaim profil yang belum disetujui serta menghapus referensi gambar placeholder dari Page | Source inspection; konten final menunggu owner approval |
| 2026-12-04 | Tahap 5/8 — template regression coverage | `4b6a72be89b24cb7f8092d6d0c17086f25272481` | Menambah regresi untuk Page intro, breadcrumb ID/EN, semantic current-page, serta larangan menampilkan data kontak/placeholder yang belum disetujui | Test source ditambahkan; CI terbaru menunggu |


| 2026-12-04 | Tahap 3/8 — renderer coverage verification | `ef5eac13c998e57a5d9d0e7b18b1b5db9a7b2255` | Menambahkan regression test bahwa setiap block registry memiliki renderer Astro eksplisit dan renderer memvalidasi data sebelum render | [GitHub Actions run 47208187592](https://github.com/pramateklingker/pramateklingker/actions/runs/47208187592) sukses: 48/48 tests, 26 dokumen, 22 route, 0 issue, Astro check, build |
| 2026-12-04 | Tahap 4/8 — homepage hero | `a22c057a146a0c7edb1b339a76fe38bf483362c5`, `e28a17fc33cb90f0490166136aad20e644ade04d`, `ab0aa5d371f43bd2d2ae9753bf00c56ed9618e22`, `4936024fe3bd63b16af70143f5cc7050393715ef`, `91216876fd35120171945e8c09c6c1029f629603`, `e730e890a1e6fac5dc6b9187faa7a617876ea26e`, `74a585e0734f95182ebc05a12a04d6e677917c55` | Menambahkan eyebrow hero, menghapus logo placeholder, menerapkan komposisi geometris editorial responsif, dan menjaga alt text bila image informatif dipakai | Source diterapkan; quality run menunggu |
| 2026-12-04 | Tahap 4/8 — visual refinement | `998c5c0c1942546f9c6abb63ecd79f5137e6c79b`, `e4a39a8f373cfc47271ad6d75a349bb19012b49e` | Memperhalus service card dan CTA panel serta mengganti aksen hero menjadi color-mix dari token palet kanonis | CI pada commit berikutnya lulus |
| 2026-12-04 | Tahap 4/8 — homepage regression checks | `5cc8c78a34fbedb62a82b8c38e1f17fecfa8a04a` | Menambahkan test agar placeholder logo tidak kembali menjadi media hero homepage | [GitHub Actions run 47209058900](https://github.com/pramateklingker/pramateklingker/actions/runs/47209058900) sukses: 50/50 tests, 26 dokumen, 22 route, 0 issue, Astro check, build |
| 2026-12-04 | Tahap 4/8 — owner content handoff | `e32f0c18bc3535a1d4bfd57316ff5b7c87eeadbc` | Membuat checklist copy, service facts, legal identity, contact data, credentials, media rights, translation, dan production domain yang harus disahkan pemilik | Tidak mengarang informasi perusahaan; bagian yang belum bersumber tetap belum ditampilkan |
| 2026-12-04 | Tahap 4/8 — content handoff CI | `a7f841bac1759ee3a7efe7ee33dbeb4633ecc8b5` | Memverifikasi dokumen input pemilik dan roadmap setelah homepage hero/service visual diterapkan | [GitHub Actions run 47209381039](https://github.com/pramateklingker/pramateklingker/actions/runs/47209381039) sukses |
### 6.2 Log keputusan dan blocker

| Tanggal | Jenis | Keputusan / blocker | Dampak dan tindak lanjut |
|---|---|---|---|
| 2026-12-04 | Keputusan | Palet Teal–Burgundy–Warm Cream dipertahankan sebagai dasar visual | Rujuk `docs/design/COLOR-SYSTEM.md`; tidak membuka ulang tanpa alasan |
| 2026-12-04 | Batas | Roadmap frontend tidak menyatakan Implementation Readiness Review disetujui | Status prototipe tetap dibedakan dari kesiapan produksi |
| 2026-12-04 | Environment limitation | Checkout lokal pada sesi sebelumnya gagal karena DNS github.com tidak dapat di-resolve; workflow CI kini tersedia dan menjadi sumber eksekusi runtime | Jangan klaim lulus sampai workflow untuk commit implementasi terkini selesai |
| 2026-12-04 | Scope decision | IA proyek secara eksplisit tidak memasukkan artikel/kategori; Technical Architecture menetapkan empat collection | Empat collection diadopsi sebagai subset scope proyek; PRD tetap menjadi kontrak teknis |
| 2026-12-04 | Resolved | package manager dan lockfile tidak konsisten | npm@10.9.0 ditetapkan; package-lock diperbarui; pnpm-lock dihapus; npm ci lulus |
| 2026-12-04 | Quality gate | Workflow frontend-quality.yml | Run `47207101082` pada commit `8f4cca9` sukses: npm ci, 44/44 tests, validate (26 dokumen/22 routes/0 issues), Astro check, dan build |

## 7. Format pembaruan progres

Setiap kali pekerjaan dilanjutkan, pembaruan harus memuat:

1. **Posisi:** tahap/subtahap yang sedang dikerjakan.
2. **Selesai sejak pembaruan terakhir:** checklist yang berubah menjadi selesai, dengan bukti.
3. **Commit:** SHA dan tautan commit yang benar.
4. **Verifikasi:** command dan hasil aktual; bedakan static inspection, automated test, build, browser audit, dan manual review.
5. **Belum selesai/blocker:** item tersisa beserta alasan.
6. **Langkah berikutnya:** unit pekerjaan berikut yang langsung memajukan tahap aktif.

Jangan mengulang ringkasan tahap yang telah ditutup kecuali ada regresi atau bukti baru yang mengharuskan pembukaan kembali.

## 8. Riwayat revisi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0.0 | 2026-12-04 | Dokumen roadmap frontend 8 tahap, checklist sub-tahap, status baseline awal, teknologi kandidat, gate, dan aturan tracking pertama kali dibuat. |
| 1.1.0 | 2026-12-04 | Memperbarui checklist Tahap 1 berdasarkan audit statis; mencatat ADR-001, ketidaksesuaian kedua lockfile, ketiadaan CI, serta blocker eksekusi runtime/browser. |
| 1.2.0 | 2026-12-04 | Menambahkan workflow CI, route smoke script, mengadopsi empat collection sesuai IA, dan memperbarui blocker/checklist berdasarkan eksekusi aktual. |
| 1.3.0 | 2026-12-04 | Menerapkan scope empat collection pada konfigurasi Astro, validator, route resolver, loader, dan tests; mengarsipkan seed article/category serta memperbarui registry ID. |
| 1.4.0 | 2026-12-04 | Menetapkan npm tunggal, meregenerasi package-lock melalui CI, menghapus pnpm-lock, beralih ke npm ci, dan membuktikan seluruh quality gates lulus pada GitHub Actions. |
| 1.5.0 | 2026-12-04 | Memperbarui status roadmap dari hasil CI aktual, memperbaiki checklist historis yang sudah resolved, dan mencatat tindak lanjut audit serta technical architecture. |
| 1.6.0 | 2026-12-04 | Menambahkan art direction/design system dan token tipografi/layout; memperbarui checklist Tahap 2 serta menetapkan kapan block registry dan penerapan block dimulai. |
| 1.6.1 | 2026-12-04 | Memperbaiki penerapan token root CSS setelah verifikasi source menemukan token belum terpasang pada blok :root; mencatat commit koreksi. |
| 1.7.0 | 2026-12-04 | Memulai Tahap 3; membangun project block registry, strict frontmatter schemas, Astro renderer, cross-reference validation, tests, dan dokumentasi registry. |
| 1.8.0 | 2026-12-04 | Menambahkan SiteLayout reusable, header/footer berbasis menu Markdown, navigasi desktop/mobile, dan memperbarui checklist Tahap 3. |
| 1.9.0 | 2026-12-04 | Mencatat hasil quality gates Tahap 3: 44/44 test, validasi 26 dokumen/22 route tanpa issue, Astro check, dan build berhasil; menandai item CI yang telah terbukti. |
| 2.0.0 | 2026-12-04 | Menambahkan komponen UI reusable yang dipakai renderer, memperbarui checklist 3.5, dan mencatat CI ulang yang lulus pada 44/44 test. |
| 2.1.0 | 2026-12-04 | Memusatkan identitas brand, menambahkan Escape handling pada navigasi mobile, dan mencatat CI sukses dengan 47/47 test serta content validation tanpa issue. |
| 2.2.0 | 2026-12-04 | Menambahkan pemeriksaan cakupan renderer untuk seluruh block aktif dan mencatat CI sukses 48/48 test; checklist Tahap 3 diperbarui. |
| 2.3.0 | 2026-12-04 | Memulai Tahap 4 dengan redesain hero editorial, menghapus placeholder logo, serta memperbarui checklist dan acceptance criteria homepage. |
| 2.4.0 | 2026-12-04 | Menyempurnakan visual service card/CTA, menggunakan token palet pada aksen hero, dan mencatat CI 50/50 test lulus; checklist Tahap 4 diperbarui. |
| 2.5.0 | 2026-12-04 | Membuat checklist input pemilik konten/aset agar homepage, kredibilitas, layanan, kontak, dan SEO tidak diisi dengan informasi yang tidak terverifikasi. |
| 2.6.0 | 2026-12-04 | Mencatat CI sukses untuk roadmap dan content-owner inputs; 50/50 test, 26 dokumen, 22 route, 0 issue, Astro check, dan build. |
| 2.7.0 | 2026-12-04 | Mencatat merge PR #2, upgrade Astro, dynamic route templates awal, koreksi Node CI, perbaikan landmark/factual copy, dan penambahan smoke test 22 route. |
| 2.8.0 | 2026-12-04 | Mencatat hasil quality gate pasca-merge PR #2, menyelaraskan Node/npm baseline, dan memutakhirkan progres Tahap 5/8. |
| 2.9.0 | 2026-12-04 | Memperhalus Page/Service templates dengan intro dan breadcrumb, menahan data kontak/profil yang belum disetujui, serta menambah regression tests. |
| 3.0.0 | 2026-12-04 | Mencatat merge PR #4, memperbarui Service Authoring Guide agar sesuai registry aktif, dan menetapkan arsitektur modular block-driven untuk layanan; implementasi block baru masih pending. |
| 3.1.0 | 2026-12-04 | Membuat halaman layanan Indonesia pertama dari hasil riset dengan block aktif `rich-text` dan `cta`, menghapus placeholder image, menambahkan CTA internal, dan memperbarui checklist Tahap 5/8; CI, terjemahan EN, persetujuan konten, dan browser QA masih pending. |
| 3.2.0 | 2026-12-04 | Mencatat merge PR #5 ke main, hasil quality gates sukses pada PR run #161 dan push run #162, serta memperbarui status checklist dan commit implementasi. |
| 3.3.0 | 2026-12-04 | Menambahkan terjemahan lengkap halaman Environmental Consulting & Licensing (Service ID 101) langsung ke main, menyelaraskan checklist dan catatan verifikasi bilingual. |

## 9. Pembaruan setelah PR #4 dan keputusan arsitektur layanan

### 9.1 Merge dan dokumentasi

- [x] PR #4 — Service Authoring Guide telah di-merge ke `main` pada merge commit `a2cdc4ce9d172b658637edffc4d59cfd29095583`.
- [x] Memeriksa ulang guide terhadap `src/lib/blocks/registry.ts`, `src/lib/validation/content-schemas.ts`, dan `src/components/blocks/BlockRenderer.astro`.
- [x] Memperbarui `docs/architecture/SERVICE-AUTHORING-GUIDE.md`: menghapus media placeholder dari contoh, menegaskan block aktif dan field yang benar-benar diadopsi, serta menandai block modular sebagai planned sampai implementasinya tersedia.
- [x] Membuat `docs/architecture/SERVICE-BLOCK-DRIVEN-CONTENT-ARCHITECTURE.md` sebagai spesifikasi arah modular: `content-section`, `faq`, `howto`, layout, surface, aturan Schema.org, validasi, aksesibilitas, dan tahapan implementasi.
- [x] Mencocokkan arah tersebut dengan PRD read-only: katalog PRD mendokumentasikan kontrak TNV untuk content-section/faq/howto; proyek akan mengadaptasinya ke discriminator `component` dan strict registry milik proyek.
- [ ] Menambahkan Zod schema, Astro renderer, styling, dan tests untuk tiga block baru.
- [ ] Mengaktifkan FAQPage/HowTo schema hanya setelah mapping JSON-LD dan visible-content parity teruji.
- [ ] Mengisi contoh/halaman layanan dengan fakta yang disahkan pemilik konten.

### 9.2 Catatan commit dan verifikasi

| Tanggal | Commit | Perubahan | Status verifikasi |
|---|---|---|---|
| 2026-12-04 | `a2cdc4ce9d172b658637edffc4d59cfd29095583` | Merge PR #4 — Service Authoring Guide | Merge terkonfirmasi; CI pasca-merge belum dikonfirmasi |
| 2026-12-04 | `6e994c2f61b5ebbb9c91444834bbb2ce959ca940` | Menambahkan Service Block-Driven Content Architecture | Commit berhasil; CI belum diperiksa |
| 2026-12-04 | `ea5a1c4ec3dec65f14414151123a5b6f2c24ae22` | Menyelaraskan Service Authoring Guide dengan registry aktual | Commit berhasil; CI belum diperiksa |

## 10. Contoh halaman layanan berbasis riset — Konsultasi & Perizinan Lingkungan

### 10.1 Riset dan penyusunan draft

- [x] Membuka pasangan halaman layanan Pramatek bahasa Inggris karena URL Indonesia tidak berhasil diakses pada pemeriksaan ini.
- [x] Membandingkan daftar layanan Pramatek dengan inventaris konten publik dan entri Service aktif (ID 100 / EN 101).
- [x] Menggunakan hasil riset kompetitor terdahulu sebagai konteks, dengan batas bahwa docs/14–docs/26 berfokus pada Riksa Uji Lingkungan Kerja/higiene industri.
- [x] Menambahkan benchmark yang lebih langsung untuk konsultansi perizinan lingkungan: Medialab, Surveyor Indonesia, SUCOFINDO, Greenfield Environment Solution, Deka Konsultan Indonesia, dan Enviro Buntari.
- [x] Meninjau sumber regulasi primer/otoritatif: PP 22/2021, PP 28/2025, Permen LHK 4/2021, dan Permen LH/BPLH 22/2025.
- [x] Membuat `docs/examples/DRAFT-SERVICE-KONSULTASI-PERIZINAN-LINGKUNGAN.md` dengan draft YAML 10 block, struktur section, proses usulan, FAQ, CTA, benchmark, sumber, dan checklist persetujuan.
- [x] Mempertahankan ID 100 dan translationServiceId 101 sebagai draft pengganti konten aktif; tidak membuat ID baru.
- [x] Tidak mengubah entri Service aktif dan tidak menggunakan featuredImage placeholder dalam draft.
- [x] Menambahkan tautan draft pada `docs/README.md`.
- [ ] Memvalidasi ruang lingkup layanan, alur operasional, deliverable, tenaga ahli, dan klaim teknis bersama pemilik layanan.
- [ ] Review legal atas terminologi dan rujukan peraturan yang berlaku saat publikasi.
- [ ] Implementasikan block `content-section`, `howto`, dan `faq` pada Zod registry, renderer Astro, styling, dan tests sebelum migrasi konten ke runtime.
- [x] Halaman Indonesia ID 100 dan versi Inggris EN 101 telah diisi menggunakan block aktif `rich-text` dan `cta`; kedua dokumen mempertahankan pasangan translation ID dan CTA internal.
- [ ] Memvalidasi terjemahan terminologi teknis, ruang lingkup layanan, proses, deliverable, dan seluruh klaim dengan pemilik layanan.

### 10.2 Batas status

Draft riset merupakan rancangan konten editorial berbasis sumber publik, bukan bukti bahwa seluruh jenis layanan, tahapan, output, atau pendampingan telah disetujui dan tersedia dalam ruang lingkup operasional Pramatek. Penapisan dan keputusan penerbitan persetujuan tetap mengikuti ketentuan serta kewenangan instansi terkait. Block modular `content-section`, `howto`, dan `faq` yang direncanakan belum tersedia di runtime; halaman pertama ini sengaja menggunakan block aktif `rich-text` dan `cta` agar frontmatter lolos kontrak saat ini.

### 10.3 Implementasi halaman layanan pertama

- [x] Memperbarui konten aktif Indonesia ID 100 pada `src/content/service/konsultasi-perizinan-lingkungan-id.md`; tidak membuat ID baru.
- [x] Menghapus `featuredImage` placeholder agar tidak menampilkan aset yang bukan foto/ilustrasi final terverifikasi.
- [x] Menyusun intro, SEO title/description, uraian AMDAL, UKL-UPL, SPPL, DELH/DPLH, instrumen teknis, proses konsultasi, informasi awal, dan FAQ sebagai Markdown dalam block `rich-text`.
- [x] Menambahkan CTA menuju halaman kontak internal ID 24 (`/contact-us`) melalui kontrak `pageId`.
- [x] Menjaga klaim tetap bersyarat: penapisan menentukan instrumen; konsultasi tidak menjamin persetujuan pemerintah; konsultan tidak diposisikan sebagai penerbit persetujuan.
- [x] Menyelaraskan konten versi Inggris ID 101 pada `src/content/service/environmental-consulting-licensing-en.md`, mempertahankan slug EN, translationServiceId 100, relatedServiceIds, CTA pageId 24, dan menghapus placeholder image.
- [ ] Review terminologi terjemahan dan klaim teknis bersama pemilik layanan.
- [ ] Memvalidasi ruang lingkup layanan, proses, deliverable, dan seluruh klaim teknis dengan pemilik layanan.
- [x] CI PR #5 lulus pada [run #161](https://github.com/pramateklingker/pramateklingker/actions/runs/47231393433): unit tests, content validation, Astro/TypeScript checks, production build, dan route smoke seluruhnya sukses.
- [x] CI pasca-merge ke `main` lulus pada [run #162](https://github.com/pramateklingker/pramateklingker/actions/runs/47231495925).
- [ ] Melakukan browser visual QA pada halaman `/services/konsultasi-perizinan-lingkungan` desktop/tablet/mobile.

### 10.4 Catatan implementasi dan batas verifikasi

Halaman ID/EN memanfaatkan template Service yang sudah tersedia di `src/pages/services/[slug].astro` dan `src/pages/en/services/[slug].astro`, termasuk breadcrumb, SiteLayout, metadata, dan BlockRenderer. Versi Inggris diperbarui langsung di `main` dengan commit `66a2bfd79ad0bf124650eff7663552139ce12a04`. CI pasca-merge halaman ID pada run #162 sukses; CI untuk commit terjemahan EN masih menunggu. Browser visual QA belum dilakukan.

### 10.5 Catatan commit

| Tanggal | Commit | Perubahan | Status |
|---|---|---|---|
| 2026-12-04 | `2032cce1dd5f4a2e9b43aeaca238cd1c16adc2bc` | Draft riset dan YAML halaman Konsultasi & Perizinan Lingkungan | Tersimpan di docs; belum disetujui untuk publikasi |
| 2026-12-04 | `f6abe44453c066864315e95c30ac7ca1b00a45d8` | Menambahkan tautan draft pada indeks dokumentasi | Commit berhasil |
| 2026-12-04 | `5a5119eee1369b1fccac484c5a45fb28ba8b196f` | Mengisi konten halaman layanan Indonesia ID 100 | Digabung melalui PR #5 |
| 2026-12-04 | `6c22b3a3dbe84a8422bbba2c8527fc7f258db6c7` | Memperbarui roadmap checklist untuk halaman layanan pertama | Digabung melalui PR #5 |
| 2026-12-04 | `a3fc5e01dd83e7c60524aead661fc696d1c5da8c` | Squash merge PR #5 ke `main` | CI PR #161 dan post-merge #162 sukses |


| 2026-12-04 | Tahap 5/8 — English service content | `66a2bfd79ad0bf124650eff7663552139ce12a04` | Mengisi halaman EN dengan terjemahan lengkap dan terminologi AMDAL/UKL-UPL/SPPL, DELH/DPLH, PERTEK, RINTEK, ANDALALIN, SLO; mempertahankan relasi terjemahan/CTA dan menghapus placeholder image | Commit langsung ke `main`; CI untuk commit ini menunggu |


---

## Addendum — Integrasi color-expert (4 Desember 2026)

Pekerjaan ini memperkuat metode pada sistem desain warna yang sudah disetujui, bukan membuka ulang keputusan palet. Rujukan kanonis tetap [docs/design/COLOR-SYSTEM.md](design/COLOR-SYSTEM.md); aturan integrasi dan tahapan penerapan ada di [docs/design/COLOR-EXPERT-INTEGRATION.md](design/COLOR-EXPERT-INTEGRATION.md).

- [x] Memeriksa sumber upstream, struktur skill, cara instalasi, lisensi, dan third-party notices.
- [x] Memasang `meodai/skill.color-expert` sebagai Git submodule di `.agents/skills/color-expert`.
- [x] Mem-pin upstream pada `5bf7c7704d56bccc6aeea38c36bcf449abe56a6c` agar versi skill deterministik.
- [x] Menambahkan panduan integrasi, checkout, atribusi, batas penggunaan, dan rencana penerapan.
- [x] Menetapkan bahwa palet Teal–Burgundy–Warm Cream dan HEX kanonis tetap mengikuti COLOR-SYSTEM.md.
- [x] Menjalankan audit statis seluruh stylesheet global dan source Astro komponen/layout/route; inventaris token, literal warna, utility Tailwind, serta pemetaan warna aktual dicatat di `docs/design/COLOR-AUDIT.md`.
- [x] Menghitung pasangan foreground/background dasar yang digunakan komponen dan mencatat kombinasi palet yang tidak aman untuk teks normal.
- [ ] Melanjutkan pemeriksaan kontras pada seluruh rendered state, gradient, focus/non-text indicator, viewport, dan browser.
- [ ] Menyusun ramp perseptual serta semantic-token mapping sebagai usulan untuk ditinjau.
- [ ] Menerapkan pemetaan token ke komponen setelah hasil audit disetujui.
- [ ] Menambahkan validasi otomatis dan melakukan QA visual lintas viewport.

**Batas bukti:** integrasi skill dan audit source statis telah di-commit. Audit browser/rendered UI, pengujian seluruh state, ramp baru, dan sign-off WCAG/APCA belum dilakukan. Pemeriksaan build/test aplikasi tidak dijalankan karena pekerjaan ini berupa audit source dan dokumentasi; tidak ada perubahan runtime.


## Addendum — Ramp OKLCH dan semantic tokens (4 Desember 2026)

Tahap 3/6 color-expert menghasilkan proposal dokumentasi tanpa mengubah runtime:

- [x] Menetapkan metode ramp berbasis OKLCH dengan anchor HEX resmi dipertahankan.
- [x] Menyusun enam ramp: Teal, Burgundy, Warm Cream, Deep Charcoal, Deep Sage, dan Terracotta.
- [x] Menyusun semantic-token graph: reference palette → ramp → semantic role → component.
- [x] Memetakan semantic roles ke token CSS yang sudah ada dan mencatat alias yang perlu ditinjau.
- [x] Mendokumentasikan batas gamut sRGB, aturan kontras, dan validasi lanjutan pada `docs/design/COLOR-RAMPS-OKLCH.md`.
- [ ] Review dan persetujuan pemilik proyek atas ramp turunan.
- [ ] Validasi independen hasil konversi, monotonicity, dan jarak perceptual antarsampel.
- [ ] Audit kontras seluruh stop ramp, semantic pair, gradient, serta rendered component states.
- [ ] Implementasi token ramp/semantic ke CSS setelah proposal disetujui.

**Batas bukti:** Tahap 3/6 selesai pada tingkat spesifikasi proposal. Tidak ada perubahan CSS/runtime, tidak ada klaim persetujuan visual, dan tidak ada klaim WCAG untuk seluruh ramp. Tahap 4/6 harus menyelesaikan pengukuran kontras sebelum pemetaan runtime.



## Addendum — Audit kontras dan state warna (4 Desember 2026)

Tahap 4/6 color-expert menyelesaikan pengukuran statis dan inventaris state:

- [x] Hitung kontras 66 stop dari enam ramp terhadap Deep Charcoal dan Pure White (132 pasangan).
- [x] Audit semantic pairs dari palet kanonis: teks, CTA, link, status, border, focus.
- [x] Petakan zona ramp yang memenuhi 4.5:1 untuk foreground Deep Charcoal/Pure White.
- [x] Audit selector hover, focus-visible, focus-within, dan aria-current.
- [x] Catat state yang belum memiliki styling eksplisit: pressed, disabled, visited, invalid, prefers-contrast, forced-colors.
- [x] Audit statis border, alpha footer, gradient hero, dan shadow.
- [ ] Validasi kontras dengan alat independen kedua.
- [ ] Browser screenshot/pixel sampling pada desktop, tablet, dan mobile.
- [ ] Keyboard interaction, focus visibility, zoom, forced-colors, dan prefers-contrast QA.
- [ ] Tambahkan automated contrast regression tests dan lakukan manual WCAG 2.2 AA review.

Laporan: [COLOR-CONTRAST-STATE-AUDIT.md](design/COLOR-CONTRAST-STATE-AUDIT.md).

**Batas bukti:** tahap 4/6 selesai pada tingkat perhitungan dan inspeksi source statis. Rendered/browser QA, automated accessibility tooling, dan manual review belum dilakukan; tidak ada klaim sign-off WCAG.



## Addendum — Pemetaan semantic tokens ke komponen (Tahap 5/6 color-expert, 4 Desember 2026)

- [x] Memetakan SiteLayout, header, MenuItem, footer, breadcrumb, dan skip link.
- [x] Memetakan seluruh block aktif: hero, service-list/ServiceCard, CTA/ButtonLink, rich-text, contact-panel.
- [x] Memetakan Page/Service templates, SectionHeading, dan Container.
- [x] Menambah semantic aliases untuk inverse surface, action primary/secondary, warm accent, inverse muted text.
- [x] Mengganti reference palette usages pada component selectors; HEX kanonis tetap.
- [x] Menghapus utility Tailwind `text-slate-400` dari footer.
- [x] Mengganti shadow RGB literals dengan `color-mix()` berbasis semantic token.
- [x] Menambah source regression test dan [peta komponen](design/COLOR-COMPONENT-TOKEN-MAP.md).
- [x] `npm test` lulus 63/63 pada GitHub Actions run [47247112580](https://github.com/pramateklingker/pramateklingker/actions/runs/47247112580).
- [x] Content validation lulus: 26 dokumen, 22 route, 0 issue. CTA service EN diperbaiki dari `pageId: 24` (kontak ID) ke `pageId: 25` (kontak EN).
- [x] `npm run check` lulus dengan 0 error; `npm run build` menghasilkan 22 halaman; `npm run smoke:routes` menemukan seluruh 22 baseline route.
- [x] Sembilan screenshot Chromium desktop/tablet/mobile diperiksa secara visual; artifact final tersedia pada [frontend-visual-qa](https://github.com/pramateklingker/pramateklingker/actions/runs/47247112580/artifacts/15793972575).
- [x] Pixel sampling representatif: hero gradient, CTA, tombol CTA, dan footer; temuan dicatat pada [COLOR-VISUAL-QA.md](design/COLOR-VISUAL-QA.md).
- [x] Temuan gutter ganda pada rich text service mobile diperbaiki; `.rich-text` tidak lagi menerapkan gutter kedua.
- [x] Browser QA Chromium 6/6: responsive reflow, skip-link keyboard focus, mobile menu Enter/Escape, CTA/service focus ring, prefers-contrast, dan forced-colors.
- [ ] Tindak lanjut di luar exit criteria tahap ini: zoom browser 200% aktual, cross-browser Firefox/WebKit, OS forced-colors, sampling menyeluruh, dan manual WCAG 2.2 AA.

**Batas bukti:** source mapping selesai dan seluruh quality gate otomatis lulus. Screenshot telah diinspeksi secara visual untuk layout dasar; keyboard/accessibility QA masih terbuka. Ramp OKLCH tetap proposal. Tahap 5/6 selesai pada tingkat pemetaan source, bukan sign-off aksesibilitas.


## Tahap 6/6 — Validasi otomatis dan QA visual (4 Desember 2026)

**Status: Selesai — exit criteria CI dan Chromium visual/browser QA terpenuhi. Extended accessibility assurance tetap menjadi tindak lanjut.**

- [x] Memperbaiki relasi CTA service EN agar menunjuk halaman kontak EN (ID 25), bukan halaman kontak ID (ID 24).
- [x] Menambahkan perhitungan kontras WCAG otomatis dari CSS semantic tokens, termasuk pasangan teks, tombol, focus ring, dan footer muted text hasil `color-mix()`.
- [x] Menambahkan state `:active`, `prefers-contrast: more`, dan `forced-colors: active` pada stylesheet.
- [x] GitHub Actions run [47248512540](https://github.com/pramateklingker/pramateklingker/actions/runs/47248512540) lulus: 63/63 unit test dan 6/6 browser QA.
- [x] Content validation: 26 dokumen, 22 route, 0 issue.
- [x] Astro check: 44 file diperiksa, 0 error.
- [x] Production build: 22 halaman berhasil dibuat.
- [x] Route smoke test: 22/22 baseline route ditemukan pada output build.
- [x] Menghasilkan dan memeriksa sembilan screenshot Chromium untuk homepage dan halaman layanan Indonesia/Inggris pada viewport desktop (1440×1000), tablet (768×1024), dan mobile (390×844).
- [x] Memperbaiki gutter ganda pada rich-text service page mobile dan mengambil ulang screenshot setelah perbaikan.
- [x] Melakukan pixel sampling representatif pada hero gradient, CTA heading, tombol CTA, dan footer; detail rasio ada pada [COLOR-VISUAL-QA.md](design/COLOR-VISUAL-QA.md).
- [x] Keyboard browser QA Chromium untuk skip link, mobile menu, CTA, dan service-card link; simulasi forced-colors/prefers-contrast juga lulus.
- [ ] Zoom browser 200% aktual, cross-browser Firefox/WebKit, OS forced-colors, dan sampling menyeluruh.
- [ ] Manual WCAG 2.2 AA review dan sign-off pemilik proyek.

Artifact screenshot final: [frontend-visual-qa — GitHub Actions](https://github.com/pramateklingker/pramateklingker/actions/runs/47248512540/artifacts/15796885043).

**Exit criteria Tahap 6/6 terpenuhi:** CI, responsive reflow, keyboard focus/navigation, prefers-contrast/forced-colors simulation, screenshot inspection, dan pixel sampling representatif lulus pada Chromium. Zoom aktual, cross-browser/OS, sampling komprehensif, dan manual WCAG 2.2 AA tetap dicatat sebagai extended assurance; tahap ini tidak menyatakan sertifikasi atau sign-off WCAG.
