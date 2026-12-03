# Pemetaan URL Multilingual dan Audit Aset Layanan

Tanggal pembaruan: 3 Desember 2026  
Branch: `main`

## 1. Matriks pasangan halaman Indonesia–Inggris

Seluruh 11 kelompok halaman utama memiliki URL ID dan EN yang ditemukan melalui navigasi situs atau pembukaan halaman. Keberadaan URL **tidak otomatis membuktikan kesetaraan isi**.

| Halaman | URL Indonesia | URL Inggris | Status |
|---|---|---|---|
| Beranda | https://pramatek.co.id/ | https://www.pramatek.co.id/en | Kedua versi ditemukan |
| Profil | https://pramatek.co.id/about-us | https://www.pramatek.co.id/en/about-us | Kedua URL ditemukan; halaman EN terkena bot verification pada pemeriksaan terakhir |
| Sertifikasi | https://pramatek.co.id/certificate | https://www.pramatek.co.id/en/certificate | Kedua URL ditemukan; daftar dokumen berbeda |
| Kontak | https://pramatek.co.id/contact-us | https://www.pramatek.co.id/en/contact-us | Kedua URL ditemukan; struktur form/kontak teramati |
| Konsultasi & Perizinan Lingkungan | https://pramatek.co.id/services/konsultasi-perizinan-lingkungan | https://pramatek.co.id/en/services/environmental-consulting-licensing | Kedua URL ditemukan |
| Laboratorium Lingkungan | https://pramatek.co.id/services/laboratorium-lingkungan | https://pramatek.co.id/en/services/environmental-laboratory | Kedua URL ditemukan |
| Pemantauan Kualitas Air Limbah | https://pramatek.co.id/services/pemantauan-kualitas-air-limbah | https://pramatek.co.id/en/services/wastewater-quality-monitoring | Kedua URL ditemukan melalui menu EN |
| Riksa Uji K3 Lingkungan Kerja | https://pramatek.co.id/services/riksa-uji-k3-lingkungan-kerja | https://pramatek.co.id/en/services/occupational-health-safety-ohs-workplace-environmental-testing | Kedua URL ditemukan |
| Biomonitoring | https://pramatek.co.id/services/biomonitoring | https://pramatek.co.id/en/services/biomonitoring | Kedua URL ditemukan; akses EN pernah terhambat bot verification di host www dan berhasil melalui host non-www |
| Greenship Building Assessment | https://pramatek.co.id/services/greenship-building-assessment | https://pramatek.co.id/en/services/greenship-building-assessment | Kedua URL ditemukan |
| RoHS & SoC Test | https://pramatek.co.id/services/rohs-soc-test | https://pramatek.co.id/en/services/rohs-soc-testing | Kedua URL ditemukan melalui menu EN |

Menu homepage EN menampilkan pilihan Indonesia dan English, serta tautan About Us, Certification, tujuh layanan, dan Contact. Sumber: https://www.pramatek.co.id/en.

## 2. Temuan parity konten

### Beranda

- Beranda ID dan EN menampilkan tujuh layanan yang sama, dengan nama layanan diterjemahkan.
- Keduanya menampilkan ringkasan profil, daftar layanan, CTA, dan footer.
- Hasil ekstraksi teks menampilkan kelompok tujuh layanan lebih dari sekali pada kedua bahasa. Ini bisa berasal dari dua section atau struktur DOM responsif; belum boleh disimpulkan sebagai duplikasi visual tanpa screenshot.
- Tiga aset hero ditemukan pada kedua versi. Urutan sumber gambar dalam ekstraksi EN berbeda dari ID; belum dipastikan apakah urutan slide, urutan DOM, atau efek slider.
- Footer menampilkan empat gambar sertifikasi, tetapi urutan label di versi EN berbeda dari ID.

### Profil perusahaan

Pada halaman ID yang dibuka, bagian Komitmen menampilkan:
- Kerahasiaan Informasi: uraian kerahasiaan data klien.
- Ketidakberpihakan: uraian yang sama/serupa dengan Kerahasiaan Informasi.
- Tata Kelola yang Bertanggung Jawab: uraian objektivitas pengujian dan konsultasi.

