# Audit Visual dan Layout — Pramatek

Tanggal pemeriksaan: 2026-12-03  
Sumber utama: https://www.pramatek.co.id/

## Status dan metode

Audit ini menggunakan struktur halaman yang dapat diekstrak dari halaman publik dan tautan aset yang tertanam. Pemeriksaan ini **belum setara dengan inspeksi screenshot pixel-perfect**: ukuran font, kode warna, jarak, breakpoint, animasi, hover state, dan komposisi visual presisi masih perlu pemeriksaan browser pada desktop dan mobile.

## 1. Header dan navigasi global

Halaman beranda memperlihatkan struktur navigasi berikut:

- Logo Pramatek.
- Beranda.
- Tentang Kami, dengan submenu:
  - Profil Perusahaan.
  - Sertifikasi.
- Layanan Kami, dengan tujuh submenu layanan.
- Kontak.
- Pemilih bahasa: Indonesia dan English.

Temuan implementasi:
- Menu layanan merupakan dropdown/kelompok navigasi, bukan hanya daftar kartu di halaman beranda.
- Menu Tentang Kami juga memiliki submenu Sertifikasi.
- Pemilih bahasa terlihat di navigasi dan menampilkan pilihan Indonesia serta English.
- Halaman kontak yang diekstrak memperlihatkan header ringkas berbeda dalam urutan tautan yang terbaca. Perlu pemeriksaan visual untuk memastikan apakah ini variasi template atau efek ekstraksi halaman.

Rekomendasi Astro:
- Komponen `SiteHeader.astro` dengan menu data-driven.
- Komponen `LanguageSwitcher.astro` dengan pasangan route yang benar.
- Navigasi mobile perlu dirancang dan diuji terpisah; perilakunya belum terverifikasi.

## 2. Beranda

Urutan elemen yang terdeteksi:
1. Header dan navigasi.
2. Tiga slide/visual hero (diberi label Image: 1, Image: 2, Image: 3 oleh ekstraksi).
3. Visual pendamping bagian Tentang Kami.
4. Ringkasan profil perusahaan.
5. Bagian Layanan Kami dengan tujuh layanan.
6. CTA “Lihat Selengkapnya”.
7. Daftar/ulang konten layanan yang juga muncul dalam ekstraksi halaman.
8. Footer dengan kontak dan aset sertifikasi.

Catatan:
- Teks hero tidak terbaca dari ekstraksi. Perlu dilihat langsung pada gambar slide.
- Duplikasi daftar layanan pada ekstraksi bisa merupakan bagian layout yang berbeda atau pengulangan DOM; jangan langsung dianggap duplikasi visual sebelum inspeksi browser.
- Slider teridentifikasi dari tiga aset gambar terpisah. Autoplay, navigasi panah/dots, swipe, dan durasi belum diuji.

## 3. Halaman profil perusahaan

Bagian konten yang diketahui:
- Profil Perusahaan.
- Visi & Misi.
- Mengapa Kami?
- Komitmen.
- Sertifikasi (tautan navigasi).

Aset visual:
- Satu gambar bagian About Us terdeteksi.
- Empat gambar/tautan sertifikasi muncul pada footer.

Belum terverifikasi:
- Apakah halaman sertifikasi merupakan halaman mandiri atau anchor di halaman profil.
- Susunan kartu, ikon, ilustrasi, dan galeri sertifikat.
- Interaksi lightbox atau unduhan sertifikat.

## 4. Halaman kontak

Urutan elemen hasil ekstraksi:
1. Header.
2. Gambar/visual “Kontak Kami”.
3. Heading “Hubungi kami” dan kalimat pengantar.
4. Form Nama, Alamat Email, Nomor telepon, Pesan, tombol Kirim.
5. Informasi alamat.
6. Iframe Google Maps.
7. Nomor telepon dan WhatsApp.
8. Email.
9. Footer.

Implementasi Astro:
- Form perlu integrasi endpoint/backend atau layanan form; Astro statis sendiri tidak otomatis mengirim pesan.
- Embed peta harus mempertimbangkan privasi, consent bila dibutuhkan, dan fallback berupa tautan peta.
- Validasi, loading, pesan sukses/gagal, serta anti-spam harus dirancang.

