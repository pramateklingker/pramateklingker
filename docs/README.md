# Inventarisasi Situs Pramatek

Dokumentasi ini menjadi bahan analisis dan spesifikasi untuk pembangunan versi situs Pramatek menggunakan Astro.

## Status riset

**Acuan penomoran resmi:** [Rencana Tahapan Riset — 5 Tahap](./00-rencana-tahapan-riset.md). Selalu gunakan format Tahap X/5. Nomor dokumen dan jumlah aktivitas bukan jumlah tahap.

**Progres saat ini: Tahap 1/5–4/5 selesai; Tahap 5/5 sedang berjalan.** Tahap 4/5 ditutup pada docs/26. Tahap 5/5 telah menghasilkan draft 5.1/5–5.4/5 dan sedang menjalani 5.5/5 (final validation & handover). Hasil readiness sementara **NOT READY** karena keputusan pemilik dan bukti operasional/teknis masih pending.

- Tahap 1/5: inventarisasi situs dan navigasi — selesai.
- Tahap 2/5: audit konten dan fitur — selesai.
- Tahap 3/5: audit visual, aset, dan multilingual — selesai dengan gap eksternal/teknis terdokumentasi.
- Tahap 4/5: riset 10 situs kompetitor — **selesai**, seluruh sub-tahap 4.1/5 sampai 4.5/5 ditutup.
- Tahap 5/5: spesifikasi teknis Astro, validasi akhir, dan serah terima — **berjalan; 5.1/5–5.4/5 draft selesai, 5.5/5 review kesiapan berstatus NOT READY**.
- Jangan mengulang audit Tahap 1/5–3/5. Gunakan dokumen baseline yang sudah ada dan catat hanya temuan komparatif baru.

## Dokumen

### Standar desain

- [Color System & Visual Color Standard](./design/COLOR-SYSTEM.md) — standar resmi palet induk, semantic color tokens, aturan penggunaan, kontras, aksesibilitas, dan tata kelola warna Pramateklingker.

- [Kontrol Tahap 5/5](./27-kontrol-tahap-5.md)
- [Draft halaman layanan — Konsultasi & Perizinan Lingkungan](./examples/DRAFT-SERVICE-KONSULTASI-PERIZINAN-LINGKUNGAN.md) — contoh konten berbasis sumber Pramatek, benchmark konsultan lingkungan, dan regulasi; belum siap publikasi.
- [Draft halaman layanan — Pengujian Limbah B3 & TCLP](./examples/DRAFT-SERVICE-PENGUJIAN-LIMBAH-B3-TCLP.md) — naskah dan riset kandidat layanan baru; ruang lingkup, metode, parameter, dan akreditasi menunggu konfirmasi service owner.\n- [Artikel UKL-UPL](./examples/ARTICLE-UKL-UPL.md) — naskah editorial long-form dengan relasi ke Service ID 100; menunggu aktivasi runtime Article dan review editorial/regulasi.
- [Project Brief — draft](./architecture/PROJECT-BRIEF.md)
- [Information Architecture & Route Plan](./architecture/INFORMATION-ARCHITECTURE.md)
- [Content Model & Relation Matrix](./architecture/CONTENT-MODEL.md)
- [Content ID Registry](./architecture/CONTENT-ID-REGISTRY.md)
- [Content Governance](./architecture/CONTENT-GOVERNANCE.md)
- [Technical Architecture Astro](./architecture/TECHNICAL-ARCHITECTURE.md)
- [PRD proyek](./PRD.md)
- [Requirements Traceability Matrix](./architecture/REQUIREMENTS-TRACEABILITY-MATRIX.md)
- [Implementation Readiness Review](./architecture/IMPLEMENTATION-READINESS-REVIEW.md)
- [ADR-001 — target parent menu](./decisions/ADR-001-menu-parent-target.md)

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
13. [Audit lanjutan halaman umum dan gap visual](./13-audit-lanjutan-halaman-umum-dan-gap-visual.md)
14. [Kontrol riset 10 situs kompetitor Riksa Uji Lingkungan Kerja](./14-kontrol-riset-kompetitor.md)
15. [Kompetitor 01 — Amanah Presisi Utama](./15-kompetitor-01-amanah-presisi-utama.md)
16. [Kompetitor 02 — RiksaUji.com](./16-kompetitor-02-riksauji-com.md)
17. [Kompetitor 03 — RiksaUji.co.id](./17-kompetitor-03-riksauji-co-id.md)
18. [Kompetitor 04 — Asteria Grup (status akses)](./18-kompetitor-04-asteria-grup.md)
19. [Kompetitor 05 — Envirolab Nusantara](./19-kompetitor-05-envirolab.md)
20. [Kompetitor 06 — Medialab Indonesia](./20-kompetitor-06-medialab.md)
21. [Kompetitor 07 — Delta Jaya Globalindo](./21-kompetitor-07-dj-globalindo.md)
22. [Kompetitor 08 — WAL Inspeksi Sejahtera](./22-kompetitor-08-wal-inspeksi-sejahtera.md)
23. [Kompetitor 09 — Riksa Jaya Swastika](./23-kompetitor-09-riksa-jaya-swastika.md)
24. [Kompetitor 10 — Sinergi Mekatrotama](./24-kompetitor-10-sinergi-mekatrotama.md)
25. [Matriks perbandingan Pramatek + 10 kompetitor](./25-matriks-perbandingan-pramatek-10-kompetitor.md)
26. [Sintesis dan penutupan Tahap 4/5](./26-sintesis-dan-penutupan-tahap-4.md)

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


