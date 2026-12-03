# Inventaris Aset Publik — Pramatek

Tanggal pemeriksaan: 2026-12-03  
Sumber: tautan gambar dan dokumen yang tertanam pada halaman publik.

## 1. Aset gambar yang berhasil diidentifikasi

URL di bawah berasal dari tautan aset yang tertanam pada beranda. Nama file bersifat hash/acak dari sistem sumber; simpan URL asli sebagai referensi sampai file disalin dan diberi nama bermakna pada proyek Astro.

| ID | Peran terdeteksi | Format | URL sumber |
|---|---|---|---|
| IMG-001 | Slide hero 1 | WebP | https://www.pramatek.co.id/storage/sliders/oSer80BxlOsWRntWbSmqHLTGuAkVMf0ji624cE92.webp |
| IMG-002 | Slide hero 2 | WebP | https://www.pramatek.co.id/storage/sliders/4ubCLmvKnOxRsDorm7Q58hBDhBhcHr51rpL9k8OD.webp |
| IMG-003 | Slide hero 3 | WebP | https://www.pramatek.co.id/storage/sliders/nxCkf0GePZhf2KxAy9SkS7mQ9JvCTomZrw5QYaVF.webp |
| IMG-004 | Visual bagian About Us | WebP | https://www.pramatek.co.id/storage/landing-page/about-us/m03AVK6OCvCQCnWz7bKrworlsXV27KKvIGbE5Tiq.webp |
| IMG-005 | Logo web | PNG | https://www.pramatek.co.id/assets/image/logo-web-2.png |
| IMG-006 | Footer logo | belum dipastikan | Referensi gambar terdeteksi sebagai “Footer Logo”; URL belum berhasil diekstrak |

## 2. Aset sertifikasi pada footer

| ID | Label yang tampil | Format | URL sumber |
|---|---|---|---|
| CERT-001 | ISO/IEC 17025:2017 | WebP | https://www.pramatek.co.id/storage/certificates/GiQ2bo4iuqnA3dMOMn0bbnhKsm1r8RRt4kvNgTf0.webp |
| CERT-002 | ISO 9001:2015 | WebP | https://www.pramatek.co.id/storage/certificates/y2y1n0iwwrlF6avdKN0puSD7XnxqtQoDCuUiHPQF.webp |
| CERT-003 | Surat Registrasi Laboratorium Lingkungan dari Kementerian Lingkungan Hidup | WebP | https://www.pramatek.co.id/storage/certificates/G8uJdyRwnSflerJFdZgVJ30834s9w3ILFbcfSN6o.webp |
| CERT-004 | Penunjukan PJK3 dari Kementerian Ketenagakerjaan | WebP | https://www.pramatek.co.id/storage/certificates/e76UV1lDhd9O4mPzj9eWEPJmzWeZ0vCU5ZP2qBfe.webp |

## 3. Dokumen sertifikat publik yang ditemukan

### Sertifikat akreditasi KAN
- URL: https://www.pramatek.co.id/storage/certificate_files/bWOaZDcLVFPkmQXd1NK16nOJzNHV09NogmAeyHkJ.pdf
- Nomor: LP-1655-IDN.
- Pemegang: PT Pramatek Andal Analitika.
- Standar: SNI ISO/IEC 17025:2017.
- Tanggal ditetapkan: 22 Juni 2022.
- Tanggal berlaku hingga: 21 Juni 2027.
- Catatan dokumen menyebut sertifikat tidak boleh direproduksi sebagian; verifikasi ketentuan penggunaan sebelum menyalin/menampilkan ulang.

### Surat registrasi Laboratorium Lingkungan
- URL: https://pramatek.co.id/public/assets/image/certificate/Sertifikat%20KLHK/Registrasi%20KLHK%202025.pdf
- Surat bertanggal: 24 April 2025.
- Nomor registrasi tercantum: 00216/LPJ/LABLING-1/LRK/KLH (ejaan/format nomor pada lampiran perlu dicek langsung).
- Masa berlaku yang tertulis: 21 Juni 2027.
- Dokumen memiliki tiga halaman dan lampiran ruang lingkup parameter.
- Ada ketidaksesuaian pengetikan nama/alamat dan referensi pemohon pada teks hasil ekstraksi. Jangan menyalin data legal dari hasil OCR tanpa membaca dokumen visual dan konfirmasi pemilik.

## 4. Inventaris aset yang masih kosong

