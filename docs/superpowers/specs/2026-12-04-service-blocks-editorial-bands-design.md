# Design — Service Block Expansion & Editorial Bands

> **ID:** SPEC-BLOCK-EDITORIAL-001  
> **Tanggal:** 4 Desember 2026  
> **Status:** Draft untuk persetujuan pemilik proyek  
> **Ruang lingkup:** registry block, renderer, styling, migrasi halaman layanan, dokumentasi, dan tests.  
> **Acuan arsitektur:** [Service Block-Driven Content Architecture](../../architecture/SERVICE-BLOCK-DRIVEN-CONTENT-ARCHITECTURE.md), [Block & Schema Registry](../../architecture/BLOCK-AND-SCHEMA-REGISTRY.md), [Service Authoring Guide](../../architecture/SERVICE-AUTHORING-GUIDE.md)

## 1. Intent dan alasan

Halaman layanan Pramatek saat ini terasa seperti dinding teks. Dua halaman layanan yang benar-benar berisi (`konsultasi-perizinan-lingkungan` dan `environmental-consulting-licensing`) menyimpan seluruh isi dalam satu block `rich-text` berisi Markdown panjang. Dua belas halaman lainnya hanya berisi satu kalimat di dalam `rich-text`. Tidak ada ritme visual, tidak ada unit konten yang bisa dipindai, dan tidak ada variasi layout.

Perubahan ini bertujuan:

1. Menambah block yang memang dibutuhkan isi layanan: `content-section`, `faq`, dan `howto`.
2. Memperbaiki tampilan seluruh block yang sudah ada (`hero`, `service-list`, `cta`, `rich-text`, `contact-panel`) serta header halaman Page/Service.
3. Memecah dua halaman layanan substantif menjadi unit konten terstruktur tanpa mengubah fakta, klaim, atau copy.
4. Memberi dua belas halaman stub tampilan baru yang layak, tanpa mengarang isi baru.
5. Menjaga kontrak konten, validasi, aksesibilitas, dan quality gate repo tetap utuh.

Arah visual yang dipilih pemilik proyek: **Editorial Bands** — section bergantian permukaan warna hangat, tipografi editorial, item bernomor, kartu halus, FAQ accordion, how-to timeline, dan CTA deep sage. Ini memperbaiki masalah utama (dinding teks dan ritme monoton) tanpa mengganti identitas warna Pramatek.

## 2. Goals

- Registry memiliki 8 block aktif: `hero`, `service-list`, `cta`, `rich-text`, `contact-panel`, `content-section`, `faq`, `howto`.
- Setiap block punya schema Zod strict, renderer eksplisit, dan tests.
- Halaman layanan ID/EN memakai band full-width dengan surface semantic, bukan satu kolom Markdown.
- Dua halaman substantif dimigrasikan ke `content-section`/`howto`/`faq` dengan copy yang dipertahankan.
- Dua belas halaman stub tetap memakai `rich-text`, tetapi tampil sebagai halaman yang rapi, bukan teks telanjang.
- Header Page/Service memakai bahasa visual editorial yang sama dengan block.
- FAQ dapat dioperasikan dengan keyboard tanpa JavaScript.
- Seluruh quality gate repo lulus: `npm test`, `npm run validate`, `npm run check`, `npm run build`, dan smoke route.

## 3. Non-goals

- Tidak menambah fakta, angka, sertifikasi, testimoni, klaim kemampuan, atau copy layanan baru.
- Tidak menambah gambar atau aset visual baru. Placeholder yang ada tidak dipromosikan menjadi media final.
- Tidak menambah block `link-grid`, `listing`, `upcoming-schedules`, atau `contact` dari katalog TNV/PRD. Belum ada kebutuhan konten yang terbukti.
- Tidak mengubah format ID block dari integer positif ke kebab-case.
- Tidak menambahkan block-level Schema.org (`FAQPage`, `HowTo`, `ItemList`) pada fase ini. Field `schema` tetap tidak diaktifkan untuk block baru sampai mapping JSON-LD dan visible-content parity diuji.
- Tidak menambahkan TOC, anchor deep-link berbasis slug, search, atau CMS.
- Tidak menambahkan audit HTML output terpisah pada fase ini. Verifikasi heading dan struktur dilakukan lewat tests komponen dan browser QA.
- Tidak memigrasikan halaman Page (`about-us`, `certificate`, `contact-us`) ke `content-section`. Page tetap memakai `rich-text` dan mendapat styling baru.

## 4. Anti-goals

- Menyalin seluruh model TNV (9 block + `listing`) tanpa kebutuhan konten.
- Menaruh copy layanan di layout/route/komponen.
- Menggunakan hex atau class warna bebas di frontmatter.
- Membuat komponen baru hanya untuk variasi visual; variasi harus berupa field data.
- Memecah konten dengan mengubah kalimat, menambah klaim, atau menghilangkan paragraf.
- Mengklaim halaman stub sudah kaya padahal isinya masih satu kalimat.