## 5. Halaman detail layanan

Pola umum dari konten yang diperiksa:
- Header global.
- Gambar pengenal layanan.
- Judul.
- Deskripsi ringkas.
- Subheading dan kelompok parameter/dokumen.
- Footer dan akses cepat.

Tiap layanan memiliki struktur isi yang berbeda. Hindari memaksakan semua daftar menjadi komponen yang sama persis; gunakan field konten fleksibel (intro, sections, groups, list, notes, CTA).

## 6. Footer global

Elemen yang terdeteksi:
- Logo/footer logo.
- Alamat kantor.
- Telepon.
- WhatsApp.
- Email.
- Akses Cepat: Beranda, Tentang Kami, Kontak.
- Empat aset sertifikasi/registrasi.
- Copyright “© 2024 PT. Pramatek Andal Analitika. All rights reserved”.

Rekomendasi:
- `SiteFooter.astro` data-driven.
- Link telepon gunakan `tel:`, email `mailto:`, WhatsApp menggunakan URL resmi.
- Pastikan teks copyright/tahun ditentukan sesuai kebutuhan pemilik situs, bukan otomatis diasumsikan mengikuti tahun sistem.

## 7. Design system — belum terukur

Belum ada pengukuran yang dapat dipertanggungjawabkan untuk:
- Palet warna (HEX/RGB).
- Font family, weight, ukuran, line-height.
- Lebar container dan grid.
- Radius, shadow, border.
- Spacing scale.
- Breakpoint.
- Aspect ratio gambar.
- State hover/focus/active.

Jangan menetapkan angka final hanya dari dugaan. Tahap visual berikutnya perlu screenshot viewport desktop dan mobile atau akses inspeksi browser yang dapat membaca CSS terhitung.

## 8. Checklist inspeksi visual lanjutan

- [ ] Beranda desktop 1440px.
- [ ] Beranda mobile 390px.
- [ ] Header sticky atau non-sticky.
- [ ] Dropdown desktop hover/click dan keyboard.
- [ ] Menu mobile dan tombol hamburger.
- [ ] Hero slider: kontrol, autoplay, transisi, teks.
- [ ] Profil: urutan section, gambar, sertifikasi.
- [ ] Tujuh halaman layanan: hero, daftar, CTA, tautan silang.
- [ ] Kontak: form, peta, layout.
- [ ] Footer desktop/mobile.
- [ ] Focus state, kontras, reduced motion, alt text.

## Sumber

- Beranda dan struktur navigasi: https://www.pramatek.co.id/
- Profil perusahaan: https://www.pramatek.co.id/about-us
- Kontak: https://pramatek.co.id/contact-us
- Halaman layanan terdaftar di `01-peta-situs.md`.

## 8. Pembaruan audit struktur halaman detail layanan (3 Desember 2026)

Pemeriksaan halaman detail melalui navigasi dan tautan internal menunjukkan pola struktur yang konsisten pada halaman layanan yang berhasil dibuka:

1. Header dengan menu/dropdown tujuh layanan, logo, dan pilihan bahasa.
2. Gambar pengenal layanan di bagian awal konten.
3. Judul halaman dan paragraf deskripsi.
4. Subjudul kategori dan daftar parameter/ruang lingkup yang berbeda menurut layanan.
5. Tautan Our Services/Layanan Kami yang mengarah ke tujuh layanan.
6. Footer dengan alamat, telepon, WhatsApp, email, quick access, dan empat aset sertifikasi.

Contoh yang diperiksa langsung: Environmental Consulting & Licensing, Environmental Laboratory, OHS Workplace Environmental Testing, Greenship Building Assessment, Wastewater Quality Monitoring, RoHS & SoC Test, dan Biomonitoring. Sumber halaman detail dan gambar spesifik dicatat di docs/11-pemetaan-multilingual-dan-aset-layanan.md.

### Batas audit visual

