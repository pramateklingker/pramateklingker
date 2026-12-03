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