Ini merupakan indikasi kemungkinan salah penempatan teks atau konten duplikat. Minta redaksi final kepada pemilik; jangan mengoreksi terjemahan atau memindahkan paragraf berdasarkan asumsi. URL EN tersedia, tetapi akses terakhir terkena bot verification sehingga perbandingan paragraf lengkap belum dapat diulang.

### Sertifikasi

Halaman ID dan EN memiliki empat kelompok sertifikasi, tetapi berkas dan jumlah dokumen yang ditampilkan berbeda. Rincian URL, metadata dokumen, dan konflik label dicatat di `docs/09-audit-halaman-sertifikasi-dan-kontak.md` dan `docs/10-inventaris-tautan-unduhan.md`.

Perbedaan penting yang perlu konfirmasi pemilik:
- PJK3 pada halaman ID sebelumnya tercatat tanpa berkas, sementara halaman EN menyediakan dokumen.
- Halaman EN menampilkan PDF gabungan Registrasi KLH selain gambar per halaman.
- Dua dokumen ISO 9001 memiliki nama file yang mengandung KAN/UKAS, tetapi isi dokumen yang diperiksa menyebut Bureau Veritas. Jangan menyimpulkan lembaga penerbit dari nama file.

### Kontak

Halaman EN yang diperiksa memiliki field Name, Email Address, Phone Number, Message, tombol Submit, informasi alamat, peta, telepon, WhatsApp, dan email. Padanan struktur ID tercatat di dokumen audit kontak. Perlu uji perilaku submit dan validasi melalui pengujian langsung yang aman; ekstraksi halaman tidak membuktikan bahwa pengiriman form berhasil.

## 3. Aset hero halaman layanan

Tujuh dari tujuh URL gambar spesifik layanan berhasil ditemukan dari tautan yang tertanam pada halaman detail.

| Layanan | URL sumber |
|---|---|
| Konsultasi & Perizinan Lingkungan | https://pramatek.co.id/storage/services/SH5CYcMHp7WaxVECu5NBZyJE7AgrnmPFpsXZkGCK.webp |
| Laboratorium Lingkungan | https://pramatek.co.id/storage/services/QK0iMKu6Y5jWA4tCEetcFUOz6CsK0TZXjNxfOGrl.webp |
| Riksa Uji K3 Lingkungan Kerja | https://pramatek.co.id/storage/services/ZmHfAfTcp0rbquqL05bXagYgENcLTnRGgVCQUTMu.webp |
| Greenship Building Assessment | https://pramatek.co.id/storage/services/ZTOR03DEcY5S0DFen4NbVcIcbzGRsjJ5BX7VSwML.webp |
| Pemantauan Kualitas Air Limbah | https://pramatek.co.id/storage/services/GHvqavEAeQOPO343eGyGBwCC5lGqpN49pty61063.webp |
| RoHS & SoC Test | https://pramatek.co.id/storage/services/tTBdOwCq76nY32aJicidG8u22kB25xXGTfA7JdCB.webp |
| Biomonitoring | https://pramatek.co.id/storage/services/qUb6XPM41df1ssReV44O8Qeu2NFQJdZziyZMsRDi.webp |

URL tersebut adalah aset aktual yang ditautkan halaman, bukan hasil pencarian ilustrasi. Kecocokan foto terhadap layanan, izin penggunaan, dimensi, ukuran file, dan crop mobile belum diverifikasi.

## 4. Aset homepage dan brand yang sudah teridentifikasi

