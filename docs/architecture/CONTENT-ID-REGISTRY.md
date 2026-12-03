# Content ID Registry — Pramatek

> Status: **Registry dibuat; alokasi ID belum dimulai**
> Versi: 0.1
> Aturan normatif: Website Constitution PRD Situs Astro

## 1. Aturan alokasi

1. Setiap dokumen konten Markdown wajib memiliki integer positif yang unik global lintas semua collection.
2. ID bersifat stabil; tidak mengikuti slug, judul, locale, urutan route, atau nama file.
3. ID yang telah dipakai tidak boleh digunakan ulang setelah dokumen dihapus/diarsipkan.
4. ID block adalah ruang identitas lokal di dalam dokumen dan tidak dimasukkan ke registry global dokumen.
5. ID dialokasikan saat dokumen konten dibuat, bukan saat route key disusun.
6. Foreign key harus menunjuk ID numerik yang tercatat pada registry dan dokumen target yang aktif.
7. Jangan menebak/mengarang ID untuk menyelesaikan route manifest. Alokasi dilakukan ketika authoring dimulai dan diverifikasi otomatis lintas collection.

## 2. Skema ledger

| ID | Collection | Locale | Content key | File Markdown | Route | Status |
|---:|---|---|---|---|---|---|
| — | — | — | — | — | — | Belum ada ID yang dialokasikan |

## 3. Rencana dokumen yang akan memerlukan ID

| Collection | Locale | Jumlah awal | Dokumen |
|---|---|---:|---|
| homepage | id | 1 | Homepage Indonesia |
| homepage | en | 1 | Homepage English |
| menu | id | 2 | Header dan footer (bila footer menjadi menu terpisah) |
| menu | en | 2 | Header dan footer (bila footer menjadi menu terpisah) |
| page | id | 3 | Profil, Sertifikasi, Kontak |
| page | en | 3 | About, Certification, Contact |
| service | id | 7 | Tujuh halaman layanan |
| service | en | 7 | Tujuh halaman layanan EN |
| **Total perkiraan** | | **26 atau 28** | Bergantung struktur dokumen menu/footer |

Angka di atas adalah proyeksi jumlah dokumen, bukan ID yang telah dialokasikan.

## 4. Pemeriksaan sebelum alokasi

- [ ] Periksa seluruh collection dan dokumen konten yang sudah ada.
- [ ] Tetapkan mekanisme rentang/alokasi yang tidak bentrok.
- [ ] Tetapkan file registry sebagai sumber alokasi.
- [ ] Pastikan seluruh ID global unik.
- [ ] Pastikan tidak ada ID yang dipakai ulang.
- [ ] Tambahkan validator lintas collection dan laporkan file/field saat konflik.