## 5. State saat ini (ringkas)

| Aspek | Kondisi |
|---|---|
| Block registry | 5 block: `hero`, `service-list`, `cta`, `rich-text`, `contact-panel` |
| Renderer | Satu file `BlockRenderer.astro`, cabang markup hardcoded |
| Variasi visual | Tidak ada field `layout`/`surface`/`variant` |
| Halaman layanan substantif | 1 `rich-text` + 1 `cta` |
| Halaman layanan stub | 1 `rich-text` satu kalimat |
| Header Page/Service | Markup route, class `page-template__header` / `service-page__header` |
| CSS | Token warna semantic sudah ada; block belum punya sistem surface/band |
| Validasi | Zod strict, ID block unik, referensi CTA/service-list, tests registry |
| Guardrail test | `tests/blocks.test.ts`, `tests/color-system.test.ts`, `tests/route-template-regressions.test.ts` |

Temuan teknis yang memengaruhi desain:

- `.service-page` dan `.page-template` membatasi lebar halaman, sementara `.content-section` juga membatasi lebar sendiri. Ini menyebabkan gutter ganda dan mencegah band full-width.
- `BlockRenderer` belum memvalidasi keberadaan heading per section; `aria-labelledby` hanya dipakai pada beberapa block.
- `tests/color-system.test.ts` memeriksa class dan pasangan kontras. Perubahan CSS harus memperbarui test secara sadar, bukan melemahkan pemeriksaan.
- `tests/route-template-regressions.test.ts` memeriksa intro Page/Service dan breadcrumb. Markup route yang ada dipertahankan agar kontrak ini tidak rusak.

## 6. Approaches yang dipertimbangkan

### 6.1 Pendekatan implementasi

| Pendekatan | Isi | Trade-off | Keputusan |
|---|---|---|---|
| A. Restyle saja | Perbaiki CSS block lama, tanpa block baru, tanpa migrasi konten | Cepat, tetapi halaman substantif tetap dinding teks | Ditolak |
| B. Perluas block + restyle + migrasi terukur (**dipilih**) | Tambah `content-section`/`faq`/`howto`, restyle semua block, migrasi 2 halaman substantif, stub tetap | Perubahan material tetapi sesuai arah arsitektur yang sudah disetujui; risiko copy terkendali | **Dipilih** |
| C. Kloning penuh TNV | 9 block + `listing` + `link-grid` + surface palette TNV | Overkill; memaksa block tanpa kebutuhan konten; risiko meniru bug TNV | Ditolak |

### 6.2 Arah visual

| Pendekatan | Isi | Trade-off | Keputusan |
|---|---|---|---|
| A. Editorial Bands (**dipilih**) | Band surface bergantian, hero editorial, item bernomor, kartu halus, FAQ accordion, how-to timeline, CTA deep sage | Seimbang antara hangat, profesional, dan mudah dipindai | **Dipilih pemilik proyek** |
| B. Quiet Editorial | Hampir seluruhnya cream/putih, pemisah tipis, tanpa bidang warna | Tenang, tetapi halaman panjang terasa datar | Ditolak |
| C. Bold Technical | Bidang gelap, kontras tinggi, bento besar | Dramatis, tetapi melawan karakter hangat brand | Ditolak |

## 7. Keputusan desain

### 7.1 Registry block baru

Discriminator tetap `component`. Semua block tetap memakai `id` integer positif, unik di dalam dokumen, dan schema strict (properti tak dikenal ditolak).

#### `content-section`

Block inti halaman panjang. Satu block = satu topik/pertanyaan.

```yaml
- id: 2
  component: content-section
  layout: numbered-grid        # opsional
  surface: surface             # opsional
  eyebrow: Dokumen lingkungan  # opsional
  title: Dokumen lingkungan yang dapat dikonsultasikan   # wajib, H2
  description: |               # opsional, paragraf dipisah baris kosong
    Pemenuhan kewajiban lingkungan perlu dimulai dengan memahami...
  items:                       # opsional, minimal 1 jika ada
    - title: AMDAL
      description: Analisis Mengenai Dampak Lingkungan...
  note: |                      # opsional, paragraf setelah items
    Jenis dokumen di atas merupakan instrumen yang berbeda...
```

Aturan schema:

- `layout`: `numbered-grid` | `editorial` | `bento` | `highlight` | `feature-list` | `comparison`. Default renderer: `numbered-grid` jika ada `items`, `editorial` jika hanya `description`.
- `surface`: salah satu nilai enum surface (lihat 7.2). Opsional.
- `eyebrow`, `title`, `description`, `note`: string non-kosong setelah trim.
- `items[]`: `{ title, description? }`. `title` wajib; `description` opsional.
- Minimal salah satu dari `description` atau `items` harus ada.
- `layout: comparison` memerlukan minimal 2 item. Renderer merender **semua** item (tidak memotong seperti bug TNV).
- `description` dan `note` boleh berisi beberapa paragraf yang dipisahkan baris kosong. Renderer memecahnya menjadi `<p>`.