Struktur dan urutan konten di atas berasal dari ekstraksi halaman dan pembukaan gambar tertaut. Ini belum menjadi audit pixel-perfect. Screenshot desktop/mobile, ukuran font, warna, jarak, breakpoint, perilaku dropdown/slider, hover/focus, crop gambar, dan perbedaan layout responsif masih perlu diperiksa. Jangan menganggap urutan teks hasil ekstraksi sebagai ukuran/posisi visual final.

## 9. Pemeriksaan ulang beranda ID/EN dan profil (3 Desember 2026)

Pemeriksaan ulang ekstraksi halaman publik memberikan beberapa temuan tambahan:

- Beranda ID dan EN sama-sama menampilkan navigasi layanan berisi tujuh item, pilihan bahasa, tiga gambar hero, gambar About Us, ringkasan profil, daftar tujuh layanan, CTA, footer, alamat, telepon, WhatsApp, email, dan empat gambar sertifikasi.
- Ekstraksi teks menampilkan daftar tujuh layanan dua kali pada masing-masing homepage. Ini belum membuktikan bahwa pengunjung melihat duplikasi; kemungkinan perlu diperiksa apakah terdapat dua section atau markup berbeda untuk breakpoint.
- Pada hasil ekstraksi, urutan gambar hero EN tercatat 3, 2, 1 sedangkan ID 1, 2, 3. Urutan DOM/ekstraksi belum tentu sama dengan urutan tayang slider; perlu cek browser.
- Urutan empat gambar sertifikasi footer juga berbeda antara hasil ekstraksi ID dan EN.
- Halaman profil ID memuat bagian Profil Perusahaan, Visi & Misi, Core Value, Mengapa Kami?, Komitmen, serta anchor/tautan Sertifikasi.
- Pada bagian Komitmen profil ID, teks Ketidakberpihakan terlihat sama dengan uraian Kerahasiaan Informasi, sedangkan uraian objektivitas berada di bawah Tata Kelola yang Bertanggung Jawab. Tandai sebagai potensi kesalahan konten dan minta konfirmasi redaksi pemilik.

Sumber pemeriksaan:
- https://pramatek.co.id/
- https://www.pramatek.co.id/en
- https://pramatek.co.id/about-us
- https://www.pramatek.co.id/en/about-us

Batasan: halaman EN profil terkena bot verification saat pemeriksaan terakhir. Temuan ini tidak mengonfirmasi parity paragraf lengkap ID–EN.

## 10. Status pemeriksaan visual terbaru

Belum tersedia bukti screenshot viewport desktop/mobile yang bisa dianalisis. Karena itu seluruh detail pixel-level (warna, font, ukuran, jarak, breakpoint, crop, hover/focus, sticky header, kontrol slider, dan menu mobile) tetap berstatus belum terukur. Pemeriksaan favicon dan pengukuran file aset juga belum menghasilkan data yang dapat dipertanggungjawabkan. Lihat docs/11 dan docs/04 untuk status aset serta keterbatasan pengukuran.


## 11. Status perbandingan konten ID–EN seluruh layanan (3 Desember 2026)

Semua tujuh pasangan halaman detail layanan kini telah dibandingkan pada tingkat paragraf pengantar, heading, dan daftar parameter/ruang lingkup. Rincian per layanan serta daftar istilah/typo yang perlu persetujuan pemilik dicatat di docs/11-pemetaan-multilingual-dan-aset-layanan.md.

Temuan tambahan dari pembukaan ulang halaman:
- Pada footer halaman ID, urutan empat aset sertifikasi yang diekstrak adalah ISO/IEC 17025, ISO 9001, Registrasi Laboratorium Lingkungan, PJK3. Pada footer EN, urutan yang diekstrak adalah ISO/IEC 17025, PJK3, Registrasi Laboratorium Lingkungan, ISO 9001. Perlu konfirmasi apakah ini memang urutan visual yang diinginkan.
- Halaman K3 EN menampilkan item "Sanitation hygiene assessment", "Indoor air quality testing", dan "SUKET processing and submission to Disnaker", yang sepadan dengan tiga item "Lainnya" pada ID.
- Perbedaan konten Greenship, Biomonitoring, K3, dan RoHS yang perlu review editorial telah ditambahkan ke dokumen multilingual.

