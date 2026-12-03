# Content Model & Relation Matrix — Pramatek

> Status: **Draft untuk review**
> Versi: 0.1
> Tahap: 5.2/5
> Acuan normatif: PRD Situs Astro — Website Constitution, Content Contract 1.6, Frontmatter Templates 1.4, Content & Information Architecture

## 1. Prinsip model

- Markdown + frontmatter adalah sumber kebenaran konten substantif. Konten halaman tidak ditanam di komponen, layout, JSON, atau config kedua.
- Gunakan enam collection inti PRD sesuai kebutuhan: `homepage`, `menu`, `page`, `article`, `service`, `category`. Untuk baseline Pramatek, hanya `homepage`, `menu`, `page`, dan `service` yang terbukti dibutuhkan.
- Tidak membuat collection artikel/kategori karena belum ada inventaris konten editorial atau kebutuhan arsip yang terbukti.
- Setiap dokumen memiliki ID integer positif unik global lintas collection. ID numerik belum dialokasikan; lihat `CONTENT-ID-REGISTRY.md`.
- Dokumen ID dan EN adalah dokumen konten terpisah dengan ID global berbeda. Relasi pasangan terjemahan menggunakan FK numerik eksplisit; tidak menggunakan slug sebagai relasi.
- Schema tiap collection harus strict: menolak field tidak dikenal, relasi target hilang, ID duplikat, dan block/component yang belum terdaftar.

## 2. Collection dan tanggung jawab

| Collection | Dipakai? | Entitas/tanggung jawab | Menghasilkan route? | Kontrak dasar | Pemilik akurasi |
|---|---|---|---|---|---|
| `homepage` | Ya | Konten root per bahasa, section hero, ringkasan, layanan, CTA | Ya: `/`, `/en` | Content Contract §3 | Pemilik brand/konten |
| `menu` | Ya | Header dan footer per locale; label dan target internal/eksternal | Tidak sebagai halaman publik | Content Contract §4 | Pemilik konten/marketing |
| `page` | Ya | Profil, sertifikasi, kontak per locale | Ya | Content Contract §5 | Pemilik konten; legal/quality untuk dokumen |
| `service` | Ya | Tujuh halaman detail layanan per locale | Ya | Content Contract §7 | Penanggung jawab teknis tiap layanan |
| `article` | Tidak pada baseline | Tidak ditemukan kebutuhan artikel/blog/panduan yang terkonfirmasi | Jika kelak disetujui | Content Contract §6 | Belum ditetapkan |
| `category` | Tidak pada baseline | Tidak ada arsip/kategori editorial yang terbukti diperlukan | Jika kelak disetujui | Content Contract §8 | Belum ditetapkan |

**Jumlah dokumen konten baseline yang diperkirakan:** 2 homepage + 2 menu (header) + 2 menu (footer, jika dikelola terpisah) + 6 page + 14 service = 26 atau 28 dokumen Markdown. Jumlah menu/footer final mengikuti apakah footer disusun sebagai satu menu per locale atau beberapa dokumen per lokasi; setiap dokumen tetap memerlukan ID global.

### Candidate extension — jangan dibuat sebelum kontrak disetujui

| Kandidat | Alasan muncul | Rekomendasi saat ini | Syarat untuk diaktifkan |
|---|---|---|---|
| `organization-profile` | Kontak, nama organisasi, alamat, nomor, email, identitas dan data footer dipakai ulang | Jangan buat duplikasi; tentukan sumber tunggal pada kontrak proyek | Definisikan extension registry, field, ID global, Schema.org, pemilik dan mekanisme pemutakhiran |
| `certificate-document` | Dokumen sertifikat memiliki metadata, bahasa, file, penerbit, masa berlaku, status dan siklus review tersendiri | Untuk baseline, kelola daftar dokumen sebagai konten terstruktur pada halaman Sertifikasi; evaluasi extension bila kebutuhan lifecycle/unduhan mengharuskan | Kontrak extension dan bukti workflow pembaruan dokumen |
| `asset` | Aset memiliki hak pakai, alt, sumber dan status verifikasi | Tetap gunakan registry aset proyek pada dokumentasi/manifest teknis, bukan collection publik, sampai ada kebutuhan editorial | Perlu entitas publik yang dikelola terpisah dari file aset |

Tidak boleh mengaktifkan candidate extension hanya karena template memungkinkan.

## 3. Sumber kebenaran

