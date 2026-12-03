# Service Modular Block-Driven Content Architecture

> **ID:** ARCH-SERVICE-BLOCK-001  
> **Versi:** 1.0.0  
> **Status:** Approved project direction; implementation pending  
> **Normative reference:** [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro) — read-only  
> **Related:** [Block & Schema Registry](BLOCK-AND-SCHEMA-REGISTRY.md), [Service Authoring Guide](SERVICE-AUTHORING-GUIDE.md)

## 1. Tujuan

Halaman layanan dibangun sebagai dokumen editorial modular yang panjang, informatif, mudah dipindai, dan tetap tervalidasi ketat. Konten disimpan pada Markdown + YAML frontmatter. Frontmatter mengatur urutan block, data item, layout, dan surface; komponen Astro hanya bertugas merender data tersebut.

Arsitektur ini mengadopsi pola `content-section`, `faq`, dan `howto` dari katalog PRD, dengan discriminator proyek `component` (bukan `type`) serta kontrak props yang eksplisit. Ini merupakan keputusan perluasan registry proyek, bukan klaim bahwa block tersebut sudah tersedia pada runtime.

## 2. Prinsip arsitektur

1. **Content-first:** isi dan urutan halaman berasal dari `blocks[]`, bukan hard-coded di route atau layout.
2. **Strict by default:** setiap block menggunakan Zod discriminated union dan `.strict()`; properti asing ditolak.
3. **Registry-renderer parity:** satu block baru harus hadir bersamaan di registry, renderer Astro, style, dokumentasi, dan test.
4. **Stable local identity:** setiap block memiliki integer positif `id`, unik di dalam dokumen pemiliknya.
5. **Semantic parity:** Schema.org hanya diaktifkan pada block yang mempunyai mapping sumber eksplisit dan konten terlihat yang sama.
6. **Design tokens:** pilihan surface dan layout adalah enum terkontrol, bukan class/CSS bebas dari frontmatter.
7. **Factual integrity:** contoh konten tidak boleh diperlakukan sebagai fakta Pramatek. Klaim regulasi, standar, ruang lingkup, manfaat, waktu, dokumen, kompetensi, dan keunggulan harus bersumber serta disetujui pemilik konten.

## 3. Block yang direncanakan

| `component` | Kegunaan | Kontrak utama | Status |
|---|---|---|---|
| `content-section` | Section tematik berisi daftar poin terstruktur | `title`, `items[]` dengan `title` dan `description` | Planned |
| `faq` | Pertanyaan dan jawaban | `items[]` dengan `question` dan `answer` | Planned |
| `howto` | Prosedur atau tahapan | `steps[]` dengan `title` dan `description` | Planned |
| `cta` | Ajakan bertindak | Mempertahankan kontrak CTA yang sudah aktif | Active |

Block baru tidak menggantikan `hero`, `service-list`, `rich-text`, atau `contact-panel` secara otomatis. Migrasi konten dilakukan setelah renderer dan tes baru tersedia.

## 4. Kontrak data usulan

### 4.1 Content section

Field:
- `id`: integer positif, wajib.
- `component`: literal `content-section`, wajib.
- `title`: string non-kosong, wajib.
- `eyebrow`, `description`: string non-kosong, opsional.
- `layout`: `editorial | bento | highlight | numbered-grid | feature-list | comparison`, opsional.
- `surface`: `white | blue | navy | mint | coral | cream`, opsional.
- `items`: array minimal satu item, wajib.
- Setiap item: `title` dan `description` string non-kosong; item dapat diberi `id` lokal opsional hanya bila kebutuhan aksesibilitas/referensi memerlukannya.

Makna layout:
- `editorial`: narasi mendalam dengan indeks visual berurutan (01, 02, ...).
- `bento`: grid kartu dengan variasi ukuran yang tetap responsif.
- `highlight`: satu atau beberapa pesan inti dengan hierarki tipografi kuat.
- `numbered-grid`: grid item bernomor dengan ukuran konsisten.
- `feature-list`: daftar fitur ringkas.
- `comparison`: item ditampilkan sebagai perbandingan; gunakan hanya jika setiap item memang membandingkan dimensi yang sepadan.

### 4.2 FAQ

Field:
- `id`: integer positif, wajib.
- `component`: literal `faq`, wajib.
- `title`: string non-kosong, opsional.
- `surface`: enum surface di atas, opsional.
- `items`: array minimal satu item, wajib.
- Setiap item memiliki `question` dan `answer` string non-kosong.

