# Pemetaan URL Multilingual dan Audit Aset Layanan

Tanggal pembaruan: 3 Desember 2026  
Branch: `main`

## 1. Matriks pasangan halaman Indonesia–Inggris

Seluruh 11 kelompok halaman utama memiliki URL ID dan EN yang ditemukan melalui navigasi situs atau pembukaan halaman. Keberadaan URL **tidak otomatis membuktikan kesetaraan isi**.

| Halaman | URL Indonesia | URL Inggris | Status |
|---|---|---|---|
| Beranda | https://pramatek.co.id/ | https://www.pramatek.co.id/en | Kedua versi ditemukan |
| Profil | https://pramatek.co.id/about-us | https://www.pramatek.co.id/en/about-us | Kedua URL ditemukan; halaman EN terkena bot verification pada pemeriksaan terakhir |
| Sertifikasi | https://pramatek.co.id/certificate | https://www.pramatek.co.id/en/certificate | Kedua URL ditemukan; daftar dokumen berbeda |
| Kontak | https://pramatek.co.id/contact-us | https://www.pramatek.co.id/en/contact-us | Kedua URL ditemukan; struktur form/kontak teramati |
| Konsultasi & Perizinan Lingkungan | https://pramatek.co.id/services/konsultasi-perizinan-lingkungan | https://pramatek.co.id/en/services/environmental-consulting-licensing | Kedua URL ditemukan |
| Laboratorium Lingkungan | https://pramatek.co.id/services/laboratorium-lingkungan | https://pramatek.co.id/en/services/environmental-laboratory | Kedua URL ditemukan |
| Pemantauan Kualitas Air Limbah | https://pramatek.co.id/services/pemantauan-kualitas-air-limbah | https://pramatek.co.id/en/services/wastewater-quality-monitoring | Kedua URL ditemukan melalui menu EN |
| Riksa Uji K3 Lingkungan Kerja | https://pramatek.co.id/services/riksa-uji-k3-lingkungan-kerja | https://pramatek.co.id/en/services/occupational-health-safety-ohs-workplace-environmental-testing | Kedua URL ditemukan |
| Biomonitoring | https://pramatek.co.id/services/biomonitoring | https://pramatek.co.id/en/services/biomonitoring | Kedua URL ditemukan; akses EN pernah terhambat bot verification di host www dan berhasil melalui host non-www |
| Greenship Building Assessment | https://pramatek.co.id/services/greenship-building-assessment | https://pramatek.co.id/en/services/greenship-building-assessment | Kedua URL ditemukan |
| RoHS & SoC Test | https://pramatek.co.id/services/rohs-soc-test | https://pramatek.co.id/en/services/rohs-soc-testing | Kedua URL ditemukan melalui menu EN |

Menu homepage EN menampilkan pilihan Indonesia dan English, serta tautan About Us, Certification, tujuh layanan, dan Contact. Sumber: https://www.pramatek.co.id/en.

## 2. Temuan parity konten

### Beranda

- Beranda ID dan EN menampilkan tujuh layanan yang sama, dengan nama layanan diterjemahkan.
- Keduanya menampilkan ringkasan profil, daftar layanan, CTA, dan footer.
- Hasil ekstraksi teks menampilkan kelompok tujuh layanan lebih dari sekali pada kedua bahasa. Ini bisa berasal dari dua section atau struktur DOM responsif; belum boleh disimpulkan sebagai duplikasi visual tanpa screenshot.
- Tiga aset hero ditemukan pada kedua versi. Urutan sumber gambar dalam ekstraksi EN berbeda dari ID; belum dipastikan apakah urutan slide, urutan DOM, atau efek slider.
- Footer menampilkan empat gambar sertifikasi, tetapi urutan label di versi EN berbeda dari ID.

### Profil perusahaan

Pada halaman ID yang dibuka, bagian Komitmen menampilkan:
- Kerahasiaan Informasi: uraian kerahasiaan data klien.
- Ketidakberpihakan: uraian yang sama/serupa dengan Kerahasiaan Informasi.
- Tata Kelola yang Bertanggung Jawab: uraian objektivitas pengujian dan konsultasi.

Ini merupakan indikasi kemungkinan salah penempatan teks atau konten duplikat. Minta redaksi final kepada pemilik; jangan mengoreksi terjemahan atau memindahkan paragraf berdasarkan asumsi. URL EN tersedia, tetapi akses terakhir terkena bot verification sehingga perbandingan paragraf lengkap belum dapat diulang.

### Sertifikasi

Halaman ID dan EN memiliki empat kelompok sertifikasi, tetapi berkas dan jumlah dokumen yang ditampilkan berbeda. Rincian URL, metadata dokumen, dan konflik label dicatat di `docs/09-audit-halaman-sertifikasi-dan-kontak.md` dan `docs/10-inventaris-tautan-unduhan.md`.

