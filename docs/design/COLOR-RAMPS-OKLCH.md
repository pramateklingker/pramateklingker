# Ramp OKLCH dan Semantic Token Proposal — Pramateklingker

> **ID dokumen:** DS-COLOR-003  
> **Versi:** 0.1.0  
> **Status:** Proposal teknis untuk review; belum menjadi keputusan final dan belum diterapkan ke CSS runtime  
> **Tanggal:** 4 Desember 2026  
> **Acuan palet:** [COLOR-SYSTEM.md](COLOR-SYSTEM.md)  
> **Metode:** OKLCH, sRGB gamut mapping, token graph

## 1. Tujuan dan batas keputusan

Dokumen ini menyusun ramp warna turunan dan model semantic token yang lebih terstruktur untuk sistem warna Pramateklingker.

Keputusan brand yang sudah disetujui tetap tidak berubah:

- **Teal** adalah identitas utama.
- **Burgundy** adalah character color.
- **Warm Cream** adalah fondasi permukaan.
- Semua HEX dalam palet induk pada [COLOR-SYSTEM.md](COLOR-SYSTEM.md) tetap kanonis.

Ramp di bawah adalah **warna turunan yang diusulkan**, bukan warna brand baru. Nilai HEX anchor resmi dipertahankan persis pada satu stop terdekat dalam setiap ramp. Tidak ada perubahan pada `src/styles/global.css`, komponen, atau tampilan situs pada tahap ini.

Persetujuan pemilik proyek diperlukan sebelum ramp dimasukkan ke sistem token runtime. Tahap 4/6 tetap harus menguji pasangan kontras dan state aktual; keberadaan ramp tidak otomatis membuat kombinasi warna aksesibel.

## 2. Model token yang dituju

Gunakan satu alur dependensi:

```text
Canonical palette (brand anchors)
          ↓
Reference ramps (OKLCH-derived)
          ↓
Semantic tokens (meaning / UI role)
          ↓
Component tokens or component styles
```

Aturannya:

1. **Palette/reference tokens** menyimpan nilai konkret dan nama warna.
2. **Ramp tokens** menyimpan turunan terurut dari anchor palet.
3. **Semantic tokens** menyatakan fungsi: canvas, surface, text, border, action, focus, status.
4. Komponen menggunakan semantic token, bukan HEX atau palette token secara langsung, kecuali ada alasan visual khusus yang didokumentasikan.
5. Satu token harus memiliki satu tanggung jawab. Jangan membuat alias yang tidak memiliki konsumen atau makna berbeda tetapi nilainya sama tanpa alasan.
6. Jangan membuat sumber kebenaran kedua. COLOR-SYSTEM.md tetap menjadi kontrak keputusan warna; dokumen ini merinci sistem turunannya.

## 3. Metode pembentukan ramp

### 3.1 Ruang warna

OKLCH dipilih untuk manipulasi lightness, chroma, dan hue yang lebih selaras dengan persepsi daripada perubahan HSL/RGB biasa. Ramp ini dibangun dari anchor HEX yang dikonversi ke OKLCH.

### 3.2 Parameter proposal

- Stop: `50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950`.
- Target lightness OKLCH: `0.97, 0.90, 0.82, 0.74, 0.66, 0.58, 0.50, 0.42, 0.34, 0.26, 0.18`.
- Hue dipertahankan dari anchor.
- Chroma dipertahankan selama masih berada dalam gamut sRGB.
- Jika kombinasi lightness/chroma/hue berada di luar sRGB, chroma diturunkan secara iteratif sambil mempertahankan lightness dan hue.
- Stop yang paling dekat dengan lightness anchor diganti dengan HEX anchor kanonis persis, bukan hasil konversi ulang.

Metode ini menghasilkan **lightness-spaced draft ramp**. Ini belum membuktikan perceptual derivative benar-benar datar pada seluruh ramp: gamut mapping, perubahan chroma, persepsi hue, dan rendering aktual masih perlu diperiksa. Angka stop adalah target lightness, bukan klaim bahwa jarak visual antarsampel telah tervalidasi secara empiris.

### 3.3 Ramp utama — Teal

Anchor resmi: `#6AB0AF` (OKLCH kira-kira `0.711 0.071 194.5`), ditempatkan pada stop 300 karena lightness-nya paling dekat dengan target stop tersebut.

| Stop | HEX usulan |
|---:|---|
| 50 | `#D4FFFE` |
| 100 | `#A6EDEC` |
| 200 | `#8CD3D2` |
| 300 | **`#6AB0AF`** — anchor kanonis |
| 400 | `#5AA09F` |
| 500 | `#418887` |
| 600 | `#27706F` |
| 700 | `#035959` |
| 800 | `#004141` |
| 900 | `#002B2A` |
| 950 | `#001616` |

