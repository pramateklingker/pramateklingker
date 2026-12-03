# Audit Frontend — Pramatek

> **Tanggal audit:** 4 Desember 2026  
> **Repository:** pramateklingker/pramateklingker  
> **Branch:** main  
> **Baseline HEAD:** ebdf168338c9c9900987b6f3a6a49ef7f983a017  
> **Status:** Audit statis terdokumentasi; pemeriksaan runtime/browser masih terbuka.

## 1. Ringkasan eksekutif

Repository sudah memiliki fondasi prototipe Astro dan content model yang cukup luas, tetapi implementasi frontend yang benar-benar dapat dirender masih sangat terbatas. Pada baseline ini, direktori src/pages hanya berisi index.astro; belum ada layout global, komponen presentasi reusable, maupun route dinamis untuk dokumen halaman, layanan, artikel, dan kategori. Konten Markdown dan route manifest sudah tersedia, tetapi keberadaan data tersebut tidak otomatis menghasilkan halaman statis.

Homepage yang ada menampilkan header, hero, grid layanan, CTA, dan footer dengan CSS global. Ini merupakan prototipe awal, bukan sistem website lengkap yang telah menerapkan seluruh IA. Selain itu, ada ketidaksesuaian lockfile, skrip smoke route yang menunjuk file yang tidak ditemukan, aset visual masih berupa placeholder, metadata situs masih memakai localhost, serta data kontak contoh yang harus diverifikasi sebelum tampil sebagai informasi perusahaan.

**Kesimpulan:** jangan memulai redesain seluruh halaman dengan menambahkan markup langsung ke homepage. Prioritas pertama adalah menyelesaikan fondasi routing/layout/content rendering yang sesuai PRD, memastikan sumber konten dan data kontak tervalidasi, serta menutup ketidaksesuaian tooling. Palet warna yang disepakati tetap dipertahankan; audit ini tidak membuka ulang keputusan warna.

## 2. Baseline repository dan stack

### 2.1 Git dan struktur

| Item | Hasil |
|---|---|
| Repository | pramateklingker/pramateklingker |
| Branch | main |
| HEAD saat audit | ebdf168338c9c9900987b6f3a6a49ef7f983a017 |
| Pesan commit HEAD | docs(frontend): add enhancement roadmap tracker |
| Branch protection | Tidak aktif pada saat pemeriksaan |
| Root utama | docs/, public/, scripts/, src/, tests/ |
| Lockfile | package-lock.json dan pnpm-lock.yaml sama-sama ada |
| Package manager field | Tidak ditemukan pada package.json |

Struktur penting yang diperiksa:
- src/pages/index.astro
- src/content.config.ts
- src/content/{homepage,menu,page,service,article,category}/
- src/lib/blocks/registry.ts
- src/lib/content/{load,routes,types}.ts
- src/lib/validation/
- src/lib/seo/metadata.ts
- src/lib/schema/jsonld.ts
- src/config/route-manifest.ts
- src/styles/global.css
- scripts/validate-content.ts
- tests/

Belum ada direktori src/components/ dan src/layouts/ pada struktur yang diperiksa.

### 2.2 Teknologi dan konfigurasi

| Area | Kondisi aktual |
|---|---|
| Framework | Astro ^5.18.2 |
| Styling | Tailwind CSS 4.3.5 melalui @tailwindcss/vite |
| TypeScript | ^6.0.3 |
| Validasi Astro | @astrojs/check ^0.9.12 |
| Konten/utility | marked ^18.4.0, yaml ^2.9.1 |
| Test runner | Node built-in test runner melalui tsx |
| Output | Static |
| Build format | Directory |
| Trailing slash | never |
| Site URL | http://localhost:4321 |

Konfigurasi Astro menggunakan @tailwindcss/vite sebagai plugin Vite. Tidak ditemukan konfigurasi Tailwind v3 terpisah; ini konsisten dengan pola konfigurasi Tailwind v4 yang dipakai proyek.

### 2.3 Temuan tooling dan dependency

