# Pemetaan Semantic Color Tokens ke Komponen — Pramateklingker

> ID: DS-COLOR-004 · Versi: 1.0.0 · 4 Desember 2026  
> Status: source-level mapping diterapkan; rendered/browser QA masih terbuka.  
> Sumber warna kanonis: [COLOR-SYSTEM.md](COLOR-SYSTEM.md).

## Batas

Semua mapping memakai HEX kanonis dan semantic aliases yang ditetapkan. Ramp OKLCH di [COLOR-RAMPS-OKLCH.md](COLOR-RAMPS-OKLCH.md) tetap proposal dan tidak diterapkan pada runtime.

## Token graph

```text
Canonical palette → Semantic tokens → Component styles → Astro components/templates
```

| Semantic token | Reference mapping | Peran |
|---|---|---|
| `--color-bg-canvas` | Warm Cream | Latar halaman |
| `--color-bg-surface` | Pure White | Header, card, panel, menu |
| `--color-bg-surface-muted` | Warm Sand | Hover surface |
| `--color-bg-subtle` | Soft Border | Hover submenu |
| `--color-bg-inverse` | Deep Charcoal | Footer |
| `--color-text-primary` / `secondary` | Deep Charcoal | Heading, body, deskripsi, navigasi |
| `--color-text-inverse` | Pure White | Teks pada surface gelap |
| `--color-text-inverse-muted` | White 86% dikompositkan pada Deep Charcoal | Teks sekunder footer |
| `--color-text-link` | Burgundy | Link |
| `--color-brand-primary` | Teal | Identitas/dekorasi utama |
| `--color-brand-character` | Burgundy | Penekanan, active, eyebrow, card hover |
| `--color-accent-warm` | Sand Orange | Aksen hero |
| `--color-action-primary-bg/text` | Deep Sage / Pure White | Tombol primary |
| `--color-action-secondary-bg/text` | Teal / Deep Charcoal | Tombol secondary |
| `--color-action-on-inverse-bg/text` | Pastel Yellow / Deep Charcoal | Tombol primary di atas CTA Deep Sage |
| `--color-border-default` | Soft Border | Border/divider |
| `--color-focus-ring` | Burgundy | Focus indicator |
| `--color-selection-bg/text` | Pastel Yellow / Deep Charcoal | Text selection |
| `--color-status-*` | Teal, Deep Sage, Yellow, Burgundy | Disiapkan; belum ada komponen status aktif |

Shadow card/media memakai `color-mix()` dari `--color-text-primary`, bukan literal RGB.

## Pemetaan seluruh komponen aktual

| Komponen / block | Mapping |
|---|---|
| SiteLayout / body | Canvas + text-primary |
| Skip link | Surface + text-link + focus ring |
| SiteHeader | Surface + default border + text-primary |
| MenuItem / desktop/mobile nav | Text-primary; active Burgundy + underline; submenu surface; hover subtle surface |
| SiteFooter | Inverse background + inverse text; context/copyright inverse-muted |
| Breadcrumb | Secondary text; link Burgundy; current primary text; separator character |
| Container | Tidak menetapkan warna; mewarisi parent karena hanya mengatur layout |
| SectionHeading | Burgundy heading/eyebrow; secondary description |
| ButtonLink primary | Deep Sage + white; hover mempertahankan pasangan |
| ButtonLink secondary | Teal + Deep Charcoal |
| BlockRenderer / hero | Canvas-to-white gradient; teal glow; primary/secondary text; Burgundy eyebrow |
| Hero visual | Teal panel; Burgundy, Sand Orange, selection-yellow accents; semantic alpha/shadow |
| service-list / ServiceCard | White surface; Burgundy heading/hover border; secondary body; link token; Teal top accent |
| CTA block | Deep Sage surface; inverse heading/description; action tokens |
| rich-text | Inherit canvas; primary text; link token |
| contact-panel | White surface; default border; Burgundy label; link token |
| Page / Service templates | Inherit canvas; primary heading; secondary intro; Burgundy eyebrow; tokenized breadcrumb |

## Perubahan source

1. Semantic aliases baru: inverse surface, warm accent, primary/secondary actions, inverse muted text.
2. Button primary/secondary dipetakan ke pasangan kontras yang ditetapkan COLOR-SYSTEM.md; tombol primary di CTA gelap memakai Pastel Yellow agar tidak menyatu dengan background Deep Sage.
3. Reference palette usages pada component selectors diganti dengan semantic aliases.
4. Shadow RGB literal diganti `color-mix()` berbasis semantic text token.
5. Utility `text-slate-400` di footer dihapus.
6. HEX kanonis tidak berubah; ramp turunan tidak digunakan.

## State dan batas validasi

- Active nav memakai Burgundy + underline; submenu hover memakai subtle surface; service card hover memakai Burgundy border/shadow.
- Global focus ring tetap Burgundy; CTA gelap mempertahankan outline putih kontekstual.
- Pressed (`:active`), `prefers-contrast: more`, dan `forced-colors: active` kini memiliki aturan dasar. Disabled/invalid/loading belum diterapkan karena komponen/state terkait belum tersedia.
- Deep Sage/white memiliki kontras statis 4.63:1 (margin tipis).
- Browser rendering, focus visibility, non-text contrast, dan footer composite masih perlu diverifikasi.

## Verifikasi

Regression guard source-level dan automated contrast calculation berada di `tests/color-system.test.ts`. GitHub Actions run [47246105232](https://github.com/pramateklingker/pramateklingker/actions/runs/47246105232) lulus: 62/62 test, content validation 26 dokumen/22 route/0 issue, Astro check 0 error, production build 22 halaman, dan route smoke test 22/22. Sembilan screenshot Chromium dihasilkan pada desktop/tablet/mobile dan tersedia sebagai [artifact visual QA](https://github.com/pramateklingker/pramateklingker/actions/runs/47246105232/artifacts/15793644104). Screenshot belum menjalani inspeksi visual manusia, pixel sampling, atau manual keyboard/accessibility review. Detail bukti CI dan checklist tindak lanjut dicatat pada [COLOR-VISUAL-QA.md](COLOR-VISUAL-QA.md).
