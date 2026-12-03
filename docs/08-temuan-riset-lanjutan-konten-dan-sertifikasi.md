# Temuan Riset Lanjutan: Konten, Identitas, dan Sertifikasi

Tanggal pencatatan: 3 Desember 2026  
Cakupan: pemeriksaan ulang homepage, profil, layanan, kontak, dan dokumen sertifikat yang terindeks publik.

## 1. Pembaruan temuan homepage

Homepage versi Indonesia dan Inggris kini menampilkan ringkasan profil yang relatif konsisten:
- PT Pramatek Andal Analitika bergerak di laboratorium pengujian dan konsultasi lingkungan serta K3 lingkungan kerja.
- Alur layanan dijelaskan end-to-end: konsultasi, perencanaan, sampling, pengujian, interpretasi hasil, hingga pelaporan kepada instansi terkait.
- Tujuh layanan ditampilkan sebagai ringkasan: konsultasi/perizinan lingkungan, laboratorium lingkungan, pemantauan air limbah, riksa uji K3 lingkungan kerja, biomonitoring, Greenship Building Assessment, dan RoHS & SoC.
- Footer memuat alamat Bekasi, nomor telepon, WhatsApp, email, quick access, dan empat identitas sertifikasi/registrasi.

Sumber:
- https://pramatek.co.id/
- https://www.pramatek.co.id/en

## 2. Pembaruan profil perusahaan

Halaman profil Indonesia memuat bagian:
- Profil Perusahaan
- Visi & Misi
- Core Value
- Mengapa Kami?
- Komitmen

Empat nilai inti yang tertera: Integritas & Akurasi, Kepatuhan Regulasi, Keberlanjutan, Kolaborasi & Pembelajaran. Halaman Inggris menggunakan judul “Core Values” dan uraian yang sepadan.

### Ketidaksesuaian konten yang perlu diperbaiki

Pada halaman Indonesia, deskripsi di bawah “Ketidakberpihakan” tampak mengulang uraian “Kerahasiaan Informasi”. Deskripsi “Tata Kelola yang Bertanggung Jawab” justru menjelaskan objektivitas pengujian dan konsultasi, yang pada versi Inggris ditempatkan di bawah “Impartiality”. Ini merupakan indikasi kuat salah penempatan teks/duplikasi konten pada versi Indonesia.

Versi Inggris membedakan komitmen sebagai:
- Information Confidentiality
- Impartiality
- Responsible Governance
- OHS & Environmental Commitment
- Ethics & Anti-Bribery

Rekomendasi: gunakan versi Inggris sebagai petunjuk untuk mengidentifikasi mismatch, tetapi minta pemilik konten menyetujui redaksi final bahasa Indonesia. Jangan melakukan koreksi terjemahan secara otomatis tanpa persetujuan.

Sumber:
- https://pramatek.co.id/about-us
- https://www.pramatek.co.id/en/about-us

## 3. Bukti dokumen penunjukan PJK3 tahun 2025

Sebuah PDF publik berjudul “SKP PJK3 Pramatek 2025” dapat ditemukan pada situs. Hasil ekstraksi menyatakan keputusan penunjukan PT Pramatek Andal Analitika sebagai Perusahaan Jasa Keselamatan dan Kesehatan Kerja bidang Lingkungan Kerja dan Bahan Berbahaya, ditetapkan 10 Juli 2025. Masa penunjukan disebut berlaku dua tahun sejak tanggal penetapan.

URL:
https://pramatek.co.id/public/assets/image/certificate/Sertifikat%20PJK3/SKP%20PJK3%20Pramatek%202025.pdf

Implikasi dokumentasi:
- Ini merupakan bukti tambahan bahwa situs memiliki dokumen PJK3 yang lebih spesifik daripada sekadar gambar logo sertifikasi di footer.
- Jangan menampilkan dokumen sebagai “masih berlaku” tanpa pemeriksaan tanggal dan status terbaru pada saat peluncuran.
- Jika halaman Sertifikasi akan dibuat, setiap kartu sertifikat sebaiknya memiliki nama dokumen, penerbit, nomor, tanggal, masa berlaku, ruang lingkup, dan tautan dokumen asli yang telah diperiksa manual.
- Perlu konfirmasi pemilik apakah PDF boleh ditampilkan/diunduh secara publik dan apakah versi terbaru tersedia.

## 4. Registrasi Laboratorium Lingkungan 2025

PDF registrasi publik menunjukkan:
- Surat bertanggal 24 April 2025.
- Nomor registrasi yang diekstrak: 00216/LPJ/LABLING-1/LRK/KLH.
- Masa berlaku pada lampiran disebut sampai 21 Juni 2027.
- Lampiran berisi ruang lingkup parameter terregistrasi.

Namun ekstraksi teks surat memuat ketidaksesuaian pada salah satu kalimat rujukan yang menyebut entitas lain, sementara alamat surat dan tujuan surat merujuk kepada PT Pramatek Andal Analitika. Ada pula kemungkinan variasi ejaan nomor registrasi pada hasil OCR. Karena ini dokumen resmi, jangan menormalisasi atau menyalin nomor dan nama dari OCR saja. Cocokkan langsung dengan PDF visual dan minta pemilik mengonfirmasi salinan final.