**P0 — Dua lockfile aktif dan keduanya tidak sinkron dengan manifest.** package.json mencantumkan @tailwindcss/vite dan tailwindcss sebagai dependencies, tetapi root package entry di package-lock.json dan root importer pnpm-lock.yaml tidak mencantumkan keduanya. Ini berisiko membuat instalasi reproducible berbasis npm/pnpm gagal atau berbeda dari deklarasi package. Tidak ada field packageManager. Tetapkan satu package manager setelah memeriksa instruksi deployment, regenerasi lockfile yang dipilih, dan hapus lockfile yang tidak digunakan setelah keputusan disetujui.

**P1 — Skrip smoke:routes menunjuk scripts/smoke-routes.ts, tetapi file tersebut tidak ditemukan pada branch main.** Skrip tersebut belum dapat dianggap berfungsi.

Skrip yang dideklarasikan:
- npm run dev
- npm run build
- npm run preview
- npm run check
- npm test
- npm run validate
- npm run smoke:routes — target script tidak ditemukan

**Batas bukti:** isi package manifest dan lockfile telah diperiksa secara statis. Perintah install, test, check, validator, smoke route, dan build belum dijalankan dalam environment proyek pada sesi audit ini. Tidak ada klaim bahwa perintah tersebut lulus.

## 3. Audit route, halaman, dan information architecture

### 3.1 Implementasi route aktual

Direktori src/pages/ hanya memuat homepage index.astro berbahasa Indonesia. Tidak ditemukan file route lain atau dynamic route seperti [slug].astro, [...path].astro, maupun route di bawah direktori en/, services/, atau articles/.

### 3.2 Data konten yang tersedia

| Collection | Jumlah file | Cakupan yang terlihat |
|---|---:|---|
| homepage | 2 | ID dan EN |
| page | 6 | Profil, sertifikasi, kontak; ID dan EN |
| service | 14 | 7 layanan; ID dan EN |
| menu | 4 | Header/footer; ID dan EN |
| article | 4 | 2 artikel; ID dan EN |
| category | 4 | 2 kategori; ID dan EN |
| **Total** | **34** | Data konten tersedia sebagai Markdown |

Content collection dikonfigurasi melalui src/content.config.ts dan schema Zod di src/lib/validation/content-schemas.ts. Route resolver dan manifest mendefinisikan pola route untuk homepage, page, service, article, dan category. Namun, route resolver/manifest bukan pengganti file route Astro atau proses getStaticPaths().

### 3.3 Perbedaan antara IA dan implementasi

Dokumen IA dan src/config/route-manifest.ts memetakan 22 route baseline, termasuk homepage ID/EN, tiga halaman umum ID/EN, dan tujuh halaman layanan ID/EN. Pada filesystem Astro, hanya route homepage ID yang benar-benar tersedia. Dengan demikian sebagian besar konten belum memiliki route yang dapat dirender.

Homepage saat ini juga menulis navigasi secara langsung ke /, /about-us, /certificate, dan /contact-us; menu Markdown belum dipakai sebagai sumber navigasi pada halaman tersebut. Homepage memanggil data locale id saja sehingga konten homepage EN belum dirender melalui route.

**Dampak pengguna:** tautan menuju halaman profil, sertifikasi, kontak, dan layanan berpotensi menuju halaman yang tidak tersedia pada build statis. Versi EN belum mempunyai entry route aktual.

**Prioritas:** P0 — implementasikan route berdasarkan IA dan content model, bukan dengan menambah satu file hard-coded per halaman tanpa pemetaan sumber data.

## 4. Audit arsitektur UI dan homepage

### 4.1 Pemisahan tanggung jawab

- Homepage mengimpor stylesheet global dan mengambil data konten secara langsung.
- Struktur header, nav, hero, service card, CTA, dan footer ditulis di satu file src/pages/index.astro.
- Belum ada src/layouts/ untuk kerangka halaman bersama.
- Belum ada src/components/ untuk komponen presentasi reusable.
- src/lib/blocks/registry.ts telah mendefinisikan block schema/registry, tetapi homepage memiliki conditional renderer sendiri untuk hero, service-grid, dan cta.
- Block konten lain, misalnya rich-text dan contact-panel, belum dirender oleh homepage. Belum ada renderer generik yang dipakai lintas template.

Ini menciptakan risiko duplikasi dan perbedaan perilaku saat halaman lain mulai dibangun. Implementasi berikutnya harus mengikuti pemisahan content, route, layout, komponen, dan block renderer sesuai PRD.

