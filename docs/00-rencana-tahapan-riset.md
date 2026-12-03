# Rencana Tahapan Riset Situs Pramatek

Status dokumen: acuan resmi penomoran tahap riset.  
Tanggal pembaruan: 3 Desember 2026.  
Jumlah tahap utama: **5 tahap**.

Dokumen ini menjadi sumber kebenaran untuk penomoran progres. Aktivitas, commit, dan nomor dokumen bukan jumlah tahap utama.

## Ringkasan progres

| Tahap | Nama | Status |
|---|---|---|
| 1/5 | Inventarisasi situs dan navigasi | Selesai |
| 2/5 | Audit konten dan fitur | Selesai |
| 3/5 | Audit visual, aset, dan multilingual | Selesai (dengan gap terdokumentasi) |
| 4/5 | Riset 10 situs kompetitor Riksa Uji Lingkungan Kerja | **Selesai**; seluruh sub-tahap 4.1/5–4.5/5 ditutup |
| 5/5 | Spesifikasi teknis Astro, validasi akhir, dan serah terima | **Berjalan**; 5.1/5 draft tersedia, menunggu review pemilik |

## Tahap 1/5 — Inventarisasi situs dan navigasi

Cakupan: menemukan halaman publik, URL, navigasi global, struktur halaman, dan hubungan antarhalaman.

Output utama: docs/01-peta-situs.md.

Kriteria selesai: halaman utama dan layanan terinventarisasi, sumber URL dicatat, dan batasan crawl ditandai.

Status: **SELESAI**.

## Tahap 2/5 — Audit konten dan fitur

Cakupan: inventaris konten halaman, rincian tujuh layanan, profil, sertifikasi, dokumen unduhan, kontak, dan fungsi yang tampak dari situs.

Output utama: docs/02 sampai docs/10.

Kriteria selesai: konten yang berhasil diamati dicatat; tautan dokumen diinventarisasi; hal yang belum diketahui dipisahkan sebagai pertanyaan/verifikasi.

Status: **SELESAI untuk inventaris publik**. Validitas hukum sertifikat, backend form, dan persetujuan pemilik bukan bagian yang dapat disahkan oleh riset publik.

## Tahap 3/5 — Audit visual, aset, dan multilingual

Cakupan:
1. Inspeksi visual halaman desktop dan mobile.
2. Inventaris URL gambar spesifik setiap layanan, hero, logo, ikon, font, dan aset pendukung.
3. Catat ukuran, format, rasio, alt text, dan peran visual aset jika dapat diperiksa.
4. Verifikasi pasangan halaman Indonesia–Inggris melalui tautan navigasi dan halaman yang benar-benar tersedia.
5. Catat variasi layout, menu, slider, CTA, footer, dan elemen interaktif.

Output utama: pembaruan docs/03, docs/04, docs/05, docs/11 dan daftar gap visual.

Kriteria selesai: seluruh 11 halaman utama ID dan halaman EN yang tersedia telah diperiksa sejauh dapat diakses; setiap aset penting memiliki URL atau status belum ditemukan; gap desktop/mobile dicatat tanpa menebak.

Status: **SELESAI untuk audit publik yang dapat diakses, dengan gap teknis/eksternal terdokumentasi**. Seluruh 11 kelompok halaman utama ID dan halaman EN yang tersedia telah diperiksa sejauh akses memungkinkan; 7/7 pasangan halaman layanan dibandingkan dan 7/7 pasangan hero layanan ditemukan serta diperiksa visual. Screenshot desktop/mobile, CSS/font/warna/favicon, pengukuran aset, validasi interaksi, hak penggunaan, dan persetujuan pemilik tetap terbuka sebagai tindak lanjut.

## Tahap 4/5 — Riset 10 situs kompetitor Riksa Uji Lingkungan Kerja

