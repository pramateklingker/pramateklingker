# Kontrol Tahap 5/5 — Spesifikasi, Validasi, dan Serah Terima

> Status: **Berjalan**
> Tanggal mulai: 2026-12-03
> Acuan tahap utama: `docs/00-rencana-tahapan-riset.md`
> Standar normatif: [PRD Situs Astro](https://github.com/skyforgged/prd-situs-astro), branch `main` (baca-saja)

## Tujuan

Mengubah hasil riset Tahap 1/5–4/5 menjadi paket spesifikasi proyek yang dapat ditelusuri dan diuji. Dokumen ini mengatur urutan kerja lokal Tahap 5/5; tidak menggantikan Project Initialization Workflow atau standar normatif PRD.

## Aturan eksekusi

- Setiap sub-tahap menghasilkan artefak baru atau keputusan yang benar-benar maju.
- Tidak mengulang audit Tahap 1/5–4/5. Gunakan dokumen yang ada sebagai evidence.
- Jika data lama bertentangan, catat konflik dan dampaknya; jangan membuka ulang riset tanpa alasan material.
- Pisahkan fakta, rekomendasi, asumsi, keputusan final, dan pertanyaan pemilik.
- Jangan mengarang fakta perusahaan, kemampuan, legalitas, angka, kebijakan, atau pilihan teknis.
- Jangan membuat source code atau memulai implementasi produksi sebelum Implementation Readiness Review disetujui.
- Repository PRD hanya dibaca. Semua artefak proyek ditulis ke repository ini, branch `main`.

## Urutan sub-tahap Tahap 5/5

| Sub-tahap | Keluaran utama | Gate selesai |
|---|---|---|
| **5.1/5 — Project discovery & brief** | `docs/architecture/PROJECT-BRIEF.md`; register keputusan/pertanyaan awal | Tujuan dan batas proyek dirumuskan; fakta dibedakan dari asumsi; pertanyaan kritis diberi pemilik/aksi; status brief siap review |
| **5.2/5 — Intent, model konten & IA** | `INFORMATION-ARCHITECTURE.md`, `CONTENT-MODEL.md`, route manifest, relasi | Intent, collection, sumber kebenaran, route, navigasi, bilingual, dan relasi terdefinisi tanpa entitas spekulatif |
| **5.3/5 — Editorial & technical architecture** | `CONTENT-GOVERNANCE.md`, spesifikasi editorial, `TECHNICAL-ARCHITECTURE.md`, ADR yang diperlukan | Kontrak editorial dan rancangan Astro memenuhi PRD; keputusan teknis berisiko diberi status/approver |
| **5.4/5 — PRD, acceptance & traceability** | PRD proyek, requirement traceability matrix, acceptance criteria, backlog prioritas | Setiap requirement punya ID, sumber, prioritas, acceptance criteria, dan hubungan ke artefak/gate |
| **5.5/5 — Final validation & handover** | Laporan validasi, Implementation Readiness Review, paket serah terima | Konflik ditutup/diterima, blocker tercatat, review readiness dilakukan; status Ready hanya dengan persetujuan pemilik |

## Status rinci

### 5.1/5 — Project discovery & brief
- [x] Baseline riset dan instruksi proyek dibaca.
- [x] Template proyek PRD dan Project Initialization Workflow diperiksa.
- [x] Draft Project Brief disusun dari bukti yang telah tersedia.
- [ ] Konfirmasi tujuan bisnis, indikator keberhasilan, stakeholder, dan approver.
- [ ] Review/persetujuan pemilik.

Status: **In progress — draft tersedia, menunggu konfirmasi pemilik pada keputusan bisnis yang tidak dapat disimpulkan dari situs publik.**

### 5.2/5 — Intent, model konten & IA
- [x] Intent map dan keputusan gabung/pisah disusun.
- [x] Route manifest 22 path ID–EN ditulis berdasarkan URL yang telah ditemukan.
- [x] Navigasi, footer, breadcrumb, internal linking, indexability awal, dan kebijakan redirect dicatat.
- [x] Collection inti, sumber kebenaran, matriks relasi, serta kandidat extension ditetapkan.
- [x] Registry ID global disiapkan tanpa mengarang/mengalokasikan ID sebelum authoring.
- [ ] Persetujuan owner atas menu, pasangan bahasa, canonical host, trailing slash, dan fallback.

Status: **Selesai sebagai draft arsitektur; keputusan owner dan alokasi ID tetap menjadi gate authoring/validasi.**

### 5.3/5 — Editorial & technical architecture
**Berjalan berikutnya.** Keluaran: content governance, kontrak editorial/field extension, arsitektur teknis Astro dan daftar ADR.

### 5.4/5 — PRD, acceptance & traceability
Belum dimulai.

### 5.5/5 — Final validation & handover
Belum dimulai.

## Blocker/keputusan kritis yang diketahui sejak awal

1. Tujuan bisnis dan indikator keberhasilan belum diberikan secara eksplisit.
2. Domain kanonis (www/non-www), DNS, hosting, runtime, dan deployment target belum ditetapkan.
3. Alur backend form, penerima, privasi, retensi, dan anti-spam belum diketahui.
4. Validitas terkini dan izin publikasi dokumen/marka sertifikasi harus disahkan pemilik.
5. Redaksi profil ID yang memiliki anomali perlu keputusan editorial pemilik.
6. Klaim teknis layanan, parameter/metode, deliverable, dan rujukan regulasi memerlukan validasi internal/ahli sebelum publikasi.
7. Kebijakan cakupan bilingual dan fallback halaman yang tidak memiliki pasangan perlu disetujui.
8. Akses CMS lama/export aset, akses hosting/DNS, dan pihak yang memberi persetujuan akhir belum diketahui.

## Riwayat progres

- 2026-12-03: Tahap 5/5 dibuka setelah Tahap 4/5 ditutup. 5.1/5 dimulai; baseline dan template PRD diperiksa.
- 2026-12-03: Draft Project Brief dibuat sebagai keluaran awal 5.1/5. Belum ada persetujuan pemilik; tidak ada implementasi kode.
\n- 2026-12-03: Sub-tahap 5.2/5 menghasilkan intent map, 22-route manifest ID–EN, navigasi/internal linking, model empat collection inti, matriks relasi, dan registry ID kosong. Draft lengkap; persetujuan owner serta alokasi ID belum dilakukan. Berikutnya 5.3/5.\n\n- 2026-12-03: Sub-tahap 5.3/5 menghasilkan draft Content Governance, Technical Architecture Astro, serta ADR-001 untuk konflik target parent menu. Rancangan mengikuti PRD; keputusan hosting, runtime, form, host, extension fields, dan approval tetap pending. Berikutnya 5.4/5.\n\n- 2026-12-03: Sub-tahap 5.4/5 menghasilkan draft PRD proyek dan Requirement Traceability Matrix dengan acceptance criteria serta gap verifikasi. Sub-tahap 5.5/5 dimulai; Implementation Readiness Review menghasilkan status NOT READY dan daftar blocker P0. Paket serah terima terdokumentasi; approval pemilik belum ada.\n