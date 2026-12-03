# Art Direction & Design System — Pramatek Lingker

> **ID dokumen:** DS-ART-001  
> **Versi:** 1.0.0  
> **Status:** Spesifikasi Tahap 2/8 — aktif; penerapan token dasar dimulai  
> **Tanggal:** 4 Desember 2026  
> **Acuan warna:** [COLOR-SYSTEM.md](COLOR-SYSTEM.md)  
> **Acuan teknis normatif:** [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro) (read-only)

## 1. Tujuan dan hierarki

Dokumen ini menetapkan bahasa visual yang dapat diterapkan lintas homepage, halaman informasi, dan halaman layanan. Ini adalah spesifikasi desain proyek, bukan perubahan PRD. Jika terjadi konflik, Website Constitution dan kontrak PRD tetap lebih tinggi; Information Architecture menentukan kebutuhan halaman; COLOR-SYSTEM.md tetap menjadi sumber kebenaran nilai warna.

Prinsip penting:
- Konten substantif tetap berasal dari Markdown/frontmatter.
- Layout mengatur kerangka halaman; block mengatur komposisi konten; komponen UI mengatur presentasi dan perilaku.
- Tidak boleh ada klaim, statistik, sertifikasi, testimoni, atau aset perusahaan yang direkayasa.
- Komponen tidak boleh mengunci urutan section yang seharusnya ditentukan array `blocks` pada dokumen konten.

## 2. Art direction

### 2.1 Arah visual

**Warm technical editorial** — profesional, hangat, presisi, dan mudah didekati. Visual harus menyampaikan perusahaan yang bekerja pada ranah konsultasi, pengujian, dan layanan teknis tanpa berubah menjadi dashboard SaaS generik atau brosur korporat yang kaku.

Karakter:
- **Profesional dan presisi:** grid rapi, alignment kuat, tipografi tegas, informasi mudah dipindai.
- **Hangat dan manusiawi:** Warm Cream sebagai ruang dasar, whitespace lapang, sudut dan bentuk bersahabat.
- **Berkarakter:** Teal menjadi identitas utama; Burgundy dipakai selektif untuk aksen, penekanan, dan navigasi aktif.
- **Editorial:** headline kuat, intro yang terbaca, section rhythm konsisten, dan variasi komposisi yang terkendali.
- **Berbasis bukti:** foto, sertifikat, angka, dan klaim hanya tampil bila aset/data sudah diverifikasi.

### 2.2 Prinsip komposisi
### Homepage hero composition

Homepage hero memakai komposisi editorial dua kolom pada desktop dan satu kolom pada viewport sempit. Copy utama tetap berasal dari frontmatter `hero`; eyebrow hanya dipakai untuk konteks singkat yang sudah didukung konten. Karena aset logo/foto final belum diserahkan, sisi visual memakai bentuk geometris CSS dekoratif, bukan gambar placeholder atau ilustrasi yang menyiratkan fasilitas/peralatan tertentu. Pada masa depan, media nyata dapat menggantikan bentuk dekoratif setelah aset dan hak publikasinya diverifikasi.


1. Gunakan hierarki satu pesan utama per section.
2. Hindari semua section menjadi tumpukan kartu dengan pola identik.
3. Gunakan bidang warna sebagai pembeda struktur, bukan dekorasi acak.
4. Batasi lebar paragraf agar nyaman dibaca; gunakan lebar lebih besar untuk grid dan media.
5. Sisakan whitespace yang cukup di antara section dan kelompok informasi.
6. CTA primer harus jelas, tetapi jangan setiap section bersaing menjadi CTA utama.
7. Gunakan ornamen/shape hanya jika membantu hierarki atau menguatkan identitas; hindari ilustrasi stok generik.
8. Jangan menggunakan foto placeholder sebagai aset final.

### 2.3 Referensi gaya yang diterapkan

Arah bukan penyalinan situs kompetitor. Karakter yang diadopsi:
- editorial corporate untuk hierarki informasi dan komposisi hero;
- technical service presentation untuk spesifikasi, proses, dan ruang lingkup;
- warm minimalism untuk palet, ruang kosong, dan permukaan;
- evidence-led presentation untuk kredibilitas dan dokumen.

## 3. Warna dan aturan kontras

Semua HEX dan peran warna mengikuti [COLOR-SYSTEM.md](COLOR-SYSTEM.md), tidak diduplikasi sebagai sumber baru.