Cakupan: membandingkan homepage dan halaman layanan Riksa Uji Lingkungan Kerja/higiene industri/pengujian K3 dari 10 situs target. Fokus pada layanan, parameter, ruang lingkup, proses, output, bukti kepercayaan yang ditampilkan, struktur homepage, CTA, kontak, dan hubungan homepage ke halaman layanan.

Output utama:
- docs/14-kontrol-riset-kompetitor.md sebagai dokumen kendali.
- 10 catatan ringkas (satu per situs).
- Satu matriks perbandingan Pramatek + 10 situs.
- Ringkasan gap/kekurangan Pramatek, peluang peningkatan, dan prioritas berbasis bukti.

Kriteria selesai: seluruh 10 target telah diperiksa atau diberi status tidak dapat diperiksa dengan alasan; homepage dan satu halaman layanan relevan diperiksa sejauh tersedia; matriks komparatif dan gap Pramatek didukung URL/bukti; batasan dan hal yang belum diketahui ditandai. Tidak ada audit ulang penuh Pramatek, perluasan ke halaman lain, atau pembahasan implementasi Astro pada tahap ini.

Status: **SELESAI**. Seluruh sub-tahap 4.1/5–4.5/5 ditutup; sintesis akhir tersimpan pada docs/26.

### Pembagian sub-tahap Tahap 4/5

Tahap 4/5 memiliki lima sub-tahap tetap dengan format **4.x/5**:

| Sub-tahap | Cakupan | Status |
|---|---|---|
| 4.1/5 | Penguncian dokumen kontrol, daftar target, metode, dan batas riset | Selesai |
| 4.2/5 | Pemeriksaan kompetitor nomor 1–5 (homepage + satu halaman layanan relevan) | Selesai |
| 4.3/5 | Pemeriksaan kompetitor nomor 6–10 (homepage + satu halaman layanan relevan) | Selesai |
| 4.4/5 | Matriks perbandingan Pramatek + 10 kompetitor menggunakan catatan yang telah dibuat | Selesai |
| 4.5/5 | Sintesis gap, peluang, prioritas, keterbatasan, dan penutupan Tahap 4/5 | Selesai |

Aturan: tidak mengulang persiapan 4.1/5; tidak membuka kembali situs yang sudah selesai kecuali ada koreksi material; tidak mengulang audit Tahap 1/5–3/5; tidak menambah target atau memperluas cakupan tanpa persetujuan. Detail dan kriteria selesai ada di docs/14-kontrol-riset-kompetitor.md.

**Status: seluruh sub-tahap 4.1/5–4.5/5 selesai. Tahap 4/5 ditutup; pekerjaan berikutnya adalah Tahap 5/5 setelah dimulai sesuai arahan pengguna.**

## Tahap 5/5 — Spesifikasi teknis Astro, validasi akhir, dan serah terima

Cakupan:
1. Menyusun spesifikasi routing, struktur data, komponen, layout, SEO, multilingual, pengelolaan dokumen, form, integrasi, hosting, deployment, redirect, dan kebutuhan nonfungsional berdasarkan seluruh hasil Tahap 1–4.
2. Cross-check konsistensi URL, konten, aset, sertifikasi, bahasa, temuan kompetitor, dan rekomendasi teknis.
3. Tandai konflik dan ketidakpastian yang belum dapat diselesaikan dari sumber publik.
4. Susun daftar keputusan/konfirmasi pemilik situs.
5. Terbitkan spesifikasi final, checklist kesiapan implementasi, dan ringkasan serah terima.

Kriteria selesai: keputusan teknis yang dapat diturunkan dari riset terdokumentasi; keputusan yang membutuhkan pemilik diberi label pending; gap penting memiliki aksi tindak lanjut; dokumen final dapat digunakan sebagai brief implementasi.

Status: **BERJALAN**. Draft 5.1/5–5.4/5 telah tersedia; 5.5/5 menghasilkan draft Implementation Readiness Review berstatus **NOT READY**. Lihat [Kontrol Tahap 5/5](./27-kontrol-tahap-5.md) dan [paket spesifikasi](./README.md) untuk keluaran dan blocker.

