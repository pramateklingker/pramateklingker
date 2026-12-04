# ADR-002 — Mengaktifkan Article Editorial dengan Relasi Tunggal ke Service

> **Status:** Adopted  
> **Tanggal:** 4 Desember 2026  
> **Supersedes:** Sebagian keputusan ADR-001 terkait pengecualian Article; keputusan Category tetap berlaku  
> **Related:** [ADR-001](ADR-001-CONTENT-COLLECTION-SCOPE.md), [Article Editorial Architecture](../architecture/ARTICLE-EDITORIAL-AND-SERVICE-RELATIONSHIP.md)

## Konteks

ADR-001 menetapkan empat collection aktif dan mengarsipkan Article/Category karena IA saat itu belum memasukkan kebutuhan editorial. Kebutuhan proyek kini diperjelas: situs memerlukan satu halaman Article yang fokus khusus pada AMDAL, berbeda dari halaman Service, lebih panjang dan mendalam, serta terhubung ke satu layanan. Artikel tersebut harus menampilkan konteks layanan terkait pada halaman dan Footer.

## Keputusan

1. Aktifkan kembali collection `article` sebagai jenis konten publik tersendiri sesuai Article Content Contract PRD.
2. Tetap nonaktifkan collection `category` dan jangan membangun category archive atau blog index pada tahap ini. Relasi artikel satu sama lain tidak dibuat otomatis.
3. Setiap Article membahas satu topik secara khusus. Artikel AMDAL dan artikel UKL-UPL merupakan dua halaman terpisah; jangan menggabungkan keduanya atau topik SPPL, PERTEK, DELH/DPLH, dan ANDALALIN ke dalam satu artikel.
4. Article wajib memiliki relasi tunggal `relatedServiceId` ke satu dokumen Service aktif dengan locale yang sama.
5. Artikel AMDAL ID dan UKL-UPL ID masing-masing berelasi tunggal ke Service ID 100, `konsultasi-perizinan-lingkungan`. Relasi yang sama tidak menggabungkan isi artikel.
6. Template Article harus terpisah dari template Page dan Service. Artikel memakai pola editorial long-form dan kedalaman substansi lebih besar daripada halaman Service.
7. Related-service panel dan Footer kontekstual harus di-resolve dari dokumen Service melalui relasi Article. Tidak boleh hard-code nama, URL, atau detail layanan pada template.
8. PRD tetap read-only dan normatif. Ekstensi proyek hanya pada relasi `relatedServiceId` serta validasi lintas dokumen yang diperlukan.

## Dampak

- Content configuration, loader, validator, route manifest, ID registry, tests, smoke route, dan roadmap perlu diperbarui.
- Seed Article lama tetap diarsipkan dan ID-nya tidak boleh digunakan ulang.
- Tidak ada kewajiban mengaktifkan Category, membuat listing artikel, atau membuat relasi antarartikel.
- Halaman Service yang sudah ada tetap berfokus pada penjelasan layanan; konten edukasi AMDAL dipindahkan/ditulis sebagai artikel mandiri, bukan diduplikasi ke halaman layanan.
- Footer global tetap sama pada halaman umum; pada Service memakai service context halaman itu; pada Article memakai service context hasil relasi tunggal.

## Status implementasi

- [x] Kebutuhan dan batas Article disepakati sebagai keputusan proyek.
- [x] Relasi tunggal ke Service ditetapkan secara konseptual.
- [ ] Article collection dan schema runtime diaktifkan.
- [ ] Cross-document relation validation diimplementasikan.
- [ ] Route dan template editorial Article diimplementasikan.
- [ ] Related-service panel dan Footer kontekstual diimplementasikan.
- [x] Naskah editorial UKL-UPL dibuat pada `docs/examples/ARTICLE-UKL-UPL.md`; belum menjadi halaman publik.\n- [ ] Artikel AMDAL dan UKL-UPL direview sebelum publikasi.
- [ ] Quality gates dijalankan dan hasil dicatat.
