# Pemetaan URL Multilingual dan Audit Aset Layanan

Tanggal: 3 Desember 2026

## 1. Pemetaan halaman Indonesia–Inggris

| Halaman | URL Indonesia | URL Inggris | Status |
|---|---|---|---|
| Beranda | https://pramatek.co.id/ | https://www.pramatek.co.id/en | Kedua versi ditemukan |
| Profil | https://pramatek.co.id/about-us | https://www.pramatek.co.id/en/about-us | Kedua versi ditemukan |
| Konsultasi & Perizinan Lingkungan | https://pramatek.co.id/services/konsultasi-perizinan-lingkungan | https://pramatek.co.id/en/services/environmental-consulting-licensing | Pasangan semantik; perlu cek switcher |
| Laboratorium Lingkungan | https://pramatek.co.id/services/laboratorium-lingkungan | https://pramatek.co.id/en/services/environmental-laboratory | Pasangan semantik; perlu cek switcher |
| Pemantauan Kualitas Air Limbah | https://pramatek.co.id/services/pemantauan-kualitas-air-limbah | Belum ditemukan URL detail | Terbuka |
| Riksa Uji K3 Lingkungan Kerja | https://pramatek.co.id/services/riksa-uji-k3-lingkungan-kerja | https://pramatek.co.id/en/services/occupational-health-safety-ohs-workplace-environmental-testing | EN ditemukan; pasangan perlu konfirmasi |
| Biomonitoring | https://pramatek.co.id/services/biomonitoring | https://www.pramatek.co.id/en/services/biomonitoring | EN ditemukan; pasangan perlu konfirmasi |
| Greenship Building Assessment | https://pramatek.co.id/services/greenship-building-assessment | https://pramatek.co.id/en/services/greenship-building-assessment | Kedua versi teridentifikasi |
| RoHS & SoC Test | https://pramatek.co.id/services/rohs-soc-test | Belum ditemukan URL detail | Terbuka |
| Sertifikasi | https://pramatek.co.id/certificate | Belum ditemukan URL EN | Terbuka |
| Kontak | https://pramatek.co.id/contact-us | Belum ditemukan URL EN | Terbuka |

Catatan: pasangan layanan tertentu merupakan pencocokan berdasarkan judul/isi dan slug, bukan konfirmasi melalui language switcher. Perbedaan host www dan non-www muncul pada indeks publik; Astro sebaiknya menetapkan satu host kanonis.

## 2. Perbedaan konten yang terlihat

- Homepage ID dan EN sama-sama menampilkan tujuh layanan dan alur konsultasi, perencanaan, sampling, pengujian, interpretasi, dan pelaporan.
- Profil ID memuat uraian pada bagian Ketidakberpihakan yang tampak mengulang Kerahasiaan Informasi. Uraian objektivitas justru muncul pada Tata Kelola yang Bertanggung Jawab. Versi EN membedakan Information Confidentiality, Impartiality, dan Responsible Governance. Minta redaksi final kepada pemilik.
- Homepage EN menamai layanan sebagai Environmental Consulting & Licensing, Environmental Laboratory, Wastewater Quality Monitoring, OHS Workplace Environmental Testing, Biomonitoring, Greenship Building Assessment, dan RoHS & SoC Testing.

## 3. Konten layanan EN yang ditemukan

- Environmental Consulting & Licensing: AMDAL, RKL-RPL, UKL-UPL, SPPL, DELH, DPLH, ANDALALIN, persetujuan teknis air limbah/emisi, rincian teknis limbah B3, dan pemantauan.
- Environmental Laboratory: kualitas udara, air, tanah, lumpur, dan biota.
- OHS Workplace Environmental Testing: faktor fisika, kimia, biologi, higiene sanitasi, kualitas udara dalam ruang, dan pengurusan SUKET.
- Biomonitoring: parameter organik benzena, toluena, xilena, aseton, MIBK; serta logam Pb, Hg, Cd, Cr6+, As.
- Greenship Building Assessment: kualitas air dan indoor health & comfort.
- Detail EN untuk wastewater dan RoHS & SoC belum ditemukan pada pemeriksaan ini.

