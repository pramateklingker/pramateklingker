# Information Architecture & Route Plan — Pramatek

> Status: **Draft untuk review**
> Versi: 0.1
> Tahap: 5.2/5 — Intent, model konten & IA
> Basis: dokumen riset Tahap 1/5–4/5; PRD Situs Astro branch `main` (baca-saja)

## 1. Prinsip keputusan IA

- Struktur route mempertahankan URL publik yang telah teridentifikasi. Perubahan URL memerlukan keputusan dan redirect map.
- Route ID dan EN dipetakan eksplisit; slug EN tidak dibentuk otomatis dari slug ID.
- Route `/services` dan `/en/services` **tidak dimasukkan** karena indeks layanan terpisah belum terkonfirmasi. Pengelompokan layanan ada pada menu dan homepage.
- Tidak menambahkan blog, artikel, kategori, FAQ mandiri, halaman lokasi, cabang, portal, atau halaman legal yang belum didukung bukti kebutuhan.
- Domain kanonis (www/non-www), trailing slash, dan redirect host masih menunggu keputusan pemilik/infrastruktur. Path di bawah mencatat path yang diamati; bukan keputusan host final.
- Seluruh halaman yang dimaksudkan untuk indeks publik berstatus kandidat index; keputusan final robots/canonical ditetapkan pada spesifikasi SEO dan deployment.
- Setiap dokumen konten akan memiliki ID numerik global sesuai Constitution PRD. ID belum dialokasikan karena registry harus disiapkan terlebih dahulu; jangan memakai slug sebagai foreign key.

## 2. Intent map

| Intent ID | Pengguna/hipotesis | Kebutuhan | Tahap keputusan | Jawaban utama | Tujuan IA | Bukti |
|---|---|---|---|---|---|---|
| INT-01 | Pengunjung baru/prospek | Memahami siapa Pramatek dan bidang yang ditangani | Awareness | Ringkasan identitas, proposisi layanan, bukti yang telah disahkan, jalur lanjut | Homepage | docs/02, docs/26 |
| INT-02 | Prospek dengan kebutuhan lingkungan | Mengetahui jenis konsultasi/perizinan yang tersedia | Consideration | Ruang lingkup konsultasi dan dokumen yang ditangani, setelah validasi ahli | Halaman layanan Konsultasi & Perizinan | docs/02, docs/06 |
| INT-03 | Prospek membutuhkan pengujian lingkungan | Mengetahui kelompok pengujian dan parameter | Consideration | Kelompok kualitas udara, air, tanah, lumpur, dan biota beserta ruang lingkup tervalidasi | Halaman Laboratorium Lingkungan | docs/02, docs/06 |
| INT-04 | Pengelola fasilitas/lingkungan | Memahami layanan pemantauan air limbah | Consideration | Sampling, pengujian, evaluasi, pelaporan, dan batas layanan yang disahkan | Halaman Pemantauan Kualitas Air Limbah | docs/02, docs/06 |
| INT-05 | Pengelola K3/HR/operasional | Memahami riksa uji lingkungan kerja | Consideration | Faktor pemeriksaan, parameter-metode, proses, keluaran, kompetensi dan batas layanan yang telah disahkan | Halaman Riksa Uji K3 Lingkungan Kerja | docs/06, docs/26 |
| INT-06 | Perusahaan/HR terkait paparan kerja | Memahami biomonitoring | Consideration | Tujuan, jenis parameter, metode, prasyarat dan batas interpretasi yang disahkan | Halaman Biomonitoring | docs/02, docs/06 |
| INT-07 | Pemilik/pengelola bangunan | Memahami Greenship Building Assessment | Consideration | Cakupan pendampingan dan keluaran yang dapat dibuktikan | Halaman Greenship Building Assessment | docs/02, docs/06 |
| INT-08 | Produsen/pelaku industri | Memahami RoHS & SoC Test | Consideration | Cakupan pengujian, bahan/parameter, metode dan batas layanan yang disahkan | Halaman RoHS & SoC Test | docs/02, docs/06 |
| INT-09 | Pengunjung memeriksa kredibilitas | Memeriksa profil, visi-misi, nilai dan komitmen | Consideration | Informasi organisasi yang telah disetujui | Halaman Profil | docs/02, docs/05 |
| INT-10 | Pengunjung memeriksa bukti kompetensi | Memeriksa dokumen sertifikasi/registrasi | Decision | Daftar dokumen, metadata, status verifikasi dan unduhan yang boleh dipublikasikan | Halaman Sertifikasi | docs/09, docs/10, docs/11 |
| INT-11 | Prospek siap menghubungi | Menemukan kanal kontak atau mengirim pesan | Decision | Alamat, telepon, WhatsApp, email dan form yang berfungsi | Halaman Kontak | docs/02, docs/09 |
| INT-12 | Pengunjung berbahasa Inggris | Memperoleh informasi yang sepadan dalam bahasa Inggris | Semua tahap | Pasangan halaman EN yang benar; fallback hanya bila disetujui | Alternate route ID–EN | docs/05, docs/11 |