## Aturan penomoran progres

- Selalu gunakan format **Tahap X/5** untuk tahap utama.
- Subpekerjaan Tahap 4/5 menggunakan format **4.x/5**; angka setelah titik menunjukkan urutan sub-tahap, penyebut menunjukkan jumlah sub-tahap yang ditetapkan untuk tahap tersebut.
- Nomor file docs/01 sampai docs/13, nomor commit, dan jumlah aktivitas tidak pernah disebut sebagai jumlah tahap utama.
- Tahap hanya dinyatakan selesai jika kriteria selesai pada dokumen ini terpenuhi.
- Jangan mulai implementasi website Astro sebelum tahap 5/5 selesai dan pengguna menyetujui spesifikasi.

## Jawaban status saat ini

Progres utama: **Tahap 1/5–4/5 selesai**.  
Tahap aktif: **Tahap 5/5 — spesifikasi teknis Astro, validasi akhir, dan serah terima**. Sub-tahap 5.1/5 sedang berjalan; implementasi situs tetap menunggu penyelesaian spesifikasi dan persetujuan pengguna.

## Pembaruan progres Tahap 3/5 (3 Desember 2026)

Perbandingan konten ID–EN untuk **seluruh tujuh halaman detail layanan** telah dilakukan pada tingkat paragraf pengantar, heading, dan daftar ruang lingkup/parameter. Temuan editorial dan perbedaan istilah dicatat di docs/11-pemetaan-multilingual-dan-aset-layanan.md.

Pemeriksaan lanjutan halaman profil menemukan bahwa uraian Ketidakberpihakan pada versi ID sama dengan uraian Kerahasiaan Informasi, sedangkan versi EN memiliki uraian Impartiality yang menjelaskan objektivitas proses. Perbedaan ini dicatat sebagai gap editorial yang perlu disahkan pemilik. Halaman kontak ID dan EN memiliki struktur field yang sepadan, tetapi backend form belum diuji. Perbandingan homepage juga mengonfirmasi perbedaan urutan gambar hero dan aset footer pada hasil ekstraksi; urutan visual aktual belum diverifikasi.

Temuan dan checklist lanjutan dicatat pada docs/13-audit-lanjutan-halaman-umum-dan-gap-visual.md.

Tahap 3/5 tetap **SEDANG DIKERJAKAN**, karena inspeksi screenshot desktop/mobile, pengukuran metadata gambar, pemeriksaan CSS/font/warna/favicon, dan validasi interaksi belum selesai.


## Pembaruan progres Tahap 3/5 — inspeksi visual aset (3 Desember 2026)

Tiga aset hero homepage ID dan tiga aset hero EN telah berhasil dibuka sebagai gambar. Konten banner terlihat memuat teks di dalam gambar, dan versi EN menggunakan tiga file berbeda yang memuat teks Inggris. URL pasangan dicatat di docs/04-inventaris-aset.md; kebutuhan pasangan aset per bahasa dicatat di docs/03 dan docs/13.

Seluruh tujuh gambar hero layanan berhasil diperiksa secara visual melalui tautan langsung pada masing-masing halaman. Pemeriksaan ulang juga menemukan dua target URL yang berbeda dari pencatatan awal (Konsultasi & Perizinan dan Riksa Uji K3); URL aktif diperbarui di docs/04 dan riwayat perbedaannya perlu dipertahankan.

Temuan baru ini memperjelas kebutuhan data Astro untuk pasangan gambar hero ID–EN, tetapi tidak mengubah status tahap. Tahap 3/5 masih **SEDANG DIKERJAKAN** karena screenshot viewport, CSS/font/warna/favicon, pengukuran aset, pemeriksaan interaksi, dan persetujuan hak penggunaan masih belum selesai.


## Pembaruan progres Tahap 3/5 — logo footer sertifikasi (3 Desember 2026)