### 4.2 Temuan homepage

- Hero hanya berupa bidang teal, judul, deskripsi, dan gambar logo placeholder; belum memiliki komposisi visual atau media hero yang kuat.
- Tujuh layanan ditampilkan sebagai kartu teks sederhana tanpa media/atribut pembeda yang memadai.
- Header menampilkan nama perusahaan sebagai teks, bukan aset logo terverifikasi.
- Navigasi hanya empat link dan belum memiliki menu layanan/dropdown, language switcher, atau pola mobile navigation khusus.
- Footer hanya berupa copyright.
- Link/CTA dirender dari beberapa sumber: nav hard-coded, service links dari slug, CTA page ID lookup. Perlu satu strategi route helper yang konsisten.
- Homepage menampilkan judul dan deskripsi SEO dasar, tetapi belum terlihat canonical, hreflang, Open Graph, metadata social, atau integrasi JSON-LD pada head.

### 4.3 CSS dan design tokens

src/styles/global.css memuat import Tailwind v4, token palet, reset dasar, aturan global, dan seluruh styling homepage. File ini sudah memiliki beberapa dasar yang baik: semantic color tokens, focus-visible, skip-link, responsive breakpoint untuk header, serta reduced-motion media query.

Namun stylesheet masih mencampur design tokens, global primitives, dan style spesifik homepage dalam satu file. Belum ada sistem komponen atau layer styling yang memisahkan global foundation dari pola per halaman. Token warna sudah diterapkan; keputusan palet Teal/Burgundy/Warm Cream tetap menjadi baseline kanonis.

## 5. Audit aset dan media

### 5.1 Aset yang ada di repository

Direktori public/images/ hanya berisi empat file:
- placeholder-article.svg
- placeholder-logo.svg
- placeholder-profile.svg
- placeholder-service.svg

Keempat path tersebut memiliki blob SHA yang sama pada listing repository, sehingga kontennya identik pada baseline yang diperiksa. Nama file berbeda tidak berarti ilustrasi yang berbeda.

Belum ditemukan aset logo final, foto perusahaan/laboratorium, hero layanan, gambar sertifikasi, favicon, font lokal, atau icon set pada direktori aset proyek.

### 5.2 Aset referensi eksternal

Dokumen docs/04-inventaris-aset.md telah mencatat URL logo, banner, tiga slide homepage per bahasa, tujuh hero layanan, serta aset sertifikasi. Aset tersebut merupakan referensi hasil riset publik, bukan bukti hak penggunaan atau bahwa file telah disalin ke repository.

Status yang harus dipertahankan:
- URL sumber: tercatat pada inventaris.
- File lokal: belum tersedia pada baseline selain placeholder.
- Dimensi/byte/rasio/crop responsif: belum terukur.
- Hak penggunaan dan persetujuan pemilik: belum diverifikasi.
- Font dan favicon: belum teridentifikasi.

**Prioritas:** P0 untuk mencegah placeholder diperlakukan sebagai aset final; P1 untuk pipeline media dan optimasi setelah hak pakai serta file sumber dikonfirmasi.

## 6. UX, responsivitas, dan aksesibilitas awal

### 6.1 Praktik baik yang sudah tampak pada kode

- Dokumen memakai doctype, meta viewport, dan atribut bahasa id.
- Ada skip link menuju #main.
- Elemen landmark header, nav, main, section, article, dan footer telah digunakan.
- Focus indicator global memakai :focus-visible.
- Ada penanganan prefers-reduced-motion: reduce.
- Grid layanan menggunakan auto-fit/minmax; ukuran heading dan padding menggunakan clamp().
- Gambar diberi alt dari data konten.

### 6.2 Gap dan risiko yang teridentifikasi dari kode

- Tidak ada kontrol menu mobile karena menu hanya wrap menjadi beberapa baris pada breakpoint kecil.
- Belum ada state navigasi aktif dinamis lintas route; homepage menulis aria-current="page" secara statis.
- Kontras aktual kombinasi teks/latar belum dihitung terhadap seluruh token dan state.
- Tidak ada bukti uji keyboard end-to-end atau screen reader.
- Gambar belum memakai komponen Astro Image/Picture; belum ada dimensi eksplisit, srcset, atau strategi loading yang ditetapkan.
- Tidak ada bukti pemeriksaan viewport desktop/tablet/mobile melalui browser.