Semua field teks pada `content-section`, `faq`, dan `howto` adalah **plain text**, bukan Markdown. Penanda format dari konten lama (mis. `**` atau `###`) tidak dirender; teks terlihat dipertahankan dan hanya penandanya yang dihapus. `rich-text` tetap merender Markdown karena dipakai untuk Page dan 12 service stub.

#### `faq`

```yaml
- id: 7
  component: faq
  surface: soft
  title: Pertanyaan yang sering diajukan   # opsional
  description: |                           # opsional
  items:
    - question: Apakah setiap perusahaan wajib memiliki AMDAL?
      answer: |
        Tidak. Kewajiban AMDAL, UKL-UPL, atau SPPL ditentukan...
```

Aturan schema:

- `items[]`: `{ question, answer }`, minimal 1, keduanya wajib.
- `title` opsional; jika tidak diisi, renderer memakai heading terlokalisasi: `Pertanyaan yang Sering Diajukan` / `Frequently Asked Questions`.
- `answer` boleh multi-paragraf dengan pemisah baris kosong.
- `schema` belum diaktifkan untuk FAQ pada fase ini.

#### `howto`

```yaml
- id: 5
  component: howto
  layout: timeline             # opsional
  surface: canvas
  title: Bagaimana proses konsultasi dimulai?   # wajib, H2
  description: |               # opsional
  steps:
    - title: Penyampaian informasi awal
      description: Perusahaan menjelaskan jenis kegiatan, lokasi...
  note: |                      # opsional, setelah langkah
    Tahapan aktual dapat berbeda menurut jenis kegiatan...
```

Aturan schema:

- `layout`: `steps` | `timeline` | `compact`. Default renderer: `steps`.
- `steps[]`: `{ title, description, image? }`, minimal 2.
- `title` wajib; `description` dan `note` opsional.
- `image` hanya boleh dipakai jika aset sudah diverifikasi; tidak ada aset baru pada fase ini.
- `schema` belum diaktifkan untuk HowTo pada fase ini.

#### Perubahan pada block lama

| Block | Perubahan |
|---|---|
| `hero` | Tetap. Tidak menerima `surface`; tampilannya adalah hero halaman. |
| `service-list` | Tambah `surface?`. Default `canvas`. |
| `cta` | Tambah `variant?: 'primary' \| 'secondary' \| 'ghost'` (default `primary`). |
| `rich-text` | Tambah `surface?`. Default `surface`. Tetap dipakai untuk Page dan 12 service stub. |
| `contact-panel` | Tambah `surface?`. Default `canvas`. |

`BLOCK_NAMES` menjadi:

```ts
['hero', 'service-list', 'cta', 'rich-text', 'contact-panel', 'content-section', 'faq', 'howto']
```

`blockRegistry` tetap menjadi satu sumber: schema, `allowedSchemaTypes` (tetap `[]` untuk block baru), dan nama renderer.

### 7.2 Sistem surface semantic

Nama surface menggambarkan peran, bukan warna mentah. Ini menghindari nama seperti `blue` yang sebenarnya dirender teal. Enam nilai:

| Surface | Peran | Background | Teks | Heading / aksen |
|---|---|---|---|---|
| `canvas` | Latar hangat utama | `--color-bg-canvas` | `--color-text-primary` | `--color-brand-character` |
| `surface` | Kartu/panel bersih | `--color-bg-surface` | `--color-text-primary` | `--color-brand-character` |
| `soft` | Aksen lembut | `color-mix(in srgb, var(--color-brand-primary) 14%, var(--color-bg-surface))` | `--color-text-primary` | `--color-brand-primary-strong` |
| `brand` | Band brand | `--color-brand-primary` | `--color-text-primary` | `--color-text-primary` |
| `deep` | Band kontras | `--color-brand-primary-strong` | `--color-text-inverse` | `--color-text-inverse` |
| `accent` | Aksen hangat | `color-mix(in srgb, var(--color-soft-coral) 22%, var(--color-bg-surface))` | `--color-text-primary` | `--color-brand-character` |

Implementasi CSS:

```css
.block-section {
  --block-bg: var(--color-bg-surface);
  --block-fg: var(--color-text-primary);
  --block-heading: var(--color-brand-character);
  --block-muted: var(--color-text-secondary);
  --block-border: var(--color-border-default);
  background: var(--block-bg);
  color: var(--block-fg);
}
.block-section--canvas { --block-bg: var(--color-bg-canvas); }
.block-section--soft   { --block-bg: color-mix(...); --block-heading: var(--color-brand-primary-strong); }
.block-section--brand  { --block-bg: var(--color-brand-primary); --block-heading: var(--color-text-primary); }
.block-section--deep   { --block-bg: var(--color-brand-primary-strong); --block-fg: var(--color-text-inverse); --block-heading: var(--color-text-inverse); --block-muted: var(--color-text-inverse-muted); }
.block-section--accent { --block-bg: color-mix(...); }
```

