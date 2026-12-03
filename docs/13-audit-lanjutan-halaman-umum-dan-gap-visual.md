# Audit Lanjutan Halaman Umum dan Gap Visual

Tanggal pemeriksaan: 3 Desember 2026  
Tahap: **Tahap 3/5 — Audit visual, aset, dan multilingual**  
Branch: `main`

Dokumen ini melengkapi audit pada `docs/03-audit-visual-dan-layout.md` dan `docs/11-pemetaan-multilingual-dan-aset-layanan.md`. Pemeriksaan dilakukan melalui halaman publik yang dapat dibuka dan ekstraksi struktur/teks; bukan inspeksi screenshot atau browser DevTools.

## 1. Profil perusahaan — perbandingan ID dan EN

Sumber:
- ID: https://pramatek.co.id/about-us
- EN: https://www.pramatek.co.id/en/about-us

Kedua halaman memuat bagian utama yang sepadan:
- Profil Perusahaan / Company Profile
- Visi & Misi / Vision & Mission
- Core Value(s)
- Mengapa Kami? / Why Choose Us?
- Komitmen / Our Commitments

Versi ID memuat empat nilai inti: Integrity & Akurasi, Kepatuhan Regulasi, Keberlanjutan, Kolaborasi & Pembelajaran. Versi EN memuat padanan: Integrity & Accuracy, Regulatory Compliance, Sustainability, Collaboration & Continuous Learning.

### Perbedaan yang perlu ditindaklanjuti

Pada halaman ID, uraian di bawah **Ketidakberpihakan** sama dengan uraian **Kerahasiaan Informasi**: keduanya menyebut perlindungan data dan dokumen klien serta penggunaan sesuai tujuan yang disetujui.

Pada halaman EN, uraian **Impartiality** berbeda: menjelaskan objektivitas proses pengujian dan konsultasi agar hasil akurat, transparan, dan dapat dipercaya. Uraian **Responsible Governance** pada EN menjelaskan proses kerja yang konsisten, terstruktur, dan akuntabel.

Dengan demikian, terdapat indikasi kuat bahwa teks komitmen ID tidak sepadan dengan pembagian makna pada EN, dan kemungkinan terjadi salah-tempat/salin-tempel pada konten ID. Ini bukan izin untuk mengubah teks secara otomatis. **Minta pemilik mengesahkan redaksi final setiap komitmen dalam kedua bahasa.**

Halaman EN juga memuat lima komitmen: Information Confidentiality, Impartiality, Responsible Governance, OHS & Environmental Commitment, Ethics & Anti-Bribery. Halaman ID memuat lima heading padanan yang sama.

Temuan lain:
- Paragraf “Why Choose Us?” dan “Our Commitments” memiliki struktur yang sepadan secara umum.
- Ada typo yang tampak pada ekstraksi ID, “menentuakan” dalam uraian Analisis Komprehensif; konfirmasi koreksi editorial sebelum publikasi.
- Nama bagian “Core Value” (ID) dan “Core Values” (EN) berbeda bentuk tunggal/jamak; bukan isu substantif, tetapi dapat diseragamkan.

## 2. Halaman kontak — parity ID dan EN

Sumber:
- ID: https://pramatek.co.id/contact-us
- EN: https://pramatek.co.id/en/contact-us

Kedua halaman menunjukkan struktur dan field yang sepadan:
1. Visual pengenal halaman kontak.
2. Judul: “Hubungi kami” / “Contact Us”.
3. Kalimat pengantar form.
4. Nama / Name.
5. Alamat Email / Email Address.
6. Nomor telepon / Phone Number.
7. Pesan / Message.
8. Tombol Kirim / Submit.
9. Alamat kantor.
10. Embed Google Maps.
11. Nomor telepon, WhatsApp, email.
12. Footer dan aset sertifikasi.

Kalimat pengantar EN menyatakan bahwa tim akan menanggapi inquiry sesegera mungkin; maknanya sepadan dengan versi ID.

Tidak ada bukti dari ekstraksi halaman bahwa form benar-benar mengirim pesan. Backend, validasi, anti-spam, pesan sukses/gagal, dan penyimpanan data belum diuji. Jangan menganggap tombol Submit/Kirim berfungsi hanya karena terlihat.

