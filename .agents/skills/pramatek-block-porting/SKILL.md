---
name: pramatek-block-porting
description: Panduan dan alur kerja porting komponen UI dari konsultan-lingker ke pramateklingker. Gunakan saat pengguna meminta porting komponen, penambahan blok UI baru, atau memperbarui inventaris komponen di COMPONENT_PORTING_STATUS.md.
---

# Pramatek Block & Component Porting Skill

Gunakan skill ini saat melakukan porting komponen UI atau blok dari repositori `konsultan-lingker` ke `pramateklingker`.

---

## Alur Kerja Porting Komponen

### 1. Periksa Inventaris & Status
- Periksa status komponen di `COMPONENT_PORTING_STATUS.md`.
- Pastikan komponen belum di-port atau tidak memiliki padanan di `src/components/ui/` atau `src/components/blocks/`.

### 2. Standar Pembuatan Komponen (`.astro`)
- Tempatkan file di `src/components/shared/` untuk komponen presentasi umum.
- Deklarasikan interface `Props` secara eksplisit (hindari inline casting pada `Astro.props` agar kompatibel dengan TypeScript check).
- Gunakan konfigurasi terpusat dari `src/config/ui.ts` atau `src/config/site.ts` untuk label statis.
- Terapkan warna semantik Tailwind v4 / CSS variables (seperti `emerald`, `zinc`, dll).

### 3. Registrasi Blok (Jika Berbasis Konten/Zod)
Jika komponen berupa blok konten terstruktur yang dipanggil oleh `BlockRenderer.astro`:
1. Tambahkan nama blok ke `BLOCK_NAMES` di `src/lib/blocks/registry.ts`.
2. Buat skema validasi Zod strict untuk blok tersebut.
3. Daftarkan skema dan nama renderer ke `blockRegistry` dan `union` discriminator.
4. Buat tipe data TypeScript terkeskspor (`export type XBlockData = z.infer<typeof xSchema>`).
5. Tambahkan cabang render di `src/components/blocks/BlockRenderer.astro`.

### 4. Verifikasi & Pembaruan Dokumentasi
- Jalankan 4 gerbang kualitas (`npm run check`, `npm run build`, `npm test`, `npm run validate`).
- Perbarui catatan di `COMPONENT_PORTING_STATUS.md`.
