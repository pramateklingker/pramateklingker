---
name: pramatek-quality-gates
description: Verifikasi dan audit 4 gerbang kualitas (Quality Gates) repositori Pramatek: npm run check, npm run build, npm test, dan npm run validate. Gunakan saat sebelum mengklaim pekerjaan selesai, membuat commit, atau membuka Pull Request.
---

# Pramatek Quality Gates Skill

Gunakan skill ini untuk menjalankan dan memverifikasi **4 Gerbang Kualitas (Quality Gates)** di repositori Pramatek.

## Prinsip Utamanya
**Evidence before assertions always**: Dilarang mengklaim build/tes lulus tanpa menjalankan perintah penuh secara langsung dan mengonfirmasi outputnya.

---

## 4 Gerbang Kualitas Wajib

Jalankan perintah-perintah berikut secara bertahap dan pastikan semuanya lulus:

### 1. TypeScript & Astro Linter (`npm run check`)
- **Perintah:** `npm run check`
- **Kriteria Lulus:** 0 Errors, 0 Warnings.

### 2. Kompilasi Produksi Astro (`npm run build`)
- **Perintah:** `npm run build`
- **Kriteria Lulus:** Berhasil menghasilkan seluruh halaman statis (30+ pages) dengan exit code `0`.

### 3. Pengujian Unit & Aksesibilitas (`npm test`)
- **Perintah:** `npm test`
- **Kriteria Lulus:** Seluruh pengujian (109/109 tests) lulus tanpa kegagalan (0 failed).

### 4. Validasi Konten & Rute Bilingual (`npm run validate`)
- **Perintah:** `npm run validate`
- **Kriteria Lulus:** 0 Issues, seluruh dokumen dan rute divalidasi dengan sukses.

---

## Format Laporan Verifikasi

```markdown
### 📊 Bukti Verifikasi Quality Gates

| Gerbang Kualitas | Perintah | Hasil | Status |
| :--- | :--- | :--- | :--- |
| **Typecheck & Linter** | `npm run check` | 0 errors, 0 warnings | ✅ PASS |
| **Production Build** | `npm run build` | 30 pages built | ✅ PASS |
| **Unit Tests** | `npm test` | 109/109 tests passed | ✅ PASS |
| **Content Validator** | `npm run validate` | 0 issues (26 docs) | ✅ PASS |
```