Urutan aset sertifikasi pada footer yang diekstrak berbeda antar bahasa:
- ID: ISO/IEC 17025, ISO 9001, Registrasi Laboratorium Lingkungan, PJK3.
- EN: ISO/IEC 17025, PJK3, Registrasi Laboratorium Lingkungan, ISO 9001.

Perbedaan urutan juga tampak pada homepage. Karena metode yang digunakan mengekstrak urutan DOM/link, belum dipastikan apakah urutan tersebut sama dengan urutan visual di browser.

## 3. Beranda ID dan EN — pengamatan ulang

Sumber:
- ID: https://pramatek.co.id/
- EN: https://www.pramatek.co.id/en

Temuan yang dapat diamati:
- Kedua versi memiliki kelompok navigasi tujuh layanan, logo, pilihan bahasa, tiga gambar hero, gambar About Us, ringkasan profil, tujuh layanan, CTA, footer, informasi kontak, dan empat gambar sertifikasi.
- Ekstraksi halaman ID mencatat tiga gambar hero dalam urutan 1, 2, 3; ekstraksi EN mencatat 3, 2, 1.
- Kedua halaman menampilkan ulang kelompok tujuh layanan pada bagian lebih bawah di hasil ekstraksi teks.

Batas interpretasi:
- Urutan image dalam DOM/ekstraksi tidak membuktikan urutan tayang slider. Perlu inspeksi browser untuk memastikan slide awal, autoplay, navigasi, dan transisi.
- Pengulangan kelompok layanan dalam hasil ekstraksi tidak membuktikan bahwa pengunjung melihat duplikasi; bisa jadi section terpisah atau markup responsif.
- Urutan aset footer juga perlu diverifikasi secara visual.

## 4. Pemeriksaan metadata visual — status

Belum ada data terukur untuk:
- CSS stylesheet dan computed styles.
- Font family, font weight, dan sumber font (`@font-face`, Google Fonts, atau lainnya).
- Palet warna HEX/RGB.
- Ikon dan library ikon.
- Favicon, web manifest, dan apple touch icon.
- Dimensi piksel, ukuran byte, rasio aspek, `srcset`/`sizes`, dan varian gambar mobile.
- Screenshot desktop dan mobile.
- Breakpoint, sticky header, dropdown, menu hamburger, slider controls, hover/focus, dan reduced motion.

URL kandidat `/favicon.ico` dan `/apple-touch-icon.png` yang sebelumnya dicoba tidak berhasil dibuka melalui alat pemeriksaan. Status favicon tetap **belum diketahui**; kegagalan pada dua URL kandidat bukan bukti favicon tidak tersedia.

Akses halaman publik melalui ekstraksi teks tidak memberikan stylesheet mentah atau computed style. Karena itu tidak ada nilai warna/font yang akan ditebak dari logo atau tampilan yang tidak terlihat.

## 5. Checklist gap yang masih terbuka pada Tahap 3/5

- [ ] Ambil screenshot homepage desktop (mis. 1440px) dan mobile (mis. 390px).
- [ ] Ambil screenshot halaman profil, sertifikasi, kontak, dan minimal satu halaman detail layanan pada desktop/mobile.
- [ ] Periksa CSS, computed styles, font, palet warna, ikon, favicon, manifest.
- [ ] Periksa interaksi dropdown desktop dengan mouse/keyboard.
- [ ] Periksa navigasi mobile/hamburger.
- [ ] Periksa hero slider: slide awal, autoplay, dots/panah, swipe, transisi, teks.
- [ ] Ukur dimensi, byte, rasio, format aktual, alt text, dan crop semua aset utama.
- [ ] Verifikasi urutan visual slide hero dan empat sertifikasi footer pada ID/EN.
- [ ] Minta persetujuan redaksi komitmen profil ID–EN, termasuk uraian Ketidakberpihakan dan Tata Kelola.
- [ ] Minta persetujuan redaksi typo “menentuakan” pada profil ID.
- [ ] Uji form kontak dengan prosedur aman yang disetujui pemilik, atau dapatkan spesifikasi backend dari pemilik.
- [ ] Konfirmasi hak penggunaan ulang logo, foto, ikon, dan dokumen sertifikasi.

## 6. Ringkasan status