**Batas audit:** ini adalah inspeksi source code. Tidak ada klaim WCAG conformance atau hasil pengujian perangkat/browser.

## 7. SEO, metadata, dan struktur dokumen

Pada homepage terdapat title, meta description, charset, dan viewport. Namun:
- site di konfigurasi Astro masih http://localhost:4321, bukan domain canonical publik.
- Tidak ditemukan bukti integrasi canonical URL dan hreflang ID–EN pada halaman.
- Tidak ditemukan Open Graph/Twitter metadata pada homepage.
- Modul SEO dan JSON-LD tersedia, tetapi belum tampak digunakan oleh homepage.
- Heading utama homepage berupa satu h1; heading section dan kartu memakai h2/h3. Struktur halaman lain belum dapat diperiksa karena route belum ada.
- Sitemap, robots, dan canonical build output belum diverifikasi.

**Prioritas:** P1 — tetapkan domain canonical dari keputusan proyek, lalu integrasikan helper SEO per route/locale dan verifikasi output build.

## 8. Konten contoh yang membutuhkan verifikasi pemilik

File konten prototipe memuat data yang tampak seperti informasi operasional nyata, tetapi belum ada bukti bahwa data tersebut telah disahkan. Contoh pada contact-us-id.md:
- Alamat: Jl. Dr. Setiabudi No. 123, Jakarta Selatan
- Telepon: +62 21 1234 5678
- Email: info@pramatek.co.id

Jangan tampilkan atau mempromosikan data ini sebagai kontak resmi sebelum dikonfirmasi pemilik. Teks contoh pada beberapa halaman layanan/profil juga masih generik dan perlu diganti hanya menggunakan konten yang telah diverifikasi serta sesuai Content Contract.

## 9. Test, validasi, dan bukti runtime

### 9.1 Otomasi yang tersedia di repository

Ditemukan tujuh file test:
- color-system.test.ts
- content-schemas.test.ts
- links.test.ts
- routes.test.ts
- seo.test.ts
- translations.test.ts
- validator.test.ts

Terdapat validator konten di scripts/validate-content.ts. Namun, skrip smoke route merujuk file yang tidak ditemukan.

### 9.2 Status eksekusi

| Pemeriksaan | Status audit |
|---|---|
| Source/config/manifest inspection | Diperiksa statis |
| npm test | Belum dijalankan |
| npm run check | Belum dijalankan |
| npm run validate | Belum dijalankan |
| npm run build | Belum dijalankan |
| npm run smoke:routes | Target script tidak ditemukan |
| Browser visual audit | Belum dilakukan |
| Responsive viewport audit | Belum dilakukan |
| Accessibility automated/manual | Belum dilakukan |
| Lighthouse/Core Web Vitals | Belum dilakukan |

Akses repository melalui GitHub memungkinkan pemeriksaan source dan metadata, tetapi sesi ini tidak menyediakan environment proyek lokal/browser untuk menjalankan perintah tersebut. Status ini adalah keterbatasan bukti, bukan hasil gagal dari test/build.

## 10. Daftar temuan dan prioritas

