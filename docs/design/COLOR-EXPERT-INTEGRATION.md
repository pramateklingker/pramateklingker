# Integrasi Skill Color Expert — Pramateklingker

> **ID dokumen:** DS-COLOR-002  
> **Status:** Integrasi teknis terpasang; penerapan pada sistem warna masih bertahap  
> **Tanggal:** 4 Desember 2026  
> **Pemilik keputusan:** Pemilik proyek Pramateklingker

## 1. Tujuan

Dokumen ini menetapkan cara menggunakan [meodai/skill.color-expert](https://github.com/meodai/skill.color-expert) sebagai pengetahuan pendukung untuk pekerjaan warna pada situs Pramateklingker. Skill ini adalah panduan/knowledge base untuk coding agent, bukan library UI, bukan generator otomatis, dan bukan pengganti keputusan desain proyek.

## 2. Keputusan integrasi

- Skill dipasang sebagai Git submodule pada `.agents/skills/color-expert`.
- Sumber: https://github.com/meodai/skill.color-expert
- Versi yang dipin: commit `5bf7c7704d56bccc6aeea38c36bcf449abe56a6c` (snapshot upstream per 4 Desember 2026).
- File `.gitmodules` menjadi deklarasi URL submodule.
- Referensi upstream dipertahankan di repositori asal agar atribusi, lisensi, dan pembaruan dapat ditelusuri. Jangan menyalin massal isi `references/` ke dokumen proyek.

### 2.1 Cara checkout

Clone baru:

```bash
git clone --recurse-submodules https://github.com/pramateklingker/pramateklingker.git
```

Jika repository sudah terlanjur di-clone tanpa submodule:

```bash
git submodule update --init --recursive
```

Periksa versi yang digunakan:

```bash
git -C .agents/skills/color-expert rev-parse HEAD
```

Hasil yang diharapkan:

```text
5bf7c7704d56bccc6aeea38c36bcf449abe56a6c
```

Jangan menjalankan `git submodule update --remote` tanpa review dan commit perubahan pin yang disengaja.

## 3. Hubungan dengan sistem warna resmi Pramatek

Sumber kebenaran keputusan warna proyek tetap:

- [COLOR-SYSTEM.md](COLOR-SYSTEM.md) — palet kanonis, token semantik, hierarki, dan aturan penggunaan.
- [ART-DIRECTION-DESIGN-SYSTEM.md](ART-DIRECTION-DESIGN-SYSTEM.md) — art direction dan sistem desain umum.

Arah identitas yang telah disetujui tidak berubah: **Teal** sebagai identitas utama, **Burgundy** sebagai character color, dan **Warm Cream** sebagai fondasi. Skill tidak berwenang mengganti palet, mengubah HEX kanonis, atau mengesahkan warna baru.

Gunakan skill untuk memperbaiki kualitas teknis di dalam keputusan tersebut, terutama:
1. menyusun tint/shade dan ramp perseptual tanpa menggeser identitas warna;
2. mengevaluasi relasi lightness/chroma dan konsistensi antarwarna;
3. memetakan palette tokens ke semantic tokens lalu ke komponen;
4. memeriksa pasangan foreground/background, state interaksi, dan kontras;
5. menjelaskan trade-off gamut, rendering browser, dan dukungan color space.

Semua turunan warna baru harus dicatat sebagai usulan sampai disetujui dan dimasukkan ke COLOR-SYSTEM.md.

## 4. Aturan penggunaan oleh agent

Saat mengerjakan warna, agent wajib:

- Membaca bagian relevan pada `.agents/skills/color-expert/SKILL.md` terlebih dahulu.
- Menggunakan `references/INDEX.md` untuk menemukan referensi yang relevan; buka materi mendalam hanya bila dibutuhkan.
- Mengutamakan sumber primer/standar untuk klaim normatif (misalnya spesifikasi W3C dan dokumentasi WCAG), bukan memperlakukan setiap catatan skill sebagai standar.
- Memisahkan fakta terukur, heuristik desain, opini penulis, rekomendasi, dan keputusan pemilik proyek.
- Menghitung atau menguji kontras untuk pasangan warna aktual; jangan menyatakan WCAG/APCA compliant hanya dari inspeksi visual.
- Memeriksa fallback/gamut dan dukungan browser sebelum memakai sintaks CSS warna baru.
- Tidak menambahkan dependency runtime hanya untuk membaca atau menggunakan skill.

Skill berisi campuran materi asli dan ringkasan/rujukan pihak ketiga. Materi pihak ketiga tetap tunduk pada hak dan lisensi sumber masing-masing. Lihat [upstream THIRD_PARTY_NOTICES.md](https://github.com/meodai/skill.color-expert/blob/5bf7c7704d56bccc6aeea38c36bcf449abe56a6c/THIRD_PARTY_NOTICES.md) sebelum menyalin atau mengadaptasi materi referensi. Materi asli upstream dinyatakan CC BY 4.0; atribusi dan lisensi harus dipertahankan.

## 5. Batas ruang lingkup

Integrasi ini **tidak** dengan sendirinya:
- mengubah token CSS atau HEX proyek;
- menambah dependency aplikasi;
- membuat dark theme;
- menyatakan aksesibilitas telah lulus;
- memperbaiki tipografi, layout, spacing, grid, komposisi block, motion, atau UX;
- mengubah keputusan art direction.

Skill warna hanya salah satu instrumen dalam proses design engineering. Kualitas block/halaman tetap membutuhkan art direction, hierarki informasi, layout, tipografi, spacing, komposisi, responsive behavior, dan QA browser.

## 6. Rencana penerapan bertahap

| Tahap | Keluaran | Status |
|---|---|---|
| 1. Integrasi sumber skill dan pin versi | Submodule, atribusi, panduan checkout | **Selesai** |
| 2. Audit implementasi warna aktual | Inventaris CSS/token/komponen dan temuan | **Selesai — source statis** |
| 3. Spesifikasi ramp dan semantic token | Enam ramp OKLCH dan semantic-token proposal | **Selesai — dokumentasi proposal** |
| 4. Audit kontras dan state | Matriks 66 stop ramp, semantic pairs, dan inventaris state | **Selesai — statis; rendered QA terbuka** |
| 5. Pemetaan ke komponen | Peta token per komponen dan state | **Selesai — source-level; browser QA terbuka** |
| 6. Validasi otomatis dan QA visual | Pemeriksaan terotomasi, browser, dokumentasi hasil | **Selesai — CI dan Chromium visual/browser QA lulus; extended cross-browser/WCAG assurance dicatat sebagai tindak lanjut** |

Hasil audit source statis dicatat pada [COLOR-AUDIT.md](COLOR-AUDIT.md). Proposal enam ramp dan semantic token dicatat pada [COLOR-RAMPS-OKLCH.md](COLOR-RAMPS-OKLCH.md); statusnya belum disetujui untuk runtime. Hasil pengukuran kontras dan inventaris state statis dicatat pada [COLOR-CONTRAST-STATE-AUDIT.md](COLOR-CONTRAST-STATE-AUDIT.md). CI otomatis dan screenshot rendering kini dijalankan melalui GitHub Actions. Ringkasan bukti dan checklist manual tersedia pada [COLOR-VISUAL-QA.md](COLOR-VISUAL-QA.md). Tahap 6/6 ditutup setelah CI, browser interaction QA Chromium, inspeksi sembilan screenshot, dan pixel sampling representatif lulus. Bukti serta tindak lanjut extended assurance (zoom aktual, cross-browser/OS, sampling menyeluruh, manual WCAG) tercatat pada [COLOR-VISUAL-QA.md](COLOR-VISUAL-QA.md). Penyelesaian ini tidak menyatakan sertifikasi WCAG. Tahap 5/6 memetakan semantic tokens ke seluruh komponen aktual; rinciannya ada pada [COLOR-COMPONENT-TOKEN-MAP.md](COLOR-COMPONENT-TOKEN-MAP.md). Ramp OKLCH tetap proposal dan tidak masuk runtime. Keenam sub-tahap color-expert telah dijalankan; tindak lanjut extended assurance tetap dicatat pada laporan QA.

## 7. Pemeliharaan versi

Setiap pembaruan skill harus dilakukan secara eksplisit:
1. tinjau changelog/diff upstream dan lisensi;
2. periksa apakah perubahan relevan untuk kebutuhan proyek;
3. uji instruksi skill pada tugas warna yang representatif;
4. perbarui gitlink submodule dan catat SHA baru;
5. perbarui dokumen ini dan roadmap dalam commit yang dapat ditelusuri.

Jangan memperbarui pin secara otomatis atau mengikuti `main` tanpa review.