Semua komponen block memakai variabel `--block-*`, bukan warna langsung. Ini menjaga kontras dan memungkinkan surface baru tanpa mengubah tiap komponen.

Aturan kontras: pasangan teks/background setiap surface harus memenuhi WCAG AA (4.5:1 untuk teks normal). `tests/color-system.test.ts` diperluas untuk pasangan surface baru. `brand` memakai teks gelap karena `--color-text-primary` di atas `--color-brand-primary` sudah diuji 4.5:1. `deep` memakai teks inverse.

Surface **tidak dirotasi otomatis** berdasarkan urutan block. Setiap komponen memiliki default yang masuk akal, dan halaman yang dimigrasikan menulis `surface` eksplisit agar ritme band terkontrol oleh editor. Renderer tidak memakai `index` untuk menghasilkan pola bergantian.

### 7.3 Layout dan anatomi tiap block

Semua block dirender sebagai bagian full-width. Inner content memakai `Container` (`wide` untuk grid, `reading` untuk teks). Page/Service tidak lagi membungkus block dalam container berlebar tetap.

#### `hero`

- Tetap dua kolom: copy kiri, komposisi geometris kanan.
- Eyebrow berbentuk label garis tipis, bukan pill penuh.
- H1 display besar, maksimal ~12ch, letter-spacing negatif.
- `hero` adalah satu-satunya block yang boleh menghasilkan H1, dan hanya dipakai di homepage yang tidak memiliki route header. Page/Service tetap memakai H1 di route header; block di bawahnya hanya H2/H3.
- Deskripsi lead maksimal 40rem.
- Komposisi kanan memakai panel teal, orbit, dan aksen burgundy; gambar hanya dirender jika ada dan sudah final.
- Di mobile: satu kolom, visual di bawah copy.

#### `service-list`

- Band `canvas` atau `surface`.
- Heading kiri (bukan center) dengan eyebrow opsional.
- Grid kartu responsif: 1 kolom mobile, 2 kolom tablet, 3–4 kolom desktop.
- Kartu memakai border tipis, aksen atas, nomor urut kecil, H3, deskripsi, dan tautan dengan panah.
- Hover/focus: naik 3px, shadow, border burgundy. Reduced motion menonaktifkan transform.

#### `content-section`

Semua layout memakai H2 dari `title`, eyebrow opsional, dan container yang sesuai.

| Layout | Anatomi | Container |
|---|---|---|
| `numbered-grid` | H2 + deskripsi, lalu grid 2 kolom; setiap item punya nomor besar `01`, H3, deskripsi, garis atas | wide |
| `editorial` | H2 besar, deskripsi lead, lalu baris item bernomor besar di kiri dan teks di kanan; tanpa item = prose | reading |
| `bento` | Grid 3 kolom; item pertama span 2 kolom/2 baris; kartu dengan tint surface dan border | wide |
| `highlight` | Klaim utama besar, garis aksen kiri, deskripsi; item sebagai daftar ringkas | reading |
| `feature-list` | H2 + deskripsi, lalu daftar 2 kolom dengan penanda garis/dash, tanpa nomor | reading |
| `comparison` | Grid 2 kolom (atau auto-fit); setiap item satu panel dengan H3 + deskripsi; semua item dirender | wide |

`note` dirender setelah item sebagai paragraf kecil dengan border atas.

#### `faq`

- H2 (custom atau default terlokalisasi).
- Setiap item adalah `<details>` dengan `<summary>` berisi `<h3>` pertanyaan.
- Indikator plus/minus dibuat dengan CSS (`::after`), bukan karakter gambar.
- Jawaban mendukung multi-paragraf.
- Border atas antar-item; item terakhir border bawah.
- Keyboard: `<details>`/`<summary>` native, fokus terlihat, tidak butuh JavaScript.
- Surface default `soft`.

#### `howto`

- H2 + deskripsi.
- `steps`: `<ol>` dengan nomor lingkaran, H3, deskripsi.
- `timeline`: `<ol>` dengan garis vertikal dan titik; nomor di titik.
- `compact`: `<ol>` rapat dengan nomor inline dan tipografi lebih kecil.
- `note` setelah langkah.
- Surface default `surface`.

#### `cta`

CTA dirender sebagai `<section class="block-section block-section--deep cta-section">` full-width. Class `cta-section` dipertahankan untuk kontrak CSS/test, tetapi tampilan contained rounded lama diganti band penuh. Inner content memakai `Container width="reading"`.

- `primary`: band `deep` (deep sage), teks inverse, tombol pastel yellow.
- `secondary`: band `brand` (teal), teks gelap, tombol outline/gelap.
- `ghost`: tanpa background band, border atas/bawah, heading dan tautan teks dengan panah.
- Semua varian memakai `ButtonLink` dan aturan fokus yang sudah ada.
- Default tetap `primary`. Homepage CTA yang ada otomatis mengikuti varian `primary`; copy tidak berubah, hanya presentasinya yang berubah menjadi band full-width.

