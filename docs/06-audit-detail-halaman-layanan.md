# Audit Detail Halaman Layanan

Tanggal audit: 3 Desember 2026  
Sumber utama: halaman publik pramatek.co.id dan versi bahasa Inggris yang dapat diekstrak. Audit ini memisahkan konten yang berhasil dibaca dari detail visual/interaksi yang belum terverifikasi.

## Ringkasan

Terdapat tujuh kelompok layanan utama. Pola informasi yang tampak pada halaman yang berhasil diekstrak adalah judul layanan, paragraf pengantar, subjudul kategori, daftar jenis pengujian/parameter, lalu informasi kontak/footer. Belum ada bukti yang cukup untuk menyimpulkan semua halaman memakai struktur visual identik atau memiliki CTA khusus yang sama.

## Matriks halaman dan temuan

| Layanan | Rute Indonesia (inventaris) | Rute Inggris terverifikasi/terlihat | Konten yang berhasil diidentifikasi |
|---|---|---|---|
| Konsultasi & Perizinan Lingkungan | `/services/konsultasi-perizinan-lingkungan` | `/en/services/environmental-consulting-licensing` | Pendampingan pemenuhan perizinan/persetujuan lingkungan; cakupan layanan rinci telah dicatat pada inventaris konten sebelumnya. |
| Laboratorium Lingkungan | `/services/laboratorium-lingkungan` | `/en/services/environmental-laboratory` | Pengantar sampling dan pengujian oleh laboratorium terakreditasi ISO/IEC 17025; kategori kualitas udara, air, tanah, lumpur, dan biota. |
| Pemantauan Kualitas Air Limbah | `/services/pemantauan-kualitas-air-limbah` | Rute Inggris belum berhasil dipastikan | Homepage menjelaskan pemantauan dan pengujian berkala untuk kepatuhan baku mutu; detail isi halaman perlu pemeriksaan browser lanjutan. |
| Riksa Uji K3 Lingkungan Kerja | `/services/riksa-uji-k3-lingkungan-kerja` | `/en/services/occupational-health-safety-ohs-workplace-environmental-testing` | Pengukuran faktor fisika, kimia, biologi; higiene sanitasi, kualitas udara dalam ruang, dan pengurusan SUKET/Disnaker. |
| Biomonitoring | `/services/biomonitoring` | `/en/services/biomonitoring` | Parameter organik dan logam untuk penilaian paparan bahan kimia pada pekerja. |
| Greenship Building Assessment | `/services/greenship-building-assessment` | `/en/services/greenship-building-assessment` | Pengujian kualitas air serta kesehatan dan kenyamanan ruang dalam. |
| RoHS & SoC Test | `/services/rohs-soc-test` | Rute Inggris belum berhasil dipastikan | Pengujian zat berbahaya untuk kesesuaian produk terhadap persyaratan RoHS dan SoC; daftar parameter sudah tercatat pada inventaris konten sebelumnya. |

## Rincian halaman yang dapat diekstrak

### 1. Laboratorium Lingkungan

Pengantar menyebut layanan sampling dan pengujian lingkungan dengan laboratorium terakreditasi ISO/IEC 17025. Hasil uji disertai interpretasi dan rekomendasi teknis untuk pemantauan berkala, evaluasi kinerja lingkungan, serta pelaporan RKL-RPL dan UKL-UPL.

Kategori konten:
- **Kualitas udara:** udara ambien, udara dalam ruang, kebauan, kebisingan, getaran lingkungan, emisi sumber bergerak (bensin dan solar), emisi sumber tidak bergerak (genset, ketel uap, boiler, dust collector, cerobong industri).
- **Kualitas air:** air minum, air tanah, air bersih, air daur ulang, air sungai, air danau, air limbah domestik, air limbah industri, air laut, air estuari.
- **Kualitas tanah:** fisika tanah dan kimia tanah.
- **Kualitas lumpur:** TCLP fisika, TCLP logam berat, sedimentasi.
- **Biota:** plankton, pathogen, benthos, toxaphene.

Catatan editorial: ejaan “Domestil” pada hasil ekstraksi Indonesia tampaknya typo untuk “Domestik”; konfirmasi terhadap tampilan halaman sebelum menyalin literal.

### 2. Riksa Uji K3 Lingkungan Kerja

Versi Inggris menjelaskan pengukuran berkala faktor lingkungan kerja untuk mendukung pemenuhan persyaratan Kementerian Ketenagakerjaan. Hasil pengukuran disebut sebagai dasar penerbitan SUKET oleh Disnaker setempat.

