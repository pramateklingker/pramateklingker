# Color System & Visual Color Standard — Pramateklingker

> **ID dokumen:** DS-COLOR-001  
> **Versi:** 1.0.1  
> **Status:** Arah warna disetujui pemilik proyek; token sistem dan penerapan awal homepage prototipe telah diimplementasikan. Validasi visual menyeluruh dan audit aksesibilitas antarmuka belum dilakukan.  
> **Tanggal keputusan:** 3 Desember 2026  
> **Pemilik keputusan:** Pemilik proyek Pramateklingker  
> **Bahasa:** Indonesia

## 1. Tujuan

Dokumen ini menetapkan sistem warna resmi untuk identitas visual situs Pramateklingker. Dokumen menjadi sumber kebenaran bagi perancang, penulis spesifikasi, pengembang, dan agen AI ketika memilih, menerapkan, memeriksa, atau mengubah warna pada situs.

Tujuannya adalah:
- menjaga identitas visual tetap konsisten pada seluruh halaman dan komponen;
- menetapkan kode warna kanonis beserta nama dan fungsi semantiknya;
- membedakan warna brand, warna permukaan, warna teks, aksen, dan status antarmuka;
- mencegah penggunaan warna secara acak atau dekoratif tanpa tujuan;
- menyediakan aturan aksesibilitas, kontras, responsif, dan validasi;
- menjadi acuan desain sebelum token diterapkan ke implementasi situs.

Dokumen ini adalah **keputusan desain khusus proyek**, bukan perubahan terhadap standar universal PRD Astro.

## 2. Ruang lingkup dan batas

Dokumen mengatur:
1. arah visual dan prinsip penggunaan warna;
2. palet induk beserta nilai HEX kanonis;
3. semantic color tokens dan pemetaan peran;
4. aturan penerapan pada elemen antarmuka dan kelompok halaman;
5. aturan kontras dan aksesibilitas;
6. tata kelola perubahan serta kriteria penerimaan.

Dokumen ini **tidak**:
- menetapkan font, tipografi, spacing, grid, radius, ikonografi, ilustrasi, fotografi, atau motion system;
- menentukan desain final setiap halaman atau komponen;
- menetapkan versi Astro, struktur file, package manager, atau cara implementasi teknis;
- menyatakan situs telah memenuhi WCAG sebelum pengujian antarmuka aktual dilakukan;
- mengubah atau menggantikan PRD Astro.

Detail implementasi harus mengikuti PRD Astro dan dokumen arsitektur proyek yang relevan. Nilai token dalam dokumen ini merupakan kontrak desain. Implementasi prototipe awal berada di `src/styles/global.css` dan `src/pages/index.astro`; penerapan tersebut tidak menyatakan situs siap produksi atau telah lulus audit visual dan aksesibilitas.

## 3. Sumber keputusan dan hierarki

### 3.1 Referensi palet

Sistem warna ini menggabungkan dua referensi yang dipilih dan disetujui dalam diskusi proyek:

- Color Hunt — [Warm palette: FFEFD2, 6AB0AF, F5A89A, FFF2A5](https://colorhunt.co/palette/ffefd26ab0aff5a89afff2a5)
- Color Hunt — [Earth / red palette: 8E1523, CE4F2F, E29B6A, F3B6B6](https://colorhunt.co/palette/8e1523ce4f2fe29b6af3b6b6)

Warna tambahan Deep Charcoal, Pure White, Soft Border, Warm Sand, dan Deep Sage ditambahkan sebagai warna fungsional agar sistem memiliki warna teks, permukaan, pembatas, serta pasangan kontras yang memadai. Warna tambahan tersebut adalah keputusan sistem desain proyek, bukan bagian dari dua palet Color Hunt asli.

### 3.2 Hierarki acuan

Jika ada perbedaan aturan, gunakan urutan:
1. Website Constitution dan standar normatif pada [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro);
2. dokumen PRD dan arsitektur proyek Pramatek yang disetujui;
3. dokumen ini untuk keputusan warna proyek;
4. spesifikasi komponen/halaman turunan;
5. implementasi kode.

Dokumen turunan boleh memperinci penerapan, tetapi tidak boleh mengganti nilai warna kanonis atau mengubah peran utamanya tanpa proses perubahan pada Bagian 13.

## 4. Arah identitas visual

Arah visual yang disepakati adalah:

**Hangat, profesional, bersahabat, dan berkarakter.**

Sistem memadukan:
- **Teal** untuk identitas utama yang tenang, komunikatif, dan mudah dikenali;
- **Burgundy** untuk kedalaman, ketegasan, dan penekanan;
- **Warm Cream** untuk fondasi yang hangat dan tidak terasa steril;
- **Terracotta dan Sand** untuk aksen hangat yang memberi energi;
- **Rose dan Yellow** untuk aksen lembut dan highlight;
- **Deep Charcoal** untuk keterbacaan dan struktur;
- **Deep Sage** sebagai warna teal gelap untuk kebutuhan interaksi yang membutuhkan teks putih.

Situs tidak boleh terasa seperti antarmuka korporat yang dingin, tetapi juga tidak boleh berubah menjadi tampilan pastel dekoratif yang mengurangi kesan profesional. Kesan hangat harus tetap ditopang hierarki, kontras, konsistensi, dan ruang kosong yang cukup.

## 5. Palet induk resmi

Semua nilai HEX di bawah adalah nilai kanonis. Gunakan huruf besar dan format enam digit dengan tanda pagar. Jangan mengganti dengan warna yang “mirip” berdasarkan perkiraan visual.

### 5.1 Foundation

| Token dasar | Nama | HEX | Peran |
|---|---|---|---|
| `warm-cream` | Warm Cream | `#FFEFD2` | Fondasi/background utama |
| `deep-charcoal` | Deep Charcoal | `#263238` | Teks utama, heading, ikon gelap |
| `pure-white` | Pure White | `#FFFFFF` | Surface/kartu dan area konten |
| `soft-border` | Soft Border | `#E8E3DB` | Border, divider, garis pemisah |

### 5.2 Brand dan character colors

| Token dasar | Nama | HEX | Peran |
|---|---|---|---|
| `teal` | Teal | `#6AB0AF` | Identitas/brand primary |
| `burgundy` | Burgundy | `#8E1523` | Character color, penekanan kuat |
| `terracotta` | Terracotta | `#CE4F2F` | Aksen hangat dan grafis |

### 5.3 Accent colors

| Token dasar | Nama | HEX | Peran |
|---|---|---|---|
| `sand-orange` | Sand Orange | `#E29B6A` | Aksen hangat sekunder |
| `soft-rose` | Soft Rose | `#F3B6B6` | Highlight lembut |
| `soft-coral` | Soft Coral | `#F5A89A` | Aksen hangat pendamping |
| `pastel-yellow` | Pastel Yellow | `#FFF2A5` | Highlight/perhatian ringan |
| `warm-sand` | Warm Sand | `#D8C3A5` | Surface alternatif/area jeda |
| `deep-sage` | Deep Sage | `#547C78` | Warna interaksi gelap/teal gelap |

### 5.4 Prinsip status warna

- Palet di atas adalah satu sistem terpadu, bukan daftar warna yang wajib muncul bersamaan pada setiap halaman.
- Tidak ada warna baru yang boleh ditambahkan ke brand palette oleh pengembang atau agen tanpa persetujuan.
- Warna turunan (tint, shade, alpha, gradient) tidak otomatis menjadi warna kanonis. Gunakan hanya jika kebutuhan dan nilainya didokumentasikan serta disetujui.
- Foto, ilustrasi, dan warna alami aset tidak dianggap sebagai penambahan brand color selama tidak dipakai sebagai warna UI sistemik.

## 6. Semantic color tokens

Semantic token menyatakan **fungsi** warna, bukan sekadar nama pigmen. Komponen dan halaman sebaiknya menggunakan semantic token, bukan mengikat langsung ke HEX, sehingga pemetaan dapat dipelihara secara terpusat.

### 6.1 Token inti

| Semantic token | Nilai kanonis | Penggunaan |
|---|---|---|
| `color.bg.canvas` | `#FFEFD2` | Background halaman utama |
| `color.bg.surface` | `#FFFFFF` | Kartu, panel, form, surface konten |
| `color.bg.surface-muted` | `#D8C3A5` | Area sekunder yang membutuhkan pemisahan |
| `color.bg.subtle` | `#E8E3DB` | Area netral lembut; jangan dipakai sebagai teks |
| `color.text.primary` | `#263238` | Teks utama dan heading |
| `color.text.secondary` | `#263238` | Teks sekunder; bedakan melalui ukuran/weight, bukan opacity yang tidak teruji |
| `color.text.inverse` | `#FFFFFF` | Teks pada latar gelap yang lolos kontras |
| `color.text.link` | `#8E1523` | Link pada latar terang |
| `color.brand.primary` | `#6AB0AF` | Identitas utama, elemen brand |
| `color.brand.primary-strong` | `#547C78` | Aksi primer dengan teks putih |
| `color.brand.character` | `#8E1523` | Penekanan, aksen kuat |
| `color.brand.secondary` | `#CE4F2F` | Aksen sekunder |
| `color.border.default` | `#E8E3DB` | Border dan divider |
| `color.focus.ring` | `#8E1523` | Indikator fokus keyboard pada surface terang |
| `color.selection.bg` | `#FFF2A5` | Highlight seleksi/penanda |
| `color.selection.text` | `#263238` | Teks pada highlight |

### 6.2 Token status

Status harus dikenali melalui teks/ikon dan tidak boleh hanya dibedakan melalui warna.

| Semantic token | Background | Foreground | Makna |
|---|---|---|---|
| `color.status.info` | `#6AB0AF` | `#263238` | Informasi |
| `color.status.success` | `#547C78` | `#FFFFFF` | Berhasil/valid |
| `color.status.warning` | `#FFF2A5` | `#263238` | Perhatian/perlu tindakan |
| `color.status.danger` | `#8E1523` | `#FFFFFF` | Gagal/berisiko |

Token status tersebut adalah pemetaan awal dari warna yang telah disepakati. Penggunaan pada setiap konteks tetap harus diuji, termasuk ukuran teks, ikon, border, hover, disabled, dan tampilan kontras tinggi.

### 6.3 Contoh nama token implementasi

Contoh berikut menjelaskan hubungan token dengan warna dasar. Ini bukan keputusan tentang lokasi file atau framework implementasi.

```css
:root {
  /* Foundation */
  --color-warm-cream: #FFEFD2;
  --color-deep-charcoal: #263238;
  --color-pure-white: #FFFFFF;
  --color-soft-border: #E8E3DB;

  /* Brand */
  --color-teal: #6AB0AF;
  --color-burgundy: #8E1523;
  --color-terracotta: #CE4F2F;
  --color-deep-sage: #547C78;

  /* Accent */
  --color-sand-orange: #E29B6A;
  --color-soft-rose: #F3B6B6;
  --color-soft-coral: #F5A89A;
  --color-pastel-yellow: #FFF2A5;
  --color-warm-sand: #D8C3A5;

  /* Semantic */
  --color-bg-canvas: var(--color-warm-cream);
  --color-bg-surface: var(--color-pure-white);
  --color-text-primary: var(--color-deep-charcoal);
  --color-text-inverse: var(--color-pure-white);
  --color-brand-primary: var(--color-teal);
  --color-brand-primary-strong: var(--color-deep-sage);
  --color-brand-character: var(--color-burgundy);
  --color-border-default: var(--color-soft-border);
}
```

Implementasi final harus memilih konvensi penamaan dan mekanisme token yang konsisten dengan Technical Architecture PRD. Jangan membuat dua sumber token warna yang berbeda.

## 7. Aturan penggunaan dan komposisi

### 7.1 Hierarki penggunaan

Urutan prioritas visual:
1. **Foundation** membangun bidang dasar dan keterbacaan.
2. **Teal** membangun pengenalan identitas.
3. **Burgundy** memberi penekanan yang terukur.
4. **Terracotta/Sand** menambah aksen hangat.
5. **Rose/Yellow** menjadi highlight terbatas.
6. **Deep Sage** dipakai ketika dibutuhkan warna aksi yang lebih gelap.

### 7.2 Rasio komposisi

Rasio awal yang disarankan untuk area UI adalah:
- 60% foundation/netral;
- 25% warna identitas utama;
- 10% warna sekunder/karakter;
- 5% aksen.

Angka tersebut adalah pedoman komposisi visual, bukan batas matematis yang harus dipaksakan pada setiap halaman. Foto, ilustrasi, dan area konten panjang dapat mengubah proporsi yang terlihat. Yang wajib dijaga adalah dominasi foundation, penggunaan warna brand secara konsisten, dan aksen yang tidak berlebihan.

### 7.3 Larangan komposisi

- Jangan menampilkan semua warna aksen sekaligus hanya karena tersedia dalam palet.
- Jangan menggunakan Teal, Burgundy, dan Terracotta dalam luasan dominan yang sama pada satu viewport.
- Jangan menjadikan warna aksen sebagai background besar untuk seluruh halaman.
- Jangan menggunakan warna pastel sebagai satu-satunya pembeda status.
- Jangan menempatkan teks panjang di atas warna aksen tanpa pemeriksaan kontras.
- Jangan membuat gradient brand baru atau kombinasi gradient ant warna tanpa spesifikasi dan persetujuan.

## 8. Penerapan pada elemen antarmuka

| Elemen | Default | Interaksi/variasi | Catatan |
|---|---|---|---|
| Background halaman | Warm Cream | White pada section tertentu | Jaga ritme antarsurface |
| Header/navigasi | White atau Warm Cream | Teal sebagai penanda aktif/aksen | Jangan otomatis membuat seluruh header Teal |
| Logo/brand mark | Aset logo resmi | Warna sesuai file logo | Jangan recolor logo tanpa aset/izin |
| Heading | Deep Charcoal | Burgundy untuk penekanan terbatas | Hierarki tidak bergantung pada warna saja |
| Body text | Deep Charcoal | — | Hindari teks body pada pastel |
| Link | Burgundy | Underline/focus yang terlihat | Jangan hanya mengandalkan perbedaan warna |
| Primary button | Deep Sage + teks putih | State hover/pressed/disabled wajib dirancang | Kontras foreground-background harus dipertahankan |
| Secondary button | Teal + teks Deep Charcoal | Border/focus jelas | Hindari teks putih di atas Teal |
| Destructive action | Burgundy + teks putih | Konfirmasi bila tindakan destruktif | Jangan samakan dengan aksen dekoratif |
| Card/panel | White | Border Soft Border | Shadow bukan pengganti pemisahan struktur |
| Divider | Soft Border | — | Pastikan cukup terlihat pada surface |
| Label/badge | Teal, Yellow, Rose, atau Burgundy sesuai makna | Teks dengan pasangan kontras yang valid | Sertakan label tekstual |
| Form field | White | Focus ring Burgundy | Error harus memiliki pesan teks |
| Informasi penting | Burgundy atau Teal | Highlight Yellow seperlunya | Jangan semua informasi dianggap penting |
| Footer | Deep Charcoal atau Burgundy sebagai bidang gelap bila desain mendukung | Teks putih | Uji semua link dan teks footer |

### 8.1 Navigasi dan status aktif

- Navigasi harus mudah dibaca pada seluruh viewport.
- Status halaman aktif harus mempunyai indikator selain warna, misalnya underline, border, ikon, atau perubahan weight.
- Hover bukan satu-satunya cara mengungkapkan affordance; perangkat sentuh tidak memiliki hover yang setara.
- Fokus keyboard harus terlihat dan tidak tertutup elemen lain.

### 8.2 Tombol dan aksi

- Tombol aksi utama menggunakan Deep Sage dengan teks putih sebagai opsi default yang paling aman untuk kontras.
- Tombol Teal menggunakan teks Deep Charcoal, bukan putih.
- Burgundy dapat digunakan untuk aksi destruktif atau penekanan penting, bukan untuk semua tombol.
- Terracotta tidak digunakan sebagai latar tombol dengan teks putih untuk teks normal karena rasio kontrasnya belum memenuhi 4.5:1.
- Semua state (default, hover, focus-visible, active/pressed, disabled, loading) harus ditetapkan dan diuji sebelum komponen dinyatakan selesai.

### 8.3 Form dan feedback

- Field menggunakan surface terang dan teks Deep Charcoal.
- Error harus menyertakan pesan yang menjelaskan masalah; jangan hanya memberi border merah.
- Success, warning, info, dan danger harus memiliki label/ikon atau teks pendamping.
- Placeholder bukan pengganti label form.
- Indikator validasi harus tetap terbaca pada zoom dan tampilan mobile.

## 9. Aturan kontras dan aksesibilitas

### 9.1 Target minimum

Gunakan WCAG 2.2 level AA sebagai target minimum:
- teks normal: rasio kontras sekurang-kurangnya 4.5:1;
- teks besar: sekurang-kurangnya 3:1;
- komponen UI dan objek grafis yang diperlukan untuk memahami atau mengoperasikan antarmuka: sekurang-kurangnya 3:1 terhadap warna yang bersebelahan;
- jangan menggunakan warna sebagai satu-satunya pembawa informasi.

Teks besar mengikuti definisi WCAG (setidaknya 18 pt reguler atau 14 pt bold). Jangan menganggap teks tebal ukuran kecil otomatis memenuhi definisi teks besar.

### 9.2 Hasil pemeriksaan pasangan warna dasar

Rasio berikut dihitung dari nilai HEX dengan formula relative luminance WCAG. Ini adalah pemeriksaan pasangan warna dasar, bukan sertifikasi seluruh komponen atau situs.

| Background | Foreground | Rasio | Penilaian untuk teks normal |
|---|---|---:|---|
| Warm Cream `#FFEFD2` | Deep Charcoal `#263238` | 11.61:1 | Lulus |
| White `#FFFFFF` | Deep Charcoal `#263238` | 13.16:1 | Lulus |
| Teal `#6AB0AF` | Deep Charcoal `#263238` | 5.29:1 | Lulus |
| Teal `#6AB0AF` | White `#FFFFFF` | 2.49:1 | Gagal |
| Deep Sage `#547C78` | White `#FFFFFF` | 4.63:1 | Lulus, margin tipis |
| Burgundy `#8E1523` | White `#FFFFFF` | 9.20:1 | Lulus |
| Terracotta `#CE4F2F` | White `#FFFFFF` | 4.39:1 | Gagal untuk teks normal |
| Terracotta `#CE4F2F` | Deep Charcoal `#263238` | 3.00:1 | Gagal untuk teks normal; hanya memenuhi ambang teks besar |
| Sand Orange `#E29B6A` | Deep Charcoal `#263238` | 5.72:1 | Lulus |
| Soft Rose `#F3B6B6` | Deep Charcoal `#263238` | 7.63:1 | Lulus |
| Soft Coral `#F5A89A` | Deep Charcoal `#263238` | 6.86:1 | Lulus |
| Pastel Yellow `#FFF2A5` | Deep Charcoal `#263238` | 11.59:1 | Lulus |
| Warm Sand `#D8C3A5` | Deep Charcoal `#263238` | 7.69:1 | Lulus |
| Soft Border `#E8E3DB` | Deep Charcoal `#263238` | 10.30:1 | Lulus |

**Aturan wajib dari hasil ini:**
- Jangan memakai teks putih pada Teal.
- Jangan memakai teks putih pada Terracotta untuk teks normal.
- Jangan memakai Deep Charcoal pada Terracotta untuk teks normal.
- Untuk tombol Teal, gunakan teks Deep Charcoal.
- Untuk tombol Deep Sage atau Burgundy, teks putih dapat digunakan, tetapi Deep Sage hanya memiliki margin kontras tipis; uji kembali saat ukuran/weight/font final ditentukan.
- Jangan menganggap Soft Border cukup kontras sebagai satu-satunya penanda kontrol interaktif. Tambahkan bentuk, label, atau indikator lain.

### 9.3 Validasi saat implementasi

Rasio pasangan warna di atas tidak membuktikan kepatuhan halaman. Pada implementasi, periksa:
- font family, ukuran, weight, dan rendering aktual;
- teks normal, teks besar, placeholder, link, label, badge, ikon, border, dan focus ring;
- hover, focus, pressed, disabled, error, success, warning, dan loading;
- gambar atau tekstur di belakang teks;
- opacity, transparansi, overlay, gradient, dan blending;
- semua viewport dan zoom;
- mode forced-colors/high contrast jika relevan.

Jika kombinasi gagal, pilih pasangan foreground/background lain dari sistem ini atau ajukan warna turunan melalui proses perubahan. Jangan menurunkan target aksesibilitas demi mempertahankan kombinasi dekoratif.

## 10. Responsif, tema, dan kondisi khusus

- Palet ini adalah baseline tema terang.
- Tema gelap tidak otomatis termasuk dalam keputusan ini. Jangan membuat dark mode dengan sekadar membalik warna.
- Setiap kebutuhan dark mode harus memiliki pemetaan surface, text, border, brand, status, dan focus yang diuji secara terpisah serta disetujui.
- Warna harus tetap dapat dibedakan pada layar mobile, desktop, dan layar dengan kualitas warna berbeda.
- Hindari menyampaikan makna hanya dengan hue; kombinasikan teks, bentuk, ikon, atau pola.
- Pada gambar/banner yang mengandung teks, gunakan overlay hanya jika diperlukan dan uji kontras teks pada seluruh area gambar yang mungkin berada di belakang teks.

## 11. Aturan penggunaan untuk konten dan aset

- Warna brand pada ilustrasi, diagram, grafik, dan infografik harus mengikuti palet ini bila aset tersebut dibuat khusus untuk situs.
- Grafik harus menggunakan label, legenda, pola, atau marker selain warna untuk membedakan seri data.
- Foto dokumentasi atau foto kegiatan tidak wajib dimodifikasi agar seluruh warnanya sesuai palet.
- Jangan mengubah warna logo, sertifikat, dokumen resmi, atau bukti visual yang harus dipertahankan keasliannya.
- Jangan menambahkan filter warna pada foto dokumentasi sehingga mengubah makna atau keaslian bukti.
- Aset yang memiliki teks tertanam harus diperiksa keterbacaan dan konsistensinya pada versi bahasa yang relevan.

## 12. Checklist penerapan dan quality gate

Dokumen ini dapat dijadikan checklist ketika design system dan halaman mulai dirancang/diimplementasikan.

### 12.1 Pemeriksaan dokumentasi/desain

- [ ] Semua HEX yang dipakai cocok dengan palet kanonis atau tercatat sebagai turunan yang disetujui.
- [ ] Setiap warna yang digunakan memiliki peran semantik yang jelas.
- [ ] Teal berfungsi sebagai identitas utama.
- [ ] Burgundy digunakan sebagai character/emphasis color, bukan warna dominan seragam.
- [ ] Warm Cream tetap menjadi fondasi visual utama.
- [ ] Aksen digunakan secara selektif.
- [ ] Tidak ada warna baru tanpa keputusan.
- [~] Pemetaan komponen dan halaman telah diterapkan pada source dan didokumentasikan; rendered consistency/browser review masih terbuka.

### 12.2 Pemeriksaan aksesibilitas

- [~] Pasangan semantic text/action yang menjadi regression guard memenuhi 4.5:1; audit seluruh teks hasil render masih terbuka.
- [ ] Teks besar memenuhi rasio minimum 3:1.
- [ ] Komponen UI/grafis informatif memenuhi rasio minimum 3:1 bila persyaratan berlaku.
- [ ] Status tidak hanya dibedakan melalui warna.
- [~] Rasio token focus ring diuji otomatis dan Chromium keyboard test memverifikasi skip link, CTA, serta service link; zoom, cross-browser, area/occlusion manual review masih terbuka.
- [~] Hover/active dan preferensi kontras memiliki aturan dasar; forced-colors/prefers-contrast diuji pada Chromium. Disabled/error/success/warning belum relevan pada komponen saat ini atau perlu audit saat tersedia.
- [ ] Tidak ada teks putih pada Teal atau Terracotta untuk teks normal.
- [ ] Tidak ada teks normal Deep Charcoal di atas Terracotta.

### 12.3 Pemeriksaan visual

- [~] Homepage dan template layanan ID/EN telah diperiksa melalui screenshot; template lain belum dicakup.
- [~] Header, navigasi, footer, tombol, link, dan kartu diperiksa pada screenshot; form/badge belum dicakup karena belum menjadi komponen aktif.
- [~] Screenshot desktop/tablet/mobile homepage dan service ID/EN telah dihasilkan dan diperiksa untuk clipping/overflow dasar; pengujian interaksi dan cross-browser masih terbuka.
- [ ] Tidak ada penggunaan aksen yang berlebihan.
- [ ] Kontras teks pada gambar/banner telah diperiksa.
- [ ] Perbedaan status aktif dan fokus dapat diketahui tanpa mengandalkan warna saja.

Checklist belum dianggap selesai hanya karena dicentang dalam dokumen. Setiap pemeriksaan harus memiliki bukti desain, screenshot, hasil pengujian, atau catatan review yang sesuai.

## 13. Tata kelola dan perubahan

### 13.1 Sumber kebenaran

Dokumen ini adalah sumber kebenaran untuk warna proyek. Jika nilai warna berubah, perbarui dokumen ini terlebih dahulu sebelum memperbarui implementasi atau spesifikasi turunan.

### 13.2 Perubahan yang memerlukan persetujuan pemilik proyek

Persetujuan eksplisit diperlukan untuk:
- mengganti HEX salah satu warna induk;
- mengubah Teal dari identitas utama;
- mengubah peran Burgundy atau Warm Cream;
- menambah warna brand baru;
- menetapkan tema gelap;
- mengubah rasio komposisi secara material;
- membuat pengecualian aksesibilitas atau penggunaan warna yang mengubah identitas.

### 13.3 Perubahan editorial/teknis yang tidak mengubah keputusan

Perubahan penjelasan, penambahan contoh, koreksi typo, atau pemetaan komponen yang tidak mengubah warna dan prinsip dapat dilakukan sebagai pembaruan dokumentasi biasa. Catat versi dan alasan perubahan.

### 13.4 Versioning

Gunakan semantic versioning dokumen:
- **MAJOR**: perubahan identitas atau keputusan warna yang mematahkan kompatibilitas.
- **MINOR**: penambahan token, aturan, atau kategori penggunaan yang kompatibel.
- **PATCH**: koreksi redaksi, typo, atau klarifikasi tanpa mengubah keputusan.

Setiap perubahan harus mencatat tanggal, versi, ringkasan, alasan, dan status persetujuan.

## 14. Keputusan yang telah ditetapkan dan hal yang masih terbuka

### 14.1 Keputusan disetujui

| ID | Keputusan | Status |
|---|---|---|
| COLOR-001 | Menggabungkan dua palet Color Hunt menjadi satu palet induk | Disetujui |
| COLOR-002 | Teal `#6AB0AF` sebagai identitas utama | Disetujui |
| COLOR-003 | Burgundy `#8E1523` sebagai warna karakter/penekanan | Disetujui |
| COLOR-004 | Warm Cream `#FFEFD2` sebagai fondasi background | Disetujui |
| COLOR-005 | Warna foundation, aksen, dan Deep Sage dalam Bagian 5 menjadi palet induk | Disetujui sebagai sistem warna |
| COLOR-006 | Semantic tokens dan aturan aksesibilitas dalam dokumen ini menjadi acuan desain | Ditetapkan sebagai standar desain v1.0 |

### 14.2 Belum diputuskan atau belum diverifikasi

| Area | Status | Tindak lanjut |
|---|---|---|
| Font dan typography pairing | Belum diputuskan | Dibahas dalam spesifikasi tipografi |
| Komposisi final per halaman | Belum dipetakan | Terapkan pada rancangan halaman setelah design direction |
| State hover/pressed/disabled final | Belum diuji | Validasi bersama spesifikasi komponen |
| Dark mode | Di luar cakupan v1.0 | Jangan implementasikan tanpa keputusan baru |
| Pengujian WCAG pada UI aktual | Parsial — pasangan semantic token diuji otomatis dan pixel sampling representatif dilakukan; keyboard/manual audit belum selesai | Lanjutkan keyboard, forced-colors, zoom, cross-browser, dan manual WCAG 2.2 AA review |
| Screenshot desktop/mobile | Tersedia sebagai artifact CI dan telah diperiksa secara visual untuk layout dasar; gutter rich-text mobile diperbaiki | Lanjutkan keyboard, forced-colors, zoom, cross-browser, dan manual WCAG review |
| Lokasi dan format token teknis | Belum ditetapkan | Ikuti Technical Architecture PRD saat implementasi |

## 15. Status implementasi prototipe

Pembaruan ini mencatat penerapan awal tanpa mengubah keputusan warna kanonis pada Bagian 5–9.

### 15.1 Sudah diterapkan

- Token foundation, brand, aksen, dan semantic color tersedia di `src/styles/global.css`.
- Homepage prototipe menggunakan kelas presentasi bersama dan semantic tokens; warna UI tidak lagi ditulis sebagai HEX atau inline style di `src/pages/index.astro`.
- Header, navigasi, hero, kartu layanan, CTA, footer, skip link, serta adaptasi mobile memiliki aturan styling terpusat.
- Pengujian regresi palet ditambahkan di `tests/color-system.test.ts`.

### 15.2 Belum diverifikasi

- Rendering aktual dan screenshot desktop/mobile di browser.
- Pemeriksaan kontras seluruh pasangan warna pada ukuran dan weight teks final.
- State interaktif seluruh komponen (hover, focus, pressed, disabled, error, success, warning).
- Audit keyboard, zoom, forced-colors, dan pemeriksaan aksesibilitas browser.
- Penerapan dan konsistensi visual pada template halaman selain homepage prototipe.

Penambahan token dan test tidak menjadi bukti bahwa seluruh checklist Bagian 12 telah lulus. QG-10 tetap belum dinyatakan lulus. Prototipe tetap bukan implementasi produksi dan status Implementation Readiness Review tidak berubah.

## 16. Referensi

- [Color Hunt — Palet Warm](https://colorhunt.co/palette/ffefd26ab0aff5a89afff2a5)
- [Color Hunt — Palet Earth/Red](https://colorhunt.co/palette/8e1523ce4f2fe29b6af3b6b6)
- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [Understanding Success Criterion 1.4.3 — Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [Understanding Success Criterion 1.4.11 — Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [PRD Situs Astro — repository acuan](https://github.com/skyforgged/prd-situs-astro)

---

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0.0 | 3 Desember 2026 | Dokumen standar warna pertama; menggabungkan dua palet Color Hunt, menetapkan palet induk, semantic tokens, aturan penggunaan, kontras, dan tata kelola. |
| 1.0.1 | 4 Desember 2026 | Mencatat penerapan token dan styling homepage prototipe serta batas validasi yang masih terbuka; tidak mengubah nilai warna kanonis. |
