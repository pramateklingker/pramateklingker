# Audit Halaman Sertifikasi dan Kontak

Tanggal: 3 Desember 2026  
Sumber: halaman publik `/certificate` dan `/contact-us`, termasuk tautan unduhan yang terdaftar pada halaman.

## 1. Halaman Sertifikasi

URL: https://pramatek.co.id/certificate

Halaman menampilkan kelompok dokumen berikut:

| Kelompok | Berkas yang ditampilkan | Catatan |
|---|---|---|
| ISO/IEC 17025:2017 | Sertifikat KAN.jpg; LP 1655 IDN (L) AMD1_2026.pdf | Ada dua tautan unduhan yang ditampilkan. |
| Penunjukan PJK3 dari Kementerian tenaga Kerja | “Tidak ada berkas” pada daftar halaman | Tidak konsisten dengan PDF SKP PJK3 2025 yang ditemukan pada direktori publik situs. |
| Surat Registrasi Laboratorium Lingkungan dari Kementerian Lingkungan Hidup | Registrasi KLHK 2025_page-0001.jpg sampai page-0005.jpg | Lima berkas gambar terpisah. |
| ISO 9001:2015 | SERTIFIKAT_ISO_9001_2015_KAN_PRAMATEK.pdf; SERTIFIKAT_ISO_9001_2015_UKAS_PRAMATEK.pdf | Dua berkas unduhan. |

### Temuan anomali

1. Ekstraksi halaman menampilkan kelompok sertifikasi berulang beberapa kali. Ini bisa berasal dari struktur tab/slider atau duplikasi DOM untuk layout responsif, tetapi belum dapat dipastikan tanpa inspeksi browser.
2. Bagian PJK3 menampilkan “Tidak ada berkas”, padahal direktori aset publik memiliki PDF `SKP PJK3 Pramatek 2025.pdf`. Perlu diperiksa apakah file belum ditautkan pada CMS, apakah PDF tersebut sudah diganti, atau apakah memang sengaja tidak ditampilkan.
3. Daftar ISO/IEC 17025 mencantumkan file `LP 1655 IDN (L) AMD1_2026.pdf`, sedangkan inventaris aset sebelumnya memiliki URL sertifikat KAN versi terdahulu. Perlu memperbarui inventaris aset setelah target tautan aktual diunduh/diperiksa.
4. Nama kelompok PJK3 menggunakan kapitalisasi dan istilah yang tidak konsisten. Standarkan hanya setelah persetujuan pemilik.

### Rekomendasi struktur data Astro

Satu kategori sertifikasi sebaiknya menjadi satu objek dengan daftar dokumen:

- `id`: slug internal stabil.
- `title.id` / `title.en`.
- `documents[]`: nama file, URL/path, format, bahasa, tanggal dokumen, masa berlaku, nomor, penerbit, dan status verifikasi.
- `displayOrder`.
- `showOnFooter`: boolean untuk membedakan daftar dokumen lengkap dengan logo footer.

Jangan menampilkan label “berlaku” otomatis hanya karena dokumen masih dapat diunduh. Status legal perlu ditinjau pada tanggal publikasi dan disetujui pemilik.

## 2. Halaman Kontak

URL: https://pramatek.co.id/contact-us

Konten form yang berhasil diekstrak:
- Nama
- Alamat Email
- Nomor telepon
- Pesan
- Tombol Kirim

Teks pengantar menyatakan pengunjung dapat mengisi formulir dan perusahaan akan menanggapi sesegera mungkin.

Informasi kontak:
- Alamat: Jl. Dr. Ratna No. 108 A, Jatikramat, Jatiasih, Kota Bekasi 17421 Jawa Barat – Indonesia.
- Telepon: +62 21-22106968 (footer juga menampilkan format lokal (021) 2210-6968).
- WhatsApp: +62 899-2829-100.
- Email: info@pramatek.co.id.
- Google Maps iframe tersedia pada halaman.

### Rekomendasi implementasi form