### 3.4 Ramp character — Burgundy

Anchor resmi: `#8E1523` (OKLCH kira-kira `0.419 0.154 22.0`), ditempatkan pada stop 700.

| Stop | HEX usulan |
|---:|---|
| 50 | `#FFF2F1` |
| 100 | `#FFD1CF` |
| 200 | `#FFAAA7` |
| 300 | `#FD7F7E` |
| 400 | `#E16666` |
| 500 | `#C54D4F` |
| 600 | `#A93339` |
| 700 | **`#8E1523`** — anchor kanonis |
| 800 | `#6E0014` |
| 900 | `#4B000A` |
| 950 | `#2A0003` |

### 3.5 Ramp foundation — Warm Cream

Anchor resmi: `#FFEFD2` (OKLCH kira-kira `0.957 0.042 82.5`), ditempatkan pada stop 50.

| Stop | HEX usulan |
|---:|---|
| 50 | **`#FFEFD2`** — anchor kanonis |
| 100 | `#ECDCBF` |
| 200 | `#D2C2A6` |
| 300 | `#B8A98D` |
| 400 | `#9F9076` |
| 500 | `#87785E` |
| 600 | `#6F6148` |
| 700 | `#584B33` |
| 800 | `#43361E` |
| 900 | `#2E220A` |
| 950 | `#1A1000` |

Catatan: stop gelap pada ramp Warm Cream adalah turunan matematis untuk kebutuhan eksplorasi, bukan rekomendasi mengganti Deep Charcoal sebagai warna teks.

### 3.6 Ramp neutral — Deep Charcoal

Anchor resmi: `#263238` (OKLCH kira-kira `0.309 0.019 229.8`), ditempatkan pada stop 800.

| Stop | HEX usulan |
|---:|---|
| 50 | `#EAF8FF` |
| 100 | `#D2E1E9` |
| 200 | `#B8C7CE` |
| 300 | `#9FADB5` |
| 400 | `#87959C` |
| 500 | `#6F7D84` |
| 600 | `#58666C` |
| 700 | `#434F56` |
| 800 | **`#263238`** — anchor kanonis |
| 900 | `#1A262C` |
| 950 | `#081319` |

Ramp ini membawa sedikit arah hue biru-hijau dari anchor Deep Charcoal; jangan menganggapnya sebagai neutral achromatic murni. Pure White dan Soft Border tetap reference token terpisah.

### 3.7 Ramp action — Deep Sage

Anchor resmi: `#547C78` (OKLCH kira-kira `0.555 0.045 188.1`), ditempatkan pada stop 500.

| Stop | HEX usulan |
|---:|---|
| 50 | `#D6FFFA` |
| 100 | `#BDE8E3` |
| 200 | `#A4CEC9` |
| 300 | `#8BB4B0` |
| 400 | `#739C97` |
| 500 | **`#547C78`** — anchor kanonis |
| 600 | `#446C68` |
| 700 | `#2E5552` |
| 800 | `#183F3C` |
| 900 | `#002B28` |
| 950 | `#001614` |

### 3.8 Ramp accent — Terracotta

Anchor resmi: `#CE4F2F` (OKLCH kira-kira `0.593 0.168 35.2`), ditempatkan pada stop 500.

| Stop | HEX usulan |
|---:|---|
| 50 | `#FFF2EE` |
| 100 | `#FFD2C7` |
| 200 | `#FFAC97` |
| 300 | `#FF8161` |
| 400 | `#E66544` |
| 500 | **`#CE4F2F`** — anchor kanonis |
| 600 | `#AE300B` |
| 700 | `#8B2100` |
| 800 | `#681600` |
| 900 | `#460C00` |
| 950 | `#270400` |

### 3.9 Warna pendukung yang belum memiliki ramp

Warna berikut tetap menjadi reference token dengan HEX kanonis. Ramp khusus belum diusulkan pada iterasi ini agar ruang lingkup terfokus pada enam keluarga yang paling berpengaruh terhadap fondasi, identitas, dan aksi.

| Reference token | HEX kanonis | Peran utama |
|---|---|---|
| `pure-white` | `#FFFFFF` | Surface putih |
| `soft-border` | `#E8E3DB` | Border/divider dekoratif |
| `sand-orange` | `#E29B6A` | Aksen hangat |
| `soft-rose` | `#F3B6B6` | Highlight lembut |
| `soft-coral` | `#F5A89A` | Aksen hangat pendamping |
| `pastel-yellow` | `#FFF2A5` | Highlight/perhatian ringan |
| `warm-sand` | `#D8C3A5` | Surface alternatif |
 
