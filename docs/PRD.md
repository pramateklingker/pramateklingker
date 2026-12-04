# Product Requirements Document — Situs Pramatek Astro

> Status: **Draft — belum disetujui**
> Versi: 0.1
> Tahap: 5.4/5
> Pemilik/approver: belum ditetapkan
> Acuan normatif: PRD Situs Astro branch `main` (baca-saja)

## 1. Ringkasan produk

Situs publik baru untuk PT Pramatek Andal Analitika, dibangun dengan Astro, dengan baseline informasi yang telah diinventarisasi pada situs publik saat riset. Situs harus menyajikan profil, tujuh kelompok layanan, sertifikasi/dokumen yang disahkan, informasi kontak, serta konten Bahasa Indonesia dan Inggris. PRD ini mendefinisikan kebutuhan produk dan penerimaan; bukan izin untuk mulai coding.

## 2. Tujuan produk

| ID | Tujuan | Status |
|---|---|---|
| GOAL-01 | Menyajikan profil dan layanan secara akurat, terstruktur, dan mudah ditemukan | Usulan, perlu persetujuan |
| GOAL-02 | Mempertahankan akses bilingual ID–EN dengan pasangan halaman eksplisit | Baseline kebutuhan; cakupan final menunggu owner |
| GOAL-03 | Membantu calon pelanggan memahami layanan dan mencapai kanal kontak yang benar | Usulan, perlu persetujuan |
| GOAL-04 | Mempertahankan URL publik yang ada atau menyediakan redirect teruji | Usulan migrasi, perlu persetujuan |
| GOAL-05 | Memudahkan pemeliharaan konten, dokumen, aset, dan metadata melalui sumber kebenaran tunggal | Usulan, perlu persetujuan |

KPI kuantitatif belum ditetapkan karena baseline analytics dan target bisnis tidak tersedia.

## 3. Pengguna dan kebutuhan

Pengguna berikut adalah hipotesis yang harus dikonfirmasi:
- Perwakilan perusahaan yang mencari layanan lingkungan.
- Pengelola K3/HR/operasional yang mencari riksa uji atau biomonitoring.
- Pengunjung yang memeriksa profil dan bukti kompetensi.
- Pengunjung berbahasa Inggris.

Intent map dan route target terdapat pada `docs/architecture/INFORMATION-ARCHITECTURE.md`.

## 4. Cakupan fungsional

### 4.1 Halaman dan route

Baseline 22 route (11 kelompok konten × 2 locale) ditetapkan pada route manifest IA:
- Homepage ID/EN.
- Profil ID/EN.
- Sertifikasi ID/EN.
- Kontak ID/EN.
- Tujuh halaman layanan ID/EN.

Tidak termasuk route indeks `/services` atau `/en/services` karena belum terkonfirmasi. Penambahan route harus memiliki intent, konten bernilai mandiri, dan persetujuan scope.

### 4.2 Navigasi

- Header menu memuat homepage, kelompok Layanan Kami (tujuh layanan), profil, sertifikasi, kontak, dan language switcher.
- Footer memuat identitas organisasi, kontak, tautan penting, informasi sertifikasi/dokumen yang disahkan, dan copyright sesuai persetujuan.
- Menu disimpan sebagai dokumen Markdown sesuai kontrak PRD.
- Setiap item menu memiliki tepat satu target yang valid.
- Target klik parent “Layanan Kami” belum diputuskan (ADR-001).
- Language switcher memakai relasi pasangan dokumen eksplisit; tidak boleh membentuk URL dengan menambah prefix secara buta.

### 4.3 Konten dan bilingual

- Dokumen konten menggunakan Markdown sebagai format file, tetapi seluruh konten substantif halaman disimpan sebagai data terstruktur di YAML frontmatter; tidak ada sintaks Markdown di dalam frontmatter dan body setelah frontmatter harus kosong. Rinciannya ada pada §4.3.1.
- Collection baseline: homepage, menu, page, service.
- Slug ID/EN dipetakan eksplisit.
- Semua klaim teknis, metode, parameter, regulasi, kompetensi, hasil, sertifikasi, dan dokumen memerlukan review owner domain.
- Konten EN harus ditinjau untuk kesetaraan makna dan terminologi; perbedaan dokumen yang disahkan boleh direpresentasikan eksplisit.
- Artikel, kategori, lokasi, portal pelanggan, login, pembayaran, dan fitur yang belum terbukti tidak termasuk baseline.

