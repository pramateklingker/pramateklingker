# Catatan Multilingual, Legal, dan Verifikasi Konten

Tanggal pemeriksaan: 2026-12-03

## 1. Dukungan Bahasa

Navigasi beranda menampilkan pilihan Indonesia dan English. Versi Inggris ditemukan pada pola URL `/en`.

Contoh pasangan:
| Bahasa Indonesia | English |
|---|---|
| https://www.pramatek.co.id/ | https://www.pramatek.co.id/en |
| https://www.pramatek.co.id/about-us | https://www.pramatek.co.id/en/about-us |
| https://pramatek.co.id/services/laboratorium-lingkungan | https://pramatek.co.id/en/services/environmental-laboratory |
| https://pramatek.co.id/services/konsultasi-perizinan-lingkungan | https://pramatek.co.id/en/services/environmental-consulting-licensing |
| https://pramatek.co.id/services/biomonitoring | https://pramatek.co.id/en/services/biomonitoring |

Slug bahasa Inggris tidak selalu dapat dibentuk secara otomatis dari slug Indonesia. Gunakan mapping eksplisit per halaman.

## 2. Rekomendasi struktur Astro

Rekomendasi awal:
- URL Indonesia tetap berada di root (`/`, `/about-us`, `/services/...`).
- URL Inggris menggunakan prefix `/en/`.
- Konten dua bahasa memiliki ID halaman bersama dan slug masing-masing.
- Language switcher mengarah ke pasangan terjemahan yang tepat; jika pasangan tidak tersedia, arahkan ke halaman bahasa utama atau fallback yang disepakati.
- Tambahkan `hreflang` dan canonical yang benar setelah semua pasangan route terverifikasi.
- Hindari menerjemahkan slug secara otomatis.

Contoh model data konseptual:

```ts
type LocalizedPage = {
  id: string;
  locale: "id" | "en";
  slug: string;
  translationKey: string;
  title: string;
  description?: string;
};
```

## 3. Verifikasi klaim dan sertifikasi

Situs menampilkan klaim akreditasi ISO/IEC 17025:2017, ISO 9001:2015, registrasi laboratorium lingkungan, dan penunjukan PJK3.

Dokumen publik yang ditemukan:
- Sertifikat KAN LP-1655-IDN mencantumkan berlaku hingga 21 Juni 2027.
- Surat registrasi laboratorium lingkungan tertanggal 24 April 2025 mencantumkan masa berlaku hingga 21 Juni 2027.

Sebelum situs Astro dipublikasikan:
- Minta dokumen terbaru dan persetujuan tertulis untuk menampilkan logo/sertifikat.
- Periksa status aktif langsung kepada badan penerbit bila klaim akan dipakai sebagai materi pemasaran.
- Pastikan ruang lingkup akreditasi yang diklaim sesuai dengan layanan/parameter yang ditampilkan.
- Pastikan nomor, nama badan hukum, alamat, dan tanggal tidak salah ketik.
- Jangan menyimpulkan bahwa sertifikat masih aktif hanya dari tanggal di file lama; cek pembaruan atau pembekuan/pencabutan.

## 4. Ketidaksesuaian yang perlu konfirmasi pemilik

- Pada halaman profil Bahasa Indonesia, teks di bawah “Ketidakberpihakan” pada ekstraksi tampak sama dengan uraian “Kerahasiaan Informasi”. Versi Inggris memiliki uraian impartiality yang berbeda dan lebih sesuai dengan judulnya.
- Pada halaman profil Bahasa Indonesia, teks bagian “Tata Kelola yang Bertanggung Jawab” tampak berisi uraian objektivitas pengujian, yang di versi Inggris muncul di bagian “Impartiality”. Perlu verifikasi konten sumber.
- Surat registrasi KLH hasil ekstraksi memuat referensi pemohon/nama perusahaan yang tampak tidak konsisten. Periksa halaman asli secara visual dan minta klarifikasi.
- Terdapat variasi ejaan/istilah pada konten layanan (contoh: “Domestil” pada hasil ekstraksi halaman lab; kemungkinan typo dari sumber).
- Tahun copyright yang terlihat adalah 2024; konfirmasi apakah perlu dipertahankan atau diperbarui.

## 5. Kontak dan formulir

Data yang tampil:
- Alamat: Jl. Dr. Ratna No. 108 A, Jatikramat, Jatiasih, Kota Bekasi 17421 Jawa Barat – Indonesia.
- Telepon: (021) 2210-6968 / +62 21-22106968.
- WhatsApp: +62 899-2829-100.
- Email: info@pramatek.co.id.

Sebelum implementasi:
- Konfirmasi nomor telepon, WhatsApp, email, dan alamat.
- Konfirmasi alamat tujuan pengiriman formulir dan siapa yang menerima.
- Tentukan kebijakan privasi untuk data nama, email, telepon, dan pesan.
- Tambahkan persetujuan pemrosesan data jika diperlukan.
- Tentukan retensi data, anti-spam, dan prosedur respons.

## 6. Sumber

- Beranda Indonesia: https://www.pramatek.co.id/
- Beranda Inggris: https://www.pramatek.co.id/en
- Profil Indonesia: https://www.pramatek.co.id/about-us
- Profil Inggris: https://www.pramatek.co.id/en/about-us
- Sertifikat KAN: https://www.pramatek.co.id/storage/certificate_files/bWOaZDcLVFPkmQXd1NK16nOJzNHV09NogmAeyHkJ.pdf
- Registrasi KLH: https://pramatek.co.id/public/assets/image/certificate/Sertifikat%20KLHK/Registrasi%20KLHK%202025.pdf


## Status multilingual pada penutupan Tahap 3/5 (3 Desember 2026)

Pola bahasa yang teramati: URL Indonesia berada di root dan versi Inggris menggunakan prefix /en/. Pasangan route yang ditemukan untuk 11 kelompok halaman utama dan tujuh detail layanan dicatat pada docs/01 dan docs/11. Perbandingan tujuh detail layanan selesai pada tingkat pengantar, heading, serta daftar ruang lingkup/parameter; perbedaan konten dan dokumen sertifikasi ID–EN tetap dipertahankan sebagai fakta sumber.

Hal yang belum disahkan pemilik: redaksi Ketidakberpihakan/Tata Kelola pada profil, typo “menentuakan”, label CTA homepage EN yang masih “Lihat Selengkapnya”, urutan visual kategori/sertifikasi, perbedaan ketersediaan berkas PJK3, serta kebijakan fallback language switcher dan metadata hreflang/canonical aktual. Tidak ada terjemahan atau koreksi redaksi yang dilakukan sepihak.

Status Tahap 3/5: **SELESAI untuk pemetaan bilingual yang dapat diverifikasi dari halaman publik**. Pengesahan isi dan verifikasi teknis metadata tetap menjadi tindak lanjut, bukan asumsi.