Status: audit parity teks tujuh layanan selesai pada tingkat ekstraksi. Audit visual screenshot, typography, warna, responsif, dan interaksi tetap terbuka.


## 12. Inspeksi visual langsung aset hero (3 Desember 2026)

Pada pemeriksaan lanjutan, alat penelusuran berhasil membuka tiga aset hero homepage Indonesia sebagai gambar:
- Slide “Selamat Datang di Pramatek”: foto tim berdiskusi di depan laptop; teks judul dan uraian tertanam di dalam gambar.
- Slide “Lebih Dari Sekedar ‘Pengujian’”: foto konsultasi/diskusi; judul dan uraian tertanam di dalam gambar.
- Slide “Cost-Effective”: foto aktivitas laboratorium; judul dan uraian tertanam di dalam gambar.

Versi Inggris menggunakan tiga file gambar berbeda, bukan sekadar gambar ID dengan teks HTML yang diterjemahkan:
- “Welcome to Pramatek”.
- “More Than Just ‘Testing’”.
- “Cost-Effective”.

Artinya, untuk reproduksi multilingual, hero perlu menyimpan pasangan aset ID/EN secara eksplisit. Jangan menukar bahasa hanya pada teks HTML jika teks utama memang menjadi bagian dari gambar. URL EN:
- https://www.pramatek.co.id/storage/sliders/Nr9LuIVm4J8z0VRbFmfpemMyxlay2dHeG4Tao7Gz.webp
- https://www.pramatek.co.id/storage/sliders/IETsE2RVP4DRN91AmUfal3DG8nUgrxyKi071P5da.webp
- https://www.pramatek.co.id/storage/sliders/1CCQB831mQRY03Kg806hjEKBQXTvPwhG08oarC3k.webp

URL ID telah dicatat pada docs/04-inventaris-aset.md.

### Inspeksi visual hero layanan yang berhasil

Dari tujuh URL hero layanan, seluruh tujuh berhasil ditampilkan sebagai gambar melalui tautan langsung pada masing-masing halaman:
- Laboratorium Lingkungan: foto beberapa personel bekerja dengan instrumen laboratorium.
- Greenship Building Assessment: petugas melakukan pengukuran/inspeksi lingkungan luar ruangan.
- Biomonitoring: close-up tangan ber-sarung tangan menangani sampel/peralatan laboratorium.

Empat gambar yang sebelumnya belum terlihat kemudian berhasil dibuka dari tautan image langsung pada halaman: Konsultasi & Perizinan (konsultasi melalui laptop), Riksa Uji K3 (diskusi tim), Pemantauan Air Limbah (pengambilan sampel di instalasi), dan RoHS & SoC (pengujian instrumen laboratorium). Visual 7/7 hero layanan kini telah diperiksa.

### Implikasi visual dan konten

- Banner hero menggunakan teks yang menyatu dengan gambar. Untuk aksesibilitas, teks HTML alternatif/heading yang setara tetap perlu disediakan; jangan mengandalkan gambar saja untuk menyampaikan pesan.
- Versi ID dan EN memiliki file hero berbeda; model data perlu memiliki pasangan aset per bahasa.
- Beberapa foto hero layanan memiliki ornamen gelombang biru/toska pada bagian bawah. Ini elemen desain yang terlihat pada aset yang berhasil dibuka, bukan hasil pengukuran CSS.
- Dimensi piksel, ukuran byte, crop responsif, dan hak penggunaan aset masih belum diukur/diverifikasi.

Sumber pemeriksaan: halaman beranda ID/EN dan URL gambar yang tertaut pada halaman publik. Pemeriksaan ini mengonfirmasi isi gambar yang dapat dibuka, bukan urutan tayang slider, autoplay, breakpoint, atau computed style.


## 13. Pemeriksaan langsung logo sertifikasi footer ID–EN (3 Desember 2026)