- Gunakan label eksplisit yang terhubung ke setiap input.
- Tentukan field wajib dan format validasi bersama pemilik.
- Validasi ulang di server, bukan hanya browser.
- Berikan status loading, sukses, dan gagal yang dapat diakses.
- Tambahkan rate limiting dan proteksi spam yang tidak mengganggu pengguna.
- Jangan mengirim isi pesan ke layanan pihak ketiga tanpa persetujuan dan kebijakan privasi yang sesuai.
- Tentukan tujuan pengiriman (email/API/CRM), retensi data, dan penanggung jawab sebelum implementasi.
- Pertahankan nomor telepon dan WhatsApp sebagai tautan `tel:` dan `https://wa.me/` setelah URL tujuan diverifikasi.

## 3. Pekerjaan verifikasi berikutnya

1. Buka dan periksa visual setiap dokumen sertifikat, terutama file AMD1_2026.
2. Periksa target URL dari setiap tombol “Unduh” dan validasi format file.
3. Konfirmasi mengapa berkas PJK3 2025 belum muncul di daftar halaman Sertifikasi.
4. Inspeksi halaman pada desktop dan mobile untuk mengetahui apakah pengulangan konten berasal dari tabs, carousel, atau markup duplikat.
5. Uji form secara terkontrol hanya dengan izin pemilik; jangan mengirim pesan uji ke alamat produksi tanpa persetujuan.
6. Verifikasi tujuan WhatsApp, nomor telepon, dan titik peta.

## 4. Batasan

Audit ini menggunakan teks dan tautan yang dapat diekstrak dari halaman. Ia belum menguji pengunduhan file, pengiriman form, tampilan pixel-perfect, validitas hukum sertifikat, atau status akreditasi melalui badan penerbit.

## 5. Pembaruan pemeriksaan silang versi bahasa Inggris

Halaman EN terverifikasi melalui tautan navigasi homepage:
- Sertifikasi: https://www.pramatek.co.id/en/certificate
- Kontak: https://www.pramatek.co.id/en/contact-us

Halaman kontak EN menampilkan field Name, Email Address, Phone Number, Message, tombol Submit, alamat, iframe Google Maps, telepon, WhatsApp, dan email. Ini mengonfirmasi bahwa versi EN juga memiliki form kontak.

Halaman Sertifikasi EN memiliki perbedaan isi dengan halaman ID: bagian PJK3 berisi PDF dan JPG, Registrasi KLH memiliki PDF gabungan selain lima JPG, dan daftar ISO 9001 menggunakan nama file yang sama tetapi isi PDF terbaca sebagai sertifikat Bureau Veritas bernomor ID006523 dan ID006522.

Halaman ID masih menampilkan “Tidak ada berkas” untuk PJK3. Ini bukan sekadar file yatim di direktori publik; dokumen PJK3 sudah ditautkan pada halaman EN. Perbedaan ini perlu diputuskan pemilik konten.

Rujukan metadata dokumen dan URL target EN ditambahkan ke docs/10-inventaris-tautan-unduhan.md.

Sumber: https://www.pramatek.co.id/en/certificate dan https://www.pramatek.co.id/en/contact-us.
 
## 6. Revalidasi konten legal dokumen (3 Desember 2026)

Pemeriksaan ulang ekstraksi PDF yang ditautkan/tersedia publik menambahkan catatan penting:
- Registrasi KLH 2025: surat ditujukan kepada PT Pramatek Andal Analitika, tetapi butir 2 menyebut “PT. Jababeka Infrastruktur”; lampiran halaman 3 mengekstrak nama laboratorium sebagai “PT. Pramatek Andai Analitika”. Nomor registrasi juga perlu dicocokkan visual karena hasil ekstraksi menunjukkan variasi karakter. Tandai sebagai anomali dokumen untuk konfirmasi pemilik/penerbit, bukan kesimpulan legal.
- Sertifikat KAN LP-1655-IDN yang lama mencantumkan masa berlaku hingga 21 Juni 2027. Sertifikat tersebut menyatakan reproduksi sebagian tidak diperbolehkan tanpa izin tertulis KAN. Halaman ID juga mencantumkan file baru bernama LP 1655 IDN (L) AMD1_2026.pdf, tetapi pencarian persis pada pemeriksaan ini belum menemukan salinan yang dapat dibaca. Jangan memakai versi lama sebagai pengganti sebelum versi AMD1 diperiksa.
- SKP PJK3 yang terindeks ditetapkan 10 Juli 2025 dan berlaku dua tahun sejak penetapan. Status terbaru perlu dikonfirmasi sebelum menampilkan label “berlaku”.
- Dokumen ISO 9001 dengan nama file yang menyebut KAN/UKAS sebelumnya telah diekstrak sebagai sertifikat Bureau Veritas bernomor ID006523 dan ID006522. Nama file tampilan tidak boleh dipakai untuk menyimpulkan penerbit sertifikat; minta pemilik memverifikasi dokumen final.