| Area | Status |
|---|---|
| Pasangan URL 11 kelompok halaman utama | Ditemukan |
| Parity teks tujuh halaman detail layanan | Dibandingkan |
| Profil ID–EN | Struktur utama sepadan; gap redaksi komitmen ditemukan |
| Kontak ID–EN | Struktur dan field sepadan; backend belum diuji |
| Homepage ID–EN | Struktur utama sepadan; urutan hero/footer perlu verifikasi visual |
| CSS/font/warna/ikon/favicon | Belum terukur |
| Screenshot desktop/mobile | Belum tersedia |
| Metadata ukuran aset | Belum terukur |
| Hak penggunaan aset | Perlu persetujuan pemilik |

Tahap 3/5 tetap **SEDANG DIKERJAKAN**. Tidak ada temuan visual pixel-level yang diklaim tanpa screenshot atau inspeksi browser yang dapat diverifikasi.


## 7. Inspeksi gambar homepage dan pasangan banner ID–EN

Pemeriksaan langsung terhadap tiga gambar hero ID dan tiga gambar hero EN berhasil dilakukan. Masing-masing slide memiliki teks yang tertanam pada gambar. Versi EN memakai file gambar terpisah yang sudah memuat teks Inggris, bukan sekadar satu aset gambar yang digunakan bersama kedua bahasa.

| Konsep slide | ID | EN |
|---|---|---|
| Sambutan | Selamat Datang di Pramatek | Welcome to Pramatek |
| Pesan layanan | Lebih Dari Sekedar “Pengujian” | More Than Just “Testing” |
| Efisiensi | Cost-Effective | Cost-Effective |

URL pasangan lengkap dicatat pada docs/04-inventaris-aset.md.

Temuan ini mengubah tingkat kepastian inventaris: sebelumnya URL tiga slide ID/EN ditemukan, kini konten visual dan keberadaan pasangan aset EN telah diverifikasi. Model data Astro perlu memetakan gambar hero per bahasa. Tetap sediakan heading dan teks HTML yang setara untuk aksesibilitas, karena pesan pada gambar tidak boleh menjadi satu-satunya sumber informasi.

## 8. Inspeksi visual gambar hero layanan

Seluruh tujuh aset layanan berhasil dibuka melalui tautan gambar langsung pada masing-masing halaman. Empat gambar yang sebelumnya belum terlihat kemudian berhasil diperiksa: Konsultasi & Perizinan (konsultasi melalui laptop), Riksa Uji K3 (diskusi tim), Pemantauan Air Limbah (pengambilan sampel di instalasi), dan RoHS & SoC (pengujian instrumen laboratorium). Tiga gambar lainnya telah dicatat sebelumnya (Laboratorium Lingkungan, Greenship, Biomonitoring):
- Laboratorium Lingkungan: foto personel dan instrumen di ruang laboratorium.
- Greenship Building Assessment: foto inspeksi/pengukuran lapangan di luar ruangan.
- Biomonitoring: foto tangan bersarung tangan menangani sampel/peralatan laboratorium.

Status visual hero layanan: **7/7 diperiksa**. URL aktif dan riwayat koreksi hash dicatat di docs/04-inventaris-aset.md.

## 9. Checklist gap setelah inspeksi tambahan

- [ ] Pastikan urutan tayang aktual ketiga slide ID dan EN melalui browser.
- [ ] Periksa apakah banner memiliki versi mobile/crop alternatif.
- [ ] Periksa keterbacaan teks banner pada viewport kecil.
- [ ] Sediakan teks HTML/alt yang setara untuk konten yang tertanam dalam gambar.
- [ ] Dapatkan screenshot desktop/mobile dan computed styles.
- [ ] Dapatkan metadata dimensi/ukuran byte melalui browser atau file asli.
- [ ] Konfirmasi izin penggunaan ulang aset hero dan foto layanan.
- [x] Periksa visual 7/7 hero layanan dari tautan langsung halaman ID.
- [x] Periksa visual 7/7 hero layanan dari tautan langsung halaman EN.
- [ ] Bandingkan crop/varian gambar layanan pada viewport mobile.

Status Tahap 3/5 tetap berjalan. Pemeriksaan visual aset yang berhasil dibuka tidak menyelesaikan inspeksi responsif, CSS, font, warna, interaksi, atau hak penggunaan.


## 10. Pemeriksaan langsung logo footer sertifikasi