Empat logo/marka sertifikasi pada footer versi ID dan empat aset pada footer versi EN berhasil dibuka. Aset ID dan EN memakai URL berbeda, tetapi secara visual merupakan marka yang sepadan. Urutan tautan gambar juga berbeda antar bahasa. Inventaris pasangan URL dan pemisahan antara logo footer dengan dokumen sertifikat resmi dicatat di docs/04-inventaris-aset.md serta audit visual docs/03 dan docs/13.

Status tahap tidak berubah: **Tahap 3/5 masih berjalan**. Urutan posisi visual, screenshot responsif, CSS/font/warna/favicon, metadata file, dan persetujuan hak penggunaan tetap menjadi gap.


## Pembaruan progres Tahap 3/5 — pemetaan hero layanan bilingual (3 Desember 2026)

Pemeriksaan langsung pada tujuh halaman layanan ID dan tujuh halaman EN berhasil memetakan 7/7 pasangan URL gambar hero. Tiga pasangan memakai URL yang sama lintas bahasa; empat pasangan memakai URL berbeda dengan foto/adegan yang tampak sepadan. Dua URL yang semula dicurigai sebagai target lama ternyata merupakan aset EN untuk Konsultasi dan Riksa Uji K3. Matriks dan riwayat atribusi dicatat di docs/04 dan docs/11.

Dengan ini, inventaris URL dan inspeksi visual hero layanan ID–EN selesai. Tahap 3/5 tetap **SEDANG DIKERJAKAN** karena screenshot desktop/mobile, pemeriksaan CSS/font/warna/favicon, pengukuran metadata aset, crop responsif, interaksi, dan persetujuan hak penggunaan belum tuntas.


## Pembaruan progres Tahap 3/5 — pemeriksaan kandidat favicon/manifest (3 Desember 2026)

Kandidat favicon.ico dan site.webmanifest telah dicoba pada host www dan non-www. Tidak ada file yang berhasil dibaca melalui alat pemeriksaan, sehingga status favicon/manifest tetap belum diketahui. CSS mentah, computed styles, font, dan palet warna juga belum dapat diperiksa. Tidak ada kesimpulan bahwa aset tersebut tidak tersedia.

Tahap 3/5 tetap **SEDANG DIKERJAKAN** sampai inspeksi browser desktop/mobile atau bukti sumber HTML/CSS yang memadai tersedia, selain penyelesaian gap lain dalam checklist.


## Pembaruan progres Tahap 3/5 — pengulangan struktur homepage dan Sertifikasi (3 Desember 2026)

Pemeriksaan ulang halaman ID dan EN mengonfirmasi bahwa hasil ekstraksi homepage menampilkan kelompok tujuh layanan dua kali. Halaman Sertifikasi ID dan EN juga menampilkan kelompok kategori serta daftar berkas dalam pola berulang. Tautan navigasi kategori yang dicoba kembali menghasilkan URL halaman Sertifikasi dengan konten penuh; alat pemeriksaan tidak menunjukkan state tab/accordion atau scroll yang dapat dipastikan.

Temuan dicatat sebagai pengulangan pada hasil ekstraksi, bukan kesimpulan bahwa konten tampil ganda di layar. Screenshot dan uji browser tetap diperlukan. Status **Tahap 3/5 tetap berjalan**; belum ada perubahan tahap dan tidak ada pembahasan implementasi teknis.


## Pembaruan progres Tahap 3/5 — verifikasi Kontak EN dan peta (3 Desember 2026)

Halaman Kontak EN berhasil diakses melalui host non-www. Empat field form dan struktur kontaknya sepadan dengan versi ID. Kedua halaman menautkan Google Maps embed yang sama untuk PT Pramatek Andal Analitika (koordinat yang ter-encode sekitar -6.2719008, 106.9486419). Temuan dan batas verifikasi dicatat pada docs/03, docs/04, dan docs/13.

Form belum diuji pengiriman dan posisi pin belum diverifikasi secara visual. Status **Tahap 3/5 tetap berjalan**.