## 4. Semantic token proposal

Semantic tokens berikut mengembangkan kontrak yang sudah tercantum pada COLOR-SYSTEM.md dan token yang sudah ada pada `src/styles/global.css`. Tabel ini adalah target naming/mapping, bukan instruksi untuk langsung mengubah CSS pada tahap ini.

| Semantic role | Token proposal | Reference mapping | Aturan |
|---|---|---|---|
| Canvas | `color.bg.canvas` | `warm-cream` | Fondasi halaman |
| Surface | `color.bg.surface` | `pure-white` | Kartu, panel, field |
| Muted surface | `color.bg.surface-muted` | `warm-sand` | Area sekunder; cek kontras konten |
| Subtle surface | `color.bg.subtle` | `soft-border` | Dekorasi/area lembut, bukan teks |
| Primary text | `color.text.primary` | `deep-charcoal` | Heading dan body |
| Secondary text | `color.text.secondary` | `deep-charcoal` | Hierarki melalui ukuran/weight; jangan opacity tanpa uji |
| Inverse text | `color.text.inverse` | `pure-white` | Hanya pada surface gelap yang lulus kontras |
| Link | `color.text.link` | `burgundy` | Link tetap memiliki affordance non-warna |
| Brand primary | `color.brand.primary` | `teal` | Identitas; bukan otomatis background teks putih |
| Brand character | `color.brand.character` | `burgundy` | Penekanan terbatas |
| Brand secondary | `color.brand.secondary` | `terracotta` | Aksen; teks putih normal dilarang berdasarkan audit awal |
| Primary action | `color.action.primary.bg` | `deep-sage` | Aksi utama; pasangan foreground diuji di tahap 4 |
| Primary action text | `color.action.primary.text` | `pure-white` | Kontras anchor awal 4.63:1; margin tipis |
| Secondary action | `color.action.secondary.bg` | `teal` | Gunakan Deep Charcoal sebagai teks, bukan putih |
| Focus indicator | `color.focus.ring` | `burgundy` | Uji terhadap setiap surface dan kondisi outline |
| Default border | `color.border.default` | `soft-border` | Jangan menjadi satu-satunya penanda kontrol |
| Info | `color.status.info` | `teal` | Teks/ikon pendamping wajib |
| Success | `color.status.success` | `deep-sage` | Teks putih hanya setelah pair/state diuji |
| Warning | `color.status.warning` | `pastel-yellow` | Gunakan Deep Charcoal untuk foreground |
| Danger | `color.status.danger` | `burgundy` | Sertakan pesan/ikon, bukan warna saja |
| Selection background | `color.selection.bg` | `pastel-yellow` | Highlight seleksi |
| Selection text | `color.selection.text` | `deep-charcoal` | Pertahankan pasangan yang terbaca |

### 4.1 Nama implementasi CSS yang disarankan

Konvensi proyek saat ini memakai CSS custom properties `--color-*`. Jika proposal disetujui, pertahankan konvensi itu dan tambahkan layer reference/ramp yang eksplisit, misalnya:

```css
:root {
  /* Reference: canonical anchors */
  --palette-teal: #6AB0AF;
  --palette-burgundy: #8E1523;
  --palette-warm-cream: #FFEFD2;

  /* Ramp: derived, reviewable values */
  --ramp-teal-300: #6AB0AF;
  --ramp-teal-500: #418887;
  --ramp-burgundy-700: #8E1523;

  /* Semantic: components consume these aliases */
  --color-bg-canvas: var(--palette-warm-cream);
  --color-text-primary: var(--color-deep-charcoal);
  --color-brand-primary: var(--palette-teal);
  --color-brand-character: var(--palette-burgundy);
  --color-action-primary-bg: var(--color-deep-sage);
  --color-action-primary-text: #FFFFFF;
}
```

Contoh di atas hanya menunjukkan struktur lapisan. Implementasi final harus memasukkan seluruh token secara konsisten, memeriksa konflik dengan Tailwind `@theme`, dan tidak mendefinisikan alias duplikat yang tidak diperlukan.

### 4.2 Pemetaan terhadap token CSS saat ini

| Token runtime saat ini | Rekomendasi |
|---|---|
| `--color-warm-cream`, `--color-deep-charcoal`, `--color-pure-white`, `--color-soft-border` | Pertahankan sebagai reference tokens |
| `--color-teal`, `--color-burgundy`, `--color-terracotta`, `--color-deep-sage` | Pertahankan sebagai reference tokens |
| `--color-sand-orange`, `--color-soft-rose`, `--color-soft-coral`, `--color-pastel-yellow`, `--color-warm-sand` | Pertahankan sebagai reference tokens |
| `--color-bg-*`, `--color-text-*`, `--color-brand-*`, `--color-border-default`, `--color-focus-ring`, `--color-selection-*`, `--color-status-*` | Pertahankan sebagai semantic aliases; audit pemakaian dan kontras sebelum memperluas |
| `--text-primary`, `--text-secondary`, `--surface-canvas`, `--surface-default` | Tinjau alias duplikat pada refactor token terpisah; jangan hapus sebelum konsumen diperiksa |