Empat aset footer ID dan empat aset footer EN berhasil dibuka. Secara visual, isinya adalah marka KAN/ISO/IEC 17025, logo ISO 9001:2015, identitas Registrasi Laboratorium Lingkungan/KLH, dan simbol PJK3. Aset EN menggunakan URL file yang berbeda dari aset ID.

Urutan tautan gambar:
- ID: KAN/ISO/IEC 17025, ISO 9001, KLH, PJK3.
- EN: KAN/ISO/IEC 17025, PJK3, KLH, ISO 9001.

Kesimpulan yang aman: daftar aset dan perbedaan urutan link terverifikasi; posisi visual final masih perlu screenshot. Logo footer bukan dokumen sertifikat lengkap. Inventaris URL pasangan disimpan pada docs/04-inventaris-aset.md.



## 11. Pasangan gambar hero layanan ID–EN

Tautan gambar langsung dari seluruh halaman layanan ID dan EN telah diperiksa. Tujuh pasangan URL ditemukan. Tiga layanan menggunakan URL sama lintas bahasa (Laboratorium, Biomonitoring, Greenship); empat lainnya menggunakan URL berbeda dengan foto/adegan yang tampak sepadan (Konsultasi, Pemantauan Air Limbah, Riksa Uji K3, RoHS & SoC). Matriks URL lengkap ada di docs/04-inventaris-aset.md.

Dua hash yang sebelumnya sempat dicatat sebagai kandidat URL lama (IRWq... dan mirS...) ternyata merupakan target EN untuk Konsultasi dan Riksa Uji K3. Jangan menghapus keduanya dari inventaris; simpan sebagai aset bahasa Inggris.


## 12. Percobaan favicon dan manifest

Kandidat favicon.ico dan site.webmanifest dicoba pada host www serta non-www, tetapi tidak dapat dibaca melalui alat pemeriksaan. Ini bukan bukti bahwa ikon/manifest tidak ada; path aktual masih perlu diperiksa dari elemen head atau browser DevTools. CSS, font, dan warna juga tetap belum terukur.


## 13. Pemeriksaan ulang homepage dan Sertifikasi — pola pengulangan ekstraksi (3 Desember 2026)

Sumber:
- ID homepage: https://pramatek.co.id/
- EN homepage: https://www.pramatek.co.id/en
- ID Sertifikasi: https://pramatek.co.id/certificate
- EN Sertifikasi: https://www.pramatek.co.id/en/certificate

### Homepage ID dan EN
Pada kedua versi, hasil ekstraksi menunjukkan dua kelompok konten tujuh layanan dengan nama dan deskripsi yang sama: kelompok pertama setelah ringkasan About Us dan kelompok kedua setelah CTA “Lihat Selengkapnya”. Ini memastikan pengulangan di struktur yang diekstrak, tetapi belum memastikan apakah kedua kelompok sama-sama tampil kepada pengunjung atau salah satunya merupakan markup untuk state/viewport lain.

### Halaman Sertifikasi ID dan EN
Kedua halaman menampilkan empat kategori sertifikasi dan daftar berkas dalam pola berulang pada hasil ekstraksi. Versi ID mengurutkan ISO/IEC 17025, PJK3, Registrasi KLH, ISO 9001. Versi EN mengurutkan ISO 9001, Registrasi KLH, PJK3, ISO/IEC 17025. Pengulangan kelompok kategori muncul berulang beberapa kali, bukan hanya sekali.

Percobaan mengikuti tautan navigasi kategori pada halaman ID kembali menghasilkan URL halaman Sertifikasi dengan konten penuh; alat penelusuran tidak memperlihatkan state visual atau perubahan scroll. Karena itu belum dapat disimpulkan bahwa navigasi tersebut tab, accordion, anchor, atau sekadar tautan yang memuat ulang halaman.

### Tindak lanjut
- [ ] Screenshot seluruh halaman Sertifikasi ID dan EN pada desktop untuk melihat apakah panel konten tampil berulang atau hanya satu panel aktif.
- [ ] Periksa perilaku klik kategori dan posisi scroll.
- [ ] Ulangi pemeriksaan pada mobile.
- [ ] Cocokkan urutan visual kategori dengan urutan yang dimaksud pemilik.
- [ ] Jangan menafsirkan pengulangan DOM sebagai duplikasi visual tanpa bukti browser.


## 14. Verifikasi ulang halaman Kontak ID–EN dan tujuan peta tertanam (3 Desember 2026)