| Fakta/data | Sumber utama yang diusulkan | Digunakan oleh | Mekanisme pembaruan | Catatan |
|---|---|---|---|---|
| Konten homepage ID/EN | Dokumen `homepage` masing-masing locale | Route root, SEO, section homepage | Review editorial per perubahan | Semua teks/urutan section dari Markdown |
| Profil, visi-misi, nilai, komitmen | Dokumen `page` profil per locale | Route about, navigasi, internal links | Persetujuan pemilik | Anomali redaksi ID belum disahkan |
| Daftar sertifikasi dan unduhan | Dokumen `page` Sertifikasi per locale pada baseline | Route certificate, tautan footer bila relevan | Review legal/quality sebelum publikasi | Perbedaan daftar ID–EN harus eksplisit; status tidak dihitung otomatis dari tanggal |
| Kontak organisasi | Satu sumber data pada kontrak konten halaman Kontak atau extension organisasi yang kelak disahkan | Halaman kontak, footer, CTA tel/email/WhatsApp, peta | Pemilik operasional mengonfirmasi perubahan | Jangan salin nomor/alamat ke banyak dokumen; pilihan penyimpanan final perlu ADR/kontrak |
| Detail tujuh layanan | Dokumen `service` per locale | Route layanan, kartu homepage, menu, related links | Review penanggung jawab layanan | Parameter/metode/proses/deliverable memerlukan persetujuan ahli |
| Menu header/footer | Dokumen `menu` per lokasi dan locale | Header, mobile nav, footer | Pemilik konten/marketing | Setiap item internal memakai pageId numerik |
| Pasangan bahasa | FK `translationPageId` untuk page/service dan `translationHomepageId` untuk homepage (field proyek yang harus dideklarasikan dalam kontrak) | Language switcher, hreflang, alternate links | Editor bilingual | Relasi dua arah 1:1, optional selama terjemahan belum tersedia |
| Metadata SEO | Field `seo` pada setiap dokumen + konfigurasi global site URL | Head metadata, OG/Twitter, canonical, sitemap | Editor/SEO | Host canonical menunggu keputusan |
| Aset gambar/dokumen | Asset path lokal setelah hak pakai dan file final disahkan | Featured image, block gambar, download link | Brand/quality owner | URL sumber lama bukan bukti hak pakai |

## 4. Matriks relasi

Semua relasi konten memakai FK numerik sesuai PRD. Nama field di bawah adalah usulan field proyek yang harus ditetapkan dalam kontrak dan validator; belum menjadi schema implementasi.

| Field relasi | Sumber | Target | Kardinalitas | Wajib? | Array unik? | Jika target hilang | Makna |
|---|---|---|---|---|---|---|---|
| `serviceIds` pada block homepage | Homepage | Service | 0..N | Wajib bila block service-grid dipakai; jumlah sesuai konten yang disetujui | Ya | Build fail | Kartu layanan yang tampil |
| `translationHomepageId` | Homepage | Homepage | 0..1 | Opsional sampai pasangan disetujui | NA | Build fail jika diisi | Pasangan homepage locale lain |
| `translationPageId` | Page | Page | 0..1 | Opsional untuk halaman yang memiliki pasangan | NA | Build fail jika diisi | Pasangan halaman ID–EN |
| `translationServiceId` | Service | Service | 0..1 | Opsional untuk layanan yang memiliki pasangan | NA | Build fail jika diisi | Pasangan layanan ID–EN |
| `pageId` pada item menu | Menu | Homepage/Page/Service | 1 per item internal | Wajib untuk target internal | NA | Build fail | Target navigasi internal |
| `relatedServiceIds` | Service | Service | 0..N | Opsional | Ya | Build fail | Layanan lain yang relevan dan dipilih editorial |
| `pageId` untuk link internal footer | Menu | Homepage/Page/Service | 1 per item internal | Wajib untuk item internal | NA | Build fail | Navigasi footer |
| `url` untuk link eksternal | Menu | URL | 1 per item eksternal | Wajib untuk item eksternal | NA | URL tidak valid → build fail | Link keluar yang disetujui |

Aturan tambahan:
- Satu item menu harus memiliki tepat satu target: `pageId` atau URL absolut. `external: true` hanya untuk URL.
- Translation FK harus saling menunjuk (A→B dan B→A), locale harus berbeda, content type harus sama, dan tidak boleh ada dua dokumen yang menunjuk target pasangan yang sama.
- Route pairing tidak membuktikan parity konten. Hreflang hanya dibuat jika pasangan benar-benar disetujui untuk publikasi.
- Relasi parent breadcrumb tidak ditetapkan sebagai FK ke page indeks layanan yang tidak ada. Parent navigasi layanan ditangani sebagai label/konfigurasi navigasi eksplisit.
- Jika target relasi dihapus/diarsipkan, semua FK harus diperbaiki sebelum build lolos.