Jika `schema: { type: FAQPage }` digunakan, setiap Question/Answer yang dipetakan wajib tampil pada halaman. Jangan menambahkan FAQ schema untuk konten yang tidak terlihat atau jawaban yang tidak lengkap.

### 4.3 How-to

Field:
- `id`: integer positif, wajib.
- `component`: literal `howto`, wajib.
- `title`: string non-kosong, wajib.
- `description`: string non-kosong, opsional.
- `layout`: `steps | timeline | compact`, opsional.
- `surface`: enum surface di atas, opsional.
- `steps`: array minimal satu langkah, wajib.
- Setiap langkah memiliki `title` dan `description` string non-kosong.

Jika `schema: { type: HowTo }` digunakan, data langkah yang dipetakan harus benar-benar merupakan prosedur yang dapat diikuti dan seluruh langkah terlihat pada halaman. Jangan mengarang durasi, biaya, alat, atau persyaratan tambahan.

### 4.4 Surface tokens

Nilai frontmatter dibatasi pada:
- `white`
- `blue`
- `navy`
- `mint`
- `coral`
- `cream`

Surface adalah semantic token yang akan dipetakan ke CSS custom properties. Jangan menanam nilai warna hex, utility class, atau CSS mentah ke dalam konten. Mapping visual harus tetap harmonis dengan identitas proyek Teal–Burgundy–Warm Cream; nama surface dari katalog adalah semantic variant, bukan instruksi mengganti palet brand.

## 5. Contoh frontmatter layanan

Contoh berikut hanya menunjukkan bentuk data. ID, slug, tanggal, SEO, dan isi final harus diambil dari registry serta sumber konten yang disetujui. Teks di bawah bukan klaim faktual mengenai layanan Pramatek.

```yaml
---
id:  # alokasikan dari docs/CONTENT-ID-REGISTRY.md
slug:  # slug yang disetujui
title:  # nama layanan resmi
description:  # ringkasan yang telah diverifikasi
intro:  # paragraf pembuka substantif yang telah diverifikasi
schema:
  type: Service
seo:
  title:
  description:
blocks:
  - id: 1
    component: content-section
    title: Ruang lingkup
    layout: editorial
    surface: cream
    items:
      - title: Topik pertama
        description: Uraian berdasarkan sumber layanan yang disetujui.
      - title: Topik kedua
        description: Uraian berdasarkan sumber layanan yang disetujui.

  - id: 2
    component: content-section
    title: Informasi utama
    layout: bento
    surface: white
    items:
      - title: Poin utama
        description: Rincian yang telah diverifikasi.
      - title: Poin pendukung
        description: Rincian yang telah diverifikasi.

  - id: 3
    component: howto
    title: Tahapan proses
    layout: timeline
    surface: mint
    steps:
      - title: Tahap pertama
        description: Langkah sesuai prosedur resmi yang telah diverifikasi.
      - title: Tahap berikutnya
        description: Langkah sesuai prosedur resmi yang telah diverifikasi.

  - id: 4
    component: faq
    title: Pertanyaan umum
    surface: blue
    items:
      - question: Pertanyaan yang benar-benar sering diajukan
        answer: Jawaban yang telah diverifikasi dan disetujui.

  - id: 5
    component: cta
    title: Diskusikan kebutuhan Anda
    description: Teks ajakan yang tidak menjanjikan hasil atau SLA yang belum disahkan.
    action:
      label: Lihat halaman kontak
      pageId:  # ID Page kontak yang aktif pada locale ini
updatedDate: "YYYY-MM-DDTHH:mm:ssZ"
locale: "id"
---
```

Contoh di atas tidak menetapkan `featuredImage`, `providerId`, atau relasi lain secara default. Tambahkan hanya jika sumber dan kontrak proyek memang tersedia. Gunakan gambar hanya jika hak penggunaan, konteks, dan alt text telah diverifikasi.

## 6. Aturan Schema.org

| Block | Schema.org | Kondisi |
|---|---|---|
| `faq` | `FAQPage` | Opsional; hanya jika mapping Question/acceptedAnswer disetujui dan konten terlihat identik |
| `howto` | `HowTo` | Opsional; hanya jika struktur prosedural memenuhi kontrak dan mapping diuji |
| `content-section` | Tidak ada secara default | Jangan menambahkan tipe schema semata-mata untuk memperkaya markup |