Halaman kontak EN berhasil dibuka melalui host non-www:
- ID: https://pramatek.co.id/contact-us
- EN: https://pramatek.co.id/en/contact-us

Kedua versi memperlihatkan struktur yang sepadan:
- Visual pengenal kontak.
- Heading dan pengantar form.
- Empat field: nama, email, telepon, pesan.
- Tombol Kirim/Submit.
- Alamat kantor, peta Google Maps, telepon, WhatsApp, email, footer, dan logo sertifikasi.

URL iframe Google Maps yang tertaut pada kedua halaman mengarah ke lokasi bernama **PT Pramatek Andal Analitika** dengan koordinat yang ter-encode pada URL: sekitar latitude -6.2719008 dan longitude 106.9486419. Place ID yang tampak pada URL: 0x2e698d0cf89040a7:0x79ac8d9c8a2c530b. Ini mengonfirmasi bahwa kedua halaman menggunakan target peta yang sama; bukan verifikasi independen terhadap akurasi pin di lapangan.

Alamat teks yang ditampilkan pada kedua halaman: Jl. Dr. Ratna No. 108 A, Jatikramat, Jatiasih, Kota Bekasi 17421, Jawa Barat, Indonesia.

Batas audit:
- Form hanya terlihat memiliki field dan tombol; pengiriman, validasi, anti-spam, dan pesan sukses/gagal belum diuji.
- Peta hanya diverifikasi dari target iframe dan nama tempat pada URL, bukan inspeksi visual pin atau navigasi rute.
- Host www untuk URL kontak EN sempat tidak dapat dibaca oleh alat; host non-www berhasil dibuka.

 
## 15. Revalidasi ekstraksi publik dan anomali judul halaman (3 Desember 2026)

Empat URL dibuka ulang melalui pemeriksaan halaman publik:
- Homepage ID: https://pramatek.co.id/
- Homepage EN: https://pramatek.co.id/en
- Profil ID: https://pramatek.co.id/about-us
- Sertifikasi ID: https://pramatek.co.id/certificate

### Hasil revalidasi
1. Homepage ID kembali memperlihatkan dua kelompok konten tujuh layanan pada hasil ekstraksi: kelompok utama dan kelompok setelah CTA. Ini konsisten dengan catatan sebelumnya, bukan bukti dua kelompok tampil bersamaan di layar.
2. Homepage EN memperlihatkan pola dua kelompok tujuh layanan yang sama. Namun snapshot yang disediakan alat pemeriksaan untuk URL ini memiliki usia crawl sekitar lima bulan. Tandai sebagai bukti snapshot lama; perlu buka ulang melalui browser/akses langsung untuk memastikan kondisi EN terkini.
3. Halaman Sertifikasi ID menampilkan empat pengulangan kelompok kategori dan daftar file pada hasil ekstraksi (empat rangkaian kategori/daftar berkas). Ini memperinci temuan pola berulang sebelumnya, tetapi belum membuktikan empat panel terlihat bersamaan atau menentukan apakah penyebabnya tab, accordion, carousel, atau markup responsif.
4. URL /about-us menampilkan isi Profil Perusahaan, Visi & Misi, Core Value, Mengapa Kami?, dan Komitmen. Akan tetapi judul halaman yang dikembalikan alat pemeriksaan adalah “Kontak Kami - PT Pramatek Andal Analitika”. Ini anomali pada label judul hasil pemeriksaan; belum dapat dipastikan apakah berasal dari elemen <title> aktual, metadata cache, atau pelabelan alat. Perlu verifikasi head HTML/browser sebelum menyatakan title SEO salah.

### Tindak lanjut yang ditambahkan
- [ ] Buka ulang homepage EN dan halaman EN terkait melalui browser/akses langsung dengan bukti tanggal pemeriksaan yang mutakhir.
- [ ] Periksa elemen <title>, meta description, canonical, dan hreflang aktual pada halaman /about-us.
- [ ] Ambil screenshot Sertifikasi ID/EN desktop dan mobile untuk memastikan jumlah panel yang benar-benar terlihat.
- [ ] Jangan mengubah konten atau menghapus blok berulang sebelum penyebab tampilan dibuktikan.

Batas audit tetap: pemeriksaan ini berupa ekstraksi halaman publik, bukan screenshot pixel-level, bukan pemeriksaan computed CSS, dan bukan uji interaksi browser.