Perlu pemeriksaan seluruh halaman detail layanan untuk menemukan:
- Gambar hero tiap layanan.
- Foto laboratorium, alat, sampling, tim/personel, atau fasilitas.
- Ikon kategori parameter.
- Ilustrasi/ornamen.
- Aset sertifikasi tambahan pada halaman profil.
- Favicon dan variasi logo (horizontal, vertikal, monokrom).
- Font web lokal atau file icon.

## 5. Usulan penamaan aset pada proyek Astro

Setelah file sumber berhasil diperoleh dan pengguna memiliki hak untuk menggunakannya, gunakan nama yang stabil dan deskriptif, misalnya:

```text
public/
└── images/
    ├── brand/
    │   ├── logo.svg
    │   └── favicon.ico
    ├── hero/
    │   ├── home-01.webp
    │   ├── home-02.webp
    │   └── home-03.webp
    ├── about/
    │   └── company-profile.webp
    ├── services/
    │   ├── environmental-consulting.webp
    │   ├── environmental-laboratory.webp
    │   └── ...
    └── certificates/
        ├── iso-iec-17025.webp
        ├── iso-9001.webp
        ├── environmental-lab-registration.webp
        └── ohs-appointment.webp
```

## 6. Catatan teknis pengelolaan aset

- Jangan hotlink permanen ke domain sumber untuk produksi tanpa persetujuan pemilik dan pertimbangan stabilitas.
- Catat sumber, lisensi/hak penggunaan, alt text, dimensi, dan ukuran file.
- Gunakan WebP/AVIF untuk foto bila sesuai, tetapi pertahankan PDF sertifikat sebagai dokumen unduhan jika memang dibutuhkan.
- Jangan mengubah atau memotong sertifikat resmi tanpa memeriksa aturan reproduksi.
- Buat variasi ukuran gambar responsif dan lazy-load untuk aset non-hero.
- Hero utama sebaiknya memiliki prioritas pemuatan dan dimensi/aspect ratio yang konsisten.

## Sumber

- Beranda: https://www.pramatek.co.id/
- Sertifikat KAN: https://www.pramatek.co.id/storage/certificate_files/bWOaZDcLVFPkmQXd1NK16nOJzNHV09NogmAeyHkJ.pdf
- Registrasi KLH: https://pramatek.co.id/public/assets/image/certificate/Sertifikat%20KLHK/Registrasi%20KLHK%202025.pdf

## 7. Pembaruan aset hero halaman layanan (3 Desember 2026)

Tujuh dari tujuh URL gambar spesifik layanan berhasil diekstrak dengan mengikuti tautan gambar pada halaman detail:

| Layanan | URL sumber |
|---|---|
| Konsultasi & Perizinan Lingkungan | https://pramatek.co.id/storage/services/SH5CYcMHp7WaxVECu5NBZyJE7AgrnmPFpsXZkGCK.webp |
| Laboratorium Lingkungan | https://pramatek.co.id/storage/services/QK0iMKu6Y5jWA4tCEetcFUOz6CsK0TZXjNxfOGrl.webp |
| Riksa Uji K3 Lingkungan Kerja | https://pramatek.co.id/storage/services/ZmHfAfTcp0rbquqL05bXagYgENcLTnRGgVCQUTMu.webp |
| Greenship Building Assessment | https://pramatek.co.id/storage/services/ZTOR03DEcY5S0DFen4NbVcIcbzGRsjJ5BX7VSwML.webp |
| Pemantauan Kualitas Air Limbah | https://pramatek.co.id/storage/services/GHvqavEAeQOPO343eGyGBwCC5lGqpN49pty61063.webp |
| RoHS & SoC Test | https://pramatek.co.id/storage/services/tTBdOwCq76nY32aJicidG8u22kB25xXGTfA7JdCB.webp |
| Biomonitoring | https://pramatek.co.id/storage/services/qUb6XPM41df1ssReV44O8Qeu2NFQJdZziyZMsRDi.webp |

URL gambar adalah aset aktual yang ditautkan halaman. Hak penggunaan, resolusi, ukuran file, dimensi, dan kebutuhan crop mobile belum diaudit. Foto generik yang tampak mirip atau berulang perlu dikonfirmasi pemilik sebelum digunakan.

Sumber halaman: https://pramatek.co.id/services/pemantauan-kualitas-air-limbah, https://pramatek.co.id/services/rohs-soc-test, dan halaman EN masing-masing layanan.
### Koreksi status Biomonitoring