Empat aset footer pada versi ID dan empat aset pada versi EN berhasil dibuka sebagai gambar. Secara visual, aset tersebut berupa marka KAN/ISO/IEC 17025, logo ISO 9001:2015, identitas Registrasi Laboratorium Lingkungan/KLH, dan simbol PJK3. File EN berbeda URL dari file ID meskipun masing-masing menampilkan marka yang sepadan.

Urutan aset yang diekstrak dari homepage:
- ID: KAN/ISO/IEC 17025, ISO 9001, KLH, PJK3.
- EN: KAN/ISO/IEC 17025, PJK3, KLH, ISO 9001.

URL pasangan dan pemetaan lengkap dicatat di docs/04-inventaris-aset.md. Perlu dibedakan antara logo/marka footer dan PDF/berkas sertifikat resmi pada halaman Sertifikasi. Urutan ekstraksi ini belum membuktikan urutan posisi visual final di browser.


## 14. Perbandingan hero layanan ID–EN

Seluruh tujuh gambar hero layanan pada halaman ID dan seluruh tujuh gambar hero layanan pada halaman EN telah dibuka melalui tautan gambar langsung. Tiga layanan menggunakan URL yang sama lintas bahasa (Laboratorium, Biomonitoring, Greenship); empat layanan menggunakan URL berbeda tetapi adegan foto terlihat sepadan (Konsultasi, Pemantauan Air Limbah, Riksa Uji K3, RoHS & SoC). Matriks URL pasangan lengkap ada di docs/04-inventaris-aset.md.

Perbandingan ini hanya menilai isi visual yang tampak. Tidak membuktikan kesamaan file byte, resolusi, crop responsif, lisensi, atau izin pemakaian.


## 15. Status favicon dan stylesheet setelah pemeriksaan ulang

Kandidat favicon dan manifest diuji pada host www dan non-www, tetapi tidak berhasil dibuka melalui alat pemeriksaan. Status ikon situs tetap belum diketahui. CSS mentah, computed styles, font-family, dan palet warna belum dapat diekstrak dari tampilan halaman yang tersedia. Nilai warna/font tidak ditetapkan berdasarkan perkiraan.


## 16. Pemeriksaan ulang pola pengulangan konten beranda dan Sertifikasi ID–EN (3 Desember 2026)

Halaman publik dibuka ulang pada host ID dan EN. Hasil ekstraksi yang tersedia menunjukkan pola berikut:

### Beranda
- Homepage ID memuat daftar tujuh layanan sekali pada rentang bagian layanan utama, lalu kelompok tujuh item yang sama muncul kembali setelah CTA “Lihat Selengkapnya”.
- Homepage EN menunjukkan pola yang sama: tujuh layanan pada bagian utama dan kelompok yang sama muncul kembali setelah CTA.
- Urutan hero dalam hasil ekstraksi EN terbaca 3, 2, 1 sedangkan ID 1, 2, 3. Ini belum membuktikan urutan tayang slider.

### Sertifikasi
- Halaman Sertifikasi ID menampilkan kelompok empat kategori (ISO/IEC 17025, PJK3, Registrasi KLH, ISO 9001) berulang dalam hasil ekstraksi.
- Halaman EN juga menampilkan kelompok kategori sertifikasi berulang, dengan urutan kategori berbeda dari versi ID.
- Tautan navigasi kategori yang diikuti melalui alat pemeriksaan kembali menghasilkan URL halaman Sertifikasi yang sama dan konten penuh; alat ini tidak menampilkan perubahan state/scroll yang cukup untuk membuktikan perilaku tab atau accordion.

### Batas interpretasi
Pengulangan tersebut merupakan **fakta pada hasil ekstraksi konten/DOM yang tersedia**, bukan bukti bahwa semua blok terlihat sekaligus pada layar. Bisa berasal dari panel tersembunyi, template tab/accordion, elemen responsif ganda, atau struktur lain. Tanpa screenshot dan inspeksi browser, status visualnya tetap belum terkonfirmasi. Jangan menghapus atau menggandakan konten berdasarkan hasil ekstraksi semata.


## 17. Pemeriksaan ulang halaman Kontak multilingual dan peta

