# Project Brief — Situs Pramatek berbasis Astro

> Status: **Draft — menunggu review pemilik**
> Versi: 0.1
> Pemilik dokumen: Pemilik proyek Pramatek (nama/PIC belum diberikan)
> Tanggal penyusunan: 2026-12-03
> Acuan: PRD Situs Astro, template proyek v0.3

## 1. Identitas proyek

| Field | Nilai |
|---|---|
| Nama situs/proyek | Versi baru situs publik PT Pramatek Andal Analitika |
| Repository | https://github.com/pramateklingker/pramateklingker |
| Domain kanonis | Belum ditetapkan (www/non-www perlu keputusan) |
| Situs referensi | https://pramatek.co.id/ dan https://pramatek.co.id/en |
| Organisasi/pemilik | PT Pramatek Andal Analitika (nama sebagaimana tercantum pada situs publik; konfirmasi badan hukum/pemilik proyek tetap diperlukan) |
| Status | Discovery / spesifikasi |
| Pengambil keputusan | Belum diketahui; perlu ditetapkan pemilik proyek dan approver konten/teknis |

## 2. Ringkasan organisasi dan penawaran

Situs publik memperkenalkan PT Pramatek Andal Analitika sebagai laboratorium uji dan konsultan di bidang lingkungan hidup serta K3 lingkungan kerja. Tujuh kelompok layanan teridentifikasi pada situs:

1. Konsultasi & Perizinan Lingkungan.
2. Laboratorium Lingkungan.
3. Pemantauan Kualitas Air Limbah.
4. Riksa Uji K3 Lingkungan Kerja.
5. Biomonitoring.
6. Greenship Building Assessment.
7. RoHS & SoC Test.

Situs juga menampilkan halaman profil, sertifikasi, kontak, serta versi Bahasa Indonesia dan Inggris. Ringkasan ini adalah deskripsi materi publik yang diamati, bukan pengesahan legalitas, status sertifikat, ruang lingkup akreditasi, atau kemampuan operasional terkini.

| Fakta/klaim yang terlihat | Bukti | Status verifikasi |
|---|---|---|
| Situs memiliki 11 kelompok halaman utama ID: beranda, profil, sertifikasi, kontak, dan tujuh layanan | `docs/01-peta-situs.md` | Terverifikasi sebagai inventaris halaman publik pada tanggal riset |
| Versi Inggris menggunakan prefix `/en`; slug pasangan tidak selalu terjemahan literal | `docs/01-peta-situs.md`, `docs/05-catatan-multilingual-dan-kepatuhan.md`, `docs/11-pemetaan-multilingual-dan-aset-layanan.md` | Terverifikasi untuk pasangan yang dipetakan; kelengkapan setiap pasangan perlu dipertahankan dalam route inventory |
| Situs menampilkan kontak berupa alamat, telepon, WhatsApp, email, dan formulir | `docs/02-inventaris-konten.md`, `docs/09-audit-halaman-sertifikasi-dan-kontak.md` | Terlihat pada situs; pemilik wajib mengonfirmasi sebelum dipublikasikan ulang |
| Situs menampilkan klaim akreditasi/registrasi/sertifikasi | `docs/02-inventaris-konten.md`, `docs/08-temuan-riset-lanjutan-konten-dan-sertifikasi.md`, `docs/10-inventaris-tautan-unduhan.md` | Belum disahkan untuk publikasi ulang; wajib validasi dokumen, ruang lingkup, masa berlaku, dan hak penggunaan |
| Halaman Riksa Uji belum menjelaskan secara eksplisit seluruh parameter-metode, alur, deliverable, dan CTA layanan menurut audit komparatif | `docs/26-sintesis-dan-penutupan-tahap-4.md` | Temuan penyajian halaman; bukan bukti kekurangan kemampuan operasional |

## 3. Tujuan situs

Tujuan berikut merupakan **tujuan rancangan awal** yang diturunkan dari konteks pembuatan versi baru situs; indikator dan target belum disetujui pemilik.

| ID | Tujuan awal | Indikator keberhasilan yang diusulkan | Cara ukur | Prioritas/status |
|---|---|---|---|---|
| G-01 | Menyajikan profil dan tujuh kelompok layanan secara akurat dan mudah dipahami | Seluruh halaman yang disetujui tersedia; konten melewati review pemilik/ahli | Checklist konten dan review editorial | P0 — usulan, perlu persetujuan |
| G-02 | Mempertahankan akses ke konten ID dan EN serta hubungan pasangan terjemahannya | Route bilingual yang disetujui berfungsi; language switcher tidak mengarah ke pasangan yang tidak ada | Route/link test dan review bilingual | P0 — usulan, perlu persetujuan |
| G-03 | Memudahkan calon pelanggan menghubungi perusahaan melalui kanal yang sah | Semua CTA mengarah ke kontak/aksi aktif dan tervalidasi | Uji tautan dan uji submit end-to-end setelah backend diputuskan | P1 — usulan, perlu persetujuan |
| G-04 | Menjaga kesinambungan URL dan visibilitas pencarian saat migrasi | URL lama dipertahankan atau memiliki redirect yang benar; metadata dan sitemap tervalidasi | Route/redirect test dan audit SEO hasil render | P1 — usulan, perlu persetujuan |
| G-05 | Memudahkan pemilik memperbarui konten, aset, dan dokumen yang berubah | Pemilik data dan prosedur review tiap jenis konten terdokumentasi | Review governance dan uji alur pembaruan | P2 — usulan, perlu persetujuan |

