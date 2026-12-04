# Audit Implementasi Warna — Pramateklingker

> **ID dokumen:** DS-COLOR-003  
> **Status:** Audit statis source selesai; validasi rendered/browser masih terbuka  
> **Tanggal audit:** 4 Desember 2026  
> **Baseline repository:** `main` — sebelum commit audit ini, HEAD `757a1466954d75cb4f583cf7bb3475fab3ae026e`  
> **Rujukan keputusan:** [COLOR-SYSTEM.md](COLOR-SYSTEM.md)  
> **Metode:** inspeksi CSS/Astro, inventaris token dan literal warna, penelusuran pemakaian komponen, serta perhitungan relative luminance WCAG 2.x

## 1. Ringkasan eksekutif

Audit memeriksa seluruh stylesheet global dan seluruh source Astro yang membentuk shell, komponen, serta route halaman saat ini.

| Indikator | Hasil |
|---|---:|
| File Astro dan CSS diperiksa | 17 |
| Stylesheet global | 1, sekitar 20.2 KB |
| Warna HEX kanonis di CSS | 13 |
| Deklarasi token CSS | 67 |
| Token CSS tanpa referensi `var()` di stylesheet | 18 |
| Literal HEX di file komponen/route Astro | 0 |
| Inline `style=` pada source Astro yang diperiksa | 0 |
| Fungsi warna/alpha RGB di CSS | 4 kemunculan |
| Utility warna Tailwind di komponen | 1 |

**Kesimpulan:** fondasi warna sudah cukup terpusat dan sebagian besar komponen memakai semantic tokens. Namun penerapan belum sepenuhnya konsisten: satu utility Tailwind memakai warna di luar palet, ada token yang belum digunakan, sejumlah warna dekoratif masih berupa nilai langsung, dan beberapa pasangan warna dari palet tidak aman untuk teks normal atau elemen nonteks yang membutuhkan kontras.

Audit ini tidak mengubah HEX, token, atau CSS. Temuan menjadi baseline untuk tahap perancangan ramp, audit kontras lanjutan, dan pemetaan komponen.

## 2. Cakupan pemeriksaan

### 2.1 File yang diperiksa

- `src/styles/global.css`
- `src/components/blocks/BlockRenderer.astro`
- `src/components/navigation/Breadcrumb.astro`
- `src/components/navigation/MenuItem.astro`
- `src/components/navigation/SiteFooter.astro`
- `src/components/navigation/SiteHeader.astro`
- `src/components/ui/ButtonLink.astro`
- `src/components/ui/Container.astro`
- `src/components/ui/SectionHeading.astro`
- `src/components/ui/ServiceCard.astro`
- `src/layouts/SiteLayout.astro`
- `src/pages/[slug].astro`
- `src/pages/en/[slug].astro`
- `src/pages/en/index.astro`
- `src/pages/en/services/[slug].astro`
- `src/pages/index.astro`
- `src/pages/services/[slug].astro`

File content Markdown/frontmatter tidak menjadi target pencarian literal CSS karena warna UI dikelola oleh stylesheet dan komponen. Aset gambar/foto tidak dievaluasi sebagai warna UI.

### 2.2 Yang diperiksa

1. HEX, RGB/alpha, fungsi CSS color-mix, dan deklarasi warna di stylesheet.
2. Token dasar, semantic tokens, jumlah referensi, serta token yang belum digunakan.
3. Utility warna Tailwind dan atribut inline style pada source komponen/route.
4. Pemakaian warna pada header, navigasi, hero, service card, CTA, breadcrumb, contact panel, tombol, footer, dan focus state yang didefinisikan CSS.
5. Pasangan foreground/background yang relevan dengan komponen aktif, menggunakan formula relative luminance WCAG.

### 2.3 Batas audit

- Ini audit source statis. Tidak ada browser rendering, screenshot, axe/Accessibility Insights, forced-colors, zoom, atau pengujian perangkat nyata pada sesi ini.
- Nilai hasil CSS cascade ditafsirkan dari source. Pengukuran warna hasil compositing pada semua pixel gradient/foto belum dilakukan.
- Tidak ada klaim bahwa seluruh situs telah memenuhi WCAG 2.2 AA.
- Rasio warna dasar tidak menggantikan pengujian komponen dan state yang dirender.

## 3. Inventaris palet dan token

### 3.1 Warna dasar yang ditemukan