## 16. Revalidasi halaman Profil Perusahaan EN dan label judul (3 Desember 2026)

URL EN berhasil dibuka kembali pada pemeriksaan bertanggal hari ini:
- ID: https://pramatek.co.id/about-us
- EN: https://pramatek.co.id/en/about-us

Isi EN memuat bagian Company Profile, Vision & Mission, Core Values, Why Choose Us?, dan Our Commitments. Struktur bagian utama sepadan dengan halaman ID.

Pemeriksaan ulang memperkuat temuan editorial sebelumnya:
- Uraian Ketidakberpihakan pada halaman ID sama persis dengan uraian Kerahasiaan Informasi.
- Uraian Impartiality pada halaman EN menjelaskan objektivitas proses pengujian dan konsultasi.
- Uraian Responsible Governance pada EN menjelaskan proses kerja konsisten, terstruktur, dan akuntabel; sedangkan pada ID uraian objektivitas justru ditempatkan di bawah heading Tata Kelola yang Bertanggung Jawab.
- Ini adalah perbedaan penempatan/makna redaksi yang harus dikonfirmasi pemilik, bukan dasar untuk mengubah konten tanpa persetujuan.

Label judul hasil pemeriksaan untuk kedua URL profil (ID dan EN) sama-sama berbunyi “Kontak Kami - PT Pramatek Andal Analitika”, sementara isi halaman jelas merupakan profil perusahaan. Catat sebagai anomali label judul pada hasil pemeriksaan. Elemen <title> aktual, canonical, meta description, dan hreflang belum diperiksa langsung sehingga status SEO tetap perlu verifikasi HTML/browser.

Bukti halaman EN yang dibuka saat pemeriksaan ini bertanggal crawl hari ini; catatan snapshot lama pada homepage EN tidak boleh digeneralisasi ke halaman profil EN.

 
## 17. Konfirmasi judul halaman Profil dan Kontak ID–EN (3 Desember 2026)

Pembukaan langsung empat URL berikut menghasilkan label judul halaman yang sama, “Kontak Kami - PT Pramatek Andal Analitika”:
- https://pramatek.co.id/about-us
- https://pramatek.co.id/en/about-us
- https://pramatek.co.id/contact-us
- https://pramatek.co.id/en/contact-us

Namun isi halaman /about-us dan /en/about-us adalah Company Profile, Vision & Mission, Core Values, Why Choose Us?, dan Commitments; sedangkan dua URL contact berisi formulir Contact Us. Dengan demikian, label judul yang dikembalikan untuk halaman profil sama dengan halaman kontak dan tidak mencerminkan isi halaman. Catat sebagai anomali judul halaman yang terkonfirmasi pada hasil pembukaan publik. Pemeriksaan source HTML mentah masih diperlukan untuk memastikan apakah kesalahan berada pada elemen <title>, metadata cache, atau lapisan penamaan crawl.

### Temuan editorial profil ID yang terlihat langsung
- Teks di bawah heading “Ketidakberpihakan” identik dengan teks “Kerahasiaan Informasi”.
- Teks di bawah “Tata Kelola yang Bertanggung Jawab” menjelaskan objektivitas pengujian dan konsultasi, sementara pada halaman EN isi objektivitas berada di bawah “Impartiality”; “Responsible Governance” EN menjelaskan proses kerja yang konsisten, terstruktur, dan akuntabel.
- Ada typo pada bagian “Mengapa Kami?”: “menentuakan” (seharusnya diperiksa dan disetujui redaksi pemilik).

Halaman EN memperlihatkan uraian komitmen yang berbeda dan lebih konsisten dengan heading masing-masing. Jadikan sebagai bahan review editorial, bukan koreksi otomatis tanpa persetujuan pemilik.

 
## 18. Revalidasi homepage ID–EN (3 Desember 2026)

Kedua homepage dibuka langsung:
- ID: https://pramatek.co.id/
- EN: https://pramatek.co.id/en

