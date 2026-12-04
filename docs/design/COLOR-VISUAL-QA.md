# Validasi Otomatis dan QA Visual Warna — Pramateklingker

> ID: DS-COLOR-005 · Versi: 1.0.0 · 4 Desember 2026  
> Status: seluruh quality gate otomatis lulus; inspeksi visual/manual masih terbuka.  
> Commit yang diuji: `363f6ec0efdd084ab4d3b82bb37a7426aaf01744`.

## 1. Hasil CI

GitHub Actions [run #203](https://github.com/pramateklingker/pramateklingker/actions/runs/47246105232) berstatus **success**.

| Pemeriksaan | Hasil |
|---|---|
| `npm test` | 62/62 lulus |
| `npm run validate` | 26 dokumen, 22 route, 0 issue |
| `npm run check` | 44 file diperiksa, 0 error |
| `npm run build` | 22 halaman berhasil dibangun |
| `npm run smoke:routes` | 22/22 baseline route ditemukan |
| Playwright Chromium screenshot | 9 screenshot berhasil dihasilkan dan diunggah |

## 2. Perbaikan blocker validasi konten

Dokumen `src/content/service/environmental-consulting-licensing-en.md` sebelumnya menunjuk CTA ke `pageId: 24`. ID 24 adalah halaman kontak Indonesia; halaman kontak bahasa Inggris memiliki ID 25. Referensi CTA diperbaiki menjadi `pageId: 25`. Content validation kini lulus tanpa issue.

## 3. Regression test kontras

`tests/color-system.test.ts` kini membaca reference/semantic tokens dari blok `@theme`, menyelesaikan alias `var()` dan campuran warna sRGB yang digunakan footer, lalu menghitung relative luminance dan contrast ratio sesuai formula WCAG.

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

Test ini memeriksa pasangan token yang dipilih; ia tidak otomatis memindai seluruh pixel hasil render atau membuktikan semua komponen WCAG 2.2 AA.

## 4. State CSS yang ditambahkan

- `:active` pada tombol link dan CTA untuk mengembalikan transform ke posisi tekan.
- `@media (prefers-contrast: more)` mempertebal focus outline dan memperkuat border komponen.
- `@media (forced-colors: active)` menggunakan system colors untuk focus, border, dan active navigation.

Aturan CSS belum menjadi bukti bahwa state tersebut tampil benar pada semua browser/OS. Simulasi aktual tetap masuk checklist manual.

## 5. Screenshot browser

Sembilan screenshot dihasilkan dengan Playwright Chromium pada production preview:

| Halaman | Desktop 1440×1000 | Tablet 768×1024 | Mobile 390×844 |
|---|---:|---:|---:|
| Homepage Indonesia | Ya | Ya | Ya |
| Homepage Inggris | Ya | — | Ya |
| Service Indonesia | Ya | — | Ya |
| Service Inggris | Ya | — | Ya |

[Unduh artifact screenshot frontend-visual-qa](https://github.com/pramateklingker/pramateklingker/actions/runs/47246105232/artifacts/15793644104).

**Penting:** screenshot berhasil dibuat, tetapi belum menjalani inspeksi visual manusia atau pixel sampling. Status capture bukan status visual pass.

## 6. Checklist manual yang masih terbuka

- [ ] Periksa hierarchy, whitespace, clipping, overlap, dan responsivitas pada sembilan screenshot.
- [ ] Uji keyboard-only: skip link, desktop/mobile navigation, submenu, breadcrumb, CTA, service cards, dan seluruh focus ring.
- [ ] Uji forced-colors dan prefers-contrast pada browser/OS yang mendukung.
- [ ] Uji zoom 200% dan reflow pada lebar 320 CSS px.
- [ ] Periksa warna komposit gradient, alpha, shadow, dan footer pada pixel hasil render.
- [ ] Uji setidaknya Chromium dan satu browser engine lain.
- [ ] Lakukan manual WCAG 2.2 AA review; dokumentasikan temuan dan persetujuan pemilik proyek.

## 7. Kesimpulan

Semua pemeriksaan otomatis yang tersedia pada workflow saat ini lulus. Tahap 6/6 tetap **In progress** sampai screenshot diperiksa, interaksi keyboard dan preferensi kontras diuji di browser, serta review manual diselesaikan. Tidak ada klaim sertifikasi WCAG atau sign-off visual pada laporan ini.
