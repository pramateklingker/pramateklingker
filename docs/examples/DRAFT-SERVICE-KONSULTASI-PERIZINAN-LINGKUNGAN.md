# Draft Halaman Layanan — Konsultasi & Perizinan Lingkungan

> **Status:** Draft editorial berbasis riset publik — belum disetujui untuk publikasi  
> **Target collection:** `service`  
> **ID konten:** `100` (mengganti entri Service Indonesia yang sudah ada; jangan membuat ID baru)  
> **Pasangan bahasa:** `translationServiceId: 101`  
> **Slug:** `konsultasi-perizinan-lingkungan`  
> **Sumber utama:** halaman layanan Pramatek versi Inggris dan inventaris konten publik Pramatek  
> **Arsitektur:** Modular Block-Driven Content Architecture  
> **Catatan implementasi:** block `content-section`, `howto`, dan `faq` pada contoh ini masih direncanakan dan belum aktif di Zod registry/renderer. File ini adalah spesifikasi konten untuk implementasi mendatang, bukan frontmatter yang saat ini lolos validator.

## 1. Tujuan halaman

Membantu pengambil keputusan perusahaan memahami:
- kapan perusahaan perlu menilai kewajiban dokumen/persetujuan lingkungan;
- perbedaan fungsi instrumen lingkungan yang disebut pada layanan Pramatek;
- jenis informasi awal yang perlu disiapkan;
- bagaimana pendampingan dapat berlangsung;
- apa yang perlu dikonfirmasi sebelum ruang lingkup dan penawaran disusun.

Halaman tidak boleh menjanjikan dokumen tertentu sebelum penapisan dan pemeriksaan kasus dilakukan, tidak menjanjikan persetujuan pasti, serta tidak menyatakan konsultan sebagai penerbit persetujuan pemerintah.

## 2. Draft frontmatter YAML

Contoh berikut mempertahankan identitas konten yang sudah ada di repository (ID 100 dan pasangan 101). Tanggal pembaruan perlu diganti pada saat materi disetujui. Tidak ada featured image karena aset layanan yang memiliki hak penggunaan dan alt text terverifikasi belum ditetapkan.