| ID | Peran | URL |
|---|---|---|
| IMG-001 | Homepage hero 1 | https://www.pramatek.co.id/storage/sliders/oSer80BxlOsWRntWbSmqHLTGuAkVMf0ji624cE92.webp |
| IMG-002 | Homepage hero 2 | https://www.pramatek.co.id/storage/sliders/4ubCLmvKnOxRsDorm7Q58hBDhBhcHr51rpL9k8OD.webp |
| IMG-003 | Homepage hero 3 | https://www.pramatek.co.id/storage/sliders/nxCkf0GePZhf2KxAy9SkS7mQ9JvCTomZrw5QYaVF.webp |
| IMG-004 | Visual About Us | https://www.pramatek.co.id/storage/landing-page/about-us/m03AVK6OCvCQCnWz7bKrworlsXV27KKvIGbE5Tiq.webp |
| IMG-005 | Logo web | https://www.pramatek.co.id/assets/image/logo-web-2.png |

Empat gambar sertifikasi footer dan URL-nya dicatat pada `docs/04-inventaris-aset.md`.

## 5. Favicon, font, dan identitas visual

- Logo web PNG sudah teridentifikasi.
- URL favicon belum terverifikasi. Percobaan membuka `/favicon.ico` dan `/apple-touch-icon.png` pada host non-www tidak berhasil melalui alat pemeriksaan. Ini **bukan bukti bahwa situs tidak memiliki favicon**.
- Font web, font-weight, palet warna, dan ikon belum berhasil diekstrak dari CSS.
- Footer logo terdeteksi sebagai elemen gambar, tetapi URL spesifiknya belum terpetakan.

## 6. Metadata dan pengukuran file

Pengukuran dimensi piksel, ukuran file byte, rasio aspek, serta pemeriksaan varian mobile belum selesai. Percobaan pengambilan file gambar langsung dari lingkungan pemeriksaan gagal; karena itu tidak ada angka dimensi atau ukuran yang dicatat sebagai fakta.

Tindak lanjut ketika tersedia browser/devtools atau akses file langsung:
1. Ambil metadata ketujuh gambar hero layanan, tiga slide homepage, gambar About, logo, dan empat gambar sertifikasi.
2. Catat format aktual, dimensi, byte, rasio aspek, dan kemungkinan varian resolusi.
3. Periksa `src`, `srcset`, `sizes`, alt text, dan apakah gambar dirender sebagai elemen img atau background.
4. Periksa font dari CSS dan file `@font-face`, serta ikon yang digunakan.
5. Simpan screenshot desktop dan mobile sebagai bukti layout.

## 7. Catatan untuk implementasi multilingual Astro

- Pertahankan path lama sejauh memungkinkan, termasuk slug ID dan EN yang tidak selalu terjemahan literal.
- Simpan pasangan route secara eksplisit per konten; jangan membangun language switcher hanya dengan menambahkan prefix `/en`.
- Tetapkan satu host kanonis (www atau non-www) setelah keputusan migrasi dan aturan redirect disetujui.
- Konten dua bahasa perlu disimpan sebagai pasangan terstruktur, tetapi dokumen sertifikasi dan link unduhan harus bisa berbeda per bahasa jika itu memang keadaan sumber yang disetujui pemilik.
- Jangan menerbitkan terjemahan yang belum disahkan atau menutupi perbedaan dokumen sertifikasi.

## 8. Sumber pemeriksaan

- Homepage ID: https://pramatek.co.id/
- Homepage EN: https://www.pramatek.co.id/en
- Profil ID: https://pramatek.co.id/about-us
- Profil EN: https://www.pramatek.co.id/en/about-us
- Sertifikasi ID: https://pramatek.co.id/certificate
- Sertifikasi EN: https://www.pramatek.co.id/en/certificate
- Kontak ID: https://pramatek.co.id/contact-us
- Kontak EN: https://www.pramatek.co.id/en/contact-us
- Halaman layanan ID dan EN sesuai matriks pada bagian 1.

## 9. Batasan audit

- Tidak dilakukan crawling penuh terhadap seluruh HTML/CSS/JS.
- Tidak ada screenshot desktop/mobile yang berhasil diperiksa pada sesi ini.
- Tidak ada pengukuran dimensi/ukuran byte karena pengambilan file gagal.
- Tidak diuji pengiriman form ke backend.
- URL route yang tersedia tidak membuktikan kesetaraan isi terjemahan.
- Hak penggunaan ulang logo, foto, dan dokumen tetap perlu persetujuan pemilik.


