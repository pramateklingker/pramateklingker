# Article Editorial Page & Related Service Context

> **ID:** ARCH-ARTICLE-001  
> **Versi:** 1.0.0  
> **Status:** Approved project direction; runtime implementation pending  
> **Normative reference:** [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro) — read-only  
> **Related:** ADR-001, ADR-002, Service Block-Driven Content Architecture

## 1. Tujuan dan batas

Article adalah jenis konten editorial mandiri, bukan varian panjang dari Service dan bukan tempat menggabungkan beberapa topik artikel. Artikel yang sudah ditetapkan adalah AMDAL dan UKL-UPL; masing-masing merupakan halaman terpisah yang hanya membahas satu topik.

Artikel menjawab kebutuhan informasi secara mendalam: konsep, dasar hukum, kriteria, proses, dokumen, pihak yang terlibat, kesalahan pemahaman, dan implikasi praktis. Halaman Service tetap berorientasi pada ruang lingkup bantuan Pramatek, kebutuhan calon klien, dan jalur konsultasi.

Artikel AMDAL hanya membahas AMDAL. Artikel UKL-UPL hanya membahas UKL-UPL. Topik lain seperti SPPL, DELH/DPLH, PERTEK, dan ANDALALIN hanya boleh disebut seperlunya untuk menjelaskan batas konsep, bukan dibahas sebagai artikel-artikel lain di halaman yang sama.

## 2. Pemisahan tujuan halaman

| Dimensi | Article | Service |
|---|---|---|
| Tujuan utama | Edukasi dan pemahaman topik | Menjelaskan layanan yang tersedia |
| Fokus contoh | AMDAL secara khusus | Konsultasi & Perizinan Lingkungan |
| Kedalaman | Mendalam, analitis, referensial | Ringkas-menengah, berorientasi keputusan layanan |
| Struktur | Editorial: daftar isi, bab, subbab, tabel, catatan, sumber | Hero, ruang lingkup, proses, informasi awal, CTA |
| Bahasa | Netral, edukatif, berbasis sumber | Faktual, menjelaskan bantuan dalam lingkup layanan |
| Relasi | Tepat satu `relatedServiceId` | Tidak otomatis memiliki relasi balik ke artikel |
| Konversi | CTA/konteks layanan terkait | CTA langsung ke kontak |

Konten Article tidak boleh menyalin paragraf Service. Keduanya boleh merujuk konsep yang sama dengan tujuan, kedalaman, dan redaksi berbeda.

## 3. Relasi artikel ke layanan

Article memiliki satu field wajib:

```yaml
relatedServiceId: 100
```

Aturan:
1. Nilainya harus menunjuk tepat satu dokumen Service yang aktif.
2. Service target harus memiliki locale yang sama dengan Article.
3. Relasi divalidasi lintas dokumen; ID yang tidak ditemukan, ganda, atau berbeda locale menyebabkan validation error.
4. Tidak menggunakan array `relatedServiceIds` pada Article.
5. Artikel AMDAL dan artikel UKL-UPL ID masing-masing menunjuk Service ID 100 (`konsultasi-perizinan-lingkungan`). Setiap Article memiliki relasi sendiri; tidak ada relasi antarartikel.
6. Bila artikel diterjemahkan, pasangan bahasa harus menunjuk service terjemahan yang sesuai locale masing-masing.

Relasi ini adalah sumber tunggal untuk service context pada template Article. Jangan menulis nama layanan, slug, atau CTA layanan secara hard-coded pada route atau layout.

## 4. Article page template

Template Article berbeda dari template Page dan Service. Struktur editorial yang direkomendasikan:
1. Breadcrumb.
2. Header editorial: kategori/label topik bila tersedia, H1, intro, tanggal publikasi/pembaruan, dan featured image dengan alt text.
3. Daftar isi yang dibuat dari heading konten jika dapat dilakukan secara aksesibel dan stabil.
4. Konten utama dalam reading column yang nyaman untuk bacaan panjang.
5. Komponen editorial opsional: tabel, callout, catatan, kutipan regulasi, daftar, gambar/diagram yang memiliki sumber.
6. Daftar referensi/sumber di akhir artikel.
7. Related-service panel yang diambil dari `relatedServiceId`.
8. CTA kontekstual yang mengarah ke halaman Service terkait.

Jangan menambahkan related-article grid atau daftar artikel lain pada implementasi awal. Artikel AMDAL dan UKL-UPL tidak menjadi alasan membuat blog index, category archive, atau daftar artikel terkait.

## 5. Footer kontekstual