## Pembaruan progres Tahap 3/5 — revalidasi ekstraksi halaman (3 Desember 2026)

Homepage ID, homepage EN, Profil ID, dan Sertifikasi ID diperiksa ulang melalui ekstraksi halaman publik. Pola kelompok layanan berulang pada homepage kembali terlihat; halaman Sertifikasi ID menunjukkan empat rangkaian kategori/daftar berkas pada hasil ekstraksi. Halaman /about-us menampilkan konten profil, tetapi label judul dari alat pemeriksaan berbunyi “Kontak Kami”; statusnya dicatat sebagai anomali yang perlu verifikasi elemen title aktual, bukan kesimpulan kesalahan SEO. Snapshot homepage EN yang tersedia berusia sekitar lima bulan sehingga perlu revalidasi mutakhir.

Catatan rinci ditambahkan pada docs/03 dan docs/13. Tidak ada checklist visual utama yang ditandai selesai dari pemeriksaan ekstraksi ini. Screenshot desktop/mobile, inspeksi CSS/font/warna/favicon, metadata aset, validasi interaksi, dan persetujuan hak penggunaan tetap terbuka. **Tahap 3/5 tetap SEDANG DIKERJAKAN.**

 
## Pembaruan progres Tahap 3/5 — revalidasi Profil Perusahaan EN (3 Desember 2026)

Halaman Profil Perusahaan EN berhasil dibuka kembali dan dibandingkan dengan ID. Struktur utama sepadan; perbedaan redaksi/penempatan uraian Impartiality dan Responsible Governance dikonfirmasi kembali sebagai pertanyaan persetujuan pemilik. Label judul hasil pemeriksaan untuk kedua URL profil menampilkan “Kontak Kami”, tetapi elemen title HTML aktual belum diperiksa sehingga belum boleh disebut kesalahan SEO terkonfirmasi. Rincian dicatat pada docs/13.

Tahap 3/5 tetap **SEDANG DIKERJAKAN**. Tidak ada gap screenshot, CSS, metadata aset, interaksi, maupun hak penggunaan yang ditutup oleh pemeriksaan ekstraksi ini.

 
## Pembaruan progres Tahap 3/5 — verifikasi unduhan sertifikasi ID–EN (3 Desember 2026)

Tautan unduhan halaman Sertifikasi ID dan EN diikuti langsung ke target aktual. Hasil baru:
- File LP 1655 IDN (L) AMD1_2026.pdf berhasil dibuka: PDF amendemen lampiran 7 halaman, Amendemen ke-1 ditetapkan 27 Februari 2026, masa berlaku akreditasi tertulis 30 April 2025–28 April 2030, dan menyebut menggantikan lampiran sertifikat LP-1655-IDN dan Supl-1. Dokumen ini harus dibedakan dari sertifikat induk dan ketentuan reproduksi KAN dicatat.
- Ketidaksamaan PJK3 ID–EN dikonfirmasi melalui halaman: ID menampilkan “Tidak ada berkas”, EN menyediakan PDF SKP PJK3 2025 dan JPG pendamping.
- Dua PDF ISO 9001 yang nama tampilannya menyebut KAN/UKAS dibuka. Isi keduanya menyebut penerbit Bureau Veritas (Indonesia dan UK Branch), sertifikat ID006523 dan ID006522, expiry 17 Desember 2028.
- Hasil ekstraksi halaman Sertifikasi ID dan EN menampilkan kelompok kategori/unduhan berulang. Screenshot/DOM masih diperlukan untuk memastikan sumber pengulangan.

Rincian dan target file dicatat di docs/08, docs/09, dan docs/10. Status **Tahap 3/5 tetap SEDANG DIKERJAKAN**. Pemeriksaan screenshot desktop/mobile, CSS/font/warna/favicon, metadata aset, interaksi, hak penggunaan, dan persetujuan pemilik belum selesai. Tidak ada implementasi Astro.

 
## Pembaruan progres Tahap 3/5 — judul halaman dan redaksi profil (3 Desember 2026)