## 10. Pemeriksaan parity dua halaman layanan (3 Desember 2026)

### Konsultasi & Perizinan Lingkungan

Halaman ID dan EN memuat set dokumen yang secara umum sepadan: AMDAL, UKL-UPL, SPPL, DELH, DPLH, ANDALALIN, RKL-RPL rinci, persetujuan teknis BMAL/BME, rincian teknis limbah B3, Surat Layak Operasi, dan monitoring lingkungan.

Perbedaan struktur yang terlihat:
- Di ID, Ka-ANDAL, ANDAL, dan RKL-RPL ditampilkan sebagai anak AMDAL; di EN, KA-ANDAL dan ANDAL berada di bawah AMDAL sedangkan RKL-RPL tampil sebagai item tersendiri.
- Nama item di EN merupakan terjemahan dan ekspansi istilah Indonesia, misalnya Detailed RKL-RPL dan Operational Feasibility Certificate.
- Belum dapat dipastikan apakah struktur tersebut sengaja berbeda atau sekadar perbedaan penyajian daftar.

Tindak lanjut: minta pemilik menyetujui terminologi Inggris dan hierarki dokumen sebelum konten dipindahkan.

### Laboratorium Lingkungan

Halaman ID dan EN memiliki kelompok parameter yang sama:
- Kualitas udara / Air Quality.
- Kualitas air / Water Quality.
- Kualitas tanah / Soil Quality.
- Kualitas lumpur / Sludge Quality.
- Biota.

Sebagian besar daftar item berpadanan. Catatan editorial:
- Halaman ID menampilkan ejaan "Air Limbah Domestil" pada daftar Kualitas Air; kemungkinan typo dari "Domestik", tetapi perlu konfirmasi editorial.
- Halaman EN menerjemahkan item menjadi "Domestic wastewater".
- Daftar sumber emisi, jenis air, parameter tanah/lumpur, dan biota pada umumnya sepadan; ada ekspansi penjelasan istilah TCLP pada versi EN.

Sumber pembandingan:
- https://pramatek.co.id/services/konsultasi-perizinan-lingkungan
- https://pramatek.co.id/en/services/environmental-consulting-licensing
- https://pramatek.co.id/services/laboratorium-lingkungan
- https://pramatek.co.id/en/services/environmental-laboratory

Catatan: pemeriksaan ini membandingkan teks dan hierarki yang diekstrak dari halaman publik, bukan layout visual atau keabsahan ruang lingkup layanan.


## 11. Perbandingan parity lima layanan lainnya (3 Desember 2026)

Pemeriksaan langsung terhadap halaman ID dan EN menemukan isi yang secara umum sepadan untuk kelima layanan di bawah ini. Kesepadanan ini merujuk pada struktur dan butir konten yang terlihat, bukan validasi teknis/legal ruang lingkup.

### 11.1 Pemantauan Kualitas Air Limbah

Pasangan:
- ID: https://pramatek.co.id/services/pemantauan-kualitas-air-limbah
- EN: https://pramatek.co.id/en/services/wastewater-quality-monitoring

Kedua versi memiliki paragraf pengantar dengan makna sama dan enam ruang lingkup yang sepadan:
1. Pengambilan sampel sesuai standar teknis.
2. Pengujian parameter fisika, kimia, dan mikrobiologi.
3. Evaluasi tren kualitas.
4. Rekomendasi pengendalian/peningkatan kualitas.
5. Laporan pemantauan.
6. Dukungan pelaporan DLH / Environmental Agency dan implementasi RKL-RPL / UKL-UPL.

Tidak ditemukan perbedaan substantif pada daftar enam butir yang diekstrak.

### 11.2 Riksa Uji K3 Lingkungan Kerja

Pasangan:
- ID: https://pramatek.co.id/services/riksa-uji-k3-lingkungan-kerja
- EN: https://pramatek.co.id/en/services/occupational-health-safety-ohs-workplace-environmental-testing

Kedua versi memuat kategori dan item yang sepadan:
- Faktor fisik: kebisingan/noise, getaran/vibration, suhu/temperature, pencahayaan/lighting, ventilasi/ventilation.
- Faktor kimia: gas/gases, senyawa organik/organic compounds, partikulat/particulates, bau/odors.
- Faktor biologi: bakteri/bacteria, jamur/fungi.
- Lainnya: higiene sanitasi, kualitas udara dalam ruangan, dan pengurusan SUKET ke Disnaker.

Catatan editorial:
- Halaman ID menampilkan heading "Uji Faktor Faktor Kimia" (kata Faktor berulang); EN menggunakan "Chemical Factor Testing".
- Istilah "SUKET" dan "Disnaker" dipertahankan dalam terjemahan Inggris dengan penjelasan local Manpower Office. Pastikan terminologi resmi yang dikehendaki pemilik.
- Paragraf ID menyebut penerbitan Surat Keterangan (SUKET) dari Disnaker; EN menyebut official certificate (SUKET) oleh local Manpower Office. Makna sepadan, namun "official certificate" adalah pilihan penerjemahan yang perlu disetujui.

### 11.3 Biomonitoring

Pasangan:
- ID: https://pramatek.co.id/services/biomonitoring
- EN: https://pramatek.co.id/en/services/biomonitoring

Kedua versi memuat dua kelompok parameter dan masing-masing lima item:
- Organik: Benzene, Toluene, Xylene, Aseton/Acetone, Methyl Isobutil/Isobutyl Ketone (MIBK).
- Logam: Timbal/Lead (Pb), Merkuri/Mercury (Hg), Cadmium (Cd), Chromium Hexavalen/Hexavalent Chromium (Cr6+), Arsenik/Arsenic (As).

Catatan editorial:
- Versi ID menulis "Methyl Isobutil Keton", sementara EN "Methyl Isobutyl Ketone (MIBK)". Perlu standardisasi ejaan istilah kimia.
- Versi ID menggunakan "Cadmium" dan "Chromium Hexavalen" dalam daftar bahasa Indonesia; konfirmasi apakah nomenklatur Indonesia/Inggris akan distandardisasi.
- Paragraf pengantar EN menambahkan klaim "accurate and reliable results" yang tidak dinyatakan secara eksplisit pada paragraf ID. Minta persetujuan pemilik apakah klaim tambahan ini memang dimaksudkan.

### 11.4 Greenship Building Assessment

Pasangan:
- ID: https://pramatek.co.id/services/greenship-building-assessment
- EN: https://pramatek.co.id/en/services/greenship-building-assessment

Struktur kedua versi sama:
- Water Quality Testing: Clean Water, Recyclable/Recycled Water, Potable Water.
- Indoor Health & Comfort: enam butir yang mencakup CO2/CO, polutan fisik-kimia-biologi, kenyamanan termal, visual, dan akustik.

Catatan editorial/struktur:
- ID menampilkan "Recyclable water"; EN menampilkan "Recycled water". Istilah ini tidak selalu bermakna sama; perlu dipastikan apakah yang dimaksud air daur ulang (recycled water).
- Kedua versi menampilkan butir CO2 dan CO monitoring secara terpisah selain butir yang telah menyebut CO2/CO. Ini mungkin pengulangan konten, tetapi perlu konfirmasi apakah dua butir tersebut memang ruang lingkup berbeda.
- Butir "Physical, Chemical & Biological from indoor/outdoor pollutant" diterjemahkan lebih jelas pada EN menjadi parameter dari polutan indoor dan outdoor. Minta pemilik mengesahkan rumusan teknis.

### 11.5 RoHS & SoC Test

Pasangan:
- ID: https://pramatek.co.id/services/rohs-soc-test
- EN: https://pramatek.co.id/en/services/rohs-soc-testing