### Keputusan gabung/pisah

| Kebutuhan tumpang tindih | Keputusan | Alasan | Tujuan |
|---|---|---|---|
| Tujuh layanan yang berbeda | **Pisah menjadi tujuh halaman layanan** | Ruang lingkup, parameter, proses dan pertanyaan calon pelanggan berbeda | Tujuh route service per bahasa |
| Ringkasan layanan di homepage dan detail layanan | **Pertahankan sebagai section/kartu + halaman detail** | Homepage untuk orientasi; halaman detail untuk evaluasi | Homepage → service |
| Profil dan sertifikasi | **Pisah** | Intent berbeda: memahami organisasi vs memeriksa bukti dokumen | About dan Certificate |
| Informasi kontak dan form | **Gabung dalam satu halaman kontak** | Kebutuhan utamanya sama: melakukan kontak | Contact |
| Pertanyaan teknis layanan yang belum memiliki konten mandiri | **Jangan buat artikel/FAQ terpisah sekarang** | Belum ada evidence volume/kebutuhan dan konten ahli tervalidasi | Kelak menjadi section pada layanan atau konten baru setelah discovery |
| Halaman indeks layanan `/services` | **Tidak dibuat dalam baseline** | CTA “Lihat Selengkapnya” yang diamati kembali ke homepage; indeks terpisah belum terkonfirmasi | Menu layanan dan section homepage |

## 3. Sitemap dan route manifest

`Route key` adalah identifier dokumentasi, bukan ID konten. `Content ID` akan diisi dari registry numerik global pada tahap authoring; tidak dibuat berdasarkan urutan route.