```yaml
---
id: 100
slug: konsultasi-perizinan-lingkungan
title: Konsultasi & Perizinan Lingkungan
description: Pendampingan penyusunan dokumen lingkungan dan pemenuhan persetujuan lingkungan sesuai karakteristik rencana usaha dan/atau kegiatan.
intro: >
  Setiap rencana usaha dan/atau kegiatan memiliki karakteristik, lokasi,
  skala, dan potensi dampak yang berbeda. Pramatek membantu perusahaan
  memahami kebutuhan dokumen lingkungan, menyiapkan materi teknis yang
  relevan, serta mendampingi proses penyusunan dokumen sesuai ruang lingkup
  dan ketentuan yang berlaku.
schema:
  type: Service
seo:
  title: Konsultasi & Perizinan Lingkungan | Pramatek
  description: Konsultasi AMDAL, UKL-UPL, SPPL, DELH/DPLH, persetujuan teknis, dan dokumen lingkungan sesuai kebutuhan kegiatan usaha.
blocks:
  - id: 1
    component: hero
    eyebrow: Konsultasi lingkungan
    title: Persiapkan pemenuhan persetujuan lingkungan dengan tepat
    description: Pendampingan penyusunan dokumen lingkungan dan materi teknis berdasarkan karakteristik usaha, lokasi, serta kebutuhan kepatuhan perusahaan.

  - id: 2
    component: content-section
    title: Mulai dari memahami kewajiban lingkungan
    description: Jenis dokumen lingkungan tidak ditentukan hanya dari nama atau skala perusahaan. Penapisan perlu mempertimbangkan jenis kegiatan, kapasitas, lokasi, potensi dampak, serta ketentuan yang berlaku.
    layout: highlight
    surface: cream
    items:
      - title: Identifikasi kegiatan
        description: Memahami kegiatan utama dan pendukung, kapasitas, proses, fasilitas, serta perubahan yang direncanakan.
      - title: Tinjau lokasi dan kesesuaian ruang
        description: Menelaah informasi lokasi, koordinat, tata ruang, dan konteks kawasan sebagai bagian dari pemeriksaan awal.
      - title: Penapisan dokumen
        description: Menilai kebutuhan AMDAL, UKL-UPL, atau SPPL berdasarkan kriteria dan daftar jenis usaha/kegiatan yang berlaku.
      - title: Petakan kebutuhan teknis
        description: Mengidentifikasi apakah kegiatan juga memerlukan persetujuan teknis, rincian teknis, atau instrumen pendukung lain.

  - id: 3
    component: content-section
    title: Dokumen lingkungan utama
    description: Instrumen yang digunakan mengikuti hasil penapisan dan kondisi kegiatan. Penentuan akhir perlu merujuk ketentuan resmi dan pemeriksaan kasus.
    layout: bento
    surface: white
    items:
      - title: AMDAL
        description: Kajian dampak penting untuk rencana usaha dan/atau kegiatan yang masuk kriteria wajib AMDAL. Materinya mencakup proses Kerangka Acuan, ANDAL, serta RKL-RPL sesuai ketentuan.
      - title: UKL-UPL
        description: Dokumen upaya pengelolaan dan pemantauan lingkungan bagi kegiatan yang masuk kriteria wajib UKL-UPL.
      - title: SPPL
        description: Pernyataan kesanggupan pengelolaan dan pemantauan lingkungan untuk kegiatan yang tidak wajib AMDAL atau UKL-UPL sesuai kriteria yang berlaku.
      - title: DELH dan DPLH
        description: Instrumen evaluasi atau pengelolaan lingkungan untuk kondisi usaha/kegiatan yang telah berjalan, apabila memenuhi ketentuan dan dapat menggunakan instrumen tersebut.

  - id: 4
    component: content-section
    title: Dokumen teknis dan instrumen pendukung
    description: Kebutuhan tambahan ditentukan oleh sumber dampak, media lingkungan, kegiatan operasional, dan persyaratan instansi berwenang.
    layout: numbered-grid
    surface: mint
    items:
      - title: RKL-RPL Rinci
        description: Rincian rencana pengelolaan dan pemantauan lingkungan untuk kegiatan atau tenant pada konteks yang mensyaratkannya.
      - title: Persetujuan Teknis Air Limbah
        description: Dokumen teknis terkait pemenuhan baku mutu air limbah, sesuai jenis pembuangan atau pemanfaatan dan ketentuan yang relevan.
      - title: Persetujuan Teknis Emisi
        description: Dokumen teknis untuk pemenuhan ketentuan emisi dari sumber yang relevan dengan kegiatan.
      - title: Rincian Teknis Limbah B3
        description: Rincian teknis pengelolaan limbah B3 sesuai karakteristik limbah, fasilitas, dan ketentuan yang berlaku.
      - title: Analisis Dampak Lalu Lintas
        description: Kajian lalu lintas untuk kegiatan yang memenuhi kriteria kewajiban Andalalin; instrumen ini memiliki rezim persyaratan tersendiri.
      - title: Surat Kelayakan Operasional
        description: Instrumen kelayakan operasional yang dapat dipersyaratkan untuk kegiatan atau fasilitas tertentu sesuai ketentuan teknis.
      - title: Pemantauan dan pelaporan lingkungan
        description: Dukungan pemantauan dan pelaporan sesuai dokumen persetujuan, kewajiban, sistem pelaporan, dan ruang lingkup layanan yang disepakati.

  - id: 5
    component: content-section
    title: Informasi awal untuk konsultasi
    description: Informasi berikut membantu pembahasan awal. Daftar final akan disesuaikan dengan jenis kegiatan dan dokumen yang sedang atau akan dipenuhi.
    layout: editorial
    surface: white
    items:
      - title: Identitas dan legalitas usaha
        description: Nama badan usaha, NIB, KBLI, penanggung jawab, dan informasi legalitas yang relevan.
      - title: Gambaran kegiatan
        description: Uraian kegiatan utama dan pendukung, kapasitas produksi/layanan, jam operasional, bahan baku, serta tahapan proses.
      - title: Informasi lokasi
        description: Alamat dan koordinat, peta/polygon lokasi bila tersedia, status penguasaan lahan, serta dokumen kesesuaian tata ruang yang dimiliki.
      - title: Utilitas dan sumber dampak
        description: Informasi penggunaan air, sumber air limbah, sumber emisi, kebisingan, limbah B3/non-B3, dan fasilitas pengendalian yang tersedia.
      - title: Dokumen lingkungan sebelumnya
        description: AMDAL, UKL-UPL, SPPL, persetujuan lingkungan, persetujuan teknis, laporan pemantauan, atau dokumen perubahan yang pernah diterbitkan jika ada.

  - id: 6
    component: howto
    title: Bagaimana proses pendampingan berlangsung?
    description: Tahapan berikut merupakan alur kerja usulan untuk menjelaskan pengalaman konsultasi. Urutan, cakupan, dan deliverable final harus dikonfirmasi oleh tim operasional Pramatek sebelum dipublikasikan.
    layout: timeline
    surface: cream
    steps:
      - title: Konsultasi dan pemahaman kebutuhan
        description: Membahas jenis usaha/kegiatan, lokasi, status operasional, kebutuhan perizinan, serta dokumen yang sudah dimiliki.
      - title: Penapisan dan pemetaan ruang lingkup
        description: Menelaah kriteria dokumen lingkungan dan kebutuhan teknis yang mungkin terkait. Hasil penapisan awal menjadi dasar pembahasan ruang lingkup.
      - title: Pengumpulan data dan kajian teknis
        description: Mengidentifikasi data yang diperlukan, kebutuhan survei atau sampling bila relevan, serta kebutuhan tenaga ahli atau pengujian pendukung.
      - title: Penyusunan dan pemeriksaan dokumen
        description: Menyiapkan materi dokumen sesuai ruang lingkup, melakukan pemeriksaan konsistensi data, dan membahas kekurangan informasi dengan pemrakarsa.
      - title: Kesiapan pengajuan dan tindak lanjut
        description: Menyiapkan dokumen untuk proses pengajuan sesuai jalur yang berlaku dan mendampingi tindak lanjut/revisi sepanjang termasuk dalam ruang lingkup kesepakatan. Keputusan persetujuan tetap berada pada instansi berwenang.

  - id: 7
    component: content-section
    title: Hasil pekerjaan mengikuti ruang lingkup yang disepakati
    description: Jenis dokumen dan keluaran tidak sama untuk setiap proyek. Penawaran dan kerangka kerja perlu menjelaskan secara tertulis apa yang disusun, diperiksa, diajukan, atau didampingi.
    layout: bento
    surface: blue
    items:
      - title: Dokumen sesuai instrumen
        description: Draft atau dokumen final yang termasuk dalam lingkup pekerjaan, misalnya AMDAL, UKL-UPL, SPPL, DELH/DPLH, atau dokumen teknis terkait.
      - title: Materi pendukung
        description: Data, peta, matriks, lampiran, atau hasil kajian pendukung sepanjang termasuk dalam kebutuhan dan kesepakatan proyek.
      - title: Catatan kelengkapan dan tindak lanjut
        description: Daftar informasi yang masih diperlukan, catatan pemeriksaan, atau tanggapan revisi sesuai pembagian tanggung jawab yang disepakati.
      - title: Penjelasan kewajiban berikutnya
        description: Penjelasan mengenai kewajiban pengelolaan, pemantauan, atau pelaporan yang tercantum dalam dokumen yang berlaku, sesuai ruang lingkup konsultasi.

  - id: 8
    component: content-section
    title: Kerangka regulasi yang menjadi acuan
    description: Penentuan kewajiban dan jalur persetujuan harus diperiksa terhadap peraturan yang berlaku pada saat konsultasi. Daftar berikut merupakan titik awal riset, bukan pendapat hukum final.
    layout: feature-list
    surface: white
    items:
      - title: PP Nomor 22 Tahun 2021
        description: Mengatur penyelenggaraan perlindungan dan pengelolaan lingkungan hidup, termasuk persetujuan lingkungan dan pengelolaan mutu media lingkungan.
      - title: PP Nomor 28 Tahun 2025
        description: Mengatur penyelenggaraan perizinan berusaha berbasis risiko dan menempatkan persetujuan lingkungan dalam rangkaian persyaratan dasar perizinan berusaha.
      - title: Permen LHK Nomor 4 Tahun 2021
        description: Menjadi salah satu acuan daftar jenis usaha dan/atau kegiatan yang wajib AMDAL, UKL-UPL, atau SPPL; penerapannya harus dibaca bersama perubahan/ketentuan terkait yang berlaku.
      - title: Permen LH/BPLH Nomor 22 Tahun 2025
        description: Mengatur kewenangan penerbitan persetujuan lingkungan. Kewenangan dan prosedur yang tepat perlu diperiksa untuk lokasi serta jenis kegiatan terkait.

  - id: 9
    component: faq
    title: Pertanyaan yang sering diajukan
    surface: cream
    items:
      - question: Apakah setiap perusahaan wajib menyusun AMDAL?
        answer: Tidak. Kewajiban dokumen ditentukan melalui penapisan berdasarkan jenis dan karakteristik usaha/kegiatan, skala atau kapasitas, lokasi, serta kriteria yang berlaku. Hasilnya dapat mengarah pada AMDAL, UKL-UPL, atau SPPL.
      - question: Apakah perusahaan dapat memilih sendiri antara AMDAL, UKL-UPL, dan SPPL?
        answer: Penentuan tidak seharusnya didasarkan pada preferensi. Dokumen yang diperlukan harus mengikuti hasil penapisan dan ketentuan yang berlaku untuk kegiatan serta lokasi tersebut.
      - question: Apakah konsultan yang menerbitkan Persetujuan Lingkungan?
        answer: Tidak. Konsultan dapat membantu penyiapan dokumen dan pendampingan sesuai ruang lingkup, sedangkan penilaian dan penerbitan keputusan dilakukan oleh instansi yang berwenang melalui mekanisme yang berlaku.
      - question: Apakah usaha yang sudah beroperasi dapat berkonsultasi?
        answer: Bisa. Status dokumen, riwayat kegiatan, perubahan usaha, lokasi, dan kondisi kepatuhan perlu ditelaah terlebih dahulu untuk menentukan jalur penanganan yang sesuai, termasuk apakah DELH atau DPLH relevan.
      - question: Berapa lama proses penyusunan dan persetujuan?
        answer: Waktu bergantung pada jenis dokumen, kelengkapan data, kebutuhan survei atau kajian, kompleksitas kegiatan, proses penilaian/pemeriksaan, serta tindak lanjut instansi. Estimasi hanya dapat diberikan setelah ruang lingkup awal dipahami.
      - question: Apakah layanan mencakup persetujuan teknis air limbah dan emisi?
        answer: Halaman layanan Pramatek mencantumkan persetujuan teknis air limbah dan emisi sebagai bagian dari daftar layanannya. Kebutuhan aktual dan ruang lingkup dokumen teknis perlu ditentukan berdasarkan sumber dampak dan ketentuan yang relevan.

  - id: 10
    component: cta
    title: Diskusikan kebutuhan lingkungan perusahaan Anda
    description: Sampaikan jenis kegiatan, lokasi, dan status dokumen yang telah dimiliki agar kebutuhan awal dapat dipetakan sebelum penentuan ruang lingkup pekerjaan.
    action:
      label: Hubungi tim Pramatek
      url: /contact-us
updatedDate: "2026-12-04T00:00:00Z"
locale: id
translationServiceId: 101
relatedServiceIds: [102, 104, 106, 108, 110, 112]
---
```

