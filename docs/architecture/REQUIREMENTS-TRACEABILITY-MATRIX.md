# Requirements Traceability Matrix — Pramatek Astro

> Status: **Draft — untuk validasi 5.4/5**
> Versi: 0.1
> Relasi standar: PRD Situs Astro Requirements Traceability Matrix 1.0

| ID | Requirement proyek | Sumber/bukti | Artefak | Verifikasi | Acceptance |
|---|---|---|---|---|---|
| PAA-01 | 22 route baseline ID–EN dipetakan eksplisit dan tidak collision | docs/01, docs/05, docs/11 | INFORMATION-ARCHITECTURE §3 | Route validator + route smoke test | Semua route yang disetujui tersedia; slug pasangan sesuai manifest |
| PAA-02 | Tidak membuat indeks layanan tanpa kebutuhan dan persetujuan | docs/01 (CTA self-link) | INFORMATION-ARCHITECTURE §2–3 | IA review | Tidak ada route /services baru tanpa keputusan scope |
| PAA-03 | Tujuh layanan memiliki halaman detail terpisah | docs/02, docs/06, docs/26 | IA + CONTENT-MODEL | Content completeness + owner review | Tujuh halaman ID dan EN tersedia/approved |
| PAA-04 | Pasangan terjemahan menggunakan FK numerik eksplisit | docs/05, docs/11; Constitution §4–5 | CONTENT-MODEL §4–5 | Relation validator | Pair reciprocal, 1:1, same kind, different locale |
| PAA-05 | Konten halaman berasal dari Markdown dan schema per collection strict | Constitution §3; Content Contract §§3–8 | CONTENT-MODEL; TECHNICAL-ARCHITECTURE | Schema validator + source audit | Tidak ada hardcoded substantive page content; unknown fields fail |
| PAA-06 | ID dokumen unik global lintas collection; ID block lokal | Constitution §4 | CONTENT-ID-REGISTRY; TECHNICAL-ARCHITECTURE | Global ID validator | Duplikasi ID dokumen ditolak |
| PAA-07 | Menu punya tepat satu target, kedalaman max 3, dan target internal resolve | Content Contract §4; IA §4; ADR-001 | IA; ADR-001 | Menu schema + browser test | Tidak ada target kosong/ganda/tidak valid |
| PAA-08 | Footer/contact menggunakan satu sumber data yang disahkan | docs/02, docs/09; Constitution §3 | CONTENT-MODEL §3; ADR-006 | Data source audit | Tidak ada salinan alamat/telepon/email yang berbeda |
| PAA-09 | Sertifikasi hanya memuat dokumen final yang disetujui dan hak tayangnya jelas | docs/09, docs/10, docs/11 | CONTENT-GOVERNANCE; PRD §4.4 | Manual legal/quality approval | Semua dokumen punya file, label, metadata dan approval valid |
| PAA-10 | Klaim layanan/metode/parameter/regulasi ditinjau ahli | docs/06, docs/26; Content Quality Standard | CONTENT-GOVERNANCE | Manual subject review | Tidak ada klaim teknis tanpa evidence/approver |
| PAA-11 | Kontak dan form berfungsi aman dengan privasi, penerima, anti-spam, server validation | docs/02, docs/09; PRD | PRD §4.5; TECHNICAL-ARCHITECTURE §9 | E2E integration + privacy approval | Submit sukses/gagal teruji; penerima dan retensi disahkan |
| PAA-12 | Canonical, hreflang, sitemap, robots, redirects konsisten | docs/07, docs/11; IA | TECHNICAL-ARCHITECTURE §5,7 | Rendered HTML + sitemap/redirect tests | Hanya canonical active routes; alternates hanya pasangan approved |
| PAA-13 | SEO metadata per halaman unik dan sesuai konten | docs/07 | PRD §5; TECHNICAL-ARCHITECTURE §7 | Rendered metadata assertions | Tidak ada metadata kosong/duplikat yang tidak disengaja |
| PAA-14 | Aset memiliki hak pakai, file tersedia, alt dan kualitas sesuai konteks | docs/03, docs/04, docs/11 | CONTENT-GOVERNANCE §6; TECHNICAL-ARCHITECTURE §8,10 | Asset validator + manual visual review | Tidak ada broken asset; hak pakai/alt terverifikasi |
| PAA-15 | Responsive, accessibility, performance, security diuji pada hasil render | PRD §5; Technical Architecture PRD | TECHNICAL-ARCHITECTURE §10–11 | Browser, accessibility, performance/security tests | Tidak ada blocker critical; bukti pengujian disimpan |
| PAA-16 | Structured data valid dan tidak menambah klaim tak terlihat | docs/07; Constitution §6 | TECHNICAL-ARCHITECTURE §7 | Schema registry + JSON-LD tests | Graph valid, @id stabil, no duplicate/unsupported claims |
| PAA-17 | Hosting, form runtime, DNS, CI/CD, secrets, monitoring dan rollback ditetapkan | Project Brief Q-04/Q-06/Q-10/Q-11 | TECHNICAL-ARCHITECTURE §12 | Deployment plan + production smoke | Deployment dan rollback terdokumentasi |
| PAA-18 | Konten punya reviewer, approver, lifecycle, dan bukti persetujuan | CONTENT-GOVERNANCE | PRD §7 AC-05/12 | Manual approval register | Reviewer/approver tercatat untuk setiap kelompok konten |
| PAA-19 | Tidak ada artikel, kategori, halaman lokasi, atau fitur portal tanpa intent dan bukti | docs/01, docs/26; IA principles | INFORMATION-ARCHITECTURE §2; CONTENT-MODEL §2 | Scope review | Collection/route tambahan hanya dengan requirement baru |
| PAA-20 | Implementation Readiness Review disetujui sebelum coding produksi | PRD workflow; docs/27 | docs/27 §5.5 | Manual owner approval | Status Ready hanya setelah semua blocker/gate diterima |

## Keterlacakan ke standar PRD

| Standar PRD | Pemetaan proyek |
|---|---|
| PRD-001–006 | PAA-04–06 |
| PRD-007 | PAA-07 |
| PRD-008, PRD-015, PRD-017 | PAA-01, PAA-12, PAA-13 |
| PRD-009–014 | PAA-05, PAA-14, PAA-16; block/schema detail menunggu registry |
| PRD-016 | PAA-07, PAA-11, PAA-14 |
| PRD-018–020 | PAA-01–03, PAA-07, PAA-11 |
| PRD-021, PRD-024 | PAA-09, PAA-10, PAA-18 |
| PRD-022–023 | PAA-15, PAA-17 |
| PRD-019 | PAA-19 (halaman lokal tidak termasuk baseline) |

## Status gap

- Requirement sudah diturunkan ke artefak dan bukti; belum ada implementasi yang dapat diuji.
- Block registry resmi dan schema registry perlu diperiksa/ditetapkan sebelum frontmatter block final.
- Extension fields `locale`, `translation*Id`, contact dan certificate data perlu kontrak strict.
- ID numerik belum dialokasikan.
- Semua owner approval dan keputusan deployment masih pending.

Status: **Traceability draft lengkap; acceptance test teknis baru dapat dijalankan pada fase implementasi setelah readiness disetujui.**