#### 4.3.1 Kontrak format konten dan frontmatter

**Keputusan khusus proyek:** seluruh konten substantif halaman disimpan sebagai data terstruktur pada array `blocks` di YAML frontmatter dokumen Markdown. YAML frontmatter hanya berisi data YAML, bukan sintaks atau dokumen Markdown yang disisipkan sebagai string.

Ketentuan wajib:

- Tidak boleh ada Markdown di dalam frontmatter. Larangan ini mencakup heading Markdown (`#`), penekanan (`**` / `*`), tautan Markdown, gambar Markdown, blockquote, tabel Markdown, dan daftar Markdown yang disimpan sebagai teks scalar.
- Dilarang menggunakan pola seperti `content: |` atau `text: |` untuk menyimpan satu fragmen atau seluruh dokumen Markdown di dalam frontmatter.
- Jangan menggunakan block `rich-text` sebagai wadah Markdown terselubung. Block yang menerima teks harus menerima teks biasa; format dan struktur konten harus dinyatakan melalui field dan block tersendiri.
- Array `blocks` adalah urutan baca dan urutan render. Setiap block memiliki `id` positif yang unik di dalam dokumen, `component` yang terdaftar, serta properti sesuai schema registry.
- Setiap heading adalah tepat satu block `heading` tersendiri. Block tersebut memiliki `level` (integer 1–6) dan `text` (teks biasa). Jangan menggabungkan heading dengan paragraf atau block lain. Renderer wajib menghasilkan elemen HTML `h1` sampai `h6` yang sesuai dan menjaga hierarki heading dokumen.
- Setiap paragraf adalah satu block `paragraph` tersendiri dengan field `text` berupa teks biasa. Beberapa paragraf tidak boleh digabung menjadi satu string multiline.
- Daftar direpresentasikan oleh block `list` tersendiri dengan jenis daftar dan array item terstruktur. Item daftar bukan Markdown; urutan item harus dipertahankan.
- Elemen lain seperti gambar, tautan, tabel data, FAQ, dan langkah prosedur harus menggunakan block terdaftar dengan field eksplisit. Jangan menyisipkan sintaks Markdown untuk menyatakan elemen tersebut.
- Teks biasa boleh memuat karakter tanda baca normal. Yang dilarang adalah menggunakan sintaks Markdown sebagai bahasa markup tersembunyi di dalam nilai frontmatter.
- Konten body Markdown setelah penutup frontmatter tidak digunakan sebagai sumber konten halaman. Untuk menghindari dua sumber kebenaran, body harus kosong atau hanya memuat whitespace. Validator wajib menolak body substantif atau Markdown setelah frontmatter.

Contoh struktur yang diharapkan:

```yaml
---
id: 12
slug: konsultasi-perizinan
title: Konsultasi Perizinan
description: Pendampingan untuk memahami kebutuhan dan proses perizinan.
intro: Layanan pendampingan untuk memahami kebutuhan dan tahapan perizinan.
schema:
  type: Service
blocks:
  - id: 1
    component: heading
    level: 2
    text: Mulai dari kebutuhan dan karakteristik kegiatan
  - id: 2
    component: paragraph
    text: Penjelasan awal mengenai kebutuhan kegiatan.
  - id: 3
    component: paragraph
    text: Penjelasan lanjutan dalam paragraf tersendiri.
  - id: 4
    component: heading
    level: 2
    text: Dokumen lingkungan yang dapat dikonsultasikan
  - id: 5
    component: heading
    level: 3
    text: AMDAL
  - id: 6
    component: paragraph
    text: Penjelasan mengenai dokumen AMDAL.
  - id: 7
    component: list
    ordered: false
    items:
      - text: Item pertama
      - text: Item kedua
updatedDate: 2026-12-04T00:00:00Z
---
```

Contoh tersebut menjelaskan bentuk data, bukan konten layanan final. Nama block dan properti final harus didefinisikan dalam block registry dan diuji validator sebelum authoring/migrasi.