#### `rich-text`

- Band surface dengan container reading.
- Tipografi long-form: H2/H3 dengan ukuran dan jarak konsisten, paragraf maksimal ~68ch, list dengan jarak, blockquote dengan border kiri, tabel responsif, `code` dengan latar subtle.
- Paragraf pertama boleh tampil sebagai lead (ukuran lebih besar) hanya jika block tidak berada di halaman yang sudah punya intro.
- Untuk 12 stub, tampilan tetap rapi meskipun isinya satu kalimat: tidak ada elemen dekoratif palsu, tidak ada CTA karangan.

#### `contact-panel`

- Band `canvas` atau `surface`.
- Grid kartu kontak dengan label, nilai, dan tautan.
- Border tipis, radius card, fokus jelas.

#### Header Page/Service

Markup route tetap dipertahankan (agar `route-template-regressions` tidak rusak), tetapi class-nya di-restyle:

- `page-template__header` / `service-page__header` menjadi editorial header: eyebrow kecil, H1 display, intro lead, garis bawah tipis, dan aksen warna.
- Header memakai container reading dan tidak membungkus block.
- `service-page__eyebrow` tetap ada.
- `page-template` dan `service-page` menjadi full-width; padding vertikal dipindahkan ke header dan block.

### 7.4 Arsitektur renderer

`BlockRenderer.astro` dipecah menjadi komponen per block:

```
src/components/blocks/
  BlockRenderer.astro        # parse + dispatch
  HeroBlock.astro
  ServiceListBlock.astro
  CtaBlock.astro
  RichTextBlock.astro
  ContactPanelBlock.astro
  ContentSectionBlock.astro
  FaqBlock.astro
  HowtoBlock.astro
```

`BlockRenderer.astro`:

- Mengimpor `blockSchema`, mem-parse setiap block.
- Memetakan `component` ke komponen melalui `Record<BlockName, AstroComponentFactory>`.
- Meneruskan `block`, `services`, `pages`, dan `locale`. Tidak ada `index` untuk rotasi surface; default surface ditentukan per komponen.
- Tidak memiliki fallback silent. Nama yang tidak terdaftar sudah ditolak Zod.

Setiap komponen block:

- Menerima props bertipe dari registry (turunan `Extract` atau tipe eksplisit).
- Merender `<section class="block-section block-section--{surface}" aria-labelledby={headingId}>`.
- Menentukan heading ID dari `block-${block.id}-title`.
- Tidak membaca dokumen lain kecuali melalui props `services`/`pages` untuk referensi ID.
- Tidak menanam copy.

`SectionHeading.astro` ditambah prop `align?: 'left' | 'center'` (default `center` agar pemakaian lama tetap). Block editorial memakai `left`.

`ButtonLink.astro` ditambah varian `ghost` dan dukungan tampilan pada surface gelap. Varian lama tetap.

### 7.5 Migrasi konten

#### Dua halaman substantif

`konsultasi-perizinan-lingkungan-id.md` dan `environmental-consulting-licensing-en.md` dipecah menjadi:

| Urutan | Block | Layout | Surface | Isi |
|---|---|---|---|---|
| 1 | `content-section` | `editorial` | `canvas` | "Mulai dari kebutuhan dan karakteristik kegiatan" (2 paragraf di `description`) |
| 2 | `content-section` | `bento` | `surface` | "Dokumen lingkungan yang dapat dikonsultasikan" (4 item: AMDAL, UKL-UPL, SPPL, DELH/DPLH) |
| 3 | `content-section` | `feature-list` | `soft` | "Persetujuan teknis dan dokumen pendukung" (7 item) + `note` |
| 4 | `howto` | `timeline` | `canvas` | "Bagaimana proses konsultasi dimulai?" (5 langkah) + `note` |
| 5 | `content-section` | `feature-list` | `surface` | "Informasi awal yang sebaiknya disiapkan" (8 item) + `note` |
| 6 | `faq` | — | `soft` | 5 pertanyaan dengan `title` eksplisit |
| 7 | `content-section` | `highlight` | `canvas` | "Diskusikan kebutuhan kegiatan Anda" |
| 8 | `cta` | — | `deep` (`primary`) | Block CTA yang sudah ada, dipertahankan |

Aturan migrasi copy:

- Teks terlihat dipertahankan. Penanda Markdown dilepas; tidak ada kata yang ditambah atau dihapus.
- `**RKL-RPL Rinci** — rincian...` menjadi `title: RKL-RPL Rinci`, `description: rincian...`.
- Judul yang mengandung em dash dan parenthetical, seperti `AMDAL — Environmental Impact Assessment`, tetap utuh sebagai `title`. Em dash dan tanda kurung adalah bagian judul, bukan pemisah title/description.
- Paragraf yang digabung dalam `description` dipisah dengan baris kosong dan dirender kembali sebagai paragraf terpisah.
- `intro` frontmatter dipertahankan sebagai lead di route header. Paragraf pertama `content-section` bukan duplikat persis; keduanya punya peran berbeda (lead halaman vs topik pertama). Jika review visual menemukan pengulangan yang mengganggu, penghapusan `intro` hanya dilakukan dengan persetujuan pemilik proyek karena itu perubahan copy/frontmatter.
- `faq.title` ditulis eksplisit di kedua halaman agar heading yang terlihat tetap sama dengan konten lama. Default lokal hanya untuk author baru.
- `surface` ditulis eksplisit agar band bergantian; default komponen tetap ada untuk author lain.
- `comparison` tidak dipakai di dua halaman ini karena tidak ada konten perbandingan, tetapi tetap diuji lewat schema dan component test.

Untuk versi EN, struktur, layout, surface, dan urutan sama; copy EN dipertahankan.

#### Dua belas halaman stub

Tetap memakai satu `rich-text` dengan kalimat yang ada. Tidak ada CTA atau section karangan. Mereka mendapat surface default, container reading, tipografi long-form, dan header baru. Ini adalah perbaikan visual, bukan klaim bahwa isinya sudah lengkap.

#### Halaman Page

`about-us`, `certificate`, `contact-us` (ID/EN) tetap `rich-text`, mendapat styling baru. Tidak ada migrasi konten pada fase ini.

#### Homepage

Tiga block yang ada (`hero`, `service-list`, `cta`) di-restyle. Tidak ada block baru dan tidak ada copy baru.

### 7.6 CSS dan token

- Pertahankan seluruh token warna kanonik dan semantic yang sudah ada.
- Tambahkan variabel lokal `--block-*` per surface (lihat 7.2). Jangan menambah hex baru.
- Pindahkan aturan block dari area `/* Homepage prototype */` ke bagian `/* Block system — Editorial Bands */` yang terorganisir.
- Nama class mengikuti pola yang ada: `.block-section`, `.block-section--{surface}`, `.block-inner`, `.block-heading`, `.block-eyebrow`, `.block-description`, `.block-note`.
- Komponen lama tetap memakai class publik yang sudah diuji: `.hero`, `.service-card`, `.cta-section`, `.rich-text`, `.contact-panel__list`, `.button-link`.
- Struktur dua lapis: `.block-section` menjadi wrapper full-width dan pemilik surface; class komponen (`.cta-section`, `.rich-text`, `.hero`) berada di lapisan yang sama atau di dalamnya. `.cta-section` tidak lagi menjadi contained rounded band, tetapi nama class dan kontrak test-nya tetap ada.
- Tambahkan media query:
  - `max-width: 64rem` untuk grid 3→2 kolom dan hero.
  - `max-width: 48rem` untuk semua grid→1 kolom, timeline tetap vertikal.
  - `max-width: 42rem` yang sudah ada dipertahankan.
- `prefers-reduced-motion`, `prefers-contrast: more`, dan `forced-colors: active` diperluas ke block baru.
- Fokus: `outline: 3px solid var(--color-focus-ring)` dengan offset; pada surface `deep`, fokus memakai `--color-text-inverse` atau `--color-action-on-inverse-bg` agar terlihat.
- Tidak memakai JavaScript untuk accordion atau animasi.

### 7.7 Aksesibilitas

- Tepat satu H1 per halaman. Homepage memakai H1 dari block `hero` karena tidak punya route header. Page/Service memakai H1 dari route header; block di bawahnya hanya H2/H3.
- Setiap `<section>` block memiliki `aria-labelledby` yang menunjuk heading di dalamnya.
- FAQ memakai `<details>`/`<summary>` native; pertanyaan adalah H3 di dalam summary.
- How-to memakai `<ol>`; setiap langkah H3.
- Item `content-section` memakai H3.
- Urutan heading tidak melompat: H1 → H2 block → H3 item.
- Semua tautan dan tombol memiliki label yang jelas; tidak ada `href="#"`.
- Kontras teks minimal 4.5:1; fokus minimal 3:1.
- Gambar dekoratif `aria-hidden="true"`; gambar informatif memakai alt dari frontmatter.
- `scroll-behavior: smooth` tetap, tetapi dimatikan pada `prefers-reduced-motion`.

### 7.8 Validasi dan tests

#### Registry

- `tests/blocks.test.ts` diperbarui:
  - `BLOCK_NAMES` berisi 8 nama.
  - Setiap nama punya schema dan renderer.
  - Schema baru menerima contoh valid dan menolak properti/enu tak dikenal.
  - `content-section` menolak block tanpa `description` dan tanpa `items`.
  - `content-section` `comparison` menolak item kurang dari 2.
  - `faq` menolak item tanpa `question`/`answer`.
  - `howto` menolak langkah kurang dari 2.
  - `cta` menolak variant di luar enum.
  - `surface` menolak nilai di luar enum.