Halaman Kontak EN berhasil diakses pada host non-www, dan strukturnya sepadan dengan halaman ID: empat field form (nama, email, telepon, pesan), tombol submit, alamat, peta, telepon, WhatsApp, email, dan footer.

Kedua halaman menautkan iframe Google Maps yang sama, dengan label tempat PT Pramatek Andal Analitika dan koordinat URL sekitar -6.2719008, 106.9486419. Ini mengonfirmasi konsistensi target embed ID–EN, tetapi tidak mengonfirmasi tampilan peta, ketepatan pin, maupun perilaku responsif iframe.

Form belum diuji pengirimannya. Lihat docs/13 untuk rincian dan batas audit.

 
## 18. Revalidasi ekstraksi halaman publik (3 Desember 2026)

Halaman homepage ID, homepage EN, profil ID, dan Sertifikasi ID dibuka ulang melalui pemeriksaan halaman publik. Hasil yang terlihat konsisten dengan temuan sebelumnya:
- Homepage ID kembali menampilkan dua kelompok konten tujuh layanan pada hasil ekstraksi (bagian utama dan kelompok setelah CTA).
- Homepage EN juga menampilkan dua kelompok tujuh layanan pada hasil ekstraksi. Snapshot EN yang tersedia bertanggal crawl sekitar lima bulan sebelum pemeriksaan ini; karena itu tidak diperlakukan sebagai bukti kondisi EN terkini.
- Halaman Sertifikasi ID memperlihatkan empat kelompok struktur kategori/daftar berkas yang berulang dalam hasil ekstraksi (rentang pertama sampai keempat). Ini memperjelas pola ekstraksi, tetapi tidak membuktikan bahwa empat kelompok tampil bersamaan secara visual.
- Halaman /about-us menampilkan isi profil perusahaan, tetapi judul halaman yang diberikan alat pemeriksaan berbunyi “Kontak Kami - PT Pramatek Andal Analitika”. Ketidaksesuaian label judul dan isi ini perlu diperiksa melalui elemen <title> aktual pada HTML/browser; jangan langsung menyimpulkan bahwa title SEO situs memang salah.

Sumber pemeriksaan:
- https://pramatek.co.id/
- https://pramatek.co.id/en
- https://pramatek.co.id/about-us
- https://pramatek.co.id/certificate

Batas interpretasi: pemeriksaan ini merupakan ekstraksi teks/struktur halaman, bukan screenshot atau inspeksi head/CSS browser. Status screenshot desktop/mobile, computed styles, urutan tayang slider, interaksi, dan metadata aset tetap belum terselesaikan.

 
## 19. Revalidasi homepage ID–EN dan CTA (3 Desember 2026)

Homepage ID dan EN berhasil dibuka ulang pada tanggal pemeriksaan ini.

Temuan:
- Homepage ID menampilkan tiga gambar hero pada hasil ekstraksi dalam urutan Image 1, Image 2, Image 3.
- Homepage EN menampilkan tiga gambar hero dalam urutan Image 3, Image 2, Image 1. Ini hanya urutan ekstraksi halaman; urutan slide yang tampil ke pengunjung belum dipastikan.
- Kedua homepage menampilkan kelompok tujuh layanan, CTA, lalu kelompok tujuh layanan yang sama kembali dalam hasil ekstraksi. Belum terbukti apakah kelompok kedua terlihat bersamaan, merupakan markup untuk breakpoint lain, atau panel tersembunyi.
- CTA setelah kelompok layanan menggunakan teks “Lihat Selengkapnya” pada halaman ID dan EN; label pada halaman EN belum diterjemahkan dalam hasil ekstraksi.
- Judul halaman hasil pembukaan berbeda dan sesuai bahasa: ID “Pramatek | Konsultan dan Laboratorium Lingkungan”; EN “Environmental Consulting & Laboratory | Pramatek”.
- Footer kedua bahasa masih menampilkan copyright tahun 2024.

Sumber:
- https://pramatek.co.id/
- https://pramatek.co.id/en

