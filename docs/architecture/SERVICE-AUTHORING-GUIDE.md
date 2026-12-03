# Service Authoring & Frontmatter Schema Guide — Pramatek

> **ID dokumen:** ARCH-GUIDE-001  
> **Versi:** 1.0.0  
> **Status:** Active authoring standard  
> **Acuan normatif:** [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro) — Website Constitution, Content Contract, Frontmatter Templates

## 1. Tujuan

Dokumen ini adalah panduan operasional bagi kontributor dan agen AI dalam menyusun, memperluas, dan memvalidasi halaman layanan (*service pages*) yang panjang, komprehensif, dan terstruktur di dalam situs Pramatek. 

Berbeda dengan proyek template lain yang mungkin mengandalkan teks Markdown mentah saja, proyek ini mewajibkan:
1. **Frontmatter Schema Declaration**: Setiap dokumen layanan wajib mendeklarasikan tipe Schema.org (`schema: { type: Service }`) pada frontmatter untuk validasi ketat dan otomatisasi JSON-LD graph.
2. **Modular Block Architecture**: Konten mendalam diorganisasikan melalui array `blocks` yang tervalidasi dengan skema Zod ketat.

---

## 2. Struktur Kontrak Frontmatter Layanan

Setiap berkas Markdown layanan di `src/content/service/[slug].md` harus mematuhi struktur frontmatter berikut:

```yaml
---
id: 101 # Integer positif unik global lintas koleksi
slug: "konsultasi-perizinan-lingkungan" # Slug URL-friendly
title: "Konsultasi Perizinan Lingkungan" # Judul resmi layanan
description: "Deskripsi ringkas untuk meta description dan kartu layanan."
intro: "Pengantar mendalam mengenai layanan perizinan lingkungan."
schema:
  type: Service # Wajib: mendeklarasikan entitas Schema.org Service
seo:
  title: "Konsultasi Perizinan Lingkungan — PT Pramatek Andal Analitika"
  description: "Layanan konsultasi dan pengelolaan perizinan lingkungan terpadu."
blocks:
  - id: 1
    component: hero
    title: "Konsultasi Perizinan Lingkungan"
    description: "Pendampingan penyusunan dokumen lingkungan dan perizinan resmi."
    image:
      src: "/images/placeholder-service.svg"
      alt: "Ilustrasi konsultasi perizinan"
  - id: 2
    component: rich-text
    content: |
      ## Ruang Lingkup Layanan
      Penjelasan detail mengenai proses, regulasi, dan tahapan konsultasi...
  - id: 3
    component: cta
    title: "Butuh Konsultasi Perizinan Lingkungan?"
    description: "Hubungi tim ahli kami untuk mendiskusikan kebutuhan perizinan Anda."
    action:
      label: "Hubungi Kami"
      pageId: 201 # FK numerik ke halaman kontak
updatedDate: "2026-12-03T00:00:00Z" # Format UTC ISO wajib
locale: "id" # Bahasa: "id" atau "en"
translationServiceId: 102 # FK numerik ke dokumen terjemahan pasangan (EN/ID)
relatedServiceIds: [102, 104, 106] # FK numerik ke layanan terkait
featuredImage:
  src: "/images/placeholder-service.svg"
  alt: "Ilustrasi utama layanan"
---
```

---

## 3. Aturan Kepatuhan & Validasi (Quality Gates)

Sebelum dokumen atau perubahan di-commit dan di-push, pastikan seluruh gerbang validasi terpenuhi:

1. **Schema Strictness**: Field di luar skema Zod `serviceSchema` akan ditolak oleh validator.
2. **Unique ID**: Setiap `id` dokumen dan `id` blok di dalam array `blocks` wajib bernilai integer positif dan unik.
3. **Foreign Key Integrity**: `translationServiceId`, `relatedServiceIds`, dan target CTA `pageId` wajib menunjuk ke ID dokumen yang benar-benar aktif pada locale yang sesuai.
4. **Timestamp UTC ISO**: Format tanggal (`updatedDate`) wajib menggunakan format UTC ISO (`YYYY-MM-DDTHH:mm:ssZ`).

## 4. Perintah Verifikasi Lokal

Jalankan perintah berikut untuk memastikan kepatuhan:
```bash
npm test          # Menjalankan unit test validator, blok, dan schema
npm run build     # Memastikan build statis 22 baseline routes berhasil
npm run check     # Menjalankan type-checking Astro (0 error, 0 warning)
```