| Route key | Locale | Path yang diamati | Jenis | Content key | Parent IA | Tujuan | Indexability awal | Status |
|---|---|---|---|---|---|---|---|---|
| R-ID-001 | id | `/` | homepage | `home` | — | Orientasi dan distribusi | Index candidate | Existing |
| R-EN-001 | en | `/en` | homepage | `home` | — | Orientasi EN | Index candidate | Existing |
| R-ID-002 | id | `/about-us` | page | `about` | — | Profil organisasi | Index candidate | Existing |
| R-EN-002 | en | `/en/about-us` | page | `about` | — | Profil organisasi EN | Index candidate | Existing |
| R-ID-003 | id | `/certificate` | page | `certificate` | — | Bukti sertifikasi/dokumen | Index candidate | Existing |
| R-EN-003 | en | `/en/certificate` | page | `certificate` | — | Bukti sertifikasi/dokumen EN | Index candidate | Existing |
| R-ID-004 | id | `/contact-us` | page | `contact` | — | Kontak dan inquiry | Index candidate | Existing |
| R-EN-004 | en | `/en/contact-us` | page | `contact` | — | Kontak dan inquiry EN | Index candidate | Existing |
| R-ID-101 | id | `/services/konsultasi-perizinan-lingkungan` | service | `environmental-consulting-licensing` | Layanan (navigasi) | Menilai konsultasi/perizinan | Index candidate | Existing |
| R-EN-101 | en | `/en/services/environmental-consulting-licensing` | service | sama | Layanan (navigasi) | Menilai konsultasi/perizinan EN | Index candidate | Existing |
| R-ID-102 | id | `/services/laboratorium-lingkungan` | service | `environmental-laboratory` | Layanan (navigasi) | Menilai pengujian laboratorium | Index candidate | Existing |
| R-EN-102 | en | `/en/services/environmental-laboratory` | service | sama | Layanan (navigasi) | Menilai pengujian laboratorium EN | Index candidate | Existing |
| R-ID-103 | id | `/services/pemantauan-kualitas-air-limbah` | service | `wastewater-quality-monitoring` | Layanan (navigasi) | Menilai pemantauan air limbah | Index candidate | Existing |
| R-EN-103 | en | `/en/services/wastewater-quality-monitoring` | service | sama | Layanan (navigasi) | Menilai pemantauan air limbah EN | Index candidate | Existing |
| R-ID-104 | id | `/services/riksa-uji-k3-lingkungan-kerja` | service | `workplace-environmental-testing` | Layanan (navigasi) | Menilai riksa uji lingkungan kerja | Index candidate | Existing |
| R-EN-104 | en | `/en/services/occupational-health-safety-ohs-workplace-environmental-testing` | service | sama | Layanan (navigasi) | Menilai riksa uji EN | Index candidate | Existing |
| R-ID-105 | id | `/services/biomonitoring` | service | `biomonitoring` | Layanan (navigasi) | Menilai biomonitoring | Index candidate | Existing |
| R-EN-105 | en | `/en/services/biomonitoring` | service | sama | Layanan (navigasi) | Menilai biomonitoring EN | Index candidate | Existing |
| R-ID-106 | id | `/services/greenship-building-assessment` | service | `greenship-building-assessment` | Layanan (navigasi) | Menilai pendampingan Greenship | Index candidate | Existing |
| R-EN-106 | en | `/en/services/greenship-building-assessment` | service | sama | Layanan (navigasi) | Menilai pendampingan Greenship EN | Index candidate | Existing |
| R-ID-107 | id | `/services/rohs-soc-test` | service | `rohs-soc-test` | Layanan (navigasi) | Menilai pengujian RoHS & SoC | Index candidate | Existing |
| R-EN-107 | en | `/en/services/rohs-soc-testing` | service | sama | Layanan (navigasi) | Menilai pengujian RoHS & SoC EN | Index candidate | Existing |

Jumlah baseline: **22 route** (11 kelompok konten × 2 bahasa). Route key dan content key tidak menggantikan ID numerik dokumen.

### Aturan route

- **Locale:** ID berada pada root; EN memakai prefix `/en`.
- **Slug:** mapping eksplisit per locale sebagaimana tabel; jangan transliterasi atau mengganti slug otomatis.
- **Trailing slash:** belum diputuskan. Pilih satu bentuk saat 5.3/5.4 setelah memeriksa host/server dan kebutuhan redirect.
- **Host:** canonical host www/non-www belum diputuskan.
- **Query string:** parameter tracking tidak membuat halaman konten baru; canonical menuju route bersih. Parameter fungsional belum ditemukan dan tidak ditambahkan.
- **Route conflict:** build validator harus menolak duplikasi path setelah normalisasi host, slash, dan locale.
- **Indexability:** semua 22 route adalah kandidat index; status final mengikuti konten yang disetujui, metadata, canonical dan robots.
- **Redirect:** pertahankan path yang diamati; setiap perubahan path/host harus memiliki tabel redirect 301/308 dan uji redirect chain.
- **Sitemap:** hanya route final yang aktif, indexable, canonical, dan bukan redirect; pasangan bahasa dihubungkan hanya jika kontennya benar-benar dipasangkan.

