# Audit Kontras dan State Warna — Pramateklingker

> **ID dokumen:** DS-COLOR-004  
> **Status:** Audit perhitungan statis selesai; rendered/browser verification masih terbuka  
> **Tanggal:** 4 Desember 2026  
> **Baseline:** `main` — `db7e06010b441ed093ece62e03e81ffb4d870e41`  
> **Input:** [COLOR-SYSTEM.md](COLOR-SYSTEM.md), [COLOR-AUDIT.md](COLOR-AUDIT.md), [COLOR-RAMPS-OKLCH.md](COLOR-RAMPS-OKLCH.md), `src/styles/global.css`  
> **Metode:** WCAG relative luminance contrast ratio untuk sRGB HEX dan compositing alpha sederhana

## 1. Ringkasan

Tahap 4/6 menguji:

- 66 stop dari enam ramp OKLCH proposal terhadap Deep Charcoal dan Pure White (132 pasangan).
- Pasangan semantic token kanonis yang dipakai/diusulkan.
- Focus indicator, hover, current-page, CTA, service-card, footer opacity, border, gradient, dan status state yang ada di stylesheet.
- Ketersediaan state styling seperti active, disabled, visited, invalid, forced-colors, dan prefers-contrast.

**Kesimpulan utama:** ramp memiliki zona penggunaan foreground yang cukup jelas, tetapi tidak boleh diperlakukan sebagai skala bebas. Untuk seluruh keluarga ramp yang diuji, stop terang umumnya memerlukan Deep Charcoal sebagai teks; stop gelap memerlukan putih. Beberapa stop tengah tidak memenuhi 4.5:1 dengan salah satu foreground, sehingga tidak boleh digunakan sebagai latar teks normal dengan dua warna tersebut.

Tidak ada CSS/runtime yang diubah. Tidak ada klaim bahwa seluruh UI telah lulus WCAG karena browser rendering dan interaksi nyata belum diuji.

## 2. Ambang evaluasi

| Jenis konten/indikator | Ambang |
|---|---:|
| Teks normal | 4.5:1 minimum |
| Teks besar | 3:1 minimum |
| Komponen UI dan grafik yang diperlukan untuk memahami/operasi | 3:1 minimum terhadap warna bersebelahan |
| Focus indicator | Dievaluasi terhadap persyaratan non-text contrast dan focus appearance yang relevan; ukuran/area serta perubahan visual juga harus diuji |

Teks besar mengikuti definisi WCAG: sekurangnya 18pt regular atau 14pt bold. Rasio saja tidak cukup untuk membuktikan kriteria fokus atau non-text; bentuk, area, ketebalan, posisi, dan warna sekeliling tetap relevan.

## 3. Hasil seluruh stop ramp

Setiap sel berformat **Deep Charcoal / Pure White**. Angka adalah rasio kontras terhadap stop ramp tersebut. Untuk teks normal, nilai minimal 4.50 diperlukan.

| Ramp | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Teal | 12.24/1.08 | 9.99/1.32 | 7.75/1.70 | 5.29/2.49 | 4.36/3.02 | 3.19/4.12 | 2.28/5.78 | 1.61/8.15 | 1.15/11.46 | 1.16/15.23 | 1.42/18.64 |
| Burgundy | 12.05/1.09 | 9.57/1.37 | 7.24/1.82 | 5.34/2.47 | 3.94/3.34 | 2.85/4.62 | 2.02/6.52 | 1.43/9.20 | 1.05/12.55 | 1.22/16.11 | 1.45/19.10 |
| Warm Cream | 11.61/1.13 | 9.75/1.35 | 7.52/1.75 | 5.70/2.31 | 4.21/3.12 | 3.06/4.30 | 2.18/6.04 | 1.55/8.50 | 1.12/11.76 | 1.18/15.56 | 1.43/18.78 |
| Deep Charcoal | 12.14/1.08 | 9.83/1.34 | 7.58/1.74 | 5.71/2.30 | 4.27/3.08 | 3.10/4.25 | 2.21/5.95 | 1.56/8.43 | 1.00/13.16 | 1.18/15.47 | 1.43/18.79 |
| Deep Sage | 12.25/1.07 | 9.91/1.33 | 7.68/1.71 | 5.80/2.27 | 4.34/3.03 | 2.84/4.63 | 2.25/5.85 | 1.59/8.28 | 1.14/11.57 | 1.16/15.26 | 1.42/18.67 |
| Terracotta | 12.02/1.09 | 9.58/1.37 | 7.27/1.81 | 5.37/2.45 | 3.95/3.33 | 3.00/4.39 | 2.02/6.51 | 1.45/9.07 | 1.07/12.33 | 1.22/15.99 | 1.45/19.03 |