Pembukaan langsung /about-us, /en/about-us, /contact-us, dan /en/contact-us mengembalikan judul “Kontak Kami - PT Pramatek Andal Analitika” untuk keempat URL, walaupun halaman profil berisi konten Company Profile. Ini mengonfirmasi anomali judul pada hasil pembukaan publik; pemeriksaan source HTML masih diperlukan untuk mengidentifikasi lapisan yang menghasilkan nilai tersebut. Pada halaman profil ID juga terlihat typo “menentuakan” dan pengulangan uraian Kerahasiaan Informasi pada Ketidakberpihakan; versi EN menempatkan uraian Impartiality dan Responsible Governance secara berbeda. Semua dicatat untuk review pemilik, bukan dikoreksi sepihak.

Detail ditambahkan ke docs/07 dan docs/13. Status **Tahap 3/5 tetap SEDANG DIKERJAKAN**.

 
## Pembaruan progres Tahap 3/5 — revalidasi homepage ID–EN (3 Desember 2026)

Homepage ID dan EN dibuka ulang. Kelompok tujuh layanan kembali muncul dua kali dalam hasil ekstraksi; CTA pada halaman EN masih menggunakan label “Lihat Selengkapnya”; urutan ekstraksi tiga gambar hero berbeda (ID 1–2–3, EN 3–2–1), tetapi urutan tayang slider belum dapat dipastikan. Judul homepage sesuai bahasa dan footer masih mencantumkan copyright 2024. Rincian dicatat pada docs/03 dan docs/13.

Tahap 3/5 tetap **SEDANG DIKERJAKAN** karena screenshot desktop/mobile, DOM/interaksi, pengukuran aset, CSS/font/warna/favicon, serta hak penggunaan belum selesai.

 
## Pembaruan progres Tahap 3/5 — validasi target gambar Profil Perusahaan (3 Desember 2026)

Klik langsung pada gambar “Tentang Kami” di halaman Profil Perusahaan ID dan EN membuktikan kedua halaman menggunakan URL yang sama: https://pramatek.co.id/assets/image/about-us-image.webp. URL yang sebelumnya tercatat sebagai IMG-004 pada inventaris bukan target gambar yang ditautkan halaman saat pemeriksaan. Referensi aktif dan riwayat koreksi telah dicatat di docs/04; rincian visual dicatat di docs/03 dan docs/13.

Pemeriksaan ini menutup satu ketidakpastian URL aset profil saja. Status Tahap 3/5 tetap **SEDANG DIKERJAKAN**; screenshot viewport, metadata byte/dimensi seluruh aset, CSS/font/favicon, dan uji interaksi tetap belum terverifikasi.

 
## Pembaruan progres Tahap 3/5 — identifikasi logo footer (3 Desember 2026)

Tautan gambar logo pada header dan footer halaman Profil Perusahaan ID dan EN diikuti. Keduanya merujuk ke file yang sama: https://pramatek.co.id/assets/image/logo-web-2.png. Status IMG-006 yang sebelumnya “URL belum diketahui” diperbarui menjadi URL terverifikasi di docs/04. Belum ada bukti tentang variasi logo lain untuk latar gelap atau tampilan mobile. Tahap 3/5 tetap berjalan.


## Pembaruan progres Tahap 3/5 — validasi target CTA layanan (3 Desember 2026)

CTA “Lihat Selengkapnya” pada homepage ID dan EN telah diklik langsung. Kedua tautan ternyata kembali ke homepage bahasa masing-masing, bukan menuju indeks layanan. Pada versi EN, labelnya juga masih berbahasa Indonesia. Temuan target href dan keterbatasan verifikasi route /services dicatat di docs/01, docs/03, dan docs/13. Ini menambahkan satu temuan fungsi navigasi yang konkret; tidak mengubah status Tahap 3/5.


## Penutupan Tahap 3/5 — 3 Desember 2026