#### 4.3.2 Aturan Schema.org dan JSON-LD

- Schema utama pada level dokumen tetap menyatakan tipe halaman/entitas utama sesuai kontrak PRD universal; untuk dokumen layanan menggunakan `Service`.
- Schema.org bukan sistem untuk memberi tipe pada setiap elemen visual. Heading dan paragraf biasa tidak otomatis menjadi node Schema.org dan tidak boleh diberi `Thing` atau tipe generik lain hanya untuk mengisi properti schema.
- Schema pada level block bersifat opsional dan hanya digunakan ketika block benar-benar merepresentasikan tipe Schema.org yang sesuai, kontennya terlihat, dan field sumbernya tersedia. Keputusan untuk tidak memakai schema harus mengikuti makna konten, bukan keterbatasan implementasi.
- Kandidat pemetaan: block FAQ yang benar-benar menampilkan pertanyaan dan jawaban dapat menggunakan `FAQPage`; prosedur berurutan yang benar-benar menjelaskan langkah dapat menggunakan `HowTo`; daftar entitas yang memang disajikan sebagai daftar terstruktur dapat menggunakan `ItemList`. Daftar biasa tidak otomatis wajib menjadi `ItemList`.
- Properti JSON-LD harus dipetakan secara eksplisit ke field konten yang tervalidasi. Dilarang mengarang data, menampilkan schema untuk konten tersembunyi, atau mengeluarkan node duplikat/bertentangan.
- Semua schema dokumen dan block digabungkan ke graph JSON-LD halaman secara konsisten. Schema block tidak menggantikan schema utama dokumen.
- Block registry harus mendeklarasikan apakah Schema.org didukung, tidak relevan/dilarang, atau opsional bersyarat; tipe yang diizinkan; pemetaan field; serta kondisi schema dihilangkan. Validator menolak tipe atau properti schema yang tidak terdaftar.

### 4.4 Sertifikasi dan dokumen

- Halaman Sertifikasi menampilkan hanya dokumen final yang disahkan dan boleh dipublikasikan.
- Metadata penerbit, nomor, tanggal, masa berlaku, ruang lingkup, bahasa, dan file tidak boleh disimpulkan dari nama file.
- Status berlaku tidak boleh dihitung otomatis hanya dari tanggal atau keberadaan file.
- Perbedaan daftar dokumen ID–EN harus diselesaikan pemilik sebelum konten final.

### 4.5 Kontak dan konversi

- Menampilkan kanal telepon, WhatsApp, email, alamat, peta, dan form setelah diverifikasi.
- Form memiliki field nama, email, telepon, pesan sebagai baseline UI yang diamati.
- Submit produksi memerlukan penerima, endpoint/provider, privasi, retensi, anti-spam, validasi server, status sukses/gagal, dan uji end-to-end.
- Tidak boleh menjanjikan waktu respons/SLA sebelum disetujui.
- Tidak ada CRM, booking, transaksi, akun pelanggan, atau otomasi WhatsApp pada baseline.

## 5. Persyaratan nonfungsional

- Responsive desktop/tablet/mobile.
- Accessibility: semantic HTML, keyboard navigation, focus state, contrast, heading hierarchy, accessible form labels.
- Performance: optimasi gambar, minimisasi JavaScript client, lazy loading yang tepat, dan pengujian Core Web Vitals/performance.
- Security: validasi server untuk input, secrets tidak terekspos, sanitasi, rate limiting/anti-spam sesuai form provider.
- SEO: metadata unik, canonical absolut, hreflang untuk pasangan yang approved, sitemap, robots, redirects, structured data yang didukung konten.
- Maintainability: konten terpisah dari komponen, schema ketat, registry ID, validator relasi/route/asset/link/schema.
- Reliability: error states, 404 bilingual, deploy smoke test, backup/rollback sesuai hosting.

## 6. Batasan dan dependensi

- Host canonical, DNS, hosting, runtime, adapter, package manager, versi Astro, CI/CD, analytics, map provider, form provider belum diputuskan.
- Hak pakai aset, logo, gambar, dan sertifikat belum disahkan.
- Data kontak dan penerima form harus dikonfirmasi.
- Tujuan bisnis/KPI, stakeholder, reviewer dan approver belum ditetapkan.
- Source HTML metadata dan perilaku form situs lama belum diverifikasi sepenuhnya.
- Kontrak block registry dan extension fields harus diselesaikan sebelum content authoring.