SiteLayout menerima objek konteks layanan, bukan hanya teks `serviceTitle`. Konteks minimal berisi Service yang sudah di-resolve berdasarkan relasi Article.

Perilaku:
- Halaman Service: Footer menerima service aktif pada halaman tersebut.
- Halaman Article: Footer menerima Service yang dirujuk oleh `relatedServiceId`.
- Halaman umum: Footer tidak menerima konteks layanan.
- Semua teks, tautan, dan label konteks mengikuti locale halaman.
- Jika relasi tidak valid, build/validator gagal; jangan fallback diam-diam ke layanan lain.

Footer dapat menampilkan panel kontekstual berisi label layanan terkait, judul layanan, ringkasan pendek yang bersumber dari Service, dan tautan ke halaman Service. Menu footer global tetap tampil dan tidak diganti oleh panel kontekstual.

## 6. Konten dan editorial depth

Artikel AMDAL harus lebih mendalam dari Service dan disusun sebagai satu alur bahasan yang koheren. Rancangan bahasan:
- Pengertian dan tujuan AMDAL.
- Posisi AMDAL dalam instrumen Persetujuan Lingkungan, dengan batas yang jelas terhadap UKL-UPL dan SPPL.
- Kriteria wajib AMDAL dan proses penapisan; hindari menyatakan semua perusahaan wajib AMDAL.
- Tahapan penyusunan: pelingkupan, KA-ANDAL, ANDAL, serta RKL-RPL sesuai ketentuan.
- Identifikasi, prakiraan, dan evaluasi dampak penting.
- Peran pemrakarsa, penyusun/tenaga ahli, masyarakat, tim uji kelayakan, dan instansi berwenang—sesuai dasar hukum yang berlaku.
- Keterkaitan hasil AMDAL dengan keputusan kelayakan lingkungan dan Persetujuan Lingkungan.
- Perubahan rencana usaha/kegiatan dan kebutuhan peninjauan dokumen.
- Data yang umumnya dibutuhkan dan faktor yang memengaruhi kompleksitas.
- Miskonsepsi umum dan FAQ yang benar-benar terkait AMDAL.
- Referensi regulasi primer dan sumber resmi dengan tanggal akses/pembaruan.

Setiap pernyataan hukum harus dapat ditelusuri ke sumber resmi yang berlaku pada saat publikasi. Artikel bersifat edukatif dan bukan pendapat hukum untuk kasus tertentu.

## 7. Schema dan data Article

Ikuti Article Content Contract PRD. Pertahankan field wajib PRD termasuk `categoryIds` jika diwajibkan oleh kontrak; jangan mengubah schema PRD secara sepihak. Kategori, jika diperlukan, harus merepresentasikan klasifikasi topik AMDAL dan tidak menjadi pemicu pembuatan artikel/kategori lain.

Project extension yang diizinkan:
- `relatedServiceId` wajib sebagai relasi tunggal layanan.
- Strict validation dan cross-document validation wajib diterapkan.
- Jangan mengubah schema Article menjadi schema Service atau memakai schema Service untuk halaman Article.
- Pilih tipe Schema.org sesuai kontrak dan konten yang benar-benar tampil; jangan menambahkan tipe yang tidak didukung generator JSON-LD.

## 8. Route dan locale

- Route ID mengikuti pola Article PRD/IA yang ditetapkan, misalnya `/articles/amdal`.
- Template Article terpisah dari `[slug].astro` untuk Page dan `services/[slug].astro` untuk Service.
- Tidak membuat listing artikel, kategori publik, atau artikel kedua pada tahap awal.
- Route EN hanya dibuat jika terjemahan Article dan Service terkait tersedia serta tervalidasi; jangan menghasilkan halaman terjemahan kosong.

## 9. Acceptance criteria

- [ ] Collection Article terdaftar terpisah dari Page dan Service.
- [ ] Article schema mengikuti PRD dan project extension `relatedServiceId` divalidasi.
- [ ] Route Article menggunakan template editorial mandiri.
- [ ] Artikel AMDAL hanya berfokus pada AMDAL dan lebih mendalam dari Service.
- [ ] Tidak ada related-article/category listing pada implementasi awal.
- [ ] Service ID 100 berhasil di-resolve untuk artikel AMDAL ID.
- [ ] Related-service panel dan Footer mengambil data dari Service hasil relasi, bukan hard-coded.
- [ ] Locale Article dan Service target cocok.
- [ ] Route manifest, content validator, tests, smoke routes, dan dokumentasi diperbarui.
- [ ] Test, validate, check, build, dan route smoke lulus.
- [ ] Review teknis/regulasi dan persetujuan pemilik konten dicatat sebelum publikasi final.