Catatan status terdahulu pada pembaruan bertanggal sebelumnya merekam progres saat itu dan kini **disupersesi oleh keputusan penutupan ini**. Status resmi terbaru ditetapkan pada tabel Ringkasan progres di bagian atas.

**Status: SELESAI, dengan gap eksternal/teknis yang dicatat sebagai tindak lanjut dan bukan fakta yang diasumsikan.**

Dasar penutupan terhadap kriteria dokumen kontrol:
- 11 kelompok halaman utama Bahasa Indonesia (beranda, profil, sertifikasi, kontak, dan tujuh layanan) telah diinventarisasi dan diperiksa sejauh dapat diakses.
- Pasangan halaman Bahasa Inggris yang tersedia telah dipetakan; tujuh pasangan detail layanan dibandingkan pada tingkat paragraf pengantar, heading, dan daftar ruang lingkup/parameter. Halaman utama bilingual yang tersedia juga diperiksa dan perbedaan dicatat.
- URL aset penting yang ditemukan dicatat pada docs/04 dan docs/11. Aset/metadata yang tidak berhasil diverifikasi diberi status belum diketahui/belum terukur; tidak ada URL, ukuran, warna, atau font yang ditebak.
- Variasi layout, navigasi, slider, CTA, footer, pengulangan hasil ekstraksi, serta perbedaan ID–EN dicatat pada docs/03 dan docs/13. Temuan ekstraksi tidak disamakan dengan tampilan visual tanpa bukti.
- Gap desktop/mobile dan hal yang memerlukan browser/DevTools, file sumber, persetujuan pemilik, atau prosedur uji aman telah didokumentasikan.

### Batasan yang tetap terbuka (bukan penghalang penutupan inventaris publik)
Screenshot desktop/mobile dan inspeksi pixel-level; computed CSS, font, warna, ikon, favicon/manifest; pengukuran dimensi/byte/rasio dan crop responsif; perilaku dropdown, hamburger, slider, kategori sertifikasi; pengiriman form; validasi title/canonical/hreflang dari HTML mentah; hak penggunaan aset; dan persetujuan redaksi/urutan konten dari pemilik. Semua tetap berstatus belum diverifikasi atau menunggu pemilik, dan wajib dipertahankan sebagai risiko/tindak lanjut pada Tahap 5/5.

Tahap 3/5 ditutup sebagai **audit visual, aset, dan multilingual berdasarkan bukti publik yang dapat diakses**, bukan sebagai sertifikasi bahwa seluruh detail visual/interaksi atau hak penggunaan telah diuji. Tahap 4/5 tidak dimulai atau difinalisasi oleh pembaruan ini; implementasi Astro tetap tidak dimulai.


## Revisi Tahap 4/5 — 3 Desember 2026

Atas keputusan pengguna, cakupan Tahap 4/5 yang sebelumnya direncanakan sebagai spesifikasi teknis Astro **diganti** menjadi riset komparatif 10 situs kompetitor Riksa Uji Lingkungan Kerja. Acuan pelaksanaan adalah docs/14-kontrol-riset-kompetitor.md. Pembahasan teknik/implementasi Astro ditunda; spesifikasi teknis dipindahkan ke Tahap 5/5 bersama validasi akhir dan serah terima.

Daftar target, batas cakupan, matriks, metode penilaian, aturan anti-loop, dan kriteria penutupan diatur di dokumen kontrol tersebut. Status Tahap 4/5 saat revisi: dokumen kontrol dibuat; riset komparatif belum dimulai.


## Pembaruan sub-tahap Tahap 4/5 — 3 Desember 2026

Tahap 4/5 dikunci menjadi lima sub-tahap (4.1/5 sampai 4.5/5) untuk mencegah pelebaran dan pengulangan. 4.1/5 (persiapan dan dokumen kontrol) selesai. Sub-tahap berikutnya adalah 4.2/5, khusus pemeriksaan kompetitor nomor 1–5. Rincian pembagian, batas, dan kriteria selesai dicatat di docs/14-kontrol-riset-kompetitor.md.


