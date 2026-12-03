# Peta Situs dan Navigasi — Pramatek

Tanggal pemeriksaan: 2026-12-03

## Ringkasan

Situs publik yang diperiksa menampilkan halaman beranda, halaman profil perusahaan, halaman kontak, serta tujuh halaman layanan. Halaman layanan terhubung melalui menu/dropdown **Layanan Kami** dan tautan silang di bagian bawah halaman.

## Inventaris URL Bahasa Indonesia

| Halaman | URL | Status pemeriksaan |
|---|---|---|
| Beranda | https://pramatek.co.id/ | Terbaca |
| Tentang Kami / Profil Perusahaan | https://pramatek.co.id/about-us | Terbaca |
| Kontak Kami | https://pramatek.co.id/contact-us | Terbaca |\n| Sertifikasi | https://pramatek.co.id/certificate | Terbaca; diaudit pada dokumen 09 dan 10 |
| Konsultasi & Perizinan Lingkungan | https://pramatek.co.id/services/konsultasi-perizinan-lingkungan | Terbaca |
| Laboratorium Lingkungan | https://pramatek.co.id/services/laboratorium-lingkungan | Terbaca |
| Pemantauan Kualitas Air Limbah | https://pramatek.co.id/services/pemantauan-kualitas-air-limbah | Terbaca |
| Riksa Uji K3 Lingkungan Kerja | https://pramatek.co.id/services/riksa-uji-k3-lingkungan-kerja | Terbaca |
| Biomonitoring | https://pramatek.co.id/services/biomonitoring | Terbaca |
| Greenship Building Assessment | https://pramatek.co.id/services/greenship-building-assessment | Terbaca |
| RoHS & SoC Test | https://pramatek.co.id/services/rohs-soc-test | Terbaca |

Jumlah halaman utama yang teridentifikasi: **11** (1 beranda + 1 profil + 1 sertifikasi + 1 kontak + 7 layanan).

## Navigasi global yang teramati

- Logo situs.
- Menu/dropdown **Layanan Kami**.
- Tujuh tautan layanan.
- Halaman profil dan kontak terhubung dari elemen situs; struktur menu lengkap perlu diperiksa melalui browser visual.
- Bagian footer berisi identitas perusahaan, alamat, telepon, WhatsApp, email, akses cepat, serta gambar/tautan sertifikasi.

## Struktur hubungan halaman

```text
/
├── /about-us
├── /contact-us
└── /services
    ├── /konsultasi-perizinan-lingkungan
    ├── /laboratorium-lingkungan
    ├── /pemantauan-kualitas-air-limbah
    ├── /riksa-uji-k3-lingkungan-kerja
    ├── /biomonitoring
    ├── /greenship-building-assessment
    └── /rohs-soc-test
```

Catatan: `/services` di atas adalah pengelompokan konseptual, bukan klaim bahwa URL indeks layanan tersebut sudah ditemukan.

## Multilingual

Hasil indeks mesin pencari juga menunjukkan versi Bahasa Inggris dengan pola URL `/en`, antara lain:

- https://www.pramatek.co.id/en
- https://www.pramatek.co.id/en/about-us
- https://www.pramatek.co.id/en/services/environmental-consulting-licensing

Perlu audit lanjutan untuk memastikan seluruh halaman Inggris, konsistensi pasangan URL Indonesia–Inggris, mekanisme pemilih bahasa, serta apakah seluruh konten memiliki terjemahan.

## Pola halaman layanan

Ketujuh halaman layanan memiliki pola umum:
1. Header dan navigasi global.
2. Gambar/visual pengenal layanan.
3. Judul halaman.
4. Paragraf ringkasan layanan.
5. Daftar kelompok layanan, kategori, atau parameter pengujian (bervariasi per halaman).
6. Tautan kembali/lanjut ke layanan lain.
7. Footer dan identitas perusahaan.

## Rekomendasi awal untuk Astro

- Gunakan satu layout global untuk header, navigasi, dan footer.
- Buat halaman layanan berbasis data agar pola layout konsisten, misalnya `src/content/services/` atau konfigurasi TypeScript.
- Pertahankan slug URL lama jika targetnya migrasi tanpa memutus tautan dan SEO.
- Tentukan strategi multilingual sebelum implementasi routing; jangan mengasumsikan hanya Bahasa Indonesia.
- Siapkan redirect bila struktur URL berubah.

## Sumber

- Beranda: https://pramatek.co.id/
- Profil: https://pramatek.co.id/about-us
- Kontak: https://pramatek.co.id/contact-us
- Halaman layanan: seluruh tujuh URL pada tabel inventaris.
- Versi Inggris: https://www.pramatek.co.id/en dan halaman terkait yang terindeks.

## Batasan pemeriksaan

Peta ini adalah inventarisasi halaman yang berhasil ditemukan melalui navigasi beranda dan pencarian indeks publik. Sitemap XML dan robots.txt tidak berhasil dibaca melalui alat pemeriksaan pada sesi ini. Halaman sertifikasi telah ditemukan pada URL /certificate. Halaman legal, artikel/blog, karier, landing page kampanye, dan endpoint lain belum dapat dinyatakan tidak ada.


## Pemeriksaan target CTA “Lihat Selengkapnya” pada homepage ID–EN (3 Desember 2026)

Tautan CTA setelah daftar layanan pada kedua homepage diikuti langsung:
- Homepage ID, teks “Lihat Selengkapnya”: target kembali ke https://pramatek.co.id/ (homepage itu sendiri).
- Homepage EN, teks “Lihat Selengkapnya”: target kembali ke https://pramatek.co.id/en (homepage itu sendiri).

Dengan demikian CTA tersebut tidak mengarah ke halaman indeks layanan terpisah pada saat pemeriksaan. URL /services dan /en/services yang dicoba secara langsung tidak berhasil dibaca oleh alat pemeriksaan; jangan menyimpulkan bahwa halaman indeks pasti tidak ada hanya dari kegagalan akses tersebut. Namun target href CTA yang teramati secara langsung adalah self-link ke homepage masing-masing bahasa.
