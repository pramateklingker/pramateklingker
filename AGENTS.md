# AGENTS.md — Pramatek Astro

## 1. Tujuan dan cakupan

Dokumen ini adalah instruksi kerja untuk agen AI dan kontributor yang menganalisis, merancang, mendokumentasikan, atau mengembangkan situs Pramatek berbasis Astro.

Standar normatif utama berasal dari repository **PRD Situs Astro**:

- Repository acuan: https://github.com/skyforgged/prd-situs-astro
- Branch acuan: `main`
- Akses agen ke repository acuan: **baca-saja**. Jangan membuat, mengubah, menghapus, atau melakukan commit apa pun di repository tersebut.
- Repository proyek ini: `pramateklingker/pramateklingker`
- Branch kerja: ikuti branch yang secara eksplisit ditetapkan pengguna. Default pekerjaan proyek saat ini adalah `main`.

Instruksi ini melengkapi PRD, bukan menggantikannya. Jika ada pertentangan, ikuti hierarki pada bagian 3 dan laporkan konflik sebelum mengambil keputusan.

## 2. Wajib dibaca sebelum pekerjaan yang relevan

Baca dokumen dari repository PRD pada branch `main` sesuai kebutuhan pekerjaan:

1. [README PRD](https://github.com/skyforgged/prd-situs-astro/blob/main/README.md) — peta standar dan struktur repository.
2. [AGENTS PRD](https://github.com/skyforgged/prd-situs-astro/blob/main/AGENTS.md) — instruksi agen standar.
3. [Website Constitution](https://github.com/skyforgged/prd-situs-astro/blob/main/constitution/WEBSITE-CONSTITUTION.md) — aturan universal tertinggi.
4. [Content Contract](https://github.com/skyforgged/prd-situs-astro/blob/main/content-contract/CONTENT-CONTRACT.md) dan [Frontmatter Templates](https://github.com/skyforgged/prd-situs-astro/blob/main/content-contract/FRONTMATTER-TEMPLATES.md) — kontrak konten dan field.
5. [Content & Information Architecture](https://github.com/skyforgged/prd-situs-astro/blob/main/architecture/CONTENT-AND-INFORMATION-ARCHITECTURE.md) — sitemap, route, navigasi, internal linking, listing, dan konversi.
6. [Technical Architecture](https://github.com/skyforgged/prd-situs-astro/blob/main/architecture/TECHNICAL-ARCHITECTURE.md) — penerapan teknis Astro.
7. [Quality Gates](https://github.com/skyforgged/prd-situs-astro/blob/main/quality/QUALITY-GATES.md) — kriteria verifikasi dan penerimaan.
8. [Content Quality Standard](https://github.com/skyforgged/prd-situs-astro/blob/main/quality/CONTENT-QUALITY-STANDARD.md) — standar editorial.
9. [Capability Boundaries](https://github.com/skyforgged/prd-situs-astro/blob/main/quality/CAPABILITY-BOUNDARIES.md) — batas kemampuan validator dan bukti yang diperlukan.
10. [Requirements Traceability Matrix](https://github.com/skyforgged/prd-situs-astro/blob/main/docs/REQUIREMENTS-TRACEABILITY-MATRIX.md) — keterlacakan requirement, standar, verifikasi, dan acceptance criteria.
11. [Project Initialization Workflow](https://github.com/skyforgged/prd-situs-astro/blob/main/projects/_template/PROJECT-INITIALIZATION-WORKFLOW.md) — phase dan gate proyek.

Jangan menganggap daftar ini sebagai kewajiban membaca ulang seluruh dokumen pada setiap perubahan kecil. Pilih dokumen yang relevan, tetapi Constitution, AGENTS PRD, dan batas kemampuan wajib diperiksa ketika pekerjaan menyentuh aturan atau klaim kesesuaian standar.

## 3. Hierarki sumber kebenaran

Gunakan urutan berikut:

1. Website Constitution pada PRD Situs Astro.
2. Standar PRD yang relevan: Content Contract, Content & Information Architecture, Technical Architecture, Quality Gates, dan Content Quality Standard.
3. PRD dan keputusan khusus proyek Pramatek yang telah disetujui.
4. Dokumen riset, inventaris situs, evidence log, dan keputusan proyek di repository ini.
5. Implementasi kode.

Aturan tingkat bawah boleh memperinci aturan tingkat atas, tetapi tidak boleh diam-diam meniadakan atau melemahkannya. Jika ditemukan konflik, catat sumber, dampak, dan opsi penyelesaian; minta keputusan pemilik proyek untuk konflik material.

Bedakan dengan tegas:
- **Standar universal**: aturan PRD yang berlaku lintas proyek.
- **Keputusan proyek**: pilihan yang dibuat khusus untuk situs Pramatek.
- **Temuan riset**: fakta atau observasi yang memiliki sumber/bukti.
- **Asumsi**: hal yang belum terverifikasi.
- **Rekomendasi**: usulan yang belum menjadi keputusan.

## 4. Status dan batas fase proyek

Pekerjaan proyek dilakukan bertahap dan mengikuti dokumen kontrol serta status artefak yang sudah ada. Sebelum melanjutkan:

1. Periksa branch aktif, commit terakhir, struktur repository, dan dokumen kontrol/tahapan.
2. Baca artefak yang relevan agar tidak mengulang pembahasan atau membuat dokumen duplikat.
3. Identifikasi fase yang sedang berjalan, keluaran yang sudah disetujui, blocker, dan langkah berikutnya.
4. Kerjakan hanya ruang lingkup fase aktif atau instruksi eksplisit pengguna.

Riset dan inventarisasi situs Pramatek adalah dasar keputusan proyek. Jangan mengulang fase riset yang telah ditutup kecuali ada bukti baru, perubahan arahan, atau temuan yang membatalkan keputusan. Jika harus kembali ke fase sebelumnya, jelaskan pemicu dan artefak yang terdampak.

**Batas transisi ke implementasi Astro:**
- Jangan mulai implementasi produksi hanya karena riset situs selesai.
- Pastikan kebutuhan, intent, model konten, IA/route, spesifikasi editorial, arsitektur teknis, PRD/acceptance criteria, dan Implementation Readiness Review telah diselesaikan sesuai workflow PRD.
- Tahap teknis Astro harus mengikuti Technical Architecture PRD serta keputusan proyek yang disetujui.
- Jika pengguna secara eksplisit meminta prototipe sebelum readiness, batasi sebagai eksperimen, tandai keputusan yang belum final, dan jangan menyebutnya implementasi siap produksi.

## 5. Aturan khusus repository dan Git

- Kerjakan di repository `pramateklingker/pramateklingker`, bukan repository PRD.
- Repository PRD `skyforgged/prd-situs-astro` hanya untuk dibaca. Jangan pernah menulis ke sana.
- Ikuti branch yang diminta pengguna. Jangan membuat atau berpindah branch tanpa instruksi eksplisit.
- Untuk alur proyek saat ini, gunakan branch `main` kecuali pengguna mengubah instruksi.
- Simpan dokumentasi proyek di `docs/` dengan nama dan struktur yang konsisten dengan artefak yang sudah ada.
- Sebelum membuat file, periksa apakah file atau artefak sejenis sudah tersedia. Perbarui artefak yang tepat daripada membuat duplikat.
- Buat commit bertahap dengan pesan yang menjelaskan satu kelompok perubahan secara jelas.
- Jangan memasukkan perubahan yang tidak diminta, menghapus riwayat, melakukan force-push, atau mengubah file di luar ruang lingkup.
- Setelah commit, laporkan branch, path, ringkasan perubahan, dan SHA commit yang benar-benar dikembalikan GitHub.

## 6. Aturan analisis dan dokumentasi

- Gunakan Bahasa Indonesia yang jelas; pertahankan istilah teknis Inggris bila lebih presisi.
- Jangan mengarang fakta perusahaan, layanan, produk, lokasi, cakupan layanan, sertifikasi, pengalaman, testimoni, angka, klaim teknis, atau klaim kepatuhan.
- Utamakan sumber primer dan bukti yang dapat ditelusuri. Catat URL/sumber, tanggal akses bila relevan, konteks, dan keterbatasan.
- Pisahkan observasi dari interpretasi dan rekomendasi.
- Untuk informasi yang belum diketahui, tulis status belum diketahui/ perlu verifikasi; jangan mengisi dengan tebakan.
- Hindari pengulangan. Sebelum menjawab atau menulis, periksa hasil dan keputusan sebelumnya.
- Setiap keputusan material harus memiliki alasan, konsekuensi, status persetujuan, serta tautan ke bukti/artefak terkait.
- Jangan menandai fase, checklist, atau acceptance criteria selesai hanya karena dokumennya telah dibuat.

## 7. Prinsip desain konten dan arsitektur dari PRD

Saat pekerjaan memasuki pemodelan konten dan implementasi, patuhi prinsip berikut dan baca kontrak normatif lengkapnya:

- Konten substantif adalah data dan sumber kebenarannya berada pada dokumen Markdown dengan frontmatter sesuai jenis konten.
- Jangan menggandakan konten halaman dalam komponen, layout, konfigurasi UI, atau sumber data kedua.
- Pisahkan tanggung jawab konten, komponen presentasi, layout, routing, konfigurasi, dan validasi.
- Jangan membuat collection, jenis halaman, block, atau fitur hanya karena tersedia di template; harus ada kebutuhan proyek yang terbukti.
- Setiap dokumen konten memiliki ID numerik positif yang unik secara global lintas collection. ID block unik di dalam dokumen pemiliknya.
- Relasi enam collection inti menggunakan foreign key numerik. Relasi collection ekstensi mengikuti aturan extension registry PRD; satu relasi hanya memiliki satu sumber kebenaran.
- Schema.org harus sesuai dengan entitas dan konten yang benar-benar terlihat. Schema pada block bersifat opsional dan hanya digunakan jika relevan.
- Validasi harus mencakup kontrak konten, ID, slug, relasi, block/props, schema, tautan, aset, route/manifest, dan build produksi sesuai cakupan proyek.
- Build berhasil bukan satu-satunya bukti kualitas atau kelulusan quality gate.

Jangan menetapkan detail teknis yang belum diputuskan—seperti versi Astro, adapter, hosting, package manager, dependency, strategi routing, atau pipeline media—sebagai fakta. Dokumentasikan trade-off dan minta persetujuan bila keputusan tersebut material.

## 8. Pengujian, verifikasi, dan klaim status

- Sebelum mengklaim pemeriksaan lulus, jalankan perintah atau prosedur yang relevan dan periksa hasilnya.
- Bedakan pemeriksaan otomatis, pemeriksaan manual, review ahli, dan persetujuan pemilik proyek.
- Jangan menyamakan kontrak tertulis dengan validator yang benar-benar berjalan.
- Jangan mengklaim deployment, aksesibilitas, performa, SEO, keamanan, atau kompatibilitas telah terverifikasi tanpa bukti yang sesuai.
- Untuk setiap quality gate, catat status, bukti, batas pemeriksaan, dan blocker.
- Periksa [Capability Boundaries](https://github.com/skyforgged/prd-situs-astro/blob/main/quality/CAPABILITY-BOUNDARIES.md) sebelum menyatakan suatu gate didukung validator.

## 9. Perubahan standar dan keputusan

- Jangan mengubah repository PRD dari pekerjaan di repository ini.
- Jika kebutuhan Pramatek memerlukan pengecualian atau perubahan terhadap standar PRD, dokumentasikan sebagai keputusan proyek dan minta persetujuan; jangan mengubah standar universal secara implisit.
- Perubahan pada keputusan yang telah disetujui harus menyebutkan alasan, dampak ke dokumen/route/data/konten/implementasi, dan kebutuhan persetujuan ulang.
- Gunakan ADR untuk keputusan teknis atau arsitektural yang material setelah fase teknis dimulai.

## 10. Format laporan penyelesaian pekerjaan

Setiap penyerahan pekerjaan yang bermakna harus merangkum:

| Elemen | Isi |
|---|---|
| Fase/ruang lingkup | Tahap yang dikerjakan |
| Status | Not started / In progress / Blocked / Ready for review / Approved / Rework required / Not applicable |
| Artefak | Path file yang dibuat/diubah |
| Keputusan | Keputusan dan status persetujuannya |
| Bukti | Sumber dan hasil verifikasi |
| Blocker | Pertanyaan atau dependensi yang belum selesai |
| Pemeriksaan | Perintah/prosedur yang benar-benar dijalankan |
| Git | Branch dan commit SHA jika ada perubahan |
| Berikutnya | Satu langkah lanjutan yang sesuai urutan fase |

Jangan menyatakan pekerjaan Approved atau Ready hanya berdasarkan penilaian agen. Persetujuan pemilik proyek harus dinyatakan secara eksplisit.


## 11. Skill spesialisasi warna

Untuk pekerjaan yang menyentuh pemilihan, evaluasi, konversi, penamaan, ramp, gradient, token, atau aksesibilitas warna, gunakan skill proyek `.agents/skills/color-expert/SKILL.md` dan referensi relevan di `.agents/skills/color-expert/references/`.

- Ikuti kebijakan proyek pada [docs/design/COLOR-EXPERT-INTEGRATION.md](docs/design/COLOR-EXPERT-INTEGRATION.md).
- Dokumen [docs/design/COLOR-SYSTEM.md](docs/design/COLOR-SYSTEM.md) tetap menjadi sumber kebenaran palet dan keputusan warna Pramatek.
- Skill adalah referensi pengetahuan, bukan otoritas untuk mengganti keputusan pemilik proyek atau standar normatif PRD.
- Bedakan temuan terukur, heuristik, opini sumber, dan rekomendasi; verifikasi klaim aksesibilitas dengan pengukuran aktual.
- Jangan menyalin materi referensi pihak ketiga tanpa memeriksa atribusi dan lisensi sumbernya.
