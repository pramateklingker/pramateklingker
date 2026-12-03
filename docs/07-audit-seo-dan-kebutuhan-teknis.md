# Audit SEO dan Kebutuhan Teknis

Tanggal pemeriksaan: 3 Desember 2026  
Status: audit awal berbasis halaman publik; belum merupakan audit Lighthouse, Search Console, atau inspeksi source HTML penuh.

## 1. Temuan yang dapat dikonfirmasi

- Situs memiliki versi Bahasa Indonesia dan Inggris, dengan halaman Inggris menggunakan prefiks `/en`.
- Slug Inggris tidak selalu merupakan terjemahan literal slug Indonesia. Contoh yang terkonfirmasi: `/en/services/environmental-consulting-licensing`, `/en/services/environmental-laboratory`, dan `/en/services/occupational-health-safety-ohs-workplace-environmental-testing`.
- Navigasi pada halaman layanan versi Inggris menampilkan tautan ke seluruh tujuh layanan, Company Profile, Certification, Contact, dan pilihan bahasa.
- Footer halaman layanan menampilkan informasi alamat, telepon, WhatsApp, email, tautan cepat, empat gambar sertifikasi/registrasi, dan copyright tahun 2024.
- Halaman Environmental Consulting & Licensing memiliki daftar dokumen/layanan yang rinci: AMDAL (KA-ANDAL, ANDAL), RKL-RPL, UKL-UPL, SPPL, DELH, DPLH, ANDALALIN, Detailed RKL-RPL, persetujuan teknis pengelolaan air limbah (BMAL), persetujuan teknis emisi (BME), rincian teknis limbah B3, Surat Layak Operasi, dan pemantauan lingkungan.

## 2. Pemeriksaan crawlability

Percobaan membuka URL berikut tidak menghasilkan konten yang dapat diperiksa melalui alat penelusuran:
- `https://pramatek.co.id/robots.txt`
- `https://pramatek.co.id/sitemap.xml`
- `https://pramatek.co.id/sitemap_index.xml`

Hasil tersebut **tidak membuktikan** file-file itu tidak ada atau mengembalikan 404. Perlu pemeriksaan langsung dengan browser/curl atau dari server saat implementasi. Jangan menyalin asumsi bahwa situs sumber tidak memiliki sitemap.

## 3. Metadata yang belum dapat diverifikasi

Belum tersedia bukti yang cukup untuk mencatat nilai aktual:
- HTML `title` per halaman.
- Meta description.
- Canonical URL.
- `hreflang` dan `x-default`.
- Open Graph dan Twitter Card metadata.
- Structured data JSON-LD.
- Robots meta/header.
- Status HTTP, redirect, dan canonical host www/non-www.
- Performa Core Web Vitals dan ukuran halaman.

Nilai-nilai tersebut harus diinspeksi dari source HTML atau browser developer tools. Jangan menganggap judul yang tampil sebagai H1 sama dengan tag title.

## 4. Rekomendasi SEO untuk versi Astro

### Metadata per halaman dan bahasa

Buat satu komponen/layout metadata yang menerima:
- `title`
- `description`
- `canonical`
- `lang`
- `alternates` untuk pasangan bahasa
- `ogTitle`, `ogDescription`, `ogImage`
- `robots` bila ada kebutuhan khusus

Setiap rute harus menghasilkan title dan description yang unik serta relevan dengan isi halaman. Hindari satu deskripsi generik untuk seluruh layanan.

### Canonical dan hreflang

- Tetapkan satu host kanonis (www atau non-www) setelah keputusan deployment.
- Gunakan URL absolut HTTPS untuk canonical.
- Hubungkan halaman ID dan EN yang benar-benar merupakan pasangan terjemahan melalui `hreflang`.
- Jangan membangun pasangan bahasa dengan sekadar mengganti prefix `/en`; gunakan mapping slug eksplisit karena slug berbeda.
- Sertakan `x-default` hanya jika ada halaman pemilih bahasa/default yang sesuai.

### Sitemap dan robots