URL:
https://pramatek.co.id/public/assets/image/certificate/Sertifikat%20KLHK/Registrasi%20KLHK%202025.pdf

## 5. Kontak dan CTA

Halaman kontak yang terindeks menyatakan pengguna diminta mengisi formulir dan perusahaan akan menanggapi secepat mungkin. Kontak yang ditampilkan:
- Alamat: Jl. Dr. Ratna No. 108 A, Jatikramat, Jatiasih, Kota Bekasi 17421 Jawa Barat – Indonesia.
- Telepon: +62 21-22106968.
- WhatsApp: +62 899-2829-100.
- Email: info@pramatek.co.id.

Hal yang belum dapat dipastikan dari ekstraksi:
- Atribut dan label seluruh field form saat ini.
- Apakah pesan dikirim ke backend, email, atau CRM.
- Validasi server, notifikasi, proteksi spam, dan pesan sukses/gagal.
- Apakah tombol WhatsApp menggunakan deep link dengan teks awal.
- Apakah form memuat persetujuan privasi.

Sumber:
https://pramatek.co.id/contact-us

## 6. Dampak terhadap rancangan Astro

- Buat data sertifikasi terpisah dari dekorasi logo footer. Satu dokumen dapat memiliki metadata dan ruang lingkup sendiri.
- Simpan tanggal berlaku sebagai data terstruktur, tetapi status “berlaku” harus dihitung/ditinjau terhadap tanggal peluncuran dan konfirmasi pemilik.
- Jangan menjadikan klaim “terakreditasi/terdaftar/ditunjuk” sebagai teks statis yang tidak bisa diperbarui.
- Siapkan CTA kontak yang dapat dikonfigurasi: telepon, WhatsApp, email, dan form.
- Pisahkan konten profil ID dan EN serta catat persetujuan untuk koreksi mismatch bahasa Indonesia.

## 7. Batasan

Temuan ini berasal dari halaman publik dan ekstraksi dokumen yang terindeks. Tidak ada autentikasi ke sistem internal, pemeriksaan legal dari instansi penerbit, pengujian backend form, ataupun konfirmasi dari pemilik perusahaan. Status dokumen dan klaim legal wajib diverifikasi sebelum publikasi.

 
## 8. Pemeriksaan silang isi dokumen resmi yang terindeks (3 Desember 2026)

Pemeriksaan ulang terhadap ekstraksi PDF publik menghasilkan beberapa anomali yang perlu diprioritaskan untuk konfirmasi pemilik dan pemeriksaan visual dokumen asli.

### Registrasi Laboratorium Lingkungan 2025
- Surat bertanggal 24 April 2025 ditujukan kepada Direktur PT Pramatek Andal Analitika.
- Pada butir 2, teks hasil ekstraksi menyebut “Direktur PT. Jababeka Infrastruktur” sebagai pemohon yang disetujui. Ini tidak konsisten dengan penerima surat dan konteks dokumen.
- Pada lampiran halaman 3, nama laboratorium hasil ekstraksi terbaca “PT. Pramatek Andai Analitika”, berbeda dari nama badan usaha yang benar di bagian surat.
- Nomor registrasi pada hasil ekstraksi halaman lampiran terbaca dengan variasi karakter dibanding halaman surat. Jangan menormalisasi nomor dari OCR.
- Masa berlaku yang tertulis pada surat/lampiran sampai 21 Juni 2027.

Ini merupakan anomali pada teks dokumen yang dipublikasikan/hasil ekstraksinya, bukan kesimpulan mengenai validitas dokumen atau status registrasi. Minta pemilik mengonfirmasi salinan PDF final dan, bila perlu, meminta klarifikasi/pembetulan dari penerbit. Jangan menyalin potongan kalimat atau ejaan bermasalah ke konten situs baru.

### Sertifikat akreditasi KAN
PDF sertifikat LP-1655-IDN yang terindeks mencantumkan PT Pramatek Andal Analitika, SNI ISO/IEC 17025:2017, ditetapkan 22 Juni 2022 dan berlaku hingga 21 Juni 2027. Sertifikat juga memuat ketentuan reproduksi yang membatasi reproduksi sebagian tanpa izin tertulis KAN. Periksa versi dokumen terbaru yang ditautkan halaman Sertifikasi (LP 1655 IDN (L) AMD1_2026.pdf); pencarian nama file persis belum menemukan salinan yang dapat dibaca dalam pemeriksaan ini. Jangan mengganti dokumen baru dengan PDF lama tanpa verifikasi.

### Penunjukan PJK3 2025
PDF yang terindeks menyatakan penunjukan PT Pramatek Andal Analitika sebagai PJK3 bidang Lingkungan Kerja dan Bahan Berbahaya, ditetapkan 10 Juli 2025, berlaku dua tahun sejak tanggal penetapan. Tanggal akhir perkiraan berdasarkan klausul dua tahun adalah Juli 2027, tetapi status terkini tetap perlu dikonfirmasi kepada pemilik/penerbit sebelum klaim publik.

