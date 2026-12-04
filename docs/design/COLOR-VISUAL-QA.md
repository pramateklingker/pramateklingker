# Validasi Otomatis dan QA Visual Warna — Pramateklingker

> ID: DS-COLOR-005 · Versi: 1.1.0 · 4 Desember 2026  
> Status: quality gate otomatis lulus; inspeksi screenshot dan pixel sampling representatif selesai; keyboard/accessibility QA masih terbuka.  
> Commit kode yang diuji: `a76967dc30d2efe29741875187d0429d200aeb08`.

## 1. Hasil CI

GitHub Actions [run #208](https://github.com/pramateklingker/pramateklingker/actions/runs/47247112580) berstatus **success**.

| Pemeriksaan | Hasil |
|---|---|
| `npm test` | 63/63 lulus |
| `npm run validate` | 26 dokumen, 22 route, 0 issue |
| `npm run check` | 44 file diperiksa, 0 error |
| `npm run build` | 22 halaman berhasil dibangun |
| `npm run smoke:routes` | 22/22 baseline route ditemukan |
| Playwright Chromium screenshot | 9 screenshot berhasil dihasilkan dan diunggah |

## 2. Perbaikan blocker validasi konten

Dokumen `src/content/service/environmental-consulting-licensing-en.md` sebelumnya menunjuk CTA ke `pageId: 24`. ID 24 adalah halaman kontak Indonesia; halaman kontak bahasa Inggris memiliki ID 25. Referensi CTA diperbaiki menjadi `pageId: 25`. Content validation kini lulus tanpa issue.

## 3. Regression test kontras

`tests/color-system.test.ts` membaca reference/semantic tokens dari blok `@theme`, menyelesaikan alias `var()` dan campuran warna sRGB yang digunakan footer, lalu menghitung relative luminance dan contrast ratio sesuai formula WCAG.

Pasangan semantic yang dijaga oleh test meliputi:
- Primary text pada canvas dan surface.
- Link pada canvas dan surface.
- Deep Charcoal pada Teal.
- Primary action (teks putih pada Deep Sage).
- Secondary action (Deep Charcoal pada Teal).
- Action pada inverse CTA (Deep Charcoal pada Pastel Yellow).
- Inverse text pada Deep Charcoal dan Deep Sage.
- Muted inverse footer text pada Deep Charcoal.
- Focus ring Burgundy pada canvas/surface dan focus ring putih pada CTA gelap.

Test memeriksa pasangan token yang dipilih; ia tidak otomatis memindai seluruh pixel hasil render atau membuktikan semua komponen WCAG 2.2 AA.

## 4. State CSS yang ditambahkan

- `:active` pada tombol link dan CTA untuk mengembalikan transform ke posisi tekan.
- `@media (prefers-contrast: more)` mempertebal focus outline dan memperkuat border komponen.
- `@media (forced-colors: active)` menggunakan system colors untuk focus, border, dan active navigation.

Aturan CSS belum menjadi bukti bahwa state tersebut tampil benar pada semua browser/OS. Simulasi aktual tetap masuk checklist manual.

## 5. Screenshot dan inspeksi visual

Sembilan screenshot dihasilkan dengan Playwright Chromium pada production preview:

| Halaman | Desktop 1440×1000 | Tablet 768×1024 | Mobile 390×844 |
|---|---:|---:|---:|
| Homepage Indonesia | Ya | Ya | Ya |
| Homepage Inggris | Ya | — | Ya |
| Service Indonesia | Ya | — | Ya |
| Service Inggris | Ya | — | Ya |

[Unduh artifact screenshot frontend-visual-qa](https://github.com/pramateklingker/pramateklingker/actions/runs/47247112580/artifacts/15793972575).

### 5.1 Hasil inspeksi manual

Kesembilan screenshot telah diperiksa untuk hierarchy, clipping, overlap, dan responsivitas dasar.

- Homepage ID/EN: hero, service cards, CTA, header, dan footer tampil konsisten; tidak terlihat horizontal overflow atau clipping pada viewport yang diuji.
- Halaman layanan ID/EN: heading, breadcrumb, rich text, CTA, dan footer tampil dalam satu kolom baca yang konsisten.
- Temuan awal: rich text pada service page terlalu sempit di mobile karena `.container--reading` dan `.rich-text` sama-sama menerapkan gutter horizontal.
- Perbaikan: `.rich-text` kini menggunakan `width: auto` dan `margin-inline: 0`, sehingga hanya container induk yang mengatur gutter. Regression test ditambahkan dan screenshot diambil ulang pada CI run #208.
- Setelah perbaikan, lebar baca mobile lebih proporsional; tidak ditemukan clipping atau overflow horizontal pada screenshot yang diperiksa.

### 5.2 Pixel sampling representatif

Sampling dilakukan pada screenshot homepage desktop Chromium. Nilai foreground/background diambil dari pixel hasil render; rasio dihitung ulang dengan formula WCAG relative luminance.

| Area | Foreground sampel | Background sampel | Rasio |
|---|---|---|---:|
| Hero text | `#263238` | `#FFF2DA` (titik gradient yang disampling) | 11.88:1 |
| CTA heading | `#FFFFFF` | `#547C78` | 4.63:1 |
| CTA button | `#263238` | `#FFF2A5` | 11.59:1 |
| Footer muted text | `#E1E2E3` | `#263238` | 10.15:1 |

Catatan: sampling ini bersifat representatif, bukan pemindaian seluruh pixel atau seluruh posisi gradient. Teal top accent pada card tetap dekoratif (Teal/White sekitar 2.49:1) dan tidak boleh menjadi satu-satunya indikator batas kontrol.

## 6. Checklist manual yang masih terbuka

- [x] Inspeksi dasar sembilan screenshot: hierarchy, clipping, overlap, dan responsivitas.
- [x] Pixel sampling representatif pada hero gradient, CTA, tombol CTA, dan footer.
- [ ] Uji keyboard-only: skip link, desktop/mobile navigation, submenu, breadcrumb, CTA, service cards, dan seluruh focus ring.
- [ ] Uji forced-colors dan prefers-contrast pada browser/OS yang mendukung.
- [ ] Uji zoom 200% dan reflow pada lebar 320 CSS px.
- [ ] Sampling komprehensif untuk seluruh area gradient, alpha, shadow, border, dan semua template.
- [ ] Uji setidaknya Chromium dan satu browser engine lain.
- [ ] Lakukan manual WCAG 2.2 AA review; dokumentasikan temuan dan persetujuan pemilik proyek.

## 7. Kesimpulan

Seluruh pemeriksaan otomatis lulus, sembilan screenshot telah diperiksa secara visual, dan pixel sampling representatif telah dilakukan. Tahap 6/6 tetap **In progress** sampai keyboard interaction, preferensi kontras, zoom, cross-browser, dan manual accessibility review diselesaikan. Tidak ada klaim sertifikasi WCAG atau sign-off aksesibilitas.