## 3. Struktur halaman yang diusulkan

| Urutan | Block | Layout | Surface | Peran bagi pembaca |
|---:|---|---|---|---|
| 1 | hero | — | — | Menyatakan layanan dan proposisi utama |
| 2 | content-section | highlight | cream | Menjelaskan mengapa penapisan harus dilakukan terlebih dahulu |
| 3 | content-section | bento | white | Membedakan AMDAL, UKL-UPL, SPPL, DELH/DPLH |
| 4 | content-section | numbered-grid | mint | Memetakan instrumen teknis/pendukung |
| 5 | content-section | editorial | white | Membantu calon klien menyiapkan data awal |
| 6 | howto | timeline | cream | Menjelaskan tahapan pendampingan |
| 7 | content-section | bento | blue | Menjelaskan keluaran tanpa menjanjikan hasil di luar kontrak |
| 8 | content-section | feature-list | white | Memberi konteks regulasi dengan tanggal dan sumber |
| 9 | faq | — | cream | Menjawab pertanyaan sebelum konsultasi |
| 10 | cta | — | — | Mengarahkan pembaca ke kontak resmi |

## 4. Temuan riset kompetitor yang diterapkan

Riset kompetitor terdahulu di repository (docs/14–docs/26) terutama berfokus pada Riksa Uji Lingkungan Kerja/higiene industri. Untuk halaman konsultasi perizinan lingkungan, pembanding yang lebih langsung ditambahkan dari penelusuran publik:

| Pembanding | Praktik penyajian yang relevan | Penerapan pada draft |
|---|---|---|
| Medialab Indonesia | Mengelompokkan daftar dokumen: AMDAL/DELH, UKL-UPL/DPLH, RKL-RPL Rinci, PERTEK, RINTEK, monitoring, pelaporan | Mengelompokkan dokumen utama dan instrumen teknis; tidak menyalin klaim kemampuan |
| PT Surveyor Indonesia | Portofolio konsultansi memisahkan dokumen lingkungan, persetujuan teknis, KKPR/KKPRL, Andalalin, dan SLO | Membedakan instrumen lingkungan dari layanan pendukung yang rezimnya berbeda |
| SUCOFINDO | Menjelaskan layanan AMDAL/UKL-UPL, PERTEK air/emisi/B3/Andalalin, RKL-RPL, audit, dan PROPER | Memetakan ruang lingkup secara bertingkat, bukan sekadar satu daftar panjang |
| Greenfield Environment Solution | Memiliki halaman layanan per dokumen, penjelasan pendampingan dan CTA konsultasi | Menggunakan section tematik dan CTA yang spesifik |
| Deka Konsultan Indonesia | Menyediakan penjelasan penapisan sebelum memilih instrumen | Menempatkan penapisan sebagai awal, bukan mempromosikan AMDAL untuk semua usaha |
| Enviro Buntari | Mengelompokkan studi lingkungan, persetujuan teknis, dan pemantauan | Memakai ritme section berdasarkan kelompok kebutuhan |