Hasil ekstraksi hari ini:
- ID memuat tiga image hero berurutan Image 1, Image 2, Image 3; EN memuat Image 3, Image 2, Image 1. Belum diketahui apakah ini urutan tayang slider atau urutan DOM.
- Keduanya memuat kelompok tujuh layanan dua kali, satu sebelum dan satu setelah CTA “Lihat Selengkapnya”. Pada halaman EN, teks CTA juga masih “Lihat Selengkapnya”, belum diterjemahkan.
- Judul halaman yang dikembalikan sesuai bahasa: “Pramatek | Konsultan dan Laboratorium Lingkungan” pada ID dan “Environmental Consulting & Laboratory | Pramatek” pada EN.
- Footer masih mencantumkan copyright © 2024 pada kedua bahasa.

Tindak lanjut:
- [ ] Periksa screenshot dan DOM untuk memastikan apakah kelompok layanan kedua tampil ganda atau merupakan markup panel/responsif.
- [ ] Konfirmasi teks CTA bahasa Inggris yang seharusnya.
- [ ] Verifikasi urutan slide sebenarnya pada browser, termasuk autoplay dan kontrol.
- [ ] Konfirmasi apakah copyright 2024 memang dipertahankan.


 
## 19. Koreksi aset gambar Profil Perusahaan (3 Desember 2026)

Klik gambar “Tentang Kami” dari halaman ID dan EN mengarah ke URL identik: https://pramatek.co.id/assets/image/about-us-image.webp. Gambar menampilkan dua personel di depan signage Pramatek dan ornamen gelombang biru/toska. URL sebelumnya yang tercatat pada inventaris lama (/storage/landing-page/about-us/...) tidak menjadi target gambar aktual pada kedua halaman saat pemeriksaan. Detail dan koreksi referensi aset dicatat di docs/04. Tidak ada pasangan aset terpisah per bahasa untuk banner profil.


## 20. Verifikasi fungsi CTA layanan homepage ID–EN (3 Desember 2026)

Tautan “Lihat Selengkapnya” di homepage ID diklik dan kembali ke https://pramatek.co.id/. Tautan dengan label sama di homepage EN diklik dan kembali ke https://pramatek.co.id/en. Artinya kedua CTA saat ini merupakan self-link ke homepage, bukan navigasi ke halaman indeks layanan. Ini perlu masuk daftar konfirmasi/perbaikan pemilik. Percobaan membuka /services dan /en/services secara langsung tidak berhasil melalui alat pemeriksaan, sehingga status keberadaan route indeks tersebut tetap belum dipastikan. Temuan ini didasarkan pada target href yang diikuti, bukan dugaan dari teks CTA.


## 21. Keputusan penutupan Tahap 3/5 — 3 Desember 2026

**Status: SELESAI untuk audit publik yang dapat diakses; gap verifikasi eksternal/teknis tetap terbuka dan diturunkan sebagai tindak lanjut.**

Dasar keputusan:
- Peta 11 kelompok halaman utama ID tersedia pada docs/01; halaman EN yang tersedia telah dipasangkan dan diperiksa sejauh akses memungkinkan.
- Pola navigasi, template halaman umum, tujuh halaman layanan, homepage, profil, sertifikasi, dan kontak telah dicatat.
- Tujuh pasangan halaman detail layanan ID–EN telah dibandingkan. Aset hero layanan 7/7 pada masing-masing bahasa telah dilihat; aset utama lain yang ditemukan beserta URL-nya tercatat pada docs/04.
- Setiap gap visual/teknis yang belum dapat dibuktikan ditulis eksplisit sebagai belum diketahui/belum terukur/menunggu persetujuan pemilik. Tidak ada kesimpulan visual pixel-level yang dibuat tanpa screenshot.

### Gap yang diteruskan
1. Screenshot desktop/mobile dan verifikasi crop/varian responsif.
2. Browser/DevTools: CSS, computed styles, font, warna, ikon, favicon/manifest, dropdown, hamburger, slider, kategori sertifikasi, urutan visual, dan metadata SEO aktual.
3. Metadata file aset: dimensi, byte, rasio, alt text, srcset/sizes, dan hak penggunaan.
4. Pengujian form dengan prosedur aman dan persetujuan pemilik.
5. Pengesahan redaksi, terjemahan, urutan konten, dan dokumen sertifikasi oleh pemilik.

Gap di atas tidak ditandai selesai karena memang belum diuji/disetujui. Checklist yang belum dicentang adalah daftar kerja tindak lanjut, bukan pekerjaan inventarisasi halaman yang perlu diulang. Tahap 4/5 tetap terpisah dan belum difinalisasi; implementasi Astro tidak dimulai.
