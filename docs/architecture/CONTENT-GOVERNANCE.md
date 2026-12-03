# Content Governance — Pramatek

> Status: **Draft — menunggu penetapan pemilik**
> Versi: 0.1
> Tahap: 5.3/5
> Acuan: PRD Content Quality Standard 1.1, Content Contract 1.6, Project Initialization Workflow

## 1. Tujuan

Menetapkan siapa yang berwenang membuat, memeriksa, menyetujui, menerbitkan, dan memperbarui konten situs. Dokumen ini tidak menganggap peran atau nama PIC sudah tersedia; semua penanggung jawab di bawah adalah peran yang harus ditetapkan pemilik proyek.

## 2. Peran dan kewenangan yang dibutuhkan

| Peran | Tanggung jawab | Status penetapan |
|---|---|---|
| Pemilik proyek / final approver | Menetapkan tujuan, prioritas, scope, keputusan lintas fungsi, dan persetujuan rilis | Belum ditetapkan |
| Content owner / marketing | Mengelola brief, copy homepage, profil, CTA, menu, dan kalender review | Belum ditetapkan |
| Service owner — lingkungan | Memvalidasi layanan konsultasi/perizinan, laboratorium, pemantauan air limbah, Greenship, RoHS & SoC | PIC per layanan belum ditetapkan |
| Service owner — K3/biomonitoring | Memvalidasi riksa uji lingkungan kerja, biomonitoring, parameter, metode, batas layanan dan keluaran | PIC belum ditetapkan |
| Quality/legal owner | Memeriksa dokumen sertifikasi, registrasi, status, ruang lingkup, hak reproduksi, dan klaim kepatuhan | Belum ditetapkan |
| Bilingual editor / approver | Memastikan terjemahan EN setara secara substansi dan terminologi | Belum ditetapkan |
| Technical owner | Menyetujui domain, hosting, integrasi, keamanan, deployment, dan rollback | Belum ditetapkan |
| Publisher / maintainer | Memasukkan perubahan, menjalankan validator, mencatat rilis dan rollback | Belum ditetapkan |

Satu orang boleh memegang lebih dari satu peran bila disetujui, tetapi pemisahan review ahli untuk klaim teknis/legal tetap harus dipertahankan.

## 3. Klasifikasi konten dan reviewer

| Jenis konten | Pembuat/drafter | Reviewer wajib | Approver publikasi | Risiko |
|---|---|---|---|---|
| Homepage, brand, CTA, menu | Content owner | Pemilik brand/marketing | Pemilik proyek | Sedang |
| Profil, visi-misi, nilai, komitmen | Content owner/HR | Pemilik perusahaan/HR/legal sesuai isi | Pemilik proyek | Sedang–tinggi |
| Detail layanan lingkungan | Editor bersama service owner | Ahli/penanggung jawab layanan | Service owner + pemilik proyek | Tinggi |
| Detail layanan K3 dan biomonitoring | Editor bersama service owner | Ahli K3/kimia/medis kerja sesuai klaim | Service owner + pemilik proyek | Tinggi |
| Sertifikat, registrasi, akreditasi | Quality/legal owner | Penanggung jawab mutu dan/atau badan penerbit bila perlu | Pemilik dokumen + pemilik proyek | Sangat tinggi |
| Kontak, alamat, peta, form | Content owner/operasional | Pemilik operasional/IT/privacy | Pemilik proyek | Tinggi |
| Terjemahan Inggris | Bilingual editor | Service owner untuk istilah teknis + editor bahasa | Approver konten | Sesuai substansi sumber |

AI boleh membantu menyusun draft, normalisasi, dan pemeriksaan konsistensi. AI bukan approver dan tidak dapat mengesahkan klaim.

## 4. Workflow perubahan konten

1. **Request:** catat halaman/field terdampak, alasan, requester, dan tanggal.
2. **Evidence:** lampirkan sumber primer, dokumen, atau instruksi pemilik yang mendukung perubahan.
3. **Draft:** ubah sumber Markdown yang menjadi satu-satunya sumber kebenaran.
4. **Technical review:** jalankan schema, ID, FK, route, asset, link, dan schema validation yang relevan.
5. **Subject review:** service owner/quality/legal/operasional memeriksa substansi sesuai jenis konten.
6. **Language review:** perbarui pasangan EN dan verifikasi terminologi bila konten ID berubah.
7. **Approval:** catat nama approver, tanggal, versi/commit, cakupan persetujuan, dan blocker.
8. **Release:** build, deploy, smoke test route/CTA/download/form sesuai perubahan.
9. **Record:** catat commit, ringkasan, bukti, dan jadwal review berikutnya.

Tidak boleh menerbitkan konten berstatus draft, review, rejected, atau menunggu bukti.

## 5. Siklus review berbasis risiko

Frekuensi berikut adalah usulan kebijakan awal, bukan kewajiban regulasi. Pemilik harus menyetujui atau mengubahnya.