## Pembaruan progres Tahap 4.2/5 — 3 Desember 2026

Sub-tahap 4.2/5 selesai. Lima catatan kompetitor nomor 1–5 tersedia pada docs/15 sampai docs/19. Empat situs dapat diperiksa; target nomor 4 (Asteria Grup) tidak dapat diakses melalui dua percobaan dan dicatat tanpa mengganti target. Status dan bukti ringkas ada di docs/14-kontrol-riset-kompetitor.md.

Sub-tahap berikutnya adalah **4.3/5 — kompetitor nomor 6–10**. Tidak mengulang audit situs nomor 1–5 atau Tahap 1/5–3/5.


## Pembaruan progres Tahap 4.3/5 — 3 Desember 2026

Sub-tahap 4.3/5 selesai. Lima catatan kompetitor nomor 6–10 tersedia pada docs/20 sampai docs/24. Medialab, Delta Jaya Globalindo, dan WAL Inspeksi Sejahtera memiliki materi layanan lingkungan kerja yang relevan; Riksa Jaya Swastika dan Sinergi Mekatrotama dicatat sebagai pembanding tidak langsung karena layanan lingkungan kerja tidak ditemukan pada halaman yang diperiksa.

Sub-tahap 4.4/5 kemudian diselesaikan melalui matriks docs/25; status progres terkini dan pekerjaan berikutnya dicatat pada pembaruan 4.4/5 di bagian akhir dokumen.


## Pembaruan progres 4.4/5 — 3 Desember 2026

Sub-tahap **4.4/5 selesai**. Matriks Pramatek + 10 target telah dibuat pada docs/25. Matriks memuat klasifikasi relevansi, kedalaman cakupan/parameter, proses/metode, output, regulasi, sinyal kepercayaan, CTA, dan skor kejelasan penyajian; data yang tidak tersedia ditandai dan tidak ditebak. Temuan utama yang diteruskan ke 4.5/5 adalah transparansi parameter/metode, tahapan layanan, deliverable, rujukan regulasi, dan CTA spesifik layanan. Tidak ada audit ulang.

Sub-tahap berikutnya hanya **4.5/5 — sintesis gap, peluang, prioritas, keterbatasan, dan penutupan Tahap 4/5**.


## Pembaruan Tahap 5/5 — 3 Desember 2026

Tahap 5/5 dimulai. Baseline riset Tahap 1/5–4/5, instruksi repository, template proyek PRD v0.3, dan Project Initialization Workflow diperiksa. Sub-tahap 5.1/5 menghasilkan [draft Project Brief](./architecture/PROJECT-BRIEF.md) yang memisahkan fakta situs publik, tujuan/indikator usulan, hipotesis pengguna, cakupan, konversi, dan pertanyaan pemilik. Brief belum disetujui; keputusan bisnis dan approver masih menunggu konfirmasi. Tidak ada kode Astro dibuat. Rincian tahap dan gate: [docs/27-kontrol-tahap-5.md](./27-kontrol-tahap-5.md).


## Pembaruan Tahap 5/5 — 3 Desember 2026

Tahap 5/5 telah menghasilkan draft Project Brief (5.1/5), Information Architecture dan Content Model serta ID Registry (5.2/5), Content Governance, Technical Architecture dan ADR-001 (5.3/5), PRD serta Requirements Traceability Matrix (5.4/5). Sub-tahap 5.5/5 sedang berjalan dengan [Implementation Readiness Review](./architecture/IMPLEMENTATION-READINESS-REVIEW.md) berstatus **NOT READY**. Belum ada kode Astro yang dibuat. Persetujuan pemilik, keputusan domain/hosting/form, pengesahan klaim layanan dan sertifikasi, hak aset, serta finalisasi contract/registry menjadi blocker. Rincian progres: [Kontrol Tahap 5/5](./27-kontrol-tahap-5.md).