Halaman EN Biomonitoring sempat menampilkan bot verification pada host www, tetapi berhasil dibuka melalui https://pramatek.co.id/en/services/biomonitoring. URL gambar hero yang ditautkan halaman:

https://pramatek.co.id/storage/services/qUb6XPM41df1ssReV44O8Qeu2NFQJdZziyZMsRDi.webp

Status terbaru: seluruh **7/7 URL gambar hero layanan** sudah ditemukan. Dimensi, ukuran file, varian mobile, dan izin penggunaan belum diperiksa.

## 8. Status pemeriksaan metadata dan ikon situs (3 Desember 2026)

- Logo web PNG, tiga slide homepage, satu visual About Us, empat gambar sertifikasi footer, dan tujuh hero layanan telah memiliki URL sumber yang dicatat.
- Percobaan membuka URL umum `/favicon.ico` dan `/apple-touch-icon.png` pada host non-www tidak berhasil melalui alat pemeriksaan. Status favicon tetap **belum diketahui**; kegagalan membuka dua kandidat URL bukan bukti bahwa favicon tidak ada.
- URL khusus footer logo belum berhasil diekstrak.
- Font, palet warna CSS, ikon, serta file `@font-face` belum diidentifikasi.
- Dimensi piksel, ukuran byte, rasio aspek, dan varian mobile belum diukur. Pengambilan file gambar langsung dari lingkungan pemeriksaan gagal sehingga tidak ada angka metadata yang dapat dicatat secara sahih.

### Tindak lanjut metadata

Gunakan browser/devtools atau akses file langsung untuk memeriksa `<head>`, stylesheet, font, favicon/manifest, dan metadata gambar. Untuk setiap aset, catat URL, format aktual, dimensi, byte, rasio aspek, alt text, sumber/izin penggunaan, dan kebutuhan crop desktop/mobile. Jangan menetapkan nilai berdasarkan perkiraan.


## 9. Pasangan aset hero homepage Indonesia dan Inggris (3 Desember 2026)

Pemeriksaan langsung terhadap tautan gambar di homepage EN mengonfirmasi bahwa masing-masing slide memiliki aset bahasa Inggris tersendiri. File EN bukan URL yang sama dengan file ID.

| Peran slide | Aset ID | Aset EN |
|---|---|---|
| Sambutan | https://www.pramatek.co.id/storage/sliders/oSer80BxlOsWRntWbSmqHLTGuAkVMf0ji624cE92.webp | https://www.pramatek.co.id/storage/sliders/Nr9LuIVm4J8z0VRbFmfpemMyxlay2dHeG4Tao7Gz.webp |
| Nilai layanan/pengujian | https://www.pramatek.co.id/storage/sliders/4ubCLmvKnOxRsDorm7Q58hBDhBhcHr51rpL9k8OD.webp | https://www.pramatek.co.id/storage/sliders/IETsE2RVP4DRN91AmUfal3DG8nUgrxyKi071P5da.webp |
| Efisiensi biaya | https://www.pramatek.co.id/storage/sliders/nxCkf0GePZhf2KxAy9SkS7mQ9JvCTomZrw5QYaVF.webp | https://www.pramatek.co.id/storage/sliders/1CCQB831mQRY03Kg806hjEKBQXTvPwhG08oarC3k.webp |

Isi teks yang terlihat tertanam di gambar:
- ID: “Selamat Datang di Pramatek”, “Lebih Dari Sekedar ‘Pengujian’”, “Cost-Effective”.
- EN: “Welcome to Pramatek”, “More Than Just ‘Testing’”, “Cost-Effective”.

Konsekuensi inventaris: model konten hero harus menyimpan pasangan image ID dan image EN (atau path yang setara), bukan satu gambar bersama untuk kedua bahasa. Tetap sediakan teks heading/alt yang aksesibel pada markup halaman.

## 10. Catatan inspeksi visual hero layanan

Dari tujuh URL hero layanan yang tercatat di bagian 7, seluruh tujuh dapat dibuka dan dilihat secara visual:
- Laboratorium Lingkungan: personel bekerja di ruang laboratorium dengan instrumen pengujian.
- Greenship Building Assessment: petugas melakukan pengukuran lapangan di area luar ruangan.
- Biomonitoring: pengambilan/penanganan sampel dengan sarung tangan dan peralatan laboratorium.

