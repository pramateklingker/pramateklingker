# ADR-001 — Target Menu Parent “Layanan Kami”

> Status: **Proposed — belum disetujui**
> Tanggal: 2026-12-03
> Tahap: 5.3/5

## Konteks

Menu publik menampilkan label “Layanan Kami” dengan tujuh item layanan di bawahnya. Route indeks `/services` dan `/en/services` belum terkonfirmasi. Content Contract PRD mengharuskan setiap item menu memiliki tepat satu target: `pageId` atau URL absolut; parent menu yang memiliki children tetap harus memenuhi aturan target item.

## Opsi

1. **Parent mengarah ke homepage** melalui `pageId`, dengan tujuh layanan sebagai children. Ini menjaga satu target internal yang valid, tetapi label “Layanan Kami” akan membuka homepage, bukan indeks layanan.
2. **Parent mengarah ke anchor section layanan homepage** melalui URL absolut, bila kontrak menu dan validator mengizinkan URL internal absolut serta ID anchor tersedia. Host canonical belum diputuskan sehingga URL tidak dapat difinalkan sekarang.
3. **Menyediakan halaman indeks layanan**. Ini menambah route baru yang belum ditemukan pada situs sumber dan perlu keputusan scope/SEO serta konten bernilai mandiri.

## Rekomendasi

Jangan membuat route `/services` hanya untuk memenuhi struktur menu. Opsi 1 adalah fallback paling aman terhadap kontrak menu saat ini, tetapi perlu persetujuan UX karena perilaku klik parent belum diverifikasi. Opsi 2 dapat dipilih setelah host canonical dan dukungan URL internal dalam menu divalidasi. Opsi 3 hanya jika pemilik secara eksplisit menyetujui halaman indeks dengan konten yang memiliki nilai mandiri.

## Konsekuensi

- Pilihan parent memengaruhi data menu, keyboard/mobile behavior, dan test navigasi.
- Tidak boleh memakai `javascript:void(0)` atau target palsu.
- Children tetap menggunakan pageId numerik ke tujuh dokumen service sesuai locale.
- Keputusan final harus dicatat sebelum menu Markdown ditulis.

## Keputusan

Belum ada. Menunggu pemilik proyek/approver UX.
