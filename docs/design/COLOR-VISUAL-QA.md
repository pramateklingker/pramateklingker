# Validasi Otomatis dan QA Visual Warna — Pramateklingker

> ID: DS-COLOR-005 · Versi: 1.2.0 · 4 Desember 2026  
> Status: Tahap 6/6 selesai untuk scope CI dan Chromium visual/browser QA; extended accessibility assurance masih menjadi tindak lanjut.  
> Commit kode yang diuji: `7fac1bd396ee634a4a298b41704953a14e36f5cb`.

## 1. Hasil CI

GitHub Actions [run #212](https://github.com/pramateklingker/pramateklingker/actions/runs/47248512540) berstatus **success**.

| Pemeriksaan | Hasil |
|---|---|
| `npm test` | 63/63 lulus |
| Browser QA Playwright | 6/6 lulus |
| `npm run validate` | 26 dokumen, 22 route, 0 issue |
| `npm run check` | 44 file diperiksa, 0 error |
| `npm run build` | 22 halaman berhasil dibangun |
| `npm run smoke:routes` | 22/22 baseline route ditemukan |
| Screenshot Chromium | 9 screenshot berhasil dihasilkan dan diunggah |

## 2. Perbaikan blocker validasi konten

Dokumen `src/content/service/environmental-consulting-licensing-en.md` sebelumnya menunjuk CTA ke `pageId: 24`. ID 24 adalah halaman kontak Indonesia; halaman kontak bahasa Inggris memiliki ID 25. Referensi CTA diperbaiki menjadi `pageId: 25`. Content validation kini lulus tanpa issue.

## 3. Regression test kontras

`tests/color-system.test.ts` membaca reference/semantic tokens dari blok `@theme`, menyelesaikan alias `var()` dan campuran warna sRGB yang digunakan footer, lalu menghitung relative luminance dan contrast ratio sesuai formula WCAG.

Pasangan semantic yang dijaga oleh test meliputi primary text, link, Teal, tombol primary/secondary, inverse CTA, inverse text, muted footer text, dan focus ring pada surface terang/gelap.

Test memeriksa pasangan token yang dipilih; ia tidak otomatis memindai seluruh pixel hasil render atau membuktikan semua komponen WCAG 2.2 AA.

## 4. Browser QA otomatis

Browser test berada pada `tests/browser-qa.spec.mjs` dan dijalankan terhadap production preview Chromium:

- [x] Tidak ada horizontal overflow pada homepage ID/EN dan service page ID/EN pada lebar 320, 390, 768, dan 1440 CSS px.
- [x] Skip link menjadi fokus keyboard pertama dan terlihat saat fokus.
- [x] Mobile navigation dapat dibuka dengan Enter dan ditutup dengan Escape; fokus kembali ke summary.
- [x] Focus ring CTA primary pada inverse surface tampil putih dan focus ring service-card link tampil Burgundy.
- [x] `prefers-contrast: more` meningkatkan outline focus menjadi 4px.
- [x] `forced-colors: active` mengganti focus ring CTA ke system color `Highlight`, termasuk selector CTA yang lebih spesifik.

Enam browser test lulus (6/6). Ini adalah simulasi Chromium; bukan verifikasi pada seluruh browser/OS.

## 5. State CSS

- `:active` pada tombol link dan CTA untuk mengembalikan transform ke posisi tekan.
- `@media (prefers-contrast: more)` mempertebal focus outline dan memperkuat border komponen.
- `@media (forced-colors: active)` menggunakan system colors untuk focus, border, dan active navigation; selector CTA dibuat eksplisit agar tidak menimpa system color.

## 6. Screenshot dan inspeksi visual

Sembilan screenshot dihasilkan dengan Playwright Chromium pada production preview:

| Halaman | Desktop 1440×1000 | Tablet 768×1024 | Mobile 390×844 |
|---|---:|---:|---:|
| Homepage Indonesia | Ya | Ya | Ya |
| Homepage Inggris | Ya | — | Ya |
| Service Indonesia | Ya | — | Ya |
| Service Inggris | Ya | — | Ya |

[Unduh artifact screenshot frontend-visual-qa](https://github.com/pramateklingker/pramateklingker/actions/runs/47248512540/artifacts/15796885043).

Kesembilan screenshot diperiksa untuk hierarchy, clipping, overlap, dan responsivitas dasar:
- Homepage ID/EN: hero, service cards, CTA, header, dan footer tampil konsisten; tidak terlihat horizontal overflow atau clipping pada viewport yang diuji.
- Service page ID/EN: heading, breadcrumb, rich text, CTA, dan footer tampil dalam satu kolom baca yang konsisten.
- Temuan awal: rich text pada service page terlalu sempit di mobile karena `.container--reading` dan `.rich-text` sama-sama menerapkan gutter horizontal.
- Perbaikan: `.rich-text` kini menggunakan `width: auto` dan `margin-inline: 0`, sehingga hanya container induk yang mengatur gutter. Regression test ditambahkan dan screenshot diambil ulang.
- Setelah perbaikan, lebar baca mobile lebih proporsional; tidak ditemukan clipping atau overflow horizontal pada screenshot yang diperiksa.

### 6.1 Pixel sampling representatif

Sampling dilakukan pada screenshot homepage desktop Chromium. Nilai foreground/background diambil dari pixel hasil render; rasio dihitung ulang dengan formula WCAG relative luminance.

| Area | Foreground sampel | Background sampel | Rasio |
|---|---|---|---:|
| Hero text | `#263238` | `#FFF2DA` (titik gradient yang disampling) | 11.88:1 |
| CTA heading | `#FFFFFF` | `#547C78` | 4.63:1 |
| CTA button | `#263238` | `#FFF2A5` | 11.59:1 |
| Footer muted text | `#E1E2E3` | `#263238` | 10.15:1 |

Sampling ini representatif, bukan pemindaian seluruh pixel atau seluruh posisi gradient. Teal top accent pada card tetap dekoratif (Teal/White sekitar 2.49:1) dan tidak boleh menjadi satu-satunya indikator batas kontrol.

## 7. Checklist yang masih terbuka

- [x] Inspeksi dasar sembilan screenshot: hierarchy, clipping, overlap, dan responsivitas.
- [x] Pixel sampling representatif pada hero gradient, CTA, tombol CTA, dan footer.
- [x] Browser keyboard checks untuk skip link, mobile menu, CTA, dan service-card link.
- [x] Simulasi Chromium untuk `forced-colors` dan `prefers-contrast`.
- [x] Reflow tanpa overflow pada empat route dan empat lebar (320/390/768/1440 CSS px).
- [ ] Tindak lanjut extended assurance: browser zoom 200% dan reflow pada zoom aktual.
- [ ] Tindak lanjut extended assurance: browser engine lain (Firefox/WebKit) dan OS forced-colors aktual.
- [ ] Tindak lanjut extended assurance: sampling komprehensif seluruh gradient, alpha, shadow, border, dan template.
- [ ] Tindak lanjut extended assurance: manual WCAG 2.2 AA review dan persetujuan pemilik proyek.

## 8. Kesimpulan

**Tahap 6/6 selesai untuk scope validasi otomatis dan Chromium visual/browser QA.** Seluruh quality gate lulus, enam browser interaction tests lulus, sembilan screenshot telah diperiksa, dan pixel sampling representatif dilakukan. Extended assurance (zoom aktual, Firefox/WebKit, OS forced-colors, sampling menyeluruh, dan manual WCAG 2.2 AA) tetap direkomendasikan sebagai tindak lanjut terpisah. Penyelesaian tahap ini bukan sertifikasi WCAG atau sign-off aksesibilitas formal.