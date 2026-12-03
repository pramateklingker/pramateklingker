# Inventarisasi Situs Pramatek

Dokumentasi ini menjadi bahan analisis dan spesifikasi untuk pembangunan versi situs Pramatek menggunakan Astro.

## Status riset

**Acuan penomoran resmi:** [Rencana Tahapan Riset — 5 Tahap](./00-rencana-tahapan-riset.md). Selalu gunakan format Tahap X/5. Nomor dokumen dan jumlah aktivitas bukan jumlah tahap.

**Progres saat ini: Tahap 3/5 — Audit visual, aset, dan multilingual (sedang dikerjakan).** Tahap 1/5 dan 2/5 selesai; tahap 4/5 berupa draft dan menunggu hasil tahap 3; tahap 5/5 belum dimulai.

- Aktivitas historis 1–9 telah dikelompokkan ke dalam lima tahap utama sesuai dokumen rencana.
- Tahap 1/5: inventarisasi situs dan navigasi — selesai.
- Tahap 2/5: audit konten dan fitur — selesai.
- Tahap 3/5: audit visual, aset, dan multilingual — sedang dikerjakan; 7/7 URL gambar hero layanan dan 11/11 pasangan rute utama ID–EN sudah teridentifikasi; inspeksi screenshot responsif dan pengukuran aset masih terbuka.
- Tahap 4/5: spesifikasi teknis Astro — draft tersedia, menunggu hasil tahap 3.
- Tahap 5/5: validasi akhir dan penutupan riset — belum dimulai.
- Temuan yang berasal dari pemeriksaan halaman dicatat bersama URL sumber. Hal yang belum dapat dipastikan ditandai sebagai perlu verifikasi.

## Dokumen

0. [Rencana tahapan riset (5 tahap)](./00-rencana-tahapan-riset.md)

1. [Peta situs dan navigasi](./01-peta-situs.md)
2. [Inventaris konten halaman](./02-inventaris-konten.md)
3. [Audit visual dan layout](./03-audit-visual-dan-layout.md)
4. [Inventaris aset](./04-inventaris-aset.md)
5. [Catatan multilingual dan kepatuhan](./05-catatan-multilingual-dan-kepatuhan.md)
6. [Audit detail halaman layanan](./06-audit-detail-halaman-layanan.md)
7. [Audit SEO dan kebutuhan teknis](./07-audit-seo-dan-kebutuhan-teknis.md)
8. [Temuan riset lanjutan konten dan sertifikasi](./08-temuan-riset-lanjutan-konten-dan-sertifikasi.md)
9. [Audit halaman Sertifikasi dan Kontak](./09-audit-halaman-sertifikasi-dan-kontak.md)
10. [Inventaris tautan unduhan sertifikasi dan dokumen](./10-inventaris-tautan-unduhan.md)
11. [Pemetaan multilingual dan aset layanan](./11-pemetaan-multilingual-dan-aset-layanan.md)
12. [Spesifikasi awal arsitektur Astro](./12-spesifikasi-awal-arsitektur-astro.md)

## Prinsip pencatatan

- Bedakan fakta yang terlihat pada situs dari asumsi atau rekomendasi implementasi.
- Simpan URL sumber agar konten dapat diperiksa ulang.
- Jangan menganggap teks hasil ekstraksi sebagai bukti lengkap tampilan visual.
- Validasi ulang klaim sertifikasi, masa berlaku, alamat, dan kontak sebelum publikasi.
- Catat perbedaan versi Bahasa Indonesia dan Bahasa Inggris sebagai bagian dari kebutuhan multilingual.

## Situs sumber

- https://pramatek.co.id/
- https://www.pramatek.co.id/en

## Batasan

Riset ini merupakan inventarisasi bertahap berdasarkan halaman publik yang dapat diakses. Belum mencakup inspeksi browser pixel-perfect pada seluruh viewport, pengujian backend form, pengujian seluruh target unduhan, audit SEO teknis lengkap, atau pengujian performa.


### Pembaruan 3 Desember 2026

- Audit parity teks ID–EN untuk seluruh tujuh halaman detail layanan sudah dilakukan. Rincian dan isu editorial tercatat di [pemetaan multilingual dan aset layanan](./11-pemetaan-multilingual-dan-aset-layanan.md).
- Tahap 3/5 tetap berjalan karena screenshot desktop/mobile, metadata aset, CSS/font/warna/favicon, dan interaksi belum terverifikasi.
