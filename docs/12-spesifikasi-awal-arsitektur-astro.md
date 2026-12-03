# Spesifikasi Awal Arsitektur Astro dan Kebutuhan Konfirmasi

Status: DRAFT RISET, belum menjadi keputusan implementasi.
Tanggal: 3 Desember 2026.

## 1. Cakupan yang teridentifikasi

Jenis halaman: beranda, profil, sertifikasi, kontak, tujuh halaman layanan, serta halaman Inggris untuk sebagian konten. Keberadaan artikel, karier, kebijakan privasi, landing page kampanye, dan halaman legal lain belum dapat dipastikan.

## 2. Komponen yang direkomendasikan

### Layout global
- SiteLayout: metadata, font, global CSS, header/footer.
- SiteHeader: logo, navigasi, dropdown layanan, language switcher, menu mobile.
- SiteFooter: kontak, quick links, identitas sertifikasi, copyright.
- Breadcrumbs dan SeoHead: title, description, canonical, hreflang, Open Graph.

### Komponen konten
- HeroBanner: judul, ringkasan, gambar, CTA.
- ServiceCard dan ServiceDetail: kartu layanan dan template detail.
- ParameterGroup: kelompok parameter dan daftar pengujian.
- CertificateCategory dan DocumentDownloadList: kategori sertifikasi dan file unduhan.
- ContactInfo, ContactForm, MapEmbed: kontak dan formulir.

## 3. Struktur folder konseptual

```text
src/
├── components/
│   ├── layout/ (SiteHeader, SiteFooter, Breadcrumbs)
│   ├── common/ (HeroBanner, SectionHeading, LanguageSwitcher)
│   ├── services/ (ServiceCard, ServiceDetail, ParameterGroup)
│   ├── certificates/ (CertificateCategory, DocumentDownloadList)
│   └── contact/ (ContactInfo, ContactForm, MapEmbed)
├── content/
│   ├── services/id/ dan services/en/
│   ├── pages/id/ dan pages/en/
│   └── certificates/
├── data/ (navigation, company, contact)
├── layouts/ (SiteLayout)
├── pages/
│   ├── index.astro, about-us.astro, certificate.astro, contact-us.astro
│   ├── services/[slug].astro
│   └── en/ (index, about-us, certificate, contact-us, services/[slug])
└── styles/global.css

public/
├── images/brand, hero, services, certificates
└── documents/certificates, attachments
```

Struktur ini ilustratif. Astro Content Collections cocok untuk konten terstruktur; data TypeScript sederhana cukup untuk navigasi dan kontak. Pilihan final menunggu volume konten dan kebutuhan editor.

## 4. Model data

### Service
- ID stabil dan slug ID/EN.
- title, summary, alt text, dan SEO per bahasa.
- heroImage dan sections[] sebagai blok konten terurut.
- status publikasi dan tanggal tinjau.

### Certificate dan Document
- Kategori memiliki judul ID/EN dan urutan tampilan.
- Dokumen memiliki judul, nama file, format, path/URL, bahasa, penerbit, nomor, tanggal, masa berlaku, halaman, dan status verifikasi.
- Satu dokumen dapat memiliki banyak lampiran/halaman.
- Logo footer dipisahkan dari dokumen sertifikat lengkap.
- Status berlaku harus ditinjau pemilik, tidak hanya dihitung dari file yang tersedia.

### Terjemahan
- Gunakan ID konten sama untuk pasangan ID/EN.
- Simpan alternatePath eksplisit.
- Halaman tanpa terjemahan tidak boleh menghasilkan tautan language switcher yang menuju 404.

## 5. Routing dan SEO

- Pertahankan URL yang ada jika migrasi tidak mengubah struktur.
- Pilih satu host kanonis www atau non-www dan siapkan redirect.
- Konsistenkan trailing slash.
- Sediakan canonical dan hreflang hanya untuk pasangan bahasa yang benar-benar tersedia.
- Siapkan sitemap.xml, robots.txt, Open Graph, favicon, structured data organisasi, dan metadata unik.
- Buat redirect map jika slug/host berubah.

## 6. Form kontak dan integrasi

Halaman saat ini menampilkan field nama, email, nomor telepon, pesan, tombol kirim, peta, telepon, WhatsApp, dan email. Backend belum diketahui.

Sebelum implementasi, tentukan tujuan submit (email/API/CRM), field wajib, validasi server, persetujuan privasi, retensi pesan, penanggung jawab, anti-spam/rate limiting, pesan sukses/gagal, dan logging. Jangan mengirim isi form ke pihak ketiga tanpa persetujuan dan dasar privasi yang sesuai.

## 7. Kebutuhan nonfungsional

- Responsif pada mobile, tablet, desktop.
- Aksesibilitas: heading berurutan, label form, keyboard navigation, focus state, alt text.
- Performa: gambar ukuran tepat, lazy-load non-hero, font preload secukupnya.
- Keamanan: validasi server, secret tidak diekspos di client, sanitasi konten.
- SEO: URL stabil, metadata unik, canonical, hreflang, sitemap.
- Pemeliharaan: konten terpisah dari komponen dan metadata sertifikat mudah diperbarui.

## 8. Daftar pertanyaan untuk pemilik

### Brand dan desain
1. Apakah tampilan harus direplikasi sedekat mungkin atau boleh diperbarui?
2. Apakah tersedia brand guideline, logo vektor, font, warna resmi, dan aset master?
3. Apakah animasi/slider homepage wajib dipertahankan?
4. Bagaimana perilaku menu mobile dan language switcher yang diharapkan?

### Konten dan bahasa
5. Apakah seluruh halaman wajib tersedia dalam dua bahasa?
6. Siapa yang menyetujui terjemahan Inggris?
7. Apa redaksi final bagian Ketidakberpihakan pada halaman profil Indonesia yang tampak berulang?
8. Apakah seluruh konten layanan saat ini lengkap dan masih berlaku?

### Sertifikasi dan dokumen
9. Apakah sembilan target unduhan pada halaman Sertifikasi final dan boleh dipublikasikan?
10. Apakah SKP PJK3 2025 perlu ditampilkan dan apakah ada dokumen lebih baru?
11. Apakah sertifikat ISO 9001 KAN dan UKAS keduanya harus ditampilkan?
12. Apakah tersedia PDF gabungan resmi untuk lima halaman Registrasi KLH?
13. Siapa yang memperbarui dokumen dan status masa berlaku?

### Fitur dan integrasi
14. Ke mana form kontak mengirim pesan dan siapa penerimanya?
15. Apakah diperlukan CRM, notifikasi WhatsApp, atau autoresponder?
16. Apakah peta harus Google Maps dan titik koordinat mana yang benar?
17. Apakah diperlukan analytics, pixel iklan, cookie banner, atau integrasi lain?

### Operasional dan peluncuran
18. Domain final menggunakan www atau non-www?
19. Siapa penyedia hosting dan pengelola DNS/SSL?
20. Apakah semua URL lama wajib dipertahankan?
21. Apakah tersedia akses CMS lama atau export konten/aset?
22. Siapa yang memberi persetujuan akhir sebelum publikasi?

## 9. Gerbang sebelum implementasi

Implementasi dimulai setelah daftar halaman dan pasangan bahasa disetujui, audit visual responsif tersedia, aset layanan dan hak penggunaan teridentifikasi, dokumen sertifikasi final disetujui, koreksi konten memiliki redaksi final, serta form/domain/hosting/SEO migrasi diputuskan.

## 10. Status

Dokumen ini merupakan rancangan awal. Belum ada source code website Astro yang dibuat atau diubah pada tahap riset.