- Generate sitemap dari daftar rute publik yang benar-benar tersedia.
- Cantumkan kedua bahasa dan URL canonical final.
- Jangan masukkan halaman draft, redirect, duplikat, atau halaman noindex.
- Tambahkan URL sitemap ke robots.txt setelah sitemap diuji.
- Pastikan robots.txt tidak memblokir CSS, JavaScript, font, atau gambar yang diperlukan untuk rendering.

### Structured data

Pertimbangkan:
- `Organization` untuk identitas perusahaan dan kontak.
- `LocalBusiness` hanya jika tipe bisnis yang tepat dapat dipertanggungjawabkan; jangan memilih subtype secara spekulatif.
- `Service` untuk halaman layanan bila deskripsinya konsisten dengan konten yang terlihat.
- `BreadcrumbList` bila breadcrumb benar-benar ditampilkan.

Data legal perusahaan, alamat, nomor telepon, dan klaim sertifikasi harus dikonfirmasi sebelum dimasukkan ke structured data.

### Konten dan heading

- Satu H1 utama per halaman.
- Gunakan H2 untuk kelompok konten utama dan H3 untuk kategori/parameter.
- Jangan mengubah daftar parameter menjadi gambar teks; pertahankan sebagai HTML yang dapat diakses dan diindeks.
- Sediakan alt text yang menjelaskan fungsi/konten gambar, bukan sekadar mengulang keyword.
- Pastikan navigasi internal antar-layanan, profil, sertifikasi, dan kontak tetap berupa tautan HTML yang dapat diikuti crawler.

## 5. Kebutuhan teknis Astro yang mulai terlihat

1. **Routing bilingual eksplisit:** data route map untuk pasangan slug ID/EN.
2. **Data-driven service pages:** satu template halaman layanan dengan data tiap bahasa.
3. **Layout global:** header, language switcher, footer, dan metadata.
4. **SEO helpers:** canonical, hreflang, Open Graph, JSON-LD, sitemap.
5. **Asset pipeline:** daftar aset terverifikasi, alt text, optimasi format dan ukuran.
6. **Form kontak:** validasi client/server, proteksi spam, status sukses/gagal, dan kebijakan privasi.
7. **Redirect map:** pertahankan URL lama bila slug atau struktur URL berubah.
8. **404 dan error handling:** halaman tidak ditemukan dalam dua bahasa.

## 6. Pemeriksaan lanjutan sebelum implementasi

- Inspeksi source HTML pada homepage dan seluruh 11 halaman ID; ulangi untuk pasangan EN.
- Catat title, description, canonical, hreflang, OG, heading hierarchy, dan structured data aktual.
- Uji semua URL dengan status HTTP dan redirect chain.
- Periksa robots.txt dan sitemap dari browser/curl.
- Jalankan Lighthouse pada desktop dan mobile untuk homepage, satu halaman profil, satu layanan, dan kontak.
- Uji navigasi keyboard, label form, kontras, dan alt text.
- Konfirmasi apakah copyright 2024 dipertahankan atau diperbarui oleh pemilik.

## Sumber publik yang diperiksa

- Homepage: https://pramatek.co.id/
- Homepage Inggris: https://pramatek.co.id/en
- Environmental Consulting & Licensing: https://pramatek.co.id/en/services/environmental-consulting-licensing

---
Catatan: rekomendasi di dokumen ini adalah target kualitas untuk situs Astro, bukan klaim bahwa situs sumber saat ini sudah atau belum memenuhi praktik tersebut.

 
## 7. Revalidasi label judul halaman publik (3 Desember 2026)

Pembukaan langsung URL /about-us, /en/about-us, /contact-us, dan /en/contact-us mengembalikan label judul yang sama: “Kontak Kami - PT Pramatek Andal Analitika”. Isi kedua halaman profil adalah Company Profile, Vision & Mission, Core Values, Why Choose Us?, dan Commitments; isi kedua halaman kontak adalah formulir Contact Us.

Ini adalah anomali judul yang terkonfirmasi pada hasil pembukaan halaman. Source HTML mentah belum diperiksa sehingga belum dapat dipastikan apakah nilai tersebut berasal langsung dari tag <title> atau metadata/lapisan crawl. Tindak lanjut: periksa tag title, meta description, canonical, hreflang, Open Graph, dan structured data untuk seluruh rute ID/EN. Jangan menyamakan judul hasil crawl dengan H1.