Semua 13 HEX di bawah sesuai dengan palet induk dalam COLOR-SYSTEM.md. Tidak ditemukan HEX tambahan di file Astro/route yang diperiksa.

| Kelompok | Token CSS | HEX |
|---|---|---|
| Foundation | `--color-warm-cream` | `#FFEFD2` |
| Foundation | `--color-deep-charcoal` | `#263238` |
| Foundation | `--color-pure-white` | `#FFFFFF` |
| Foundation | `--color-soft-border` | `#E8E3DB` |
| Brand | `--color-teal` | `#6AB0AF` |
| Brand | `--color-burgundy` | `#8E1523` |
| Brand | `--color-terracotta` | `#CE4F2F` |
| Brand support | `--color-deep-sage` | `#547C78` |
| Accent | `--color-sand-orange` | `#E29B6A` |
| Accent | `--color-soft-rose` | `#F3B6B6` |
| Accent | `--color-soft-coral` | `#F5A89A` |
| Accent | `--color-pastel-yellow` | `#FFF2A5` |
| Accent | `--color-warm-sand` | `#D8C3A5` |

Arah identitas tidak berubah: Teal tetap primary, Burgundy tetap character color, Warm Cream tetap fondasi.

### 3.2 Semantic tokens

Stylesheet mendefinisikan semantic tokens untuk:
- background: canvas, surface, muted surface, subtle;
- text: primary, secondary, inverse, link;
- brand: primary, primary-strong, character, secondary;
- border dan focus ring;
- selection background/foreground;
- status info, success, warning, danger.

Ini merupakan struktur yang benar: komponen seharusnya mengonsumsi token berdasarkan fungsi, bukan mengikat HEX secara langsung.

### 3.3 Token yang belum digunakan

Pencarian referensi `var(--token)` dalam `global.css` menemukan 18 deklarasi tanpa pemakaian langsung pada stylesheet:

| Kelompok | Token belum terpakai |
|---|---|
| Accent/base | `--color-soft-rose`, `--color-soft-coral` |
| Semantic | `--color-bg-surface-muted`, `--color-brand-secondary` |
| Status | `--color-status-info`, `--color-status-success`, `--color-status-warning`, `--color-status-danger` |
| Typography | `--font-size-xs`, `--font-size-xl`, `--font-size-2xl`, `--font-size-3xl` |
| Spacing | `--space-20`, `--space-24` |
| Alias lama | `--text-primary`, `--text-secondary`, `--surface-canvas`, `--surface-default` |

Catatan: tidak semua token yang belum terpakai adalah masalah. Sebagian adalah token fondasi yang disediakan untuk kebutuhan komponen mendatang. Namun alias lama perlu ditinjau agar tidak menciptakan dua cara akses yang membingungkan. Token status belum memiliki komponen status nyata pada baseline yang diperiksa.

## 4. Temuan pada komponen

### 4.1 Temuan yang baik

- Tidak ditemukan literal HEX pada 16 file Astro komponen/layout/route.
- Tidak ditemukan atribut inline `style=` pada file Astro yang diperiksa.
- Komponen utama memakai kelas CSS bersama; warna ditetapkan di `global.css`.
- Header, navigasi aktif, hero, service card, CTA, breadcrumb, contact panel, tombol, footer, dan focus indicator memiliki aturan warna terpusat.
- Homepage tidak menanam warna inline dan sudah memiliki regression test untuk keberadaan warna kanonis serta semantic tokens.

### 4.2 Temuan yang perlu ditindaklanjuti