### 3.1 Zona foreground yang memenuhi teks normal

| Ramp | Deep Charcoal memenuhi 4.5:1 | Pure White memenuhi 4.5:1 | Zona tengah yang tidak memenuhi keduanya |
|---|---|---|---|
| Teal | 50–300 | 600–950 | 400–500 |
| Burgundy | 50–300 | 500–950 | 400 |
| Warm Cream | 50–300 | 600–950 | 400–500 |
| Deep Charcoal | 50–300 | 600–950 | 400–500 |
| Deep Sage | 50–300 | 500–950 | 400 |
| Terracotta | 50–300 | 600–950 | 400–500 |

**Keputusan penggunaan:**
- Untuk teks normal di atas ramp terang, gunakan Deep Charcoal hanya pada stop yang tertera lulus.
- Untuk teks normal di atas ramp gelap, gunakan Pure White hanya pada stop yang tertera lulus.
- Jangan gunakan stop tengah yang gagal sebagai background teks normal dengan salah satu dari dua foreground tersebut.
- Untuk teks besar, nilai antara 3.00–4.49 mungkin memenuhi ambang 3:1, tetapi harus diverifikasi ukuran/font weight aktual. Jangan otomatis menganggap seluruh komponen lolos.
- Kontras teks terhadap warna stop tidak memvalidasi kontras antar-stop, border, hover, atau indikator fokus.

## 4. Pasangan semantic token kanonis

| Foreground | Background | Rasio | Hasil teks normal | Keputusan |
|---|---|---:|---|---|
| Deep Charcoal | Warm Cream | 11.61:1 | Lulus | Body/canvas utama |
| Deep Charcoal | Pure White | 13.16:1 | Lulus | Teks pada surface |
| Burgundy | Pure White | 9.20:1 | Lulus | Link/heading/character |
| Burgundy | Warm Cream | 8.12:1 | Lulus | Link/heading pada canvas |
| Deep Charcoal | Teal | 5.29:1 | Lulus | Teks pada area Teal |
| Pure White | Deep Sage | 4.63:1 | Lulus tipis | CTA section; jangan turunkan kontras dengan opacity |
| Deep Charcoal | Pastel Yellow | 11.59:1 | Lulus | CTA button/selection |
| Deep Charcoal | Warm Sand | 7.69:1 | Lulus | Hover CTA |
| Deep Charcoal | Terracotta | 3.00:1 | Gagal teks normal; tepat ambang teks besar | Hanya teks besar atau elemen nonteks setelah evaluasi |
| Pure White | Terracotta | 4.39:1 | Gagal | Jangan gunakan untuk teks normal |
| Pure White | Teal | 2.49:1 | Gagal | Jangan gunakan untuk teks |
| Burgundy | Teal | 3.70:1 | Gagal teks normal | Hanya dapat dipertimbangkan untuk indikator nonteks setelah evaluasi konteks |
| Soft Border | Pure White | 1.28:1 | Bukan pasangan teks | Dekoratif saja |
| Soft Border | Warm Cream | 1.13:1 | Bukan pasangan teks | Dekoratif saja |

## 5. Audit state dari stylesheet saat ini

Pencarian selector pada `src/styles/global.css` menghasilkan:

| State / selector | Ditemukan | Hasil audit statis |
|---|---|---|
| `:hover` | Ya | CTA hover mengganti Pastel Yellow ke Warm Sand; submenu hover memakai subtle surface; service card mengganti border ke Burgundy dan menambah shadow |
| `:focus-visible` | Ya | Global outline 3px Burgundy, offset 3px; CTA mengganti outline menjadi putih |
| `:focus-within` | Ya | Membuka submenu dan memberi state visual pada service card |
| `[aria-current="page"]` | Ya | Navigasi aktif memakai Burgundy + underline; breadcrumb current memakai Deep Charcoal |
| `:active` / pressed | Ya | `.button-link` dan `.cta-button` mengembalikan transform ke posisi tekan; tidak mengubah pasangan warna |
| `:disabled` / `[aria-disabled]` | Tidak | Belum ada state disabled eksplisit |
| `:visited` | Tidak | Tidak ada warna visited eksplisit |
| `:invalid` / `[aria-invalid]` | Tidak | Belum ada state validasi form eksplisit |
| `prefers-contrast: more` | Ya | Outline diperbesar dan border komponen diperkuat; browser simulation masih terbuka |
| `forced-colors: active` | Ya | Focus memakai system color `Highlight`; border memakai `ButtonText`/`CanvasText`; browser simulation masih terbuka |

Tidak ditemukannya selector tidak berarti seluruh state tidak tersedia melalui browser default atau komponen lain; ini hanya hasil pemeriksaan stylesheet global saat ini.

### 5.1 Focus indicator

- Global `:focus-visible`: Burgundy terhadap White = 9.20:1 dan terhadap Warm Cream = 8.12:1. Pasangan warna dasar kuat.
- CTA focus: putih terhadap Deep Sage = 4.63:1. Melewati 3:1 untuk non-text contrast.
- Namun audit statis belum membuktikan area outline, ketebalan aktual, tidak tertutup elemen lain, dan kontras pada semua konteks. Pengujian browser dengan keyboard masih wajib.
- Komponen `.button-link:focus-visible` memakai `currentColor`; efektivitasnya bergantung pada foreground aktual dari varian dan surface di sekitarnya. Uji setiap varian, jangan menganggap satu rasio berlaku untuk semua.

### 5.2 Hover dan service card

- CTA hover: Deep Charcoal di atas Warm Sand = 7.69:1, lulus teks normal.
- Submenu hover: background `--color-bg-subtle` (Soft Border) dengan teks Deep Charcoal. Rasio Deep Charcoal/Soft Border perlu dipakai bila area tersebut memuat teks; border/subtle tidak otomatis bermasalah sebagai dekorasi.
- Service card hover/focus-within: border menjadi Burgundy, shadow bertambah, kartu bergerak. Burgundy/White = 9.20:1 untuk batas yang terlihat; tetapi animasi/gerakan dan shadow bukan pengganti indikator fokus eksplisit.
- Hover link umum hanya mempertebal underline; tidak mengubah warna foreground.

### 5.3 Disabled, pressed, invalid, visited

State ini belum didefinisikan secara eksplisit di global stylesheet. Jangan mengarang nilai atau menandai state sebagai lulus. Saat komponen form/status dibangun, definisikan semantic tokens dan aturan visual state yang mempertahankan affordance, keterbacaan, serta indikator non-warna.

## 6. Border, opacity, gradient, dan shadow

### 6.1 Border

- Soft Border/White = 1.28:1; Soft Border/Warm Cream = 1.13:1. Pertahankan untuk pemisah dekoratif yang tidak diperlukan untuk mengenali kontrol.
- Service card top border Teal/White = 2.49:1. Tidak cukup bila garis itu menjadi satu-satunya indikator batas komponen yang dibutuhkan.
- Burgundy/White = 9.20:1; lebih kuat sebagai penanda state aktif, tetapi tetap sertakan underline/ikon/shape bila status harus dikenali.

### 6.2 Opacity footer

Teks putih dengan opacity 0.86 di atas Deep Charcoal menghasilkan warna komposit perkiraan `#E1E2E3` dan rasio sekitar **10.15:1** terhadap Deep Charcoal. Ini perhitungan compositing statis untuk warna solid; browser rendering dan kondisi background tetap perlu dikonfirmasi.

### 6.3 Gradient dan alpha