## 7. Acceptance criteria tingkat produk

| AC | Kriteria | Bukti |
|---|---|---|
| AC-01 | Semua 22 route baseline yang disetujui menghasilkan halaman yang benar dan tidak collision | Route manifest + route smoke test |
| AC-02 | Menu header/footer, dropdown, mobile nav, dan language switcher mengarah ke target valid | Menu contract + browser/E2E tests |
| AC-03 | Semua dokumen konten lolos schema; ID global unik; FK dan translation pairs valid | Content/relations validator |
| AC-04 | Tidak ada konten substantif yang di-hardcode di komponen/layout | Audit source dan review |
| AC-05 | Semua klaim layanan dan dokumen yang dipublikasikan disetujui reviewer yang kompeten | Approval register dan evidence |
| AC-06 | SEO title/description/canonical/alternate/hreflang/OG sesuai konten dan route | Rendered HTML assertions |
| AC-07 | Semua tautan internal, CTA, dokumen, dan aset resolve ke target yang benar | Link/asset validator + browser checks |
| AC-08 | Form hanya aktif setelah privacy/backend disetujui dan submit end-to-end teruji | Integration test + approval |
| AC-09 | Accessibility dan responsive checks lulus pada halaman representatif dan kontrol global | Automated scan + manual keyboard/viewport review |
| AC-10 | JSON-LD valid, tidak duplikat, dan hanya memuat data yang terlihat/disahkan | Schema validator + rendered graph review |
| AC-11 | Production build dan deployment smoke tests berhasil | CI log + production smoke test |
| AC-12 | Implementation Readiness Review disetujui sebelum produksi | Signed review/decision record |
| AC-13 | Frontmatter hanya berisi YAML terstruktur; tidak ada Markdown terselubung atau body substantif; setiap heading dan paragraf menjadi block tersendiri | Frontmatter/body validator + fixture tests + rendered heading/paragraph assertions |

## 8. Prioritas

- **P0:** akurasi konten, 22 route bilingual, ID/relasi, navigasi valid, sertifikasi disahkan, SEO canonical/hreflang, form privacy/security sebelum aktif.
- **P1:** responsive/accessibility/performance, asset pipeline, CTA conversion, redirect, sitemap, 404, deploy/rollback.
- **P2:** analytics/measurement dan integrasi tambahan bila tujuan bisnis disetujui.

Prioritas ini usulan produk; pemilik proyek perlu mengesahkan.

## 9. Open decisions

| ID | Keputusan | Dampak | Owner |
|---|---|---|---|
| DEC-01 | Goal/KPI dan prioritas bisnis | Scope dan evaluasi keberhasilan | Pemilik proyek |
| DEC-02 | Menu parent Layanan Kami (ADR-001) | Menu data dan UX | Pemilik proyek/UX |
| DEC-03 | Host canonical, trailing slash, redirect | SEO dan routing | Pemilik domain/SEO |
| DEC-04 | Hosting/runtime/adapter dan static vs hybrid | Form dan deployment | Technical owner |
| DEC-05 | Form endpoint/provider, penerima, privacy, retensi | Konversi dan compliance | Operasional/IT/privacy |
| DEC-06 | Dokumen sertifikasi final dan hak tayang | Halaman sertifikasi | Quality/legal |
| DEC-07 | Kontak dan koordinat peta | Contact/footer | Operasional |
| DEC-08 | Kebijakan bilingual/fallback dan approver EN | Translation/hreflang | Content owner |
| DEC-09 | Block registry dan custom content fields | Authoring/validator | Technical/content owner |
| DEC-10 | Organization/contact source of truth | Footer, contact, JSON-LD | Technical/content owner |

## 10. Status

PRD ini merupakan draft spesifikasi. Tujuan/KPI, prioritas, scope, acceptance criteria dan keputusan open belum disetujui pemilik. Dokumen ini tidak memberi izin memulai implementasi. Gate berikutnya adalah validasi traceability dan Implementation Readiness Review.