Situs pembanding adalah sumber benchmark komunikasi. Klaim legalitas, jumlah proyek, tenaga ahli, harga, dan hasil yang ditampilkan kompetitor tidak disalin dan tidak dianggap telah diverifikasi.

## 5. Catatan regulasi dan editorial yang wajib dijaga

1. Gunakan istilah **Persetujuan Lingkungan** sebagai istilah regulasi; frasa “perizinan lingkungan” tetap dapat dipakai sebagai istilah layanan/keyword yang dikenal pengguna.
2. Jangan menulis “semua perusahaan wajib AMDAL”. Jenis dokumen mengikuti penapisan dan kriteria yang berlaku.
3. Jangan menyamakan AMDAL, UKL-UPL, SPPL, DELH, DPLH, PERTEK, RINTEK, Andalalin, dan SLO sebagai dokumen yang saling menggantikan. Fungsi dan jalur regulasinya berbeda.
4. Jangan menyatakan Pramatek menerbitkan persetujuan/keputusan pemerintah. Gunakan frasa pendampingan penyusunan dan proses pengajuan sesuai ruang lingkup yang disepakati.
5. Jangan menjanjikan waktu proses, harga, hasil persetujuan, kelulusan, atau jumlah revisi tanpa kebijakan operasional tertulis.
6. Jangan menyebut nama tenaga ahli, sertifikasi LPJP, akreditasi, ruang lingkup pengujian, atau afiliasi sebagai bukti kompetensi penyusunan AMDAL sebelum diverifikasi khusus untuk layanan ini.
7. Daftar dokumen awal merupakan daftar bantu konsultasi, bukan daftar syarat legal universal.
8. FAQ dan proses harus ditinjau penanggung jawab teknis/legal sebelum dipublikasikan.