- Test renderer tidak lagi mencari string `block.component === '...'` di satu file. Test membaca dispatcher dan memastikan setiap nama punya komponen; setiap komponen block memuat `aria-labelledby` dan class surface.

#### Content schemas

- `tests/content-schemas.test.ts` menambah contoh service dengan block baru dan memastikan schema aktif menerimanya.
- Test lama untuk `unknown block` tetap berlaku.

#### Color system

- `tests/color-system.test.ts`:
  - `renderedShell` menyertakan semua komponen block baru.
  - Assert class publik lama tetap ada.
  - Assert token `--block-*` dan surface class ada di CSS.
  - Tambah pasangan kontras untuk surface `soft`, `brand`, `deep`, `accent`.
  - Pertahankan pemeriksaan `prefers-reduced-motion`, `prefers-contrast`, `forced-colors`, dan `.rich-text`.

#### Content migration

- Test baru `tests/service-blocks.test.ts`:
  - Dua halaman substantif memakai `content-section`, `howto`, `faq`, dan `cta`.
  - Tidak ada `rich-text` pada dua halaman tersebut.
  - Dua belas stub tetap memakai `rich-text`.
  - Setiap dokumen service tetap memiliki `translationServiceId`/`relatedServiceIds` yang valid (sudah dicakup validator).
  - Jumlah item/step sesuai struktur yang disetujui (mis. 4 dokumen lingkungan, 5 langkah, 5 FAQ).
- Test ini memeriksa struktur, bukan copy. Copy diverifikasi manual saat review.

#### Route regression

- `tests/route-template-regressions.test.ts` tetap dipertahankan. Markup route tidak dihapus; hanya class/isi header yang di-restyle.

#### Manual QA

- Desktop ≥1280px, tablet 768–1024px, mobile 360–430px.
- FAQ dibuka/tutup dengan keyboard (Tab, Enter/Space).
- Navigasi urutan fokus terlihat.
- Tidak ada overflow horizontal.
- Kontras surface diperiksa dengan alat.
- Halaman ID/EN dibandingkan untuk memastikan struktur setara.

### 7.9 Dokumentasi yang diperbarui

- `docs/architecture/BLOCK-AND-SCHEMA-REGISTRY.md`: registry 8 block, enum layout/surface/variant, status block-level schema, peta renderer.
- `docs/architecture/SERVICE-AUTHORING-GUIDE.md`: tabel block baru, contoh YAML, aturan multi-paragraf, default heading FAQ, larangan `schema` block, surface mapping.
- `docs/architecture/SERVICE-BLOCK-DRIVEN-CONTENT-ARCHITECTURE.md`: status implementasi dan catatan penyimpangan terkontrol (surface role-based, bukan nama warna TNV; 12 stub belum dimigrasikan).
- `docs/FRONTEND-ROADMAP.md` (jika relevan): catat status block system setelah implementasi.
- Design doc ini disimpan sebagai artefak persetujuan.

### 7.10 File map

| Concern | File |
|---|---|
| Registry + enum + superRefine | `src/lib/blocks/registry.ts` |
| Renderer dispatcher | `src/components/blocks/BlockRenderer.astro` |
| Block components | `src/components/blocks/*.astro` (8 file) |
| UI primitives | `src/components/ui/SectionHeading.astro`, `ButtonLink.astro`, `Container.astro`, `ServiceCard.astro` |
| Page/Service templates | `src/pages/index.astro`, `src/pages/en/index.astro`, `src/pages/[slug].astro`, `src/pages/en/[slug].astro`, `src/pages/services/[slug].astro`, `src/pages/en/services/[slug].astro` |
| Styling | `src/styles/global.css` |
| Content migrasi | `src/content/service/konsultasi-perizinan-lingkungan-id.md`, `src/content/service/environmental-consulting-licensing-en.md` |
| Tests | `tests/blocks.test.ts`, `tests/content-schemas.test.ts`, `tests/color-system.test.ts`, `tests/service-blocks.test.ts` (baru) |
| Docs | `docs/architecture/BLOCK-AND-SCHEMA-REGISTRY.md`, `SERVICE-AUTHORING-GUIDE.md`, `SERVICE-BLOCK-DRIVEN-CONTENT-ARCHITECTURE.md` |

## 8. Yang diserahkan ke builder

Builder bebas memutuskan detail berikut selama tidak melanggar keputusan di atas:

- Skala tipografi dan spacing persisnya, selama memakai token yang ada dan konsisten dengan display/heading/body.
- Apakah `content-section` `editorial` memakai grid asimetris atau satu kolom dengan nomor di kiri.
- Bentuk penanda `feature-list` (garis, dash, atau kotak kecil) tanpa menambah dependensi ikon.
- Apakah `bento` memakai tint surface yang sama atau variasi `color-mix` per kartu.
- Susunan markup internal komponen selama heading hierarchy dan `aria-labelledby` benar.
- Apakah `PageHeader` diekstrak menjadi komponen UI atau tetap markup route. Jika diekstrak, test route regression harus diperbarui tanpa melemahkan pemeriksaan.
- Apakah `service-list` menampilkan nomor urut atau tidak.
- Teks default FAQ terlokalisasi persisnya, selama tidak menambah klaim.