### Tindak lanjut prioritas
1. Minta pemilik memeriksa teks “Jababeka Infrastruktur” dan “Pramatek Andai Analitika” pada PDF Registrasi KLH.
2. Minta salinan/konfirmasi versi final LP-1655-IDN AMD1_2026 dan izin penggunaan sesuai ketentuan KAN.
3. Cocokkan dokumen PJK3 yang ditautkan di EN dengan kategori PJK3 ID yang saat ini menyatakan tidak ada berkas.
4. Verifikasi isi dan penerbit dua PDF ISO 9001; nama file halaman tidak boleh menjadi dasar penyebutan lembaga sertifikasi.

 
## 9. Klik langsung tautan Sertifikasi ID–EN dan verifikasi dokumen terbaru (3 Desember 2026)

Halaman publik dibuka langsung dan tautan unduhan diikuti sampai target file aktual. Ini memperbarui beberapa status yang sebelumnya masih belum diketahui.

### Amendemen lampiran akreditasi KAN
Tautan ID pada baris LP 1655 IDN (L) AMD1_2026.pdf berhasil dibuka dan mengarah ke PDF 7 halaman:
https://pramatek.co.id/storage/certificate_files/LNXTA1mNW9kKwmDHIxU89KWm474DOZPzyaBvieqc.pdf

Isi yang dapat diekstrak:
- Laboratorium Penguji PT. Pramatek Andal Analitika.
- Akreditasi SNI ISO/IEC 17025:2017, nomor LP-1655-IDN.
- Masa berlaku akreditasi yang tertulis: 30 April 2025 sampai 28 April 2030.
- Amendemen ke-1 ditetapkan 27 Februari 2026.
- Dokumen menyatakan amendemen menggantikan lampiran sertifikat akreditasi LP-1655-IDN dan Supl-1.
- Catatan halaman terakhir membatasi penggandaan lampiran kecuali seluruhnya tanpa persetujuan tertulis KAN.

Penting: PDF ini adalah amendemen lampiran ruang lingkup, bukan otomatis pengganti semua halaman sertifikat utama. Simpan sebagai dokumen lampiran/amendemen dengan relasi ke sertifikat induk. Periksa kebutuhan izin reproduksi sebelum menyalin/menampilkan ulang.

### Ketidaksamaan daftar PJK3 ID–EN terkonfirmasi
Halaman ID yang dibuka hari ini menampilkan “Tidak ada berkas” di kategori PJK3. Halaman EN yang dibuka pada pemeriksaan crawl terbaru menampilkan PDF SKP PJK3 2025 dan JPG pendamping. PDF EN dapat dibuka dan menyebut:
- PT Pramatek Andal Analitika.
- Penunjukan sebagai PJK3 bidang Lingkungan Kerja dan Bahan Berbahaya.
- Ditetapkan 10 Juli 2025.
- Masa penunjukan dua tahun sejak tanggal penetapan.

Ini merupakan ketidaksamaan konten nyata pada daftar unduhan ID dan EN. Perlu konfirmasi apakah PDF tersebut harus ditampilkan pada ID dan apakah ada dokumen pembaruan. Jangan mengubah halaman sumber atau mengasumsikan status hukum hanya dari tanggal dokumen.

### Identitas penerbit sertifikat ISO 9001
Dua PDF pada halaman EN berhasil dibuka:
- File tampilan KAN: sertifikat nomor ID006523 diterbitkan Bureau Veritas Indonesia, ISO 9001:2015, siklus mulai 18 Desember 2025, tanggal kedaluwarsa 17 Desember 2028.
- File tampilan UKAS: sertifikat nomor ID006522 diterbitkan Bureau Veritas Certification Holding SAS - UK Branch, ISO 9001:2015, siklus mulai 18 Desember 2025, tanggal kedaluwarsa 17 Desember 2028.

Nama file/label KAN dan UKAS tidak sesuai dengan penerbit yang terbaca pada isi PDF. Minta pemilik mengonfirmasi penamaan dan pengelompokan yang benar sebelum publikasi ulang.

### Pengulangan struktur halaman Sertifikasi
Pembukaan halaman ID hari ini menampilkan kelompok kategori dan daftar file berulang empat kali pada hasil ekstraksi. Halaman EN juga menunjukkan pola pengulangan. Ini masih merupakan fakta ekstraksi, bukan bukti bahwa empat blok tampil bersamaan. Screenshot dan pemeriksaan DOM/browser tetap diperlukan untuk mengetahui apakah berasal dari tab, accordion, carousel, atau markup responsif.

Sumber langsung:
- https://pramatek.co.id/certificate
- https://pramatek.co.id/en/certificate
- PDF amendemen KAN di atas
- PDF PJK3 dan ISO 9001 yang ditautkan dari halaman EN.