Target kuantitatif (misalnya jumlah inquiry, conversion rate, traffic, atau Core Web Vitals) **belum ditetapkan** karena tidak ada baseline analytics atau target bisnis yang tersedia dalam riset.

## 4. Pengguna dan tugas utama

Kelompok di bawah adalah hipotesis pengguna yang perlu dikonfirmasi melalui pemilik/pengetahuan bisnis. Tidak ada persona atau data perilaku pelanggan yang dikarang.

| Kelompok pengguna (hipotesis) | Kebutuhan/konteks | Tugas yang ingin diselesaikan | Hambatan yang tampak dari riset | Bukti |
|---|---|---|---|---|
| Perwakilan perusahaan/industri yang membutuhkan jasa lingkungan | Memahami layanan yang sesuai kebutuhan lingkungan perusahaannya | Membandingkan cakupan layanan dan menghubungi tim | Rincian proses, deliverable, dan CTA spesifik belum selalu jelas | Inventaris layanan `docs/02`; sintesis kompetitor `docs/26` |
| Pengelola K3/HR/operasional yang membutuhkan riksa uji lingkungan kerja | Memahami faktor/parameter, proses, keluaran, dan persyaratan | Memastikan ruang lingkup kebutuhan dan meminta konsultasi/penawaran | Parameter-metode dan alur aktual memerlukan validasi internal | `docs/06-audit-detail-halaman-layanan.md`, `docs/26` |
| Pengunjung yang ingin memeriksa kredibilitas perusahaan | Memahami profil, kompetensi, dan bukti pendukung | Memeriksa informasi perusahaan dan dokumen yang dipublikasikan | Status dokumen, masa berlaku, ruang lingkup, dan hak publikasi perlu konfirmasi | `docs/08`, `docs/09`, `docs/10` |
| Pengunjung berbahasa Inggris | Memahami profil/layanan dalam bahasa Inggris | Menemukan halaman EN yang sepadan dan menghubungi perusahaan | Kelengkapan pasangan dan kebijakan fallback belum disahkan | `docs/05`, `docs/11` |

## 5. Cakupan proyek

### Termasuk dalam rancangan awal

- Situs publik perusahaan dengan homepage, profil, sertifikasi, kontak, dan tujuh halaman layanan yang telah diinventarisasi.
- Dukungan Bahasa Indonesia dan Inggris berdasarkan pasangan halaman yang benar-benar tersedia dan disetujui.
- Navigasi global, footer, CTA, aset visual, dan dokumen unduhan yang telah disahkan.
- SEO teknis, metadata bilingual, canonical, hreflang, sitemap, robots, redirect, dan penanganan 404.
- Form kontak dan kanal kontak, setelah alur backend, privasi, dan penerima disepakati.
- Dokumentasi model konten, governance, arsitektur Astro, quality gates, dan serah terima.

### Tidak termasuk kecuali disetujui kemudian

- Penambahan layanan/halaman baru yang tidak ada dalam inventaris atau belum didukung bukti kebutuhan.
- Portal pelanggan, dashboard, akun pengguna, pembayaran, CRM, atau otomasi WhatsApp.
- Penulisan klaim teknis/regulasi baru tanpa review ahli.
- Penerbitan ulang sertifikat/marka yang belum disahkan pemilik.
- Migrasi CMS/backend atau integrasi pihak ketiga yang belum diketahui dan belum disetujui.
- Pembuatan konten massal untuk keyword/lokasi tanpa kebutuhan pengguna dan bukti cakupan nyata.

## 6. Konversi yang benar-benar tersedia

| Tindakan | Pengguna sasaran | Mekanisme yang terlihat | Pemilik proses | Status |
|---|---|---|---|---|
| Menghubungi perusahaan | Semua pengunjung | Telepon, WhatsApp, email | Belum ditetapkan | Terlihat di situs; detail harus dikonfirmasi |
| Mengirim pesan melalui formulir | Pengunjung yang ingin mengirim inquiry | Form nama, email, telepon, pesan | Penerima/backend belum diketahui | UI terlihat; backend dan keberhasilan submit belum diuji |
| Memeriksa dokumen sertifikasi | Pengunjung yang ingin memeriksa bukti | Tautan dokumen/marka pada halaman Sertifikasi/footer | Pemilik dokumen belum ditetapkan | Target file terinventarisasi; publikasi ulang menunggu pengesahan |

Tidak ada konversi transaksi, booking, login, pembayaran, atau portal pelanggan yang terkonfirmasi dari ruang lingkup riset.