Pemeriksaan lanjutan melalui tautan gambar langsung di setiap halaman layanan berhasil membuka keempat aset yang sebelumnya belum terlihat: Konsultasi & Perizinan (foto konsultasi melalui laptop), Riksa Uji K3 (diskusi tim), Pemantauan Air Limbah (petugas mengambil sampel di instalasi), dan RoHS & SoC (petugas menggunakan instrumen pengujian). Dengan demikian, visual 7/7 hero layanan kini telah diperiksa.

### Batas metadata aset

Pemeriksaan gambar yang berhasil ditampilkan tidak menyediakan data yang dapat dipastikan tentang dimensi piksel, ukuran byte, metadata EXIF, varian mobile, atau hak penggunaan. Tidak ada angka metadata yang ditambahkan berdasarkan perkiraan.


## 11. Pasangan aset logo sertifikasi footer ID–EN (3 Desember 2026)

Keempat gambar footer ID dan EN berhasil dibuka. Secara visual, aset tersebut merupakan logo/marka identifikasi, bukan salinan lengkap sertifikat PDF.

| Label/identitas | Aset footer ID | Aset footer EN |
|---|---|---|
| Akreditasi KAN / ISO/IEC 17025 | https://pramatek.co.id/storage/certificates/GiQ2bo4iuqnA3dMOMn0bbnhKsm1r8RRt4kvNgTf0.webp | https://www.pramatek.co.id/storage/certificates/KyWRM1ckvG34dwzCqlKipjwqYStOO43c0mn2oOjY.webp |
| ISO 9001:2015 | https://pramatek.co.id/storage/certificates/y2y1n0iwwrlF6avdKN0puSD7XnxqtQoDCuUiHPQF.webp | https://www.pramatek.co.id/storage/certificates/QPcdoo7dM6QZThCVwaNjDWx0p3THyxIPznZvm5sw.webp |
| Registrasi Laboratorium Lingkungan / KLH | https://pramatek.co.id/storage/certificates/G8uJdyRwnSflerJFdZgVJ30834s9w3ILFbcfSN6o.webp | https://www.pramatek.co.id/storage/certificates/yMxMU26gtxLL64jAixX6cvjA0d91DnXlkUlqMoc9.webp |
| Penunjukan PJK3 | https://pramatek.co.id/storage/certificates/e76UV1lDhd9O4mPzj9eWEPJmzWeZ0vCU5ZP2qBfe.webp | https://www.pramatek.co.id/storage/certificates/uwfyYjhUtWkgFGF7xpSdljYf160Iud2BwmYKnjqw.webp |

Urutan tautan gambar footer:
- ID: KAN/ISO/IEC 17025, ISO 9001, Registrasi KLH, PJK3.
- EN: KAN/ISO/IEC 17025, PJK3, Registrasi KLH, ISO 9001.

Gambar footer harus disimpan terpisah dari file sertifikat resmi yang dapat diunduh. Jangan menggunakan logo footer sebagai pengganti bukti dokumen sertifikasi atau sebagai sumber metadata masa berlaku.

Catatan: pasangan ID/EN di atas terlihat sepadan secara visual, tetapi file sumbernya berbeda. Hak penggunaan ulang dan kebutuhan resolusi/format produksi masih perlu dikonfirmasi.


## 12. Koreksi URL hero layanan setelah pemeriksaan tautan langsung (3 Desember 2026)

Pemeriksaan ulang dengan membuka tautan image langsung pada halaman layanan menemukan dua target aktif yang berbeda dari pencatatan sebelumnya:
- Konsultasi & Perizinan: sebelumnya tercatat IRWqJd5ZRoT8NcJ9JOsaMsXC5ucCH1YapdaUgInF.webp; tautan langsung halaman saat ini menunjuk SH5CYcMHp7WaxVECu5NBZyJE7AgrnmPFpsXZkGCK.webp.
- Riksa Uji K3: sebelumnya tercatat mirS7W4bLutBaiLZMBAXQKiPdTMlCsGYKwvjG2KI.webp; tautan langsung halaman saat ini menunjuk ZmHfAfTcp0rbquqL05bXagYgENcLTnRGgVCQUTMu.webp.

Tabel pada bagian 7 telah diperbarui menggunakan URL yang sekarang terverifikasi dari tautan gambar langsung halaman. Hash lama dipertahankan di catatan ini sebagai riwayat audit, bukan sebagai target aktif yang direkomendasikan. Penyebab perbedaan belum diketahui (dapat berupa perubahan aset pada situs atau perbedaan hasil ekstraksi sebelumnya); jangan menganggapnya sebagai file identik tanpa pemeriksaan lebih lanjut.