| Konten | Pemicu review | Frekuensi usulan | Tindakan bila kedaluwarsa/tidak valid |
|---|---|---|---|
| Sertifikasi/registrasi | Dokumen baru, amendemen, masa berlaku, pembekuan/pencabutan, perubahan ruang lingkup | Pemeriksaan minimal setiap 3 bulan dan setiap ada perubahan | Sembunyikan klaim/status yang belum diverifikasi; tautan file tidak otomatis berarti aktif |
| Klaim layanan/metode/regulasi | Perubahan metode, standar, regulasi, alat, personel, kompetensi atau ruang lingkup | Minimal 6 bulan dan setiap perubahan | Tandai unpublished sampai service owner menyetujui |
| Kontak dan kanal inquiry | Perubahan alamat, nomor, email, penerima form, peta | Setiap perubahan dan uji kanal triwulanan | Nonaktifkan target yang tidak lagi sah |
| Profil/brand/komitmen | Perubahan organisasi, kebijakan, identitas | Tahunan dan saat ada perubahan | Tahan publikasi redaksi yang belum disahkan |
| Terjemahan EN | Setiap perubahan konten sumber | Bersamaan dengan update sumber | Jangan menampilkan pasangan sebagai setara jika belum direview |
| Homepage/menu/CTA | Perubahan prioritas atau tujuan konversi | Setiap perubahan dan review triwulanan | Hapus CTA yang targetnya tidak valid |

## 6. Aturan editorial wajib

- Tidak ada target jumlah kata universal. Panjang mengikuti intent dan risiko keputusan pembaca.
- Klaim teknis, keselamatan, kesehatan kerja, regulasi, legalitas, akreditasi, sertifikasi, metode, parameter, deliverable, pengalaman, dan hasil wajib memiliki bukti dan reviewer kompeten.
- Bedakan kemampuan yang benar-benar ditawarkan, informasi yang hanya dijelaskan, dan hal yang masih menunggu konfirmasi.
- Jangan menambahkan lokasi/cabang, coverage nasional, testimoni, studi kasus, angka, harga, durasi, garansi, atau klaim hasil tanpa bukti.
- Hindari copy yang hanya mengulang keyword atau kompetitor; nilai tambah harus berasal dari kompetensi dan bukti Pramatek.
- Perubahan bahasa Inggris harus mempertahankan makna teknis dan tidak memperluas klaim.
- Semua gambar informatif memiliki alt deskriptif; hak penggunaan aset dan kredit diperiksa.
- Dokumen sertifikasi tidak diberi label “berlaku” hanya berdasarkan tanggal atau ketersediaan file.

## 7. Status konten yang disarankan

| Status | Makna | Boleh tayang? |
|---|---|---|
| Draft | Sedang disusun | Tidak |
| Evidence review | Menunggu verifikasi sumber/fakta | Tidak |
| Subject review | Menunggu pemeriksaan ahli/pemilik domain | Tidak |
| Language review | Menunggu pemeriksaan bahasa/terminologi | Tidak |
| Approved | Semua reviewer wajib menyetujui | Ya, setelah quality gates teknis lulus |
| Superseded | Diganti versi baru | Tidak |
| Withdrawn | Dicabut/tidak lagi berlaku | Tidak |

Field status dan tanggal review final harus ditetapkan dalam Content Contract proyek. Jangan menambahkan field frontmatter bebas sebelum schema diperbarui.

## 8. Register isu konten yang sudah diketahui

| ID | Isu | Area | Perlakuan |
|---|---|---|---|
| GOV-01 | Redaksi Ketidakberpihakan/Tata Kelola profil ID tampak tidak konsisten | Profil | Tahan redaksi final sampai pemilik menyetujui |
| GOV-02 | Dokumen PJK3 berbeda antara halaman Sertifikasi ID dan EN | Sertifikasi | Jangan menyamakan daftar sebelum pemilik menetapkan dokumen final |
| GOV-03 | Nama file ISO 9001 menyebut KAN/UKAS sementara isi PDF menunjukkan Bureau Veritas | Sertifikasi | Label penerbit menunggu validasi pemilik |
| GOV-04 | Registrasi KLH mengandung anomali nama pada hasil ekstraksi | Sertifikasi | Konfirmasi ke pemilik/penerbit; jangan menyalin klaim yang dipersoalkan |
| GOV-05 | Typo/terminologi pada daftar parameter dan layanan | Layanan | Koreksi hanya setelah service owner/editor menyetujui |
| GOV-06 | Klaim metode, parameter, deliverable, kompetensi dan regulasi belum sepenuhnya diverifikasi | Layanan | Review ahli sebelum publikasi |
| GOV-07 | Penerima form, privasi, retensi, anti-spam belum diketahui | Kontak | Belum boleh mengaktifkan form produksi |
| GOV-08 | Hak penggunaan gambar/logo/sertifikat belum dipastikan | Aset | Gunakan hanya aset yang diserahkan/disetujui pemilik |

## 9. Approval register

| Artefak/kelompok | Reviewer | Approver | Status |
|---|---|---|---|
| Project Brief | Pemilik bisnis | Pemilik proyek | Menunggu |
| IA dan route | Marketing/SEO/teknis | Pemilik proyek | Menunggu |
| Konten layanan | Service owner/ahli | Pemilik proyek | Menunggu |
| Sertifikasi | Quality/legal | Pemilik dokumen + pemilik proyek | Menunggu |
| Bahasa Inggris | Bilingual editor + ahli layanan | Approver konten | Menunggu |
| Form/kontak/privacy | Operasional/IT | Pemilik proyek | Menunggu |

Status: **Draft governance; tidak ada PIC atau approval yang diasumsikan.**