## 4. Navigasi dan footer

Menu teramati menunjukkan menu layanan dengan tujuh anak, serta tautan ke profil, sertifikasi, kontak, dan homepage. Detail urutan lengkap/variasi desktop-mobile tetap perlu dikonfirmasi dari desain sumber; tabel berikut menetapkan target IA, bukan klaim urutan pixel-perfect.

| Menu key | Lokasi | Label ID | Target ID | Label EN | Target EN | Parent |
|---|---|---|---|---|---|---|
| NAV-01 | header | Beranda | R-ID-001 | Home | R-EN-001 | — |
| NAV-02 | header | Layanan Kami | kelompok navigasi, bukan route | Our Services | kelompok navigasi, bukan route | — |
| NAV-02a | header child | Konsultasi & Perizinan Lingkungan | R-ID-101 | Environmental Consulting & Licensing | R-EN-101 | NAV-02 |
| NAV-02b | header child | Laboratorium Lingkungan | R-ID-102 | Environmental Laboratory | R-EN-102 | NAV-02 |
| NAV-02c | header child | Pemantauan Kualitas Air Limbah | R-ID-103 | Wastewater Quality Monitoring | R-EN-103 | NAV-02 |
| NAV-02d | header child | Riksa Uji K3 Lingkungan Kerja | R-ID-104 | Occupational Health & Safety (OHS) Workplace Environmental Testing | R-EN-104 | NAV-02 |
| NAV-02e | header child | Biomonitoring | R-ID-105 | Biomonitoring | R-EN-105 | NAV-02 |
| NAV-02f | header child | Greenship Building Assessment | R-ID-106 | Greenship Building Assessment | R-EN-106 | NAV-02 |
| NAV-02g | header child | RoHS & SoC Test | R-ID-107 | RoHS & SoC Testing | R-EN-107 | NAV-02 |
| NAV-03 | header | Tentang Kami | R-ID-002 | About Us | R-EN-002 | — |
| NAV-04 | header | Sertifikasi | R-ID-003 | Certification | R-EN-003 | — |
| NAV-05 | header | Kontak Kami | R-ID-004 | Contact Us | R-EN-004 | — |

Catatan:
- Menu bahasa harus disimpan sebagai dokumen menu terpisah per locale bila labelnya berbeda; setiap item internal mengarah ke ID dokumen numerik, bukan route string.
- Language switcher bukan sekadar prefix URL. Ia menggunakan relasi pasangan terjemahan eksplisit. Bila pasangan belum tersedia/approved, jangan menampilkan link yang mengarah ke 404; fallback policy menunggu keputusan pemilik.
- Mobile boleh memakai struktur menu yang sama dengan presentasi berbeda; jangan membuat sumber data menu kedua tanpa kebutuhan.
- Footer sekurang-kurangnya memuat identitas, informasi kontak, quick links, sertifikasi/tautan dokumen, dan copyright sebagaimana inventaris. Kelompok dan urutan final mengikuti audit desain dan keputusan pemilik.
- Semua item menu wajib memiliki tepat satu target; maksimal tiga tingkat termasuk akar sesuai Content Contract.

## 5. Breadcrumb

| Jenis halaman | Breadcrumb | Rantai konseptual | Keputusan |
|---|---|---|---|
| Homepage | Tidak | — | Homepage root |
| Profil | Tidak wajib | Beranda → Profil bila desain memerlukan | Hindari breadcrumb dekoratif; halaman top-level |
| Sertifikasi | Tidak wajib | Beranda → Sertifikasi bila membantu | Top-level |
| Kontak | Tidak wajib | Beranda → Kontak bila membantu | Top-level |
| Layanan | Ya, direkomendasikan | Beranda → Layanan Kami → Nama Layanan | Kelompok “Layanan Kami” adalah parent navigasi, bukan route indeks; breadcrumb boleh memakai label non-link atau tautan homepage/parent sesuai desain tanpa menciptakan URL palsu |