Penerimaan `schema.type` oleh Zod tidak sama dengan tersedianya generator JSON-LD. Sebelum block schema diaktifkan, perlu dipastikan:
- registry memasangkan component dan schema type yang diizinkan;
- JSON-LD mapping sumber terdokumentasi;
- output graph diuji;
- data wajib tersedia;
- visible-content parity terjaga.

Sampai seluruh syarat tersebut dipenuhi, block tetap valid tanpa properti `schema`.

## 7. Validasi lintas dokumen

Validator tetap menjalankan aturan yang sudah ada:
- ID dokumen unik global.
- ID block positif dan unik dalam satu dokumen.
- `service-list.serviceIds` menunjuk layanan aktif dengan locale sama.
- `cta.action.pageId` menunjuk Page/Homepage aktif dengan locale sama.
- CTA memiliki tepat satu target: `pageId` atau `url`.
- Semua object block strict; props tak dikenal ditolak.
- Page/Service tetap memerlukan `intro`, `description`, `schema`, `seo`, `blocks`, `updatedDate`, dan `locale` sesuai schema aktif.

Validasi semantik terhadap kebenaran klaim regulasi atau fakta layanan membutuhkan sumber editorial/review pemilik konten; Zod tidak dapat membuktikan kebenaran faktual.

## 8. Aturan visual dan aksesibilitas

- Semua surface memakai semantic class yang dipetakan ke design tokens; tidak boleh mengubah identitas warna global.
- Layout editorial/numbered-grid harus tetap terbaca pada mobile tanpa mengandalkan nomor sebagai satu-satunya penanda urutan.
- Bento harus berubah menjadi satu kolom pada layar sempit dan urutan DOM harus sama dengan urutan baca.
- Highlight tidak boleh mengorbankan kontras atau mengecilkan teks isi.
- FAQ memakai elemen disclosure native atau pola disclosure yang memenuhi keyboard dan screen reader; heading dan label harus jelas.
- How-to menggunakan ordered list semantik; dekorasi timeline tidak boleh menggantikan struktur list.
- Surface bergantian mengikuti ritme yang disengaja, bukan warna acak. Batasi pergantian yang terlalu rapat dan pastikan kontras tiap pasangan teks/latar.
- Animasi dekoratif harus menghormati `prefers-reduced-motion`.

## 9. Tahapan implementasi

- [x] Arah arsitektur modular dan kebutuhan editorial ditetapkan.
- [x] Kontrak konseptual, enum layout/surface, dan batas Schema.org didokumentasikan.
- [ ] Cocokkan detail props dengan contoh/kontrak sumber TNV pada PRD; catat setiap adaptasi.
- [ ] Tambahkan Zod strict schemas untuk `content-section`, `faq`, dan `howto` ke registry.
- [ ] Tambahkan renderer Astro eksplisit dan komponen presentasi yang reusable.
- [ ] Tambahkan semantic surface/layout styles berbasis design tokens dan responsive behavior.
- [ ] Tambahkan unit/regression tests untuk valid/invalid props, unknown props, ID, schema pairing, accessibility hooks, dan renderer coverage.
- [ ] Tambahkan fixture konten layanan hanya setelah data layanan disetujui.
- [ ] Jalankan npm test, npm run validate, npm run check, npm run build, dan route smoke.
- [ ] Lakukan browser QA desktop/tablet/mobile dan keyboard/accessibility review.

## 10. Rujukan PRD

- [Content Contract](https://github.com/skyforgged/prd-situs-astro/blob/main/content-contract/CONTENT-CONTRACT.md) — Service, FAQ, HowTo.
- [Frontmatter Templates](https://github.com/skyforgged/prd-situs-astro/blob/main/content-contract/FRONTMATTER-TEMPLATES.md).
- [Astro Component & Block Catalog](https://github.com/skyforgged/prd-situs-astro/blob/main/catalog/ASTRO-COMPONENT-BLOCK-CATALOG.md) — TNV `content-section`, `faq`, `howto`, layout, dan surface.
- [Validator Milestone 4](https://github.com/skyforgged/prd-situs-astro/blob/main/VALIDATOR-MILESTONE-4.md) — FAQPage/HowTo mapping dan pasangan component–schema.