### Pembaruan inspeksi visual aset (3 Desember 2026)

- Tiga banner homepage ID dan tiga banner EN telah dilihat langsung; versi EN memakai aset gambar terpisah dengan teks Inggris tertanam.
- Seluruh tujuh hero layanan kini berhasil dilihat langsung melalui tautan gambar masing-masing halaman.
- Temuan dicatat di audit visual dan layout (docs/03), inventaris aset (docs/04), dan audit lanjutan halaman umum (docs/13).
- Tahap 3/5 tetap berjalan. Screenshot desktop/mobile, computed CSS, font, warna, favicon, metadata ukuran aset, dan validasi interaksi belum tuntas.


### Pembaruan pemeriksaan logo footer (3 Desember 2026)

- Empat aset logo/marka footer ID dan empat aset EN telah dibuka secara visual dan dipetakan sebagai pasangan.
- Logo footer dipisahkan secara eksplisit dari dokumen sertifikat resmi/unduhan.
- Urutan tautan gambar berbeda antar bahasa; urutan tampilan aktual masih perlu screenshot.
- Tahap 3/5 tetap berjalan; detail dicatat di docs/03, docs/04, dan docs/13.


### Pembaruan pemetaan hero layanan bilingual (3 Desember 2026)

- Seluruh 7/7 pasangan URL hero layanan ID–EN telah ditemukan dan gambar 7/7 ID serta 7/7 EN telah diperiksa.
- Tiga pasangan memakai URL sama; empat pasangan memakai URL berbeda dengan foto/adegan yang tampak sepadan.
- Koreksi atribusi URL dan matriks pasangan tercatat di docs/04 dan docs/11.
- Tahap 3/5 masih berjalan karena audit screenshot responsif, CSS/font/warna/favicon, metadata file, interaksi, dan hak penggunaan belum tuntas.


### Pembaruan status favicon dan metadata visual

Kandidat favicon dan web manifest pada host www serta non-www belum dapat dibaca; statusnya tetap belum diketahui. CSS/font/warna belum terukur. Tahap 3/5 masih berlangsung dan tidak ada nilai visual yang ditebak.


### Pembaruan audit pola pengulangan konten (3 Desember 2026)

Pemeriksaan ulang homepage ID/EN menunjukkan dua kelompok layanan pada hasil ekstraksi. Halaman Sertifikasi ID/EN juga menampilkan kelompok kategori dan daftar dokumen berulang. Ini dicatat sebagai pengulangan pada struktur yang diekstrak, bukan bukti duplikasi visual. Perlu screenshot desktop/mobile dan uji interaksi kategori untuk memastikan perilaku sebenarnya. Tahap 3/5 tetap berjalan.


### Pembaruan verifikasi halaman Kontak

Halaman Kontak EN telah berhasil dibuka melalui host non-www. Struktur field kontak ID–EN sepadan dan kedua halaman memakai target iframe Google Maps yang sama. Alamat dan parameter peta dicatat pada docs/04 dan docs/13. Pengiriman form serta ketepatan posisi pin belum diuji; Tahap 3/5 tetap berjalan.

 
### Pembaruan revalidasi Profil Perusahaan (3 Desember 2026)