Batas: tidak ada screenshot atau inspeksi interaksi slider/CTA pada pemeriksaan ini. Jangan menyimpulkan urutan visual hero atau pengulangan tampilan dari urutan ekstraksi saja.

 
## 20. Verifikasi URL aktual gambar Profil Perusahaan ID–EN (3 Desember 2026)

Tautan gambar pada halaman Profil Perusahaan ID dan EN diikuti langsung. Kedua halaman menggunakan URL yang sama, https://pramatek.co.id/assets/image/about-us-image.webp. Aset adalah banner horizontal foto dua personel di depan identitas Pramatek dengan ornamen gelombang biru/toska. Label gambar pada ekstraksi adalah “Tentang Kami”. URL lama di direktori /storage/landing-page/about-us/ yang sebelumnya tercatat sebagai IMG-004 bukan URL yang ditautkan halaman pada pemeriksaan ini. URL aktual dan riwayat koreksi dicatat di docs/04.

 
## 21. Konfirmasi penggunaan ulang logo header/footer ID–EN

Pada halaman Profil Perusahaan ID dan EN, tautan gambar “Logo” di header dan “Footer Logo” di footer merujuk ke target yang sama, https://pramatek.co.id/assets/image/logo-web-2.png. Jadi inventaris tidak lagi menganggap URL footer sebagai aset hilang/terpisah. Variasi logo untuk latar gelap, ikon-only, atau mobile belum dibuktikan. Rincian dicatat pada docs/04.


## 22. Target aktual CTA daftar layanan pada homepage (3 Desember 2026)

Tautan CTA “Lihat Selengkapnya” pada homepage ID dan EN diklik langsung. Keduanya kembali ke URL homepage bahasa masing-masing (ID ke /, EN ke /en), bukan ke indeks layanan. Pada homepage EN, label CTA juga masih menggunakan teks Indonesia. Ini merupakan temuan fungsi navigasi baru, bukan sekadar label yang belum diterjemahkan. Target URL dan batas verifikasi dicatat pada docs/01.


## 21. Penutupan Tahap 3/5 — status dan batas audit (3 Desember 2026)

**Tahap 3/5: SELESAI untuk ruang lingkup audit publik yang dapat diakses.** Seluruh 11 kelompok halaman ID (beranda, profil, sertifikasi, kontak, tujuh layanan) telah dipetakan; pasangan halaman EN yang tersedia telah diperiksa sejauh akses memungkinkan. Perbandingan konten tujuh layanan ID–EN selesai. URL aset utama yang ditemukan, pasangan aset hero, logo, banner profil, dan logo footer tercatat di docs/04; status aset yang belum teridentifikasi ditulis sebagai belum diketahui, bukan dianggap tidak ada.

Penutupan ini mengikuti kriteria dokumen kontrol: gap desktop/mobile dicatat tanpa menebak. Ini **bukan** klaim bahwa inspeksi screenshot/pixel-level, CSS/computed styles, font, warna, favicon/manifest, metadata ukuran file, crop mobile, atau seluruh interaksi browser telah dilakukan.

### Daftar tindak lanjut yang tetap terbuka
- Screenshot desktop/mobile, termasuk halaman Sertifikasi dan minimal satu detail layanan.
- Inspeksi browser/DevTools untuk dropdown, navigasi mobile, slider, kategori sertifikasi, state fokus/hover, urutan visual, title/canonical/hreflang, CSS, font, warna, dan ikon.
- Metadata dimensi, byte, rasio, alt text, serta crop/varian mobile aset utama.
- Pengujian form hanya dengan prosedur aman yang disetujui pemilik.
- Konfirmasi hak penggunaan aset dan persetujuan redaksi/urutan konten ID–EN.

Checklist rinci pada bagian sebelumnya tetap tidak dicentang apabila langkah teknis tersebut memang belum dilakukan. Checklist itu menjadi daftar verifikasi lanjutan, bukan alasan untuk mengulang inventarisasi halaman yang sudah selesai.

Temuan spesifik, anomali, dan keterbatasan tetap berlaku sebagaimana dicatat pada bagian-bagian sebelumnya; jangan mengubah dugaan menjadi fakta atau menghapus temuan hanya karena tahap ditutup.
