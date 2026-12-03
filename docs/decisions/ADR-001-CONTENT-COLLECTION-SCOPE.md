# ADR-001 — Scope Collection Konten Astro

> **Status:** Pending approval — belum menjadi keputusan implementasi  
> **Tanggal:** 4 Desember 2026  
> **Konteks:** Audit frontend dan rekonsiliasi standar PRD dengan Technical Architecture proyek

## Konteks

Terdapat ketidaksesuaian antara standar normatif PRD Situs Astro, rancangan arsitektur proyek, dan konfigurasi aplikasi saat ini.

1. PRD Situs Astro mendefinisikan enam jenis konten inti: `homepage`, `menu`, `page`, `article`, `service`, dan `category`. Content Contract dan validator referensi juga mencakup keenam jenis tersebut.
2. `docs/architecture/TECHNICAL-ARCHITECTURE.md` proyek menyebut collection baseline hanya `homepage`, `menu`, `page`, dan `service`, serta menyatakan artikel/kategori tidak digunakan.
3. Implementasi `src/content.config.ts` saat ini mendaftarkan keenam collection.
4. Repository memiliki file konten article dan category, sementara route manifest dan IA perlu ditinjau untuk memastikan apakah jenis halaman tersebut memang bagian dari cakupan yang disetujui.

## Masalah yang harus diselesaikan

Tidak boleh menyimpulkan bahwa semua enam collection wajib dipakai hanya karena PRD menyediakan kontraknya. Sebaliknya, tidak boleh menghapus collection article/category hanya berdasarkan satu kalimat pada dokumen arsitektur proyek tanpa meninjau IA, riset intent, konten, route, dan keputusan yang telah disetujui.

## Opsi

### Opsi A — Aktifkan enam collection

Dipilih jika IA dan kebutuhan pengguna proyek memang memerlukan artikel dan kategori sebagai jenis konten yang dipublikasikan.

Konsekuensi:
- Seluruh schema, validator, relasi, route, template, navigasi, SEO, dan listing untuk jenis tersebut harus ditetapkan.
- Konten harus memiliki tujuan mandiri dan bukan halaman tipis/duplikatif.
- Implementasi harus mengikuti Content Contract PRD dan extension rules bila ada kebutuhan ekstensi.

### Opsi B — Batasi aplikasi ke empat collection

Dipilih jika hasil IA dan keputusan proyek menyatakan artikel dan kategori tidak diperlukan.

Konsekuensi:
- Data article/category yang sudah ada harus ditangani melalui keputusan migrasi/arsip/penghapusan yang eksplisit, bukan dihapus diam-diam.
- Registrasi collection, test, validator, route manifest, dan dokumentasi harus diselaraskan.
- Ketiadaan jenis konten harus memiliki alasan yang dapat ditelusuri.

### Opsi C — Pertahankan sementara sambil menunda route publik

Hanya dapat dipakai sebagai keadaan transisi terbatas, dengan status jelas dan tanpa menyatakan kedua collection sebagai bagian dari website yang siap dipublikasikan.

Konsekuensi:
- Tentukan apakah collection hanya dipertahankan untuk draft atau sudah termasuk model konten aktif.
- Tambahkan guard agar konten yang belum disetujui tidak menghasilkan route publik.
- Tetapkan tenggat dan pemilik keputusan; jangan biarkan status transisi menjadi permanen.

## Rekomendasi

Jangan mengubah collection atau menghapus konten pada tahap audit. Rekonsiliasi dokumen IA proyek, hasil riset intent, Content Contract PRD, dan file konten yang ada; lalu minta persetujuan pemilik proyek atas opsi yang dipilih. Setelah disetujui, perbarui Technical Architecture, route manifest, schema, validator, test, dan roadmap secara konsisten.

## Bukti yang sudah diperiksa

- PRD `README.md`: menyebut enam jenis konten inti.
- PRD `architecture/TECHNICAL-ARCHITECTURE.md`: mewajibkan nama collection konsisten dengan Content Contract dan memisahkan konfigurasi proyek.
- PRD `content-contract/CONTENT-CONTRACT.md`: kontrak jenis konten inti.
- PRD `quality/CAPABILITY-BOUNDARIES.md`: validator referensi mencakup Homepage, Menu, Page, Article, Service, dan Category; batas validator tetap berlaku.
- Proyek `docs/architecture/TECHNICAL-ARCHITECTURE.md`: baseline proyek empat collection.
- Proyek `src/content.config.ts`: enam collection didaftarkan.
- Proyek `src/config/route-manifest.ts` dan dokumen IA: perlu ditinjau bersama untuk keputusan final.

## Yang belum diputuskan

- Apakah artikel merupakan kebutuhan editorial yang disetujui untuk situs ini.
- Apakah kategori mempunyai fungsi penemuan konten yang nyata.
- Apakah file article/category yang ada adalah data aktif, seed, atau eksperimen.
- Apakah route publik artikel/kategori termasuk scope IA final.

## Gate penutupan

- [ ] Pemilik proyek memilih opsi A, B, atau C.
- [ ] IA dan intent map mendukung keputusan tersebut.
- [ ] Technical Architecture dan route manifest diselaraskan.
- [ ] Konten yang terdampak memiliki rencana migrasi/publikasi yang disetujui.
- [ ] Schema, validator, test, dan dokumentasi implementasi konsisten.