### Calls made from builder check

1. Homepage `hero` tetap satu-satunya H1 di homepage; Page/Service tetap memakai H1 di route header.
2. `intro` service dipertahankan. Paragraf pertama `content-section` bukan duplikat persis dan tetap dipakai.
3. Migrasi memakai `surface` eksplisit; tidak ada rotasi surface otomatis.
4. CTA `primary` menjadi band full-width; class `cta-section` dipertahankan; homepage CTA ikut berubah visual.
5. Field block baru adalah plain text; penanda Markdown dilepas, teks terlihat dipertahankan.
6. FAQ di kedua halaman memakai `title` eksplisit agar heading lama tetap sama.
7. Browser QA dijalankan bila tooling browser tersedia. Jika tidak, langkah manual dicatat dan status verifikasi tidak diklaim lulus.

## 9. Acceptance criteria

1. Registry aktif berisi 8 block dan seluruh schema strict lulus tests.
2. `content-section`, `faq`, dan `howto` dapat ditulis di frontmatter dan dirender tanpa error.
3. Semua layout `content-section` (6), `howto` (3), dan `cta` (3) memiliki tampilan berbeda yang dapat dikenali.
4. Enam surface dapat dipakai dan memenuhi kontras AA.
5. Dua halaman layanan substantif memakai struktur baru tanpa kehilangan paragraf, item, langkah, atau FAQ.
6. Dua belas halaman stub tetap memakai `rich-text` dan tampil rapi.
7. Homepage, Page, dan Service memakai header/visual editorial yang konsisten.
8. Setiap section block memiliki `aria-labelledby` yang menunjuk heading nyata.
9. FAQ dapat dibuka/tutup dengan keyboard tanpa JavaScript.
10. Tidak ada `href="#"`, tidak ada gambar placeholder baru, tidak ada klaim baru.
11. `npm test`, `npm run validate`, `npm run check`, `npm run build`, dan `npm run smoke:routes` lulus.
12. Browser QA desktop/tablet/mobile dan pemeriksaan keyboard dijalankan bila tooling tersedia; jika tidak, checklist manual dicatat dan status verifikasi dilaporkan apa adanya (tidak diklaim lulus).
13. Dokumentasi registry dan authoring diperbarui dan tidak lagi menyatakan block baru sebagai "belum tersedia".

## 10. Risiko dan mitigasi

| Risiko | Mitigasi |
|---|---|
| Copy berubah saat dipecah | Migrasi manual baris per baris; review diff; test struktur; tidak menambah kalimat; hanya penanda Markdown yang dilepas |
| Kontras gagal pada surface baru | Perluas test kontras; gunakan pasangan token yang sudah diuji; QA visual |
| Test CSS lama gagal karena renderer dipecah | Perbarui `renderedShell` dan assertions secara sadar; jangan menghapus pemeriksaan |
| Double gutter pada page wrapper | Page/Service full-width; block memiliki container sendiri |
| `comparison` kehilangan item | Renderer merender semua item; test memastikan jumlah item |
| Heading hierarchy rusak | Satu H1 (homepage dari `hero`, Page/Service dari route); H2 di block; H3 di item; QA HTML |
| Surface `brand`/`deep` membuat teks tak terbaca | `brand` teks gelap; `deep` teks inverse; test kontras |
| 12 stub dianggap selesai padahal tipis | Dokumentasikan sebagai stub; jangan tambah CTA/klaim palsu |
| Renderer dinamis sulit di-typecheck | Gunakan map bertipe dan `AstroComponentFactory`; `npm run check` wajib lulus |

## 11. Verification plan

```bash
npm test
npm run validate
npm run check
npm run build
npm run smoke:routes
grep -rn 'href="#"' src || true
```

Ditambah:

- Inspeksi HTML hasil build untuk heading dan `aria-labelledby`.
- Browser QA desktop/tablet/mobile.
- Keyboard test FAQ.
- Perbandingan visual ID/EN.
- Pemeriksaan kontras surface.

## 12. Follow-up di luar fase ini

- Migrasi 12 halaman stub setelah copy layanan disetujui.
- Migrasi halaman Page ke `content-section` jika diperlukan.
- Block-level Schema.org (`FAQPage`, `HowTo`) dengan mapping JSON-LD dan visible-content parity.
- Audit HTML output untuk block (ID, surface, aria) seperti pola TNV.
- TOC dan anchor deep-link berbasis slug jika halaman panjang membutuhkannya.
- Block `link-grid`/`listing` jika ada kebutuhan konten nyata.
- Aset gambar final untuk hero dan kartu layanan.