## 7. Batasan dan dependensi

- **Bisnis:** tujuan prioritas, KPI, target pelanggan, diferensiasi, PIC layanan, dan alur inquiry belum dikonfirmasi pemilik.
- **Regulasi/kepatuhan:** klaim layanan, parameter/metode, regulasi, sertifikasi, registrasi, ruang lingkup, masa berlaku, dan izin publikasi perlu review ahli/pemilik.
- **Teknis:** domain kanonis, hosting, runtime, versi Astro, package manager, adapter, CI/CD, backend form, analytics, dan integrasi belum diputuskan.
- **Pihak ketiga:** Google Maps, penyedia email/form, anti-spam, analytics, dan layanan hosting memerlukan keputusan serta pemeriksaan privasi/biaya.
- **Aset:** kepemilikan/hak pakai gambar, logo, font, dan dokumen perlu dikonfirmasi; URL aset yang ditemukan bukan bukti hak penggunaan.
- **Migrasi:** akses CMS lama, export konten/aset, data analytics/Search Console, DNS, dan konfigurasi server belum diketahui.

## 8. Asumsi dan pertanyaan terbuka

| ID | Pertanyaan/asumsi | Risiko jika tidak terjawab | Cara verifikasi | Pemilik yang dibutuhkan | Status |
|---|---|---|---|---|---|
| Q-01 | Apa tujuan bisnis utama situs baru dan KPI prioritasnya? | Prioritas desain/fitur tidak selaras dengan bisnis | Konfirmasi brief dan baseline analytics | Pemilik proyek/marketing | Open |
| Q-02 | Siapa approver final untuk konten, teknis, legal, dan rilis? | Keputusan tidak memiliki otoritas | Tetapkan stakeholder/RACI | Pemilik proyek | Open |
| Q-03 | Apakah URL lama wajib dipertahankan persis? | Risiko tautan rusak dan kehilangan trafik | Konfirmasi migrasi; audit URL lama | Pemilik proyek/SEO | Open |
| Q-04 | Host kanonis www atau non-www? | Canonical/redirect tidak konsisten | Keputusan domain dan akses DNS | Pemilik domain/teknis | Open |
| Q-05 | Apakah seluruh halaman harus bilingual? Apa fallback jika terjemahan belum tersedia? | Language switcher/hreflang salah | Persetujuan kebijakan bahasa dan matriks terjemahan | Pemilik konten | Open |
| Q-06 | Siapa penerima form dan bagaimana data disimpan/diproses? | Inquiry hilang atau pelanggaran privasi | Peta proses, endpoint, kebijakan privasi, uji submit | Pemilik operasional/IT | Open |
| Q-07 | Dokumen dan marka sertifikasi mana yang boleh dipublikasikan, dan siapa memverifikasi statusnya? | Klaim menyesatkan/risiko kepatuhan | Dokumen terbaru dan persetujuan tertulis | Penanggung jawab mutu/legal | Open |
| Q-08 | Siapa yang mengesahkan parameter, metode, proses, deliverable, dan rujukan regulasi layanan? | Klaim layanan tidak akurat | Review dokumen teknis oleh ahli | Penanggung jawab teknis/operasional | Open |
| Q-09 | Apakah desain harus direplikasi dekat atau boleh diperbarui? | Ekspektasi visual tidak jelas | Persetujuan brand/design direction | Pemilik proyek | Open |
| Q-10 | Apa hosting, runtime, akses deploy, dan kebijakan rollback? | Arsitektur teknis tidak dapat difinalkan | Inventaris akses/infrastruktur | Penanggung jawab IT | Open |
| Q-11 | Apakah analytics, pixel, cookie consent, CRM, atau integrasi lain diperlukan? | Scope dan privasi tidak terkelola | Daftar kebutuhan dan review privasi | Pemilik marketing/IT | Open |
| Q-12 | Apakah aset dan konten lama memiliki file master serta hak penggunaan untuk situs baru? | Risiko kualitas dan hak cipta | Serah terima aset dan persetujuan pemilik | Pemilik brand/konten | Open |

## 9. Persetujuan

| Peran | Nama | Keputusan | Tanggal | Bukti |
|---|---|---|---|---|
| Pemilik proyek | Belum ditetapkan | Menunggu review | — | — |
| Approver konten/layanan | Belum ditetapkan | Menunggu penetapan | — | — |
| Approver teknis | Belum ditetapkan | Menunggu penetapan | — | — |

## 10. Status dan batas penggunaan

Brief ini merupakan baseline awal untuk menyusun intent map, model konten, dan IA. Tujuan/KPI, hipotesis pengguna, scope, dan pertanyaan terbuka yang memerlukan keputusan bisnis tetap berstatus usulan atau pending.

**Dokumen belum Approved.** Dokumen ini tidak memberi izin untuk memulai implementasi Astro. Implementasi hanya dapat dimulai setelah seluruh phase workflow PRD yang relevan selesai dan Implementation Readiness Review disetujui pemilik proyek.