Halaman Profil Perusahaan ID dan EN dibuka ulang. Struktur bagian utama sepadan; anomali uraian Ketidakberpihakan/Impartiality dan Tata Kelola/Responsible Governance kembali dikonfirmasi untuk persetujuan redaksi pemilik. Label judul hasil pemeriksaan kedua halaman berbunyi “Kontak Kami”, tetapi elemen title HTML belum diverifikasi. Rincian dan batas interpretasi dicatat di docs/13. Tahap 3/5 tetap berjalan.

 
### Pembaruan audit sertifikasi (3 Desember 2026)

Tautan unduhan sertifikasi ID–EN diperiksa langsung. Amendemen lampiran akreditasi LP-1655-IDN AMD-1 berhasil dibuka (7 halaman, ditetapkan 27 Februari 2026, masa berlaku tertulis 30 April 2025–28 April 2030); halaman ID dan EN berbeda pada daftar berkas PJK3; dan dua PDF ISO 9001 yang berlabel KAN/UKAS di halaman EN menyebut Bureau Veritas sebagai penerbit. Detail target dan batas interpretasi dicatat di docs/08, docs/09, dan docs/10. Tahap 3/5 tetap berjalan.


### Revisi Tahap 4/5 — 3 Desember 2026

Sesuai keputusan pengguna, Tahap 4/5 dialihkan dari spesifikasi teknis Astro menjadi riset komparatif homepage dan layanan pada 10 situs penyedia jasa Riksa Uji Lingkungan Kerja/higiene industri/pengujian K3. Dokumen kontrol, daftar target, kriteria pembandingan, output, dan aturan anti-loop tersedia pada docs/14-kontrol-riset-kompetitor.md. Tahap 5/5 kini mencakup spesifikasi teknis Astro, validasi akhir, dan serah terima. Belum ada pembahasan implementasi Astro.


### Pembagian sub-tahap Tahap 4/5

Tahap 4/5 dibatasi menjadi lima sub-tahap tetap (4.x/5):
- 4.1/5 — penguncian kontrol riset: selesai.
- 4.2/5 — audit homepage dan satu halaman layanan kompetitor nomor 1–5: selesai.
- 4.3/5 — audit homepage dan satu halaman layanan kompetitor nomor 6–10: selesai.
- 4.4/5 — matriks perbandingan Pramatek dengan 10 kompetitor: selesai.
- 4.5/5 — sintesis gap, peluang, prioritas, dan penutupan: selesai.

Tidak mengulang audit Tahap 1/5–3/5, tidak mengulang situs yang sudah selesai, dan tidak memperluas cakupan tanpa persetujuan. Detailnya ada di docs/14-kontrol-riset-kompetitor.md.


### Penutupan sub-tahap 4.2/5 — 3 Desember 2026

Pemeriksaan kompetitor nomor 1–5 selesai dan dicatat satu dokumen per situs pada docs/15–docs/19. Empat situs berhasil diperiksa; Asteria Grup tidak dapat diakses melalui dua percobaan dan tetap dicatat sebagai target belum dapat diperiksa, tanpa penggantian sepihak. Berikutnya hanya 4.3/5 (kompetitor nomor 6–10).


### Penutupan sub-tahap 4.3/5 — 3 Desember 2026

Pemeriksaan kompetitor nomor 6–10 selesai dan dicatat pada docs/20–docs/24. Medialab, Delta Jaya Globalindo, dan WAL Inspeksi Sejahtera memiliki layanan lingkungan kerja/higiene industri yang relevan. Riksa Jaya Swastika dan Sinergi Mekatrotama dicatat sebagai pembanding tidak langsung karena layanan lingkungan kerja tidak ditemukan pada halaman yang diperiksa. Berikutnya hanya 4.4/5 (matriks perbandingan).


### Penutupan sub-tahap 4.4/5 — 3 Desember 2026

Matriks perbandingan Pramatek + 10 kompetitor selesai dan disimpan pada docs/25. Matriks membandingkan posisi layanan, cakupan/parameter, proses/metode, output, regulasi, sinyal kepercayaan, CTA, serta skor kejelasan penyajian. Asteria tetap N/A karena tidak dapat diperiksa; Riksa Jaya Swastika dan Sinergi Mekatrotama tetap pembanding tidak langsung. Tidak dilakukan audit ulang situs.

Tahap 4/5 **ditutup**. Sintesis akhir, gap terkonfirmasi, prioritas, prasyarat validasi internal, dan keterbatasan dicatat pada [docs/26-sintesis-dan-penutupan-tahap-4.md](./26-sintesis-dan-penutupan-tahap-4.md). Tahap berikutnya dalam roadmap adalah Tahap 5/5 dan belum dimulai.