| ID | Prioritas | Temuan | Dampak | Acceptance criteria |
|---|---|---|---|---|
| FE-01 | P0 | Hanya route homepage yang benar-benar ada di src/pages | Mayoritas IA tidak dapat dirender | Semua route yang diwajibkan IA dihasilkan melalui routing Astro dan lolos smoke test |
| FE-02 | P0 | Data konten belum memiliki template/layout/renderer lintas halaman | Halaman akan duplikatif/tidak konsisten | Layout, komponen, dan block renderer dipisah; konten tetap bersumber dari Markdown |
| FE-03 | P0 | Aset lokal masih placeholder identik | Tampilan tidak merepresentasikan perusahaan | Aset final terverifikasi dan berizin tersedia; placeholder tidak tampil sebagai aset final |
| FE-04 | P0 | Data kontak contoh belum disahkan | Risiko informasi perusahaan salah | Alamat, telepon, email, dan kanal kontak disetujui pemilik sebelum publikasi |
| FE-05 | P0 | Lockfile npm tidak sinkron dengan package.json dan terdapat dua lockfile | Instalasi reproducible berisiko gagal/berbeda | Satu package manager diputuskan dan clean install berhasil |
| FE-06 | P1 | smoke:routes menunjuk file yang tidak ada | Route regression tidak dapat diuji lewat skrip itu | Skrip tersedia dan menguji seluruh route manifest |
| FE-07 | P1 | Navigasi hard-coded; konten menu belum digunakan | Navigasi mudah tidak sinkron dengan IA | Header/footer membaca menu content dan route helper tervalidasi |
| FE-08 | P1 | Konfigurasi site masih localhost | Canonical/absolute URL produksi salah | Domain canonical disetujui dan digunakan konsisten pada output |
| FE-09 | P1 | SEO multilingual/metadata belum terintegrasi pada homepage | Risiko indexing dan social sharing | Title, description, canonical, hreflang, OG, dan schema sesuai route/locale |
| FE-10 | P1 | Gambar tidak dioptimalkan dan belum ada media pipeline | Performa dan responsivitas media berisiko | Ukuran/format/responsive variants/loading diuji |
| FE-11 | P1 | Browser, responsive, keyboard, contrast, dan screen-reader belum diuji | Kualitas pengalaman belum terbukti | Audit viewport dan aksesibilitas menghasilkan bukti serta perbaikan |
| FE-12 | P2 | CSS global mencampur token, primitive, dan homepage | Pemeliharaan dan konsistensi sulit | Styling dipisah berdasarkan tanggung jawab tanpa duplikasi token |
| FE-13 | P2 | Belum ada font lokal dan favicon terverifikasi | Identitas visual belum matang | Font/favicon berizin dan fallback ditetapkan |
| FE-14 | P2 | Pengujian visual/performa otomatis belum ada | Regresi visual/performa sulit dideteksi | Tooling dipilih berdasarkan kebutuhan dan biaya pemeliharaan |\n| FE-15 | P0 | Scope collection proyek bertentangan dengan konfigurasi dan kontrak PRD | Model konten, route, dan template dapat salah scope | ADR disetujui; IA, arsitektur, schema, manifest, konten, dan test konsisten |\n| FE-16 | P1 | Belum ditemukan workflow CI pada repository | Tidak ada bukti otomatis untuk build/test pada commit | Workflow CI disetujui, berjalan pada push/PR, dan hasilnya tercatat |

## 11. Urutan tindak lanjut yang direkomendasikan

1. **P0 — Stabilkan toolchain:** putuskan npm atau pnpm; sinkronkan manifest/lockfile; verifikasi clean install, type check, test, validator, dan build.
2. **P0 — Implementasikan route sesuai IA:** homepage ID/EN, halaman umum, layanan, dan tipe konten lain hanya sejauh diwajibkan IA; gunakan dynamic routes dan manifest yang tervalidasi.
3. **P0 — Bangun layout dan renderer:** global layout, navigasi berbasis menu content, footer, block renderer, dan komponen reusable; jangan menyimpan konten substantif di komponen.
4. **P0 — Validasi konten dan aset:** tandai semua data contoh, terutama kontak; konfirmasi sumber, hak penggunaan, dan file aset sebelum tampil.
5. **P1 — Art direction dan design system:** pertahankan palet kanonis; tetapkan tipografi, grid, spacing, media treatment, dan token komponen.
6. **P1 — Redesain homepage dan template:** implementasikan setelah fondasi route/content/layout stabil.
7. **P1 — SEO, responsive, aksesibilitas, dan media:** integrasikan metadata multilingual, responsive images, keyboard behavior, contrast, dan reduced motion.
8. **P2 — Quality assurance:** jalankan test/build, browser matrix, accessibility checks, visual regression bila justified, dan performance baseline.

Urutan ini adalah rekomendasi dependensi teknis, bukan perubahan terhadap 8 tahap roadmap yang telah disetujui.

## 12. Keputusan dan pertanyaan yang perlu dikonfirmasi