Perbedaan penting yang perlu konfirmasi pemilik:
- PJK3 pada halaman ID sebelumnya tercatat tanpa berkas, sementara halaman EN menyediakan dokumen.
- Halaman EN menampilkan PDF gabungan Registrasi KLH selain gambar per halaman.
- Dua dokumen ISO 9001 memiliki nama file yang mengandung KAN/UKAS, tetapi isi dokumen yang diperiksa menyebut Bureau Veritas. Jangan menyimpulkan lembaga penerbit dari nama file.

### Kontak

Halaman EN yang diperiksa memiliki field Name, Email Address, Phone Number, Message, tombol Submit, informasi alamat, peta, telepon, WhatsApp, dan email. Padanan struktur ID tercatat di dokumen audit kontak. Perlu uji perilaku submit dan validasi melalui pengujian langsung yang aman; ekstraksi halaman tidak membuktikan bahwa pengiriman form berhasil.

## 3. Aset hero halaman layanan

Tujuh dari tujuh URL gambar spesifik layanan berhasil ditemukan dari tautan yang tertanam pada halaman detail.

| Layanan | URL sumber |
|---|---|
| Konsultasi & Perizinan Lingkungan | https://pramatek.co.id/storage/services/IRWqJd5ZRoT8NcJ9JOsaMsXC5ucCH1YapdaUgInF.webp |
| Laboratorium Lingkungan | https://pramatek.co.id/storage/services/QK0iMKu6Y5jWA4tCEetcFUOz6CsK0TZXjNxfOGrl.webp |
| Riksa Uji K3 Lingkungan Kerja | https://pramatek.co.id/storage/services/mirS7W4bLutBaiLZMBAXQKiPdTMlCsGYKwvjG2KI.webp |
| Greenship Building Assessment | https://pramatek.co.id/storage/services/ZTOR03DEcY5S0DFen4NbVcIcbzGRsjJ5BX7VSwML.webp |
| Pemantauan Kualitas Air Limbah | https://pramatek.co.id/storage/services/GHvqavEAeQOPO343eGyGBwCC5lGqpN49pty61063.webp |
| RoHS & SoC Test | https://pramatek.co.id/storage/services/tTBdOwCq76nY32aJicidG8u22kB25xXGTfA7JdCB.webp |
| Biomonitoring | https://pramatek.co.id/storage/services/qUb6XPM41df1ssReV44O8Qeu2NFQJdZziyZMsRDi.webp |

URL tersebut adalah aset aktual yang ditautkan halaman, bukan hasil pencarian ilustrasi. Kecocokan foto terhadap layanan, izin penggunaan, dimensi, ukuran file, dan crop mobile belum diverifikasi.

## 4. Aset homepage dan brand yang sudah teridentifikasi

| ID | Peran | URL |
|---|---|---|
| IMG-001 | Homepage hero 1 | https://www.pramatek.co.id/storage/sliders/oSer80BxlOsWRntWbSmqHLTGuAkVMf0ji624cE92.webp |
| IMG-002 | Homepage hero 2 | https://www.pramatek.co.id/storage/sliders/4ubCLmvKnOxRsDorm7Q58hBDhBhcHr51rpL9k8OD.webp |
| IMG-003 | Homepage hero 3 | https://www.pramatek.co.id/storage/sliders/nxCkf0GePZhf2KxAy9SkS7mQ9JvCTomZrw5QYaVF.webp |
| IMG-004 | Visual About Us | https://www.pramatek.co.id/storage/landing-page/about-us/m03AVK6OCvCQCnWz7bKrworlsXV27KKvIGbE5Tiq.webp |
| IMG-005 | Logo web | https://www.pramatek.co.id/assets/image/logo-web-2.png |

Empat gambar sertifikasi footer dan URL-nya dicatat pada `docs/04-inventaris-aset.md`.

## 5. Favicon, font, dan identitas visual

- Logo web PNG sudah teridentifikasi.
- URL favicon belum terverifikasi. Percobaan membuka `/favicon.ico` dan `/apple-touch-icon.png` pada host non-www tidak berhasil melalui alat pemeriksaan. Ini **bukan bukti bahwa situs tidak memiliki favicon**.
- Font web, font-weight, palet warna, dan ikon belum berhasil diekstrak dari CSS.
- Footer logo terdeteksi sebagai elemen gambar, tetapi URL spesifiknya belum terpetakan.

## 6. Metadata dan pengukuran file

Pengukuran dimensi piksel, ukuran file byte, rasio aspek, serta pemeriksaan varian mobile belum selesai. Percobaan pengambilan file gambar langsung dari lingkungan pemeriksaan gagal; karena itu tidak ada angka dimensi atau ukuran yang dicatat sebagai fakta.