## 5. Aturan state dan kontras

1. Ramp adalah sumber pilihan warna, bukan jaminan aksesibilitas. Setiap pasangan foreground/background harus diukur setelah mapping.
2. Target minimum tetap WCAG 2.2 AA sesuai COLOR-SYSTEM.md: 4.5:1 untuk teks normal, 3:1 untuk teks besar dan komponen non-teks yang relevan.
3. Jangan memilih stop ramp berdasarkan angka stop semata. Pilih berdasarkan pengukuran pasangan aktual.
4. Hover/pressed boleh memakai stop yang berdekatan hanya jika kontras, identitas, dan affordance tetap terjaga.
5. Disabled state tidak boleh disamakan dengan state normal; dokumentasikan perilakunya dan periksa persyaratan yang relevan.
6. Focus ring harus diuji terhadap surface di dalam dan di luar komponen, bukan hanya warna foreground.
7. Status wajib memiliki teks/ikon atau bentuk pendamping.
8. Gradient dan alpha overlay harus diuji sebagai warna hasil komposit, bukan dengan mengukur warna sumber saja.
9. Jangan menganggap hasil WCAG pada HEX anchor sebagai bukti untuk semua stop turunannya.

## 6. Batas teknis dan validasi yang masih diperlukan

Sebelum proposal ini dipakai di runtime:

- [ ] Tinjau ramp bersama pemilik proyek; setujui atau koreksi stop yang terasa tidak sesuai karakter brand.
- [ ] Validasi seluruh hasil HEX terhadap implementasi konversi OKLCH independen dan target sRGB.
- [ ] Plot/ukur jarak perceptual antarsampel pada OKLab, termasuk grayscale/lightness monotonicity.
- [ ] Periksa hue/chroma shift pada stop yang mengalami gamut mapping.
- [ ] Ukur kontras seluruh pasangan semantic token, bukan hanya anchor.
- [ ] Tetapkan token untuk hover, pressed, disabled, visited, invalid, dan non-text indicator berdasarkan hasil pengukuran.
- [ ] Audit gradient, alpha, shadow, overlay, serta seluruh rendered state.
- [ ] Tinjau dukungan browser dan fallback sebelum mengadopsi sintaks CSS `oklch()` atau relative color syntax.
- [ ] Setelah persetujuan, implementasikan reference/ramp/semantic layers dalam satu sumber CSS yang konsisten.
- [ ] Tambahkan lint/test agar komponen tidak menggunakan literal warna di luar definisi token tanpa pengecualian terdokumentasi.

**Catatan gamut:** nilai HEX di tabel adalah output sRGB hasil draft. CSS `oklch()` dan konversi ke HEX dapat memiliki perilaku gamut mapping berbeda antar-toolchain. Jangan mengganti nilai kanonis dengan output konversi otomatis tanpa review.

## 7. Status tahap

Tahap 3/6 menghasilkan spesifikasi awal enam ramp dan semantic-token proposal. Tahap ini dapat dianggap **selesai pada tingkat dokumentasi proposal**, bukan implementasi atau persetujuan visual.

Audit statis Tahap 4/6 telah dihimpun pada [COLOR-CONTRAST-STATE-AUDIT.md](COLOR-CONTRAST-STATE-AUDIT.md): seluruh 66 stop ramp diuji terhadap Deep Charcoal dan Pure White, semantic pairs dihitung, dan state stylesheet diinventarisasi. Rendered/browser QA, pengujian keyboard, forced-colors, serta manual accessibility review masih terbuka. Hasil audit ini menjadi guardrail sebelum pemetaan komponen dan penerapan runtime.

## 8. Referensi metode

- [meodai/skill.color-expert — pinned project submodule](https://github.com/meodai/skill.color-expert/tree/5bf7c7704d56bccc6aeea38c36bcf449abe56a6c): OKLCH ramp design, token graph, gamut handling, and contrast verification.
- [CSS Color Module Level 4 — W3C](https://www.w3.org/TR/css-color-4/): normative color spaces, conversion, interpolation, and gamut mapping.
- [COLOR-SYSTEM.md](COLOR-SYSTEM.md): approved project palette and semantic color contract.
- [COLOR-AUDIT.md](COLOR-AUDIT.md): static inventory and initial contrast findings.

