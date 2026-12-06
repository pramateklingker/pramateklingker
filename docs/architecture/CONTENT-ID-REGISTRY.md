# Content ID Registry — Pramatek

> Status: **Ledger seed awal dicatat; verifikasi menyeluruh lintas file tetap menjadi quality gate**
> Versi: 0.1
> Aturan normatif: Website Constitution PRD Situs Astro

## 1. Aturan alokasi

1. Setiap dokumen konten Markdown wajib memiliki integer positif yang unik global lintas semua collection.
2. ID bersifat stabil; tidak mengikuti slug, judul, locale, urutan route, atau nama file.
3. ID yang telah dipakai tidak boleh digunakan ulang setelah dokumen dihapus/diarsipkan.
4. ID block adalah ruang identitas lokal di dalam dokumen dan tidak dimasukkan ke registry global dokumen.
5. ID dialokasikan saat dokumen konten dibuat, bukan saat route key disusun.
6. Foreign key harus menunjuk ID numerik yang tercatat pada registry dan dokumen target yang aktif.
7. Jangan menebak/mengarang ID untuk menyelesaikan route manifest. Alokasi dilakukan ketika authoring dimulai dan diverifikasi otomatis lintas collection.

## 2. Skema ledger

| ID | Collection | Locale | Content key | File Markdown | Route | Status |
|---:|---|---|---|---|---|---|
| 1 | homepage | id | home | src/content/homepage/home-id.md | / | Active |
| 2 | homepage | en | home | src/content/homepage/home-en.md | /en | Active |
| 10 | menu | id | header | src/content/menu/header-id.md | — | Active |
| 11 | menu | en | header | src/content/menu/header-en.md | — | Active |
| 12 | menu | id | footer | src/content/menu/footer-id.md | — | Active |
| 13 | menu | en | footer | src/content/menu/footer-en.md | — | Active |
| 20 | page | id | about-us | src/content/page/about-us-id.md | /about-us | Active |
| 21 | page | en | about-us | src/content/page/about-us-en.md | /en/about-us | Active |
| 22 | page | id | certificate | src/content/page/certificate-id.md | /certificate | Active |
| 23 | page | en | certificate | src/content/page/certificate-en.md | /en/certificate | Active |
| 24 | page | id | contact-us | src/content/page/contact-us-id.md | /contact-us | Active |
| 25 | page | en | contact-us | src/content/page/contact-us-en.md | /en/contact-us | Active |
| 100 | service | id | konsultasi-perizinan-lingkungan | src/content/service/konsultasi-perizinan-lingkungan-id.md | /services/konsultasi-perizinan-lingkungan | Active |
| 101 | service | en | environmental-consulting-licensing | src/content/service/environmental-consulting-licensing-en.md | /en/services/environmental-consulting-licensing | Active |
| 102 | service | id | laboratorium-lingkungan | src/content/service/laboratorium-lingkungan-id.md | /services/laboratorium-lingkungan | Active |
| 103 | service | en | environmental-laboratory | src/content/service/environmental-laboratory-en.md | /en/services/environmental-laboratory | Active |
| 104 | service | id | pemantauan-kualitas-air-limbah | src/content/service/pemantauan-kualitas-air-limbah-id.md | /services/pemantauan-kualitas-air-limbah | Active |
| 105 | service | en | wastewater-quality-monitoring | src/content/service/pemantauan-kualitas-air-limbah-en.md | /en/services/wastewater-quality-monitoring | Active |
| 106 | service | id | riksa-uji-k3-lingkungan-kerja | src/content/service/riksa-uji-k3-lingkungan-kerja-id.md | /services/riksa-uji-k3-lingkungan-kerja | Active |
| 107 | service | en | occupational-health-safety-ohs-workplace-environmental-testing | src/content/service/occupational-health-safety-ohs-workplace-environmental-testing-en.md | /en/services/occupational-health-safety-ohs-workplace-environmental-testing | Active |
| 108 | service | id | biomonitoring | src/content/service/biomonitoring-id.md | /services/biomonitoring | Active |
| 109 | service | en | biomonitoring | src/content/service/biomonitoring-en.md | /en/services/biomonitoring | Active |
| 110 | service | id | greenship-building-assessment | src/content/service/greenship-building-assessment-id.md | /services/greenship-building-assessment | Active |
| 111 | service | en | greenship-building-assessment | src/content/service/greenship-building-assessment-en.md | /en/services/greenship-building-assessment | Active |
| 112 | service | id | rohs-soc-test | src/content/service/rohs-soc-test-id.md | /services/rohs-soc-test | Active |
| 113 | service | en | rohs-soc-testing | src/content/service/rohs-soc-testing-en.md | /en/services/rohs-soc-testing | Active |
| 114 | service | id | pengujian-limbah-b3-tclp | src/content/service/pengujian-limbah-b3-tclp-id.md | /services/pengujian-limbah-b3-tclp | Preview |
| 200 | category | id | panduan | docs/archive/CONTENT-SEEDS-NON-PUBLIC.md | — | Archived; reserved |
| 201 | category | en | guides | docs/archive/CONTENT-SEEDS-NON-PUBLIC.md | — | Archived; reserved |
| 202 | category | id | regulasi | docs/archive/CONTENT-SEEDS-NON-PUBLIC.md | — | Archived; reserved |
| 203 | category | en | regulations | docs/archive/CONTENT-SEEDS-NON-PUBLIC.md | — | Archived; reserved |
| 300 | article | id | parameter-lingkungan | docs/archive/CONTENT-SEEDS-NON-PUBLIC.md | — | Archived; reserved |
| 301 | article | en | environmental-parameters | docs/archive/CONTENT-SEEDS-NON-PUBLIC.md | — | Archived; reserved |
| 302 | article | id | dokumen-riksa-uji | docs/archive/CONTENT-SEEDS-NON-PUBLIC.md | — | Archived; reserved |
| 303 | article | en | ohs-documents | docs/archive/CONTENT-SEEDS-NON-PUBLIC.md | — | Archived; reserved |

## 3. Rencana dokumen yang akan memerlukan ID

| Collection | Locale | Jumlah awal | Dokumen |
|---|---|---:|---|
| homepage | id | 1 | Homepage Indonesia |
| homepage | en | 1 | Homepage English |
| menu | id | 2 | Header dan footer (bila footer menjadi menu terpisah) |
| menu | en | 2 | Header dan footer (bila footer menjadi menu terpisah) |
| page | id | 3 | Profil, Sertifikasi, Kontak |
| page | en | 3 | About, Certification, Contact |
| service | id | 7 | Tujuh halaman layanan |
| service | en | 7 | Tujuh halaman layanan EN |
| **Total perkiraan** | | **26 atau 28** | Bergantung struktur dokumen menu/footer |

Angka di atas adalah proyeksi awal dokumen aktif. Ledger aktif di atas mencatat ID yang ditemukan pada seed saat ini; baris arsip mempertahankan ID yang pernah digunakan agar tidak dipakai ulang.

## 4. Pemeriksaan sebelum alokasi

- [ ] Periksa seluruh collection dan dokumen konten yang sudah ada.
- [ ] Tetapkan mekanisme rentang/alokasi yang tidak bentrok.
- [ ] Tetapkan file registry sebagai sumber alokasi.
- [ ] Pastikan seluruh ID global unik.
- [ ] Pastikan tidak ada ID yang dipakai ulang.
- [ ] Tambahkan validator lintas collection dan laporkan file/field saat konflik.