### Tindak lanjut
- [ ] Konfirmasi dan/atau koreksi resmi PDF Registrasi KLH kepada pemilik/penerbit.
- [ ] Dapatkan dan periksa visual PDF AMD1_2026 yang benar.
- [ ] Konfirmasi status PJK3 dan dokumen terbaru.
- [ ] Konfirmasi nama badan sertifikasi yang benar untuk dua sertifikat ISO 9001.
- [ ] Periksa hak reproduksi/penayangan sertifikat KAN sebelum menyalin ke situs baru.

 
## 7. Verifikasi target unduhan terbaru melalui tautan halaman (3 Desember 2026)

### Amendemen KAN
Tautan LP 1655 IDN (L) AMD1_2026.pdf pada halaman ID berhasil diikuti ke:
https://pramatek.co.id/storage/certificate_files/LNXTA1mNW9kKwmDHIxU89KWm474DOZPzyaBvieqc.pdf

PDF 7 halaman memuat Amendemen ke-1 LP-1655-IDN, ditetapkan 27 Februari 2026. Masa berlaku akreditasi tertulis 30 April 2025 sampai 28 April 2030. Dokumen menyatakan menggantikan lampiran sertifikat LP-1655-IDN dan Supl-1. Ini adalah lampiran/amendemen ruang lingkup, bukan bukti bahwa semua dokumen sertifikat induk telah diganti. Lampiran membatasi penggandaan kecuali seluruhnya tanpa persetujuan tertulis KAN.

### PJK3 ID–EN
Halaman ID yang diperiksa langsung menampilkan “Tidak ada berkas” pada kategori PJK3. Halaman EN menautkan PDF SKP PJK3 2025 dan JPG halaman pendamping. PDF menyebut penunjukan PT Pramatek Andal Analitika sebagai PJK3 bidang Lingkungan Kerja dan Bahan Berbahaya, ditetapkan 10 Juli 2025, berlaku dua tahun sejak tanggal penetapan. Ketidaksamaan daftar unduhan ID–EN dikonfirmasi. Minta pemilik memastikan apakah dokumen harus ditambahkan ke daftar ID dan apakah tersedia versi lebih baru.

### ISO 9001
Dua target EN berhasil dibuka:
- ID006523: isi dokumen menyebut Bureau Veritas Indonesia; ISO 9001:2015; siklus mulai 18 Desember 2025; expiry 17 Desember 2028.
- ID006522: isi dokumen menyebut Bureau Veritas Certification Holding SAS - UK Branch; ISO 9001:2015; siklus mulai 18 Desember 2025; expiry 17 Desember 2028.

Nama file tampilan memuat KAN dan UKAS, tetapi badan sertifikasi di isi PDF adalah Bureau Veritas/BVCH UK Branch. Minta pemilik menyetujui label kategori dan nama file yang ditampilkan.

### Pengulangan hasil ekstraksi
Halaman Sertifikasi ID dan EN menampilkan kelompok kategori/unduhan berulang beberapa kali dalam ekstraksi. Belum dapat disimpulkan bahwa blok tersebut terlihat bersamaan; perlu screenshot dan pemeriksaan DOM pada desktop/mobile.