Kategori:
- **Fisika:** kebisingan, getaran, suhu, pencahayaan, ventilasi.
- **Kimia:** gas, senyawa organik, partikulat, bau.
- **Biologi:** bakteri dan fungi.
- **Layanan lain:** penilaian higiene sanitasi, pengujian kualitas udara dalam ruang, pengurusan dan pengajuan SUKET ke Disnaker.

Catatan: klaim mengenai penerbitan SUKET dan relasi dengan Disnaker perlu ditinjau oleh pemilik/ahli regulasi sebelum dipakai ulang sebagai klaim legal.

### 3. Biomonitoring

Pengantar versi Inggris menyatakan layanan menilai dampak paparan bahan kimia pada tubuh pekerja, dengan metode laboratorium sensitif dan tervalidasi.

- **Parameter organik:** benzene, toluene, xylene, acetone, methyl isobutyl ketone (MIBK).
- **Parameter logam:** lead (Pb), mercury (Hg), cadmium (Cd), hexavalent chromium (Cr6+), arsenic (As).

Catatan implementasi: simpan nama parameter dan simbol kimia sebagai data terstruktur agar konsisten antara bahasa Indonesia/Inggris. Jangan mengubah satuan, matriks sampel, atau metode uji tanpa sumber resmi tambahan.

### 4. Greenship Building Assessment

Pengantar menjelaskan layanan untuk meningkatkan kualitas bangunan, kenyamanan penghuni, dan dukungan terhadap standar bangunan hijau.

- **Pengujian kualitas air:** air bersih, air daur ulang, air layak minum.
- **Kesehatan & kenyamanan ruang dalam:** CO2, CO, polutan fisika-kimia-biologi; pemantauan CO2 dan CO; parameter polutan dalam/luar ruang; kenyamanan termal; kenyamanan visual; tingkat akustik.

Catatan: frasa “CO2, CO, and physical–chemical–biological pollutants” dan butir pemantauan CO2/CO berpotensi tumpang tindih. Pertahankan struktur sumber sampai pemilik mengonfirmasi apakah duplikasi memang disengaja.

## Pemetaan konten untuk implementasi Astro

Setiap layanan sebaiknya menjadi entri data, bukan markup halaman yang disalin manual. Skema konseptual:

- `slug.id` dan `slug.en`: slug eksplisit per bahasa.
- `title.id` dan `title.en`.
- `intro.id` dan `intro.en`.
- `sections[]`: judul kategori, deskripsi opsional, daftar item.
- `cta`: label dan tujuan jika CTA khusus benar-benar ada pada sumber.
- `seo`: title, description, canonical, dan hreflang.
- `assets[]`: URL gambar yang sudah diverifikasi serta alt text.

Untuk parameter laboratorium, pertimbangkan item sebagai string sederhana pada tahap awal. Tambahkan field metode, matriks, satuan, atau standar hanya jika tersedia dokumen resmi yang mendukungnya.

## Hal yang belum terverifikasi

1. Isi lengkap halaman Indonesia untuk semua tujuh layanan pada tampilan browser aktual.
2. Apakah halaman memiliki CTA khusus (WhatsApp, telepon, formulir, atau tombol konsultasi) dan ke mana tautannya mengarah.
3. Gambar/ilustrasi spesifik setiap layanan, nama file, alt text, serta lisensi/pemilikannya.
4. Urutan section, ikon, tabel, accordion, tab, dan elemen interaktif.
5. Perbedaan konten lengkap antara bahasa Indonesia dan Inggris; beberapa halaman Inggris sudah terindeks sementara pasangan Indonesia belum seluruhnya berhasil diekstrak.
6. Validitas teknis dan legal seluruh klaim layanan, parameter, standar, dan istilah regulasi.

## Sumber publik yang diperiksa

- Homepage Indonesia: https://pramatek.co.id/
- Homepage Inggris: https://pramatek.co.id/en
- Laboratorium Indonesia: https://pramatek.co.id/public/services/laboratorium-lingkungan
- Laboratorium Inggris: https://pramatek.co.id/en/services/environmental-laboratory
- Riksa Uji K3 Inggris: https://pramatek.co.id/en/services/occupational-health-safety-ohs-workplace-environmental-testing
- Biomonitoring Inggris: https://www.pramatek.co.id/en/services/biomonitoring
- Greenship Inggris: https://pramatek.co.id/en/services/greenship-building-assessment

---
Dokumen ini adalah inventarisasi konten publik, bukan verifikasi legal/regulasi atau audit visual pixel-perfect.