| ID | Lokasi | Temuan | Risiko / tindak lanjut |
|---|---|---|---|
| AUD-COLOR-01 | `src/components/navigation/SiteFooter.astro` | Konteks layanan menggunakan utility Tailwind `text-slate-400` alih-alih token proyek | Satu-satunya warna komponen yang melewati sistem token. Ganti dengan semantic token yang disepakati pada tahap pemetaan komponen. |
| AUD-COLOR-02 | `src/styles/global.css` — `.service-card` | Shadow menggunakan RGB literal `rgb(38 50 56 / 6%)` dan hover shadow memakai alpha lain | Nilai dekoratif masih tertanam di deklarasi komponen. Pertimbangkan token elevation/overlay terpusat; jangan mengubah tanpa audit kebutuhan visual. |
| AUD-COLOR-03 | `src/styles/global.css` — hero | Gradient memakai `color-mix(in srgb, ...)` dengan Teal/Burgundy/Charcoal dan transparansi | Warna turunan tidak didokumentasikan sebagai token; pastikan hasil compositing dan fallback browser pada tahap QA. |
| AUD-COLOR-04 | `src/styles/global.css` — semantic tokens | Token status dan beberapa token aksen belum digunakan | Jangan memaksakan penggunaan hanya agar semua token terpakai. Pertahankan sampai komponen memerlukan atau rapikan melalui keputusan token. |
| AUD-COLOR-05 | `src/styles/global.css` — `.site-footer__copyright` | Teks inverse memakai opacity 0.86 | Secara teoritis compositing putih 86% di atas Deep Charcoal tetap sekitar 10.15:1; perlu dikonfirmasi pada browser/rendered state. |
| AUD-COLOR-06 | `src/styles/global.css` — `.hero` | Ada deklarasi hero awal dari prototype yang kemudian dioverride oleh art direction hero berikutnya | Cascade masih menghasilkan aturan akhir, tetapi deklarasi warna ganda meningkatkan risiko perubahan tak sengaja. Konsolidasi CSS pada tahap refactor visual. |
| AUD-COLOR-07 | `src/styles/global.css` — `.service-card` | Border-top Teal di atas surface putih | Rasio Teal/White sekitar 2.49:1. Aman bila murni dekoratif; tidak cukup bila nantinya dipakai sebagai satu-satunya penanda status atau batas komponen penting. |

## 5. Pemetaan warna aktual per komponen

Tabel ini mencatat pemetaan dari CSS saat ini, bukan usulan desain baru.

| Komponen / state | Foreground | Background | Rasio perkiraan | Catatan |
|---|---|---|---:|---|
| Body utama | Deep Charcoal | Warm Cream | 11.61:1 | Lulus teks normal |
| Header / nav normal | Deep Charcoal | White | 13.16:1 | Lulus teks normal |
| Nav aktif | Burgundy | White | 9.20:1 | Lulus; underline memberi indikator nonwarna |
| Hero akhir | Deep Charcoal | Cream → White gradient | 11.61–13.16:1 pada endpoint | Gradient perlu diuji pada render aktual |
| Hero eyebrow | Burgundy | Cream/White | 8.12–9.20:1 | Lulus pada endpoint |
| Service card heading/link | Burgundy | White | 9.20:1 | Lulus teks normal |
| Service card body | Deep Charcoal | White | 13.16:1 | Lulus teks normal |
| CTA section | White | Deep Sage | 4.63:1 | Lulus teks normal, margin tidak besar |
| CTA button normal | Deep Charcoal | Pastel Yellow | 11.59:1 | Lulus teks normal |
| CTA button hover | Deep Charcoal | Warm Sand | 7.69:1 | Lulus teks normal |
| Breadcrumb | Deep Charcoal / Burgundy | Surface terang | 8.12–13.16:1 | Lulus untuk pasangan dasar |
| Footer | White | Deep Charcoal | 13.16:1 | Lulus teks normal |
| Footer konteks layanan | Tailwind `text-slate-400` | Deep Charcoal | Belum ditetapkan dalam token audit | Perlu diganti token proyek |
| Global keyboard focus | Burgundy | Surface terang | 8.12–9.20:1 | Pasangan dasar baik; area/ketebalan tetap perlu diuji |
| CTA focus ring | White | Deep Sage | 4.63:1 | Pasangan dasar baik |

## 6. Pasangan palet yang tidak aman untuk teks normal

Perhitungan relative luminance WCAG terhadap HEX kanonis menghasilkan pasangan penting berikut:

| Foreground | Background | Rasio | Penggunaan |
|---|---|---:|---|
| White | Teal | 2.49:1 | **Jangan** untuk teks normal maupun teks besar; tidak memenuhi 3:1 |
| White | Terracotta | 4.39:1 | **Jangan** untuk teks normal; sedikit di bawah 4.5:1 |
| Deep Charcoal | Terracotta | 3.00:1 | Hanya mencapai ambang teks besar; jangan untuk teks normal |
| Deep Charcoal | Teal | 5.29:1 | Lulus teks normal |
| White | Deep Sage | 4.63:1 | Lulus teks normal dengan margin terbatas |
| Deep Charcoal | Warm Cream | 11.61:1 | Lulus teks normal |
| Deep Charcoal | White | 13.16:1 | Lulus teks normal |
| Burgundy | Warm Cream | 8.12:1 | Lulus teks normal |
| Burgundy | White | 9.20:1 | Lulus teks normal |
| Deep Charcoal | Pastel Yellow | 11.59:1 | Lulus teks normal |
| Deep Charcoal | Warm Sand | 7.69:1 | Lulus teks normal |