## 4. Aset yang URL-nya sudah diketahui

| ID | Fungsi | URL |
|---|---|---|
| IMG-001 | Homepage hero 1 | https://www.pramatek.co.id/storage/sliders/oSer80BxlOsWRntWbSmqHLTGuAkVMf0ji624cE92.webp |
| IMG-002 | Homepage hero 2 | https://www.pramatek.co.id/storage/sliders/4ubCLmvKnOxRsDorm7Q58hBDhBhcHr51rpL9k8OD.webp |
| IMG-003 | Homepage hero 3 | https://www.pramatek.co.id/storage/sliders/nxCkf0GePZhf2KxAy9SkS7mQ9JvCTomZrw5QYaVF.webp |
| IMG-004 | Visual About Us | https://www.pramatek.co.id/storage/landing-page/about-us/m03AVK6OCvCQCnWz7bKrworlsXV27KKvIGbE5Tiq.webp |
| IMG-005 | Logo web | https://www.pramatek.co.id/assets/image/logo-web-2.png |

## 5. Audit visual layanan: status

Ekstraksi halaman EN memperlihatkan label gambar pengenal pada beberapa halaman, tetapi URL file spesifik belum diekstrak. Jangan menebak nama file hash atau memakai satu gambar untuk semua layanan.

| Layanan | Bukti gambar | URL aset spesifik | Status |
|---|---|---|---|
| Environmental Consulting & Licensing | Image label layanan ditemukan | Belum diketahui | Inspeksi DOM diperlukan |
| Environmental Laboratory | Image label layanan ditemukan | Belum diketahui | Inspeksi DOM diperlukan |
| Wastewater Quality Monitoring | Belum terverifikasi | Belum diketahui | Inspeksi halaman |
| OHS Workplace Environmental Testing | Visual pengenal terdeteksi | Belum diketahui | Inspeksi DOM diperlukan |
| Biomonitoring | Image label layanan ditemukan | Belum diketahui | Inspeksi DOM diperlukan |
| Greenship Building Assessment | Image label layanan ditemukan | Belum diketahui | Inspeksi DOM diperlukan |
| RoHS & SoC | Belum terverifikasi | Belum diketahui | Inspeksi halaman |

Checklist saat browser audit: URL gambar, varian resolusi, dimensi, rasio aspek, format, ukuran file, alt text, background-vs-img, aset mobile, gambar tambahan dalam konten, dan hak penggunaan.

## 6. Routing multilingual Astro

Pertahankan path lama jika memungkinkan: / untuk ID home, /en/ untuk EN home, /about-us dan /en/about-us, /services/[slug] dan /en/services/[slug]. Setiap konten harus menyimpan pasangan path secara eksplisit. Language switcher jangan sekadar menambahkan prefix /en karena pasangan halaman belum lengkap. Jika halaman terjemahan belum ada, jangan arahkan ke 404.

## 7. Sumber

- https://pramatek.co.id/
- https://www.pramatek.co.id/en
- https://pramatek.co.id/about-us
- https://www.pramatek.co.id/en/about-us
- https://pramatek.co.id/en/services/environmental-consulting-licensing
- https://pramatek.co.id/en/services/environmental-laboratory
- https://pramatek.co.id/en/services/occupational-health-safety-ohs-workplace-environmental-testing
- https://www.pramatek.co.id/en/services/biomonitoring
- https://pramatek.co.id/en/services/greenship-building-assessment

## 8. Batasan

Belum dilakukan crawling menyeluruh, ekstraksi semua atribut HTML, verifikasi language switcher, atau screenshot desktop/mobile. URL dan aset yang belum ditemukan tetap ditandai terbuka.