Tindak lanjut ketika tersedia browser/devtools atau akses file langsung:
1. Ambil metadata ketujuh gambar hero layanan, tiga slide homepage, gambar About, logo, dan empat gambar sertifikasi.
2. Catat format aktual, dimensi, byte, rasio aspek, dan kemungkinan varian resolusi.
3. Periksa `src`, `srcset`, `sizes`, alt text, dan apakah gambar dirender sebagai elemen img atau background.
4. Periksa font dari CSS dan file `@font-face`, serta ikon yang digunakan.
5. Simpan screenshot desktop dan mobile sebagai bukti layout.

## 7. Catatan untuk implementasi multilingual Astro

- Pertahankan path lama sejauh memungkinkan, termasuk slug ID dan EN yang tidak selalu terjemahan literal.
- Simpan pasangan route secara eksplisit per konten; jangan membangun language switcher hanya dengan menambahkan prefix `/en`.
- Tetapkan satu host kanonis (www atau non-www) setelah keputusan migrasi dan aturan redirect disetujui.
- Konten dua bahasa perlu disimpan sebagai pasangan terstruktur, tetapi dokumen sertifikasi dan link unduhan harus bisa berbeda per bahasa jika itu memang keadaan sumber yang disetujui pemilik.
- Jangan menerbitkan terjemahan yang belum disahkan atau menutupi perbedaan dokumen sertifikasi.

## 8. Sumber pemeriksaan

- Homepage ID: https://pramatek.co.id/
- Homepage EN: https://www.pramatek.co.id/en
- Profil ID: https://pramatek.co.id/about-us
- Profil EN: https://www.pramatek.co.id/en/about-us
- Sertifikasi ID: https://pramatek.co.id/certificate
- Sertifikasi EN: https://www.pramatek.co.id/en/certificate
- Kontak ID: https://pramatek.co.id/contact-us
- Kontak EN: https://www.pramatek.co.id/en/contact-us
- Halaman layanan ID dan EN sesuai matriks pada bagian 1.

## 9. Batasan audit

- Tidak dilakukan crawling penuh terhadap seluruh HTML/CSS/JS.
- Tidak ada screenshot desktop/mobile yang berhasil diperiksa pada sesi ini.
- Tidak ada pengukuran dimensi/ukuran byte karena pengambilan file gagal.
- Tidak diuji pengiriman form ke backend.
- URL route yang tersedia tidak membuktikan kesetaraan isi terjemahan.
- Hak penggunaan ulang logo, foto, dan dokumen tetap perlu persetujuan pemilik.


## 10. Pemeriksaan parity dua halaman layanan (3 Desember 2026)

### Konsultasi & Perizinan Lingkungan

Halaman ID dan EN memuat set dokumen yang secara umum sepadan: AMDAL, UKL-UPL, SPPL, DELH, DPLH, ANDALALIN, RKL-RPL rinci, persetujuan teknis BMAL/BME, rincian teknis limbah B3, Surat Layak Operasi, dan monitoring lingkungan.

Perbedaan struktur yang terlihat:
- Di ID, Ka-ANDAL, ANDAL, dan RKL-RPL ditampilkan sebagai anak AMDAL; di EN, KA-ANDAL dan ANDAL berada di bawah AMDAL sedangkan RKL-RPL tampil sebagai item tersendiri.
- Nama item di EN merupakan terjemahan dan ekspansi istilah Indonesia, misalnya Detailed RKL-RPL dan Operational Feasibility Certificate.
- Belum dapat dipastikan apakah struktur tersebut sengaja berbeda atau sekadar perbedaan penyajian daftar.

Tindak lanjut: minta pemilik menyetujui terminologi Inggris dan hierarki dokumen sebelum konten dipindahkan.

### Laboratorium Lingkungan

Halaman ID dan EN memiliki kelompok parameter yang sama:
- Kualitas udara / Air Quality.
- Kualitas air / Water Quality.
- Kualitas tanah / Soil Quality.
- Kualitas lumpur / Sludge Quality.
- Biota.

Sebagian besar daftar item berpadanan. Catatan editorial:
- Halaman ID menampilkan ejaan "Air Limbah Domestil" pada daftar Kualitas Air; kemungkinan typo dari "Domestik", tetapi perlu konfirmasi editorial.
- Halaman EN menerjemahkan item menjadi "Domestic wastewater".
- Daftar sumber emisi, jenis air, parameter tanah/lumpur, dan biota pada umumnya sepadan; ada ekspansi penjelasan istilah TCLP pada versi EN.

Sumber pembandingan:
- https://pramatek.co.id/services/konsultasi-perizinan-lingkungan
- https://pramatek.co.id/en/services/environmental-consulting-licensing
- https://pramatek.co.id/services/laboratorium-lingkungan
- https://pramatek.co.id/en/services/environmental-laboratory

Catatan: pemeriksaan ini membandingkan teks dan hierarki yang diekstrak dari halaman publik, bukan layout visual atau keabsahan ruang lingkup layanan.