Kedua halaman memiliki pengantar yang sepadan dan daftar 15 parameter dengan urutan sama:
1. Lead (Pb)
2. Cadmium (Cd)
3. Hexavalent Chromium (Cr6+)
4. Mercury (Hg)
5. Polybrominated Biphenyls (PBB)
6. Polybrominated Diphenyl Ethers (PBDE)
7. Decabromo Diphenyl Ether / Decabromodiphenyl Ether (Deca-BDE)
8. Hexabromocyclododecane (HBCD)
9. Perfluorooctanesulfonic Acid (PFOS)
10. Dimethyl Fumarate (DMF)
11. Asbestos
12. Bis(2-Ethylhexyl) Phthalate (DEHP)
13. Butyl Benzyl Phthalate (BBP)
14. Dibutyl Phthalate (DBP)
15. Diisobutyl Phthalate (DIBP)

Catatan editorial:
- Ada variasi penulisan "Decabromo Diphenyl Ether" (ID) dan "Decabromodiphenyl Ether" (EN). Perlu standardisasi nomenklatur.
- Paragraf EN menggunakan "hazardous substance control requirements"; versi ID menyebut persyaratan pengendalian bahan berbahaya. Makna sepadan.

### Ringkasan parity tujuh layanan

Setelah pemeriksaan dua pasang layanan sebelumnya dan lima pasang di bagian ini, seluruh tujuh layanan memiliki konten ID–EN yang telah dibandingkan pada tingkat paragraf pengantar, heading, dan daftar ruang lingkup/parameter.

Temuan editorial yang perlu dibawa ke daftar pertanyaan pemilik:
- Konsultasi & Perizinan: hierarki RKL-RPL/AMDAL dan terminologi Inggris.
- Laboratorium: typo "Domestil" pada versi ID.
- Pemantauan Air Limbah: tidak ada perbedaan substantif pada enam butir.
- Riksa Uji K3: typo heading "Faktor Faktor Kimia" dan persetujuan istilah SUKET/Disnaker dalam EN.
- Biomonitoring: ejaan Methyl Isobutil/Isobutyl dan klaim tambahan "accurate and reliable results" pada EN.
- Greenship: "Recyclable" vs "Recycled water", serta kemungkinan duplikasi CO2/CO.
- RoHS & SoC: standardisasi ejaan Deca-BDE.

Sumber halaman untuk lima pasangan:
- https://pramatek.co.id/services/pemantauan-kualitas-air-limbah
- https://pramatek.co.id/en/services/wastewater-quality-monitoring
- https://pramatek.co.id/services/riksa-uji-k3-lingkungan-kerja
- https://pramatek.co.id/en/services/occupational-health-safety-ohs-workplace-environmental-testing
- https://pramatek.co.id/services/biomonitoring
- https://pramatek.co.id/en/services/biomonitoring
- https://pramatek.co.id/services/greenship-building-assessment
- https://pramatek.co.id/en/services/greenship-building-assessment
- https://pramatek.co.id/services/rohs-soc-test
- https://pramatek.co.id/en/services/rohs-soc-testing


## 12. Pasangan aset hero layanan ID–EN (3 Desember 2026)

Tautan gambar pada masing-masing halaman ID dan EN diperiksa langsung. Matriks pasangan URL:

| Layanan | URL hero ID | URL hero EN |
|---|---|---|
| Konsultasi & Perizinan Lingkungan | https://pramatek.co.id/storage/services/SH5CYcMHp7WaxVECu5NBZyJE7AgrnmPFpsXZkGCK.webp | https://pramatek.co.id/storage/services/IRWqJd5ZRoT8NcJ9JOsaMsXC5ucCH1YapdaUgInF.webp |
| Laboratorium Lingkungan | https://pramatek.co.id/storage/services/QK0iMKu6Y5jWA4tCEetcFUOz6CsK0TZXjNxfOGrl.webp | https://pramatek.co.id/storage/services/QK0iMKu6Y5jWA4tCEetcFUOz6CsK0TZXjNxfOGrl.webp |
| Pemantauan Kualitas Air Limbah | https://pramatek.co.id/storage/services/GHvqavEAeQOPO343eGyGBwCC5lGqpN49pty61063.webp | https://pramatek.co.id/storage/services/3ifiZf6xwSRsahfrWJsiIoOebFgC9QI2EsFwgYpK.webp |
| Riksa Uji K3 Lingkungan Kerja | https://pramatek.co.id/storage/services/ZmHfAfTcp0rbquqL05bXagYgENcLTnRGgVCQUTMu.webp | https://pramatek.co.id/storage/services/mirS7W4bLutBaiLZMBAXQKiPdTMlCsGYKwvjG2KI.webp |
| Biomonitoring | https://pramatek.co.id/storage/services/qUb6XPM41df1ssReV44O8Qeu2NFQJdZziyZMsRDi.webp | https://pramatek.co.id/storage/services/qUb6XPM41df1ssReV44O8Qeu2NFQJdZziyZMsRDi.webp |
| Greenship Building Assessment | https://pramatek.co.id/storage/services/ZTOR03DEcY5S0DFen4NbVcIcbzGRsjJ5BX7VSwML.webp | https://pramatek.co.id/storage/services/ZTOR03DEcY5S0DFen4NbVcIcbzGRsjJ5BX7VSwML.webp |
| RoHS & SoC Test | https://pramatek.co.id/storage/services/tTBdOwCq76nY32aJicidG8u22kB25xXGTfA7JdCB.webp | https://pramatek.co.id/storage/services/YC2l1iG3fQpftrkoMqazqPq1R48kepbNaPu5tQXo.webp |

Tiga pasangan menggunakan URL yang sama (Laboratorium, Biomonitoring, Greenship). Empat pasangan memakai URL berbeda tetapi adegan foto tampak sepadan (Konsultasi, Pemantauan Air Limbah, Riksa Uji K3, RoHS & SoC).

Dua hash IRWq... dan mirS... yang sebelumnya sempat dianggap kandidat URL lama ternyata merupakan target gambar EN untuk Konsultasi dan Riksa Uji K3. Keduanya tetap bagian inventaris, bukan dihapus sebagai aset usang.

Status: **7/7 pasangan URL hero layanan ID–EN ditemukan; 7/7 gambar ID dan 7/7 gambar EN berhasil dilihat**. Penilaian “sepadan” hanya berdasarkan tampilan foto, bukan pemeriksaan kesamaan byte. Dimensi, ukuran file, crop mobile, dan hak penggunaan masih perlu verifikasi.


## 13. Status akhir pasangan multilingual pada penutupan Tahap 3/5 (3 Desember 2026)

Inventaris 11 kelompok halaman utama ID dan pasangan EN yang tersedia telah diperiksa sejauh akses publik memungkinkan. Seluruh tujuh halaman detail layanan memiliki pasangan URL ID–EN; seluruh tujuh pasangan konten telah dibandingkan pada tingkat paragraf pengantar, heading, dan daftar ruang lingkup/parameter. Matriks pasangan hero layanan 7/7 ID dan 7/7 EN telah diperiksa secara visual dan URL-nya dicatat pada docs/04.

Perbedaan yang tetap harus dipertahankan sebagai temuan: isi/penempatan komitmen profil, CTA EN yang masih berbahasa Indonesia, perbedaan urutan ekstraksi hero/footer, perbedaan dokumen sertifikasi, dan temuan lain yang telah dijelaskan di atas. Urutan ekstraksi bukan bukti urutan visual.

**Tahap 3/5 dinyatakan SELESAI untuk inventarisasi dan perbandingan bilingual berbasis bukti publik.** Screenshot, crop mobile, metadata aset, persetujuan redaksi, serta pemeriksaan SEO/browser yang belum dilakukan tetap berstatus terbuka untuk tindak lanjut. Jangan mengulang perbandingan tujuh layanan kecuali ada bukti situs berubah.