| Topik | Status |
|---|---|
| Astro sebagai fondasi | Keputusan proyek yang sudah ada; pertahankan |
| Tailwind CSS v4 | Sudah terpasang; evaluasi pemakaian aktual, jangan migrasi tanpa alasan |
| Palet Teal/Burgundy/Warm Cream | Keputusan desain yang sudah disepakati; pertahankan |
| Package manager | Belum diputuskan; perlu satu sumber lockfile |
| Domain canonical untuk site | Belum ditetapkan di konfigurasi; konfirmasi berdasarkan domain resmi |
| Kontak publik dalam seed content | Perlu verifikasi pemilik |
| Hak penggunaan aset eksternal | Belum diverifikasi |
| Versi final font dan favicon | Belum diputuskan/tersedia |
| Browser visual baseline | Menunggu environment browser dan bukti screenshot |

## 13. Rekonsiliasi standar PRD dan arsitektur proyek

Pemeriksaan lanjutan terhadap PRD read-only menemukan ketidaksesuaian material pada cakupan collection:

- PRD mendefinisikan enam jenis konten inti: homepage, menu, page, article, service, dan category.
- Dokumen Technical Architecture proyek menyebut baseline empat collection (homepage, menu, page, service) dan menyatakan article/category tidak digunakan.
- src/content.config.ts mendaftarkan keenam collection dan repository berisi konten article/category.

Standar PRD menyediakan kontrak untuk enam jenis konten, tetapi tidak mewajibkan setiap proyek menggunakan seluruh jenis halaman. Keputusan subset tetap harus berasal dari IA dan kebutuhan proyek. Karena itu tidak boleh menghapus data atau collection, maupun menambahkan route publik artikel/kategori, sebelum konflik ini diselesaikan. Analisis opsi dan gate persetujuan dicatat pada [ADR-001 — Scope Collection Konten Astro](decisions/ADR-001-CONTENT-COLLECTION-SCOPE.md).

## 14. CI dan keterbatasan eksekusi

- Tidak ditemukan workflow GitHub Actions di direktori .github/workflows pada tree branch main yang diperiksa.
- Tidak ada workflow run bertipe push yang terkait dengan baseline audit sebelumnya.
- Percobaan mengambil checkout repository untuk menjalankan perintah lokal tidak berhasil karena environment sesi tidak dapat menyelesaikan host github.com. Karena itu npm install, test, check, validate, dan build tidak dapat dieksekusi di sini.
- Ketiadaan workflow dan hasil run bukan bukti bahwa kode gagal; statusnya belum diverifikasi. CI proyek perlu ditetapkan dan dijalankan pada environment yang memiliki akses repository serta registry package.

Pemeriksaan lockfile juga diperjelas: package.json mencantumkan @tailwindcss/vite dan tailwindcss, tetapi keduanya tidak tampak pada root importer/package entry **baik package-lock.json maupun pnpm-lock.yaml**. Dua lockfile hadir tanpa deklarasi package manager, sehingga belum ada dasar aman untuk memilih salah satunya secara sepihak.

## 15. Batasan audit dan status tahap

Audit ini memeriksa repository GitHub pada branch main, struktur direktori, konfigurasi, beberapa file implementasi dan data konten, dokumen IA, inventaris aset, test files, serta roadmap. Pemeriksaan ini **tidak** menjalankan dependency install, test, type check, validator, build, browser, Lighthouse, axe, atau screen reader.

Tahap 1/8 tetap **In progress**, bukan Approved. Output audit statis sudah tersedia, tetapi gate runtime dan browser belum terpenuhi. Untuk menutup tahap, diperlukan:
- keputusan package manager dan clean install;
- eksekusi test, check, validator, build, serta perbaikan smoke route;
- pemeriksaan browser desktop/tablet/mobile pada route yang sudah tersedia;
- pemeriksaan aset dan data kontak yang memerlukan konfirmasi pemilik;
- bukti hasil dan review acceptance criteria.

## 16. Referensi repository