## 5. Field khusus proyek

| Collection | Field | Tipe | Wajib? | Validasi | Fallback |
|---|---|---|---|---|---|
| Semua dokumen route | `locale` | enum `id` / `en` | Ya (field proyek) | Nilai enum, konsisten dengan path route | Tidak ada |
| Homepage | `translationHomepageId` | integer | Opsional | FK Homepage, relasi dua arah, locale berbeda | Jangan tampilkan switch link bila kosong; fallback menunggu keputusan |
| Page | `translationPageId` | integer | Opsional | FK Page, relasi dua arah, locale berbeda | Sama |
| Service | `translationServiceId` | integer | Opsional | FK Service, relasi dua arah, locale berbeda | Sama |
| Service | `relatedServiceIds` | integer[] | Opsional | FK valid, unik, bukan self-reference | Section related tidak dirender bila kosong |
| Homepage block | `serviceIds` | integer[] | Sesuai block | FK service valid, unik | Jangan tampilkan grid kosong |
| Page Contact | `contact` (struktur khusus proyek) | object | Perlu keputusan kontrak | Format tel/email/URL, satu sumber kebenaran | Tidak boleh mengarang fallback |
| Page Certificate | `documents` (struktur khusus proyek) | array/object | Perlu keputusan kontrak | URL/file, bahasa, label, metadata, status verifikasi, hak publikasi | Dokumen belum disahkan tidak dipublikasikan |

**Catatan penting:** `locale`, `translation*Id`, `contact`, dan `documents` bukan field universal dari PRD. Semuanya harus dideklarasikan secara eksplisit pada Content Contract proyek dan schema validator sebelum dipakai pada konten.

## 6. Taksonomi

Tidak digunakan pada baseline. Tidak ada kategori artikel atau taxonomy layanan yang terbukti perlu. Kelompok parameter pada halaman Laboratorium dan kelompok faktor pada Riksa Uji adalah struktur konten halaman/layanan, bukan kategori global otomatis.

## 7. Pola block — belum menetapkan nama component

Konten yang terlihat mengindikasikan kebutuhan visual seperti hero, ringkasan, daftar layanan, kelompok parameter, daftar dokumen, kontak, dan CTA. Nama component/props final tidak ditetapkan di tahap ini karena harus mengikuti block registry PRD dan registry proyek yang benar-benar tersedia. Jangan mengarang component seperti `service-grid`, `parameter-group`, atau `certificate-list` sebagai nama resmi sebelum registry disahkan.

## 8. Siklus hidup dan pemilik akurasi

| Konten | Pemilik akurasi | Pemicu review | Syarat publikasi |
|---|---|---|---|
| Homepage/proposisi | Pemilik brand/marketing | Perubahan layanan/strategi | Approval konten |
| Profil/komitmen | Pemilik perusahaan/HR/legal sesuai bagian | Perubahan organisasi/kebijakan | Redaksi disahkan |
| Service environmental | Penanggung jawab layanan/ahli lingkungan | Perubahan metode, regulasi, ruang lingkup | Review teknis |
| Service K3/biomonitoring | Penanggung jawab K3/ahli terkait | Perubahan parameter, metode, kompetensi, regulasi | Review teknis |
| Certificate documents | Penanggung jawab mutu/legal | Dokumen baru, expiry, amendemen, pembekuan/pencabutan | Verifikasi dokumen dan hak tayang |
| Contact details | Pemilik operasional | Perubahan alamat/kanal | Uji kanal aktif |
| English translation | Editor/approver bilingual | Setiap perubahan konten sumber | Review bahasa dan substansi |

## 9. Kriteria penerimaan model

- [x] Collection inti dipilih berdasarkan bukti; artikel/kategori tidak dipaksakan.
- [x] Sumber kebenaran awal dan kebutuhan ekstensi dicatat.
- [x] Relasi yang diperlukan, kardinalitas, optionality dan perilaku target hilang ditentukan.
- [x] Aturan pasangan bahasa ditentukan secara konseptual dengan FK numerik.
- [ ] Kontrak proyek untuk field tambahan disahkan dan dimasukkan ke schema.
- [ ] Registry ID numerik dibuat dan diisi sebelum penulisan dokumen konten.
- [ ] Daftar block dan props divalidasi terhadap registry PRD/proyek.
- [ ] Owner kontak, sertifikasi, dan konten layanan ditetapkan.

Status: **Model konseptual lengkap; field extension dan keputusan kepemilikan menunggu pengesahan pada 5.3/5.4.**