- Hero akhir menggunakan gradient Cream → White. Deep Charcoal terhadap endpoint berada pada 11.61:1 hingga 13.16:1. Lapisan radial Teal dengan alpha dan orbit Burgundy merupakan dekorasi; jika teks atau indikator diletakkan di atasnya, ukur warna komposit pada titik terburuk.
- Orbit Burgundy 28% alpha adalah elemen garis dekoratif. Jangan menggunakannya sebagai satu-satunya indikator informatif tanpa pengukuran warna hasil komposit.
- Shadow service card menggunakan Deep Charcoal dengan alpha 6%/10%; shadow tidak boleh menjadi satu-satunya penanda batas/fokus.
- Perhitungan warna compositing ini belum merupakan pixel sampling dari browser screenshot.

## 7. Rekomendasi token dan guardrails

1. **Teks utama:** Deep Charcoal pada Warm Cream/White; Burgundy untuk link dan heading pada surface terang.
2. **Aksi primer:** putih pada Deep Sage dapat dipertahankan dengan margin tipis (4.63:1); jangan turunkan opacity teks.
3. **Aksi sekunder Teal:** foreground Deep Charcoal; jangan putih.
4. **Terracotta:** gunakan sebagai dekorasi/aksen; jangan pasangkan putih untuk teks normal. Deep Charcoal di atas Terracotta hanya untuk teks besar sesuai rasio 3.00:1 dan perlu uji ukuran/font.
5. **Ramp:** hindari stop tengah 400/500 yang tidak punya pasangan Deep Charcoal/White 4.5:1; gunakan sebagai dekorasi atau pilih foreground lain yang telah dihitung.
6. **Border:** Soft Border tetap dekoratif; kontrol harus punya indikator lain yang cukup kontras.
7. **Focus:** pertahankan outline jelas; verifikasi semua komponen, varian, dan surface melalui keyboard.
8. **Status:** status info/success/warning/danger belum dipakai komponen saat ini; saat diterapkan wajib memakai teks/ikon selain warna.
9. **State yang belum ada:** disabled, invalid, dan visited belum memiliki styling eksplisit karena belum ada form/state tersebut pada komponen yang diaudit. Pressed, prefers-contrast, dan forced-colors kini memiliki aturan dasar; verifikasi browser tetap wajib.
10. **Automasi:** tambahkan test untuk pasangan warna terlarang dan contrast floor pada semantic pairs; test tidak menggantikan browser QA.

## 8. Keterbatasan dan pekerjaan tersisa

- [x] Hitung rasio semua 66 stop ramp terhadap Deep Charcoal dan Pure White.
- [x] Audit pasangan semantic token kanonis yang dipakai dan diusulkan.
- [x] Inventaris selector hover/focus/current-page dan ketiadaan state tertentu.
- [x] Periksa border, alpha footer, gradient, dan shadow secara statis.
- [x] Implementasikan ulang perhitungan WCAG relative luminance secara independen pada regression test Node; belum menggunakan alat pihak ketiga.
- [x] Capture dan inspeksi visual dasar sembilan screenshot Chromium pada desktop, tablet, dan mobile; pixel sampling representatif pada hero, CTA, tombol, dan footer juga dilakukan. Sampling menyeluruh masih terbuka.
- [~] Browser test Chromium memverifikasi skip link, mobile menu, CTA focus ring, dan service-card link focus; audit manual semua komponen/interaksi masih terbuka.
- [~] CSS forced-colors/prefers-contrast telah disimulasikan pada Chromium; zoom aktual dan browser/OS lain masih terbuka.
- [x] Tambahkan automated contrast regression tests untuk semantic text/action pairs dan inverse muted footer text.
- [ ] Audit komponen form/status saat tersedia.
- [ ] Lakukan manual WCAG 2.2 AA review sebelum sign-off.

**Status tahap 4/6:** audit statis dilengkapi regression test kontras, sembilan screenshot yang telah diperiksa secara visual, dan pixel sampling representatif. Keyboard/browser state QA serta manual accessibility verification masih terbuka; ini bukan sertifikasi WCAG.

## 9. Referensi

- [WCAG 2.2 — W3C](https://www.w3.org/TR/WCAG22/)
- [Understanding Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [Understanding Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [Understanding Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)
- [COLOR-SYSTEM.md](COLOR-SYSTEM.md)
- [COLOR-AUDIT.md](COLOR-AUDIT.md)
- [COLOR-RAMPS-OKLCH.md](COLOR-RAMPS-OKLCH.md)