Aturan penggunaan:
- Warm Cream: kanvas halaman dan area jeda.
- White: surface konten, kartu, panel, dan form.
- Teal: identitas visual, bidang brand, penanda; gunakan Deep Charcoal untuk teks di atas teal.
- Deep Sage: latar aksi primer jika memerlukan teks putih.
- Burgundy: link, aksen karakter, active state, dan focus ring.
- Terracotta/Sand/Rose/Yellow: aksen terbatas, bukan warna utama semua komponen.
- Soft Border: pemisah yang tidak mengambil perhatian.

Jangan mengasumsikan teks putih pada Teal lolos kontras. Teks kecil harus memakai pasangan foreground/background yang memenuhi WCAG AA; kontras aktual tetap harus diuji pada Tahap 8. Status tidak boleh dibedakan dengan warna saja.

## 4. Tipografi

### 4.1 Keputusan awal

Belum ada font brand berlisensi yang diserahkan atau disetujui. Karena itu implementasi awal menggunakan system UI stack tanpa menambah dependency atau memuat font eksternal. Keputusan ini menjaga performa dan privasi, serta menghindari risiko lisensi. Font brand dapat dipilih kemudian hanya jika tersedia sumber, lisensi, format, dan fallback yang jelas.

- Sans-serif untuk seluruh antarmuka.
- Display/headings menggunakan keluarga yang sama dengan bobot lebih tebal; jangan menambah font display dekoratif.
- Body text 400; navigation 600; headings 700–800; label/CTA 600–700.
- Body line-height sekitar 1.6; heading line-height 1.1–1.25.
- Hindari paragraf panjang dengan measure terlalu lebar.

### 4.2 Skala tipografi

Gunakan skala fluid berbasis `clamp()` agar perubahan viewport tidak menghasilkan lompatan kasar:

| Token | Nilai awal | Penggunaan |
|---|---|---|
| `text-xs` | 0.75rem | metadata kecil |
| `text-sm` | 0.875rem | caption, label sekunder |
| `text-base` | 1rem | body utama |
| `text-lg` | 1.125rem | lead/intro |
| `text-xl` | 1.25rem | subheading |
| `text-2xl` | 1.5rem | heading section kecil |
| `text-3xl` | 1.875rem | heading section |
| `text-display` | `clamp(2.25rem, 5vw, 4.5rem)` | headline utama |

Skala adalah token awal, bukan batas mutlak untuk seluruh konteks. Uji judul terpanjang dan bahasa Indonesia/Inggris sebelum final.

## 5. Layout, grid, dan responsive behavior

### 5.1 Container dan grid

- Container utama: maksimum sekitar 76rem, padding horizontal fluid 1rem–2rem.
- Reading measure: maksimum sekitar 48rem untuk teks panjang.
- Hero copy: maksimum sekitar 52rem.
- Grid menggunakan CSS Grid dengan kolom responsif; jumlah kolom ditentukan ruang aktual, bukan fixed widths.
- Card grid: minimum kolom sekitar 17rem; 1 kolom pada ruang sempit, 2 kolom pada tablet, 3 kolom pada desktop bila isi mendukung.
- Hindari fixed height pada section dan kartu konten; biarkan tinggi mengikuti konten.

### 5.2 Breakpoint kerja

| Nama | Rentang acuan | Perilaku |
|---|---|---|
| Compact | < 40rem | satu kolom, navigasi ringkas, CTA lebar sesuai kebutuhan |
| Tablet | 40–64rem | grid 2 kolom bila cukup, jarak dipadatkan |
| Desktop | 64–80rem | grid 2–3 kolom, navigasi horizontal |
| Wide | ≥ 80rem | container dibatasi, bukan melebar tanpa batas |

Breakpoint adalah titik perubahan layout, bukan target perangkat. Gunakan `clamp()`, minmax, flex-wrap, dan container-relative sizing bila lebih tepat daripada menambah breakpoint.

### 5.3 Spacing scale

Gunakan kelipatan dasar 4px dengan skala yang konsisten: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96px. Section spacing desktop umumnya 64–96px dan dipadatkan pada mobile. Jangan memakai margin acak yang membuat rhythm berbeda antarhalaman.

## 6. Visual primitives

| Primitive | Aturan |
|---|---|
| Radius | 0.5rem untuk kontrol; 0.75rem untuk card; 1rem–1.5rem untuk panel/hero media |
| Border | 1px Soft Border; border bukan pengganti pemisahan layout |
| Elevation | shadow lembut dan jarang; hindari banyak lapisan shadow |
| Overlay | hanya untuk kebutuhan nyata seperti menu/dialog; kontras teks tetap dijaga |
| Button | tinggi target minimal 44px; primary Deep Sage + teks putih; secondary surface/outline; link text untuk aksi tersier |
| Card | white surface, border tipis, padding konsisten; gunakan hanya bila konten memang satu unit |
| Section | variasikan komposisi dengan media, split layout, list, atau surface band; jangan semua section berupa card |
| Divider | tipis dan netral, dipakai untuk mengelompokkan informasi |