Breadcrumb layanan harus menggunakan relasi parent/label yang eksplisit. Jangan menghasilkannya dengan memecah slug. Jika implementasi PRD mensyaratkan parent pageId, buat aturan representasi parent navigasi non-route yang disetujui pada kontrak proyek; jangan mengarang page target.

## 6. Internal linking

| Sumber | Target | Alasan | Penempatan | Relasi/sumber | Status |
|---|---|---|---|---|---|
| Homepage | Tujuh layanan | Menemukan penawaran utama | Service cards | serviceIds numerik pada block homepage | Wajib jika kartu ditampilkan |
| Homepage | Profil | Memahami organisasi | Ringkasan profil/CTA | pageId | Opsional sesuai konten |
| Homepage | Kontak | Tindakan inquiry | CTA utama/sekunder | pageId atau tautan kontak tervalidasi | Target CTA perlu disahkan |
| Service | Contact | Memulai konsultasi | CTA layanan | pageId | Wajib hanya jika CTA tersebut disetujui |
| Service | Service terkait | Menemukan solusi lain yang relevan | Related section | relatedServiceIds eksplisit | Opsional; jangan otomatis tampil tanpa relasi |
| About | Certificate | Memeriksa bukti kompetensi | Section sertifikasi/tautan | pageId | Opsional, relevan |
| Certificate | Contact | Meminta klarifikasi dokumen/layanan | CTA/tautan | pageId | Opsional |
| Contact/footer | Semua route penting | Navigasi global | Footer | menu pageId | Wajib sesuai menu yang disetujui |

Anchor text harus menjelaskan tujuan secara alami. Jangan menetapkan kuota tautan. Setiap CTA harus memiliki target nyata dan status target diverifikasi; jangan menganggap CTA homepage “Lihat Selengkapnya” sebagai route indeks layanan karena target yang diamati adalah homepage itu sendiri.

## 7. URL lama, redirect, dan indexability

| URL lama | URL tujuan | Keputusan |
|---|---|---|
| 22 path pada route manifest | Path yang sama | Pertahankan sebagai target migrasi awal |
| Host www/non-www | Belum ditentukan | Menunggu keputusan domain/DNS |
| Variasi trailing slash | Belum ditentukan | Tetapkan satu kebijakan dan redirect |
| `/services`, `/en/services` | Tidak ada | Tidak terkonfirmasi sebagai route; jangan membuat redirect atau halaman indeks tanpa keputusan baru |

Sitemap final hanya memuat route yang benar-benar diterbitkan, canonical, dan indexable. Robots/sitemap aktual situs lama belum berhasil diperiksa; jangan mengasumsikan isinya.

## 8. Validasi IA

- [x] Semua route baseline yang teridentifikasi dicatat.
- [x] Route ID–EN dipasangkan secara eksplisit.
- [x] Intent utama dipetakan dan keputusan gabung/pisah dicatat.
- [x] Tidak membuat route indeks layanan atau konten editorial tanpa bukti.
- [ ] ID numerik global dialokasikan melalui registry sebelum dokumen konten ditulis.
- [ ] Target menu dan relasi konten diikat ke ID numerik setelah registry diisi.
- [ ] Host, trailing slash, canonical, redirect, dan kebijakan fallback bahasa disetujui.
- [ ] Semua CTA dan tautan aktual diuji terhadap target yang disetujui.
- [ ] Struktur navigasi final disetujui pemilik.

Status: **Draft IA lengkap pada tingkat struktur; menunggu keputusan teknis/pemilik untuk butir terbuka di atas.**