- [AGENTS.md](../AGENTS.md)
- [Frontend Roadmap](FRONTEND-ROADMAP.md)
- [Information Architecture](architecture/INFORMATION-ARCHITECTURE.md)
- [Route Manifest](../src/config/route-manifest.ts)
- [Content Collections](../src/content.config.ts)
- [Homepage](../src/pages/index.astro)
- [Global Styles](../src/styles/global.css)
- [Asset Inventory](04-inventaris-aset.md)
- [Site Map](01-peta-situs.md)
- [Canonical Color System](design/COLOR-SYSTEM.md)\n- [ADR-001 — Scope Collection Konten Astro](decisions/ADR-001-CONTENT-COLLECTION-SCOPE.md)
- [Astro PRD (read-only)](https://github.com/skyforgged/prd-situs-astro)


## 17. Tindak lanjut setelah audit baseline

Bagian ini mempertahankan hasil audit awal sebagai snapshot, sekaligus mencatat tindakan korektif yang telah dikerjakan setelah temuan diterbitkan.

### 17.1 Perubahan yang sudah diterapkan

| Temuan awal | Tindakan korektif | Status |
|---|---|---|
| FE-05 — Dua lockfile dan lockfile tidak sinkron | npm ditetapkan sebagai package manager tunggal; package.json menetapkan npm@10.9.0; package-lock diregenerasi lewat CI; pnpm-lock.yaml dihapus; workflow memakai npm ci | Resolved |
| FE-06 — Target smoke:routes tidak ada | scripts/smoke-routes.ts dibuat dan memeriksa 22 baseline route pada output dist | Implemented; belum lulus karena route Astro selain homepage memang belum dibangun |
| FE-15 — Scope collection tidak selaras dengan IA | ADR-001 mengadopsi empat collection; konfigurasi Astro, ActiveContentKind, validator, route resolver, loader, dan tests diselaraskan | Resolved untuk scope baseline |
| FE-16 — Tidak ada CI | .github/workflows/frontend-quality.yml dibuat untuk npm ci, test, validate, Astro check, dan build | Implemented and passing |

### 17.2 Keputusan scope konten yang diterapkan

IA proyek secara eksplisit tidak memasukkan blog/artikel/kategori pada baseline. Implementasi kini hanya mendaftarkan empat collection aktif: homepage, menu, page, service. Schema Article dan Category tetap dipertahankan sebagai ekspor kontrak PRD, tetapi tidak menjadi collection aktif. Delapan seed article/category dipindahkan ke docs/archive/CONTENT-SEEDS-NON-PUBLIC.md dan tidak lagi berada di src/content aktif. ID 200–203 dan 300–303 dicatat sebagai reserved pada Content ID Registry.

### 17.3 Bukti quality gates

GitHub Actions run **47203397552** pada commit `dbfc589ae5d20846bf5a16efecb8520480710ef7` berstatus **success**.

| Pemeriksaan | Hasil |
|---|---|
| npm ci --no-audit --no-fund | Lulus |
| npm test | 34/34 test lulus |
| npm run validate | 26 dokumen, 22 document-backed routes, 0 issues |
| npm run check | Lulus |
| npm run build | Lulus |

Catatan: npm ci telah dijalankan setelah package-lock disinkronkan dan pnpm-lock dihapus. Hasil ini membuktikan instalasi bersih, test, validasi konten, pemeriksaan Astro/TypeScript, dan production build pada runner GitHub Actions.

### 17.4 Temuan yang masih terbuka

- FE-01: route manifest berisi 22 route yang dibutuhkan IA, tetapi file route Astro yang merendernya belum dibuat; build saat ini hanya membuktikan homepage yang ada dapat dibangun.
- FE-03: aset lokal masih placeholder; file final dan izin penggunaan belum dikonfirmasi.
- FE-04: data kontak contoh masih memerlukan pengesahan pemilik.
- FE-08: site URL masih localhost; domain canonical produksi belum ditetapkan.
- FE-09: SEO multilingual, canonical, hreflang, Open Graph, dan JSON-LD belum terintegrasi ke seluruh route.
- FE-10: pipeline optimasi gambar belum diterapkan.
- FE-11: audit browser, viewport, keyboard, screen reader, contrast, dan performa belum dilakukan.
- Smoke route 22 halaman belum dapat lulus sebelum dynamic routes/templates diimplementasikan. Jangan menurunkan expected route untuk membuat smoke test hijau; implementasikan route sesuai IA pada tahap fondasi/template.

Tahap 1/8 tetap In progress sampai audit visual/browser serta pemeriksaan aset dan data perusahaan memperoleh bukti yang memadai.
