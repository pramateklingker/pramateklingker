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

- Konten substantif berasal dari Markdown + frontmatter.
- Collection baseline: homepage, menu, page, service.
- Slug ID/EN dipetakan eksplisit.
- Semua klaim teknis, metode, parameter, regulasi, kompetensi, hasil, sertifikasi, dan dokumen memerlukan review owner domain.
- Konten EN harus ditinjau untuk kesetaraan makna dan terminologi; perbedaan dokumen yang disahkan boleh direpresentasikan eksplisit.
- Artikel, kategori, lokasi, portal pelanggan, login, pembayaran, dan fitur yang belum terbukti tidak termasuk baseline.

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