## 7. Media direction

- Fotografi: dokumenter, autentik, konteks kerja nyata, pencahayaan natural, komposisi bersih, tidak staged berlebihan.
- Hindari stock photo generik yang menggambarkan aktivitas/sertifikasi yang belum terbukti dilakukan perusahaan.
- Foto fasilitas, personel, laboratorium, alat, proyek, dan dokumen hanya digunakan jika pemilik memberikan file final serta izin publikasi.
- Ilustrasi: diagram teknis sederhana hanya bila menjelaskan proses/relasi; bukan dekorasi pengganti foto.
- Ikon: satu keluarga outline konsisten; gunakan ikon untuk memperjelas fungsi, bukan mengganti label teks.
- Rasio awal: hero/media editorial 16:9 atau 3:2; portrait/person 4:5; logo/sertifikat mengikuti rasio asli. Jangan crop informasi penting.
- Setiap media informatif memerlukan alt deskriptif; media dekoratif menggunakan alt kosong. Caption/credit dipakai bila diperlukan dan datanya tersedia.

Status aset: arah visual telah ditetapkan, tetapi aset final dan hak penggunaannya masih menunggu verifikasi Tahap 1.

## 8. Motion dan interaction tone

Motion bersifat halus dan fungsional:
- transisi singkat untuk hover/focus;
- tidak menggunakan parallax atau scroll-jacking;
- tidak menunda akses ke konten;
- hormati `prefers-reduced-motion`;
- state aktif/fokus/disabled harus terlihat tanpa mengandalkan animasi.

Interaksi harus terasa tenang, jelas, dan dapat diprediksi. Feedback form, error, dan sukses wajib menggunakan teks yang jelas; detail integrasi form tetap menunggu keputusan teknis/pemilik.

## 9. Token implementasi

Token dasar warna berada pada `src/styles/global.css` dan tetap mengikuti COLOR-SYSTEM.md. Token nonwarna awal yang diterapkan pada Tahap 2:
- font family sans/display;
- type scale dan line-height;
- spacing scale;
- container/reading width;
- radius dan elevation.

Token tidak boleh ditanam ulang di komponen. Komponen Tahap 3 menggunakan token semantik/primitive yang sudah ditetapkan.

## 10. Hubungan dengan sistem block PRD

Konten halaman tetap mengikuti frontmatter Markdown. Setiap block memiliki `id` integer positif yang unik di dalam dokumen, `component` yang terdaftar, props sesuai kontrak, dan `schema` opsional bila relevan. Block order mengikuti urutan array `blocks`.

Nama block dan props tidak boleh diasumsikan dari nama komponen UI. Proyek harus memiliki registry eksplisit yang menghubungkan:
- component key frontmatter;
- strict props schema (required/optional dan tipe);
- Astro renderer;
- dukungan Schema.org yang diizinkan;
- aturan aksesibilitas/media/responsif.

Block atau props yang tidak dikenal harus menggagalkan validasi/build, bukan diabaikan diam-diam. Detail implementasi registry dan renderer menjadi pekerjaan Tahap 3/8; penerapan nyata pada homepage dimulai Tahap 4/8.

## 11. Acceptance criteria Tahap 2

- [x] Art direction dan prinsip komposisi terdokumentasi.
- [x] Palet warna merujuk satu sumber kanonis, tanpa nilai warna baru.
- [x] Layout, grid, breakpoint, dan spacing scale ditetapkan.
- [x] Visual primitives dan aturan media terdokumentasi.
- [~] Tipografi awal ditetapkan dengan system stack; keputusan font brand/lisensi belum tersedia.
- [~] Arah media ditetapkan; aset aktual, izin, dan verifikasi pemilik masih terbuka.
- [ ] Contrast check pada rendered UI dan responsive visual review.
- [x] Hubungan schema frontmatter dan block registry PRD dijelaskan; tidak ada nama block baru yang diasumsikan.

## 12. Referensi

- [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro)
- PRD Content Contract 1.6 dan Frontmatter Templates 1.4
- PRD Validator Milestone 4 — Schema Registry dan Block Registry
- PRD Technical Architecture 0.3
- [Project Color System](COLOR-SYSTEM.md)
- [Project Technical Architecture](../architecture/TECHNICAL-ARCHITECTURE.md)
- [Frontend Roadmap](../FRONTEND-ROADMAP.md)