**Implikasi:** palet induk tidak berarti semua warna boleh dipasangkan bebas. Penggunaan warna harus tetap mengikuti pasangan semantik yang tervalidasi. Aksen dekoratif bukan otomatis warna teks atau warna kontrol.

### 6.1 Border dan non-text contrast

- Soft Border terhadap White sekitar 1.28:1 dan terhadap Warm Cream sekitar 1.13:1.
- Teal terhadap White sekitar 2.49:1.
- Nilai tersebut tidak cukup untuk menjadi satu-satunya indikator visual bagi komponen kontrol atau state penting yang tunduk pada persyaratan non-text contrast 3:1.
- Border dekoratif/divider yang tidak diperlukan untuk memahami atau mengoperasikan antarmuka tidak otomatis menjadi kegagalan WCAG. Evaluasi harus mempertimbangkan fungsi aktual elemen.

## 7. Prioritas tindak lanjut

| Prioritas | Temuan | Rencana |
|---|---|---|
| P1 | Utility warna Tailwind di footer | Ganti dengan token semantik proyek ketika pemetaan komponen dilakukan |
| P1 | Pasangan Teal/White dan Terracotta/White tidak memenuhi target teks normal | Tambahkan guardrail dokumentasi/test; jangan gunakan pasangan tersebut untuk teks |
| P1 | Kontras elemen nonteks pada border/focus/indikator | Audit per komponen dan state yang benar-benar informatif/interaktif |
| P2 | Warna alpha dan color-mix belum menjadi token khusus | Evaluasi apakah perlu token overlay/elevation/gradient |
| P2 | Deklarasi hero duplikat dan cascade lama | Konsolidasikan tanpa mengubah art direction |
| P2 | Token tidak terpakai dan alias lama | Review penggunaan; hapus hanya setelah dipastikan tidak menjadi kontrak atau kebutuhan tahap berikut |
| P3 | Token status belum memiliki komponen | Terapkan saat komponen feedback/status dibangun, dengan pengujian pasangan warna |

## 8. Rekomendasi teknis untuk tahap berikutnya

1. Pertahankan HEX kanonis; jangan mengubah identitas Teal–Burgundy–Warm Cream.
2. Gunakan OKLCH untuk mengevaluasi dan merancang ramp turunan, bukan untuk mengganti HEX kanonis secara otomatis.
3. Pisahkan palette/reference tokens, semantic tokens, dan component tokens.
4. Tetapkan pasangan foreground/background yang valid untuk tiap semantic role.
5. Hindari mengubah semua warna menjadi Tailwind utility langsung; token proyek harus menjadi sumber kebenaran.
6. Tambahkan pemeriksaan otomatis untuk literal warna baru di komponen dan pasangan teks yang dilarang.
7. Lanjutkan dengan contrast audit dan QA rendered UI; hasil statis ini bukan sign-off aksesibilitas.

## 9. Acceptance criteria audit

- [x] Seluruh stylesheet global diperiksa.
- [x] Seluruh source Astro komponen, layout, dan route diperiksa.
- [x] Semua HEX aktual dibandingkan dengan palet kanonis.
- [x] Token dasar/semantik dan token tanpa pemakaian langsung diinventarisasi.
- [x] Utility warna Tailwind dan inline style diperiksa.
- [x] Pasangan foreground/background utama yang digunakan komponen dihitung.
- [x] Temuan dan prioritas tindak lanjut didokumentasikan.
- [ ] Browser screenshot desktop/tablet/mobile diperiksa.
- [ ] Semua state interaktif dan non-text contrast diuji pada rendered UI.
- [ ] Audit aksesibilitas otomatis/manual dan regression guardrails dijalankan.

**Status tahap 2 audit source:** selesai.  
**Status audit warna menyeluruh termasuk browser/accessibility:** belum selesai; pekerjaan tersebut diteruskan pada tahap kontras dan QA lanjutan.

## 10. Referensi

- [COLOR-SYSTEM.md](COLOR-SYSTEM.md)
- [COLOR-EXPERT-INTEGRATION.md](COLOR-EXPERT-INTEGRATION.md)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Understanding Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [Understanding Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [meodai/skill.color-expert](https://github.com/meodai/skill.color-expert) — pinned commit `5bf7c7704d56bccc6aeea38c36bcf449abe56a6c`