## 6. Gap terhadap konten Service yang sekarang ada di repository

Entri aktif `src/content/service/konsultasi-perizinan-lingkungan-id.md` saat ini:
- memiliki intro sangat umum dan deskripsi tentang pengelolaan pengaduan lingkungan;
- hanya memiliki satu block `rich-text` singkat;
- memakai `/images/placeholder-service.svg` sebagai `featuredImage`.

Sementara itu, halaman layanan publik Pramatek versi Inggris menyebut penyusunan dokumen lingkungan dan daftar dokumen yang lebih lengkap. Draft ini menyelaraskan narasi dengan materi publik tersebut dan menghilangkan gambar placeholder. Perubahan pada entri aktif tidak dilakukan dalam dokumen contoh ini.

## 7. Sumber

### Sumber Pramatek
- [Halaman layanan bahasa Inggris — Environmental Consulting & Licensing](https://pramatek.co.id/en/services/environmental-consulting-licensing)
- [Situs utama Pramatek](https://pramatek.co.id/)
- [Inventaris konten Pramatek di repository](../02-inventaris-konten.md)
- [Audit halaman layanan](../06-audit-detail-halaman-layanan.md)

### Benchmark kompetitor
- [Medialab Indonesia — About / Environmental Consulting](https://www.medialab.co.id/about)
- [PT Surveyor Indonesia — Annual Report 2025, konsultansi perizinan lingkungan](https://www.ptsi.co.id/storage/uploads/document-center/AR%202025%20PTSI%20-%20090626.pdf)
- [SUCOFINDO — Kajian Lingkungan (AMDAL, UKL-UPL, DELH, DPLH)](https://www.sucofindo.co.id/id/layanan-jasa/kajian-lingkungan-amdal-ukl-upl-delh-dplh)
- [Greenfield Environment Solution](https://www.ges-consultant.com/id)
- [Deka Konsultan Indonesia](https://www.deka-project.com/layanan)
- [Enviro Buntari](https://www.buntari.id/services)

### Regulasi dan sumber resmi
- [PP Nomor 22 Tahun 2021 — JDIH BPK](https://peraturan.bpk.go.id/Details/161852/pp-no-22-tahun-2021)
- [PP Nomor 28 Tahun 2025 — JDIH BPK](https://peraturan.bpk.go.id/Details/319773/pp-no-28-tahun-2025)
- [Permen LHK Nomor 4 Tahun 2021 — JDIH BPK](https://peraturan.bpk.go.id/Details/210998/permen-lhk-no-4-tahun-2021)
- [Permen LH/BPLH Nomor 22 Tahun 2025 — JDIH BPK](https://peraturan.bpk.go.id/Details/345674/permen-lhbplh-no-22-tahun-2025)

## 8. Checklist persetujuan sebelum publikasi

- [ ] Penanggung jawab teknis menyetujui definisi dan batas layanan.
- [ ] Penanggung jawab regulasi/legal memeriksa seluruh istilah dan referensi peraturan yang masih berlaku.
- [ ] Tim operasional mengonfirmasi tahapan kerja yang benar-benar dilakukan Pramatek.
- [ ] Tim operasional mengonfirmasi deliverable, batas revisi, pengajuan, dan tindak lanjut yang termasuk penawaran.
- [ ] Pemilik layanan mengonfirmasi dokumen mana yang benar-benar disediakan saat ini.
- [ ] SEO/editorial memeriksa keyword, metadata, dan bahasa tanpa membuat klaim absolut.
- [ ] FAQ disetujui oleh penanggung jawab teknis.
- [ ] CTA dan rute kontak diuji.
- [ ] Block `content-section`, `howto`, dan `faq` telah tersedia di Zod registry, Astro renderer, styling, dan tests.
- [ ] Tidak ada placeholder image atau klaim sertifikasi/tenaga ahli yang belum terverifikasi.
