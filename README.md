# Monitoring Alat Berat — v2.8

Workspace baru untuk uji coba terisolasi dan pengembangan UI PT Agrinas Palma Nusantara.

## Acuan utama

[Peta Dokumentasi](docs/PETA_DOKUMENTASI.md) menjelaskan lokasi ketentuan, riwayat keputusan dan arsip PRD sebelum restrukturisasi. Ketentuan visual serta ketentuan teknis PRD yang dipindahkan ke lampiran Desain Teknis tetap wajib; skenario minimum asli tersedia pada Checklist.

[PRD v2.8 Final](PRD_Dashboard_Monitoring_AlatBerat_v2_8.md), ditetapkan 26 Oktober 2026, adalah acuan aktif. Ketentuan bisnis mengikuti dokumen ini, bukan kode, mockup atau contoh skill versi lama yang bertentangan. Versi 2.7 tetap disimpan sebagai arsip di folder sebelumnya.

Mulai pekerjaan dari [Aturan Proyek — AGENTS.md](AGENTS.md), yang memuat ketentuan wajib pemilik untuk seluruh workspace. Lanjutkan ke [Pedoman Pengembangan](PANDUAN_PENGEMBANGAN.md) untuk batas tahap, peta rujukan PRD, konflik panduan lama, struktur berkas, aturan revisi dan kriteria penyelesaian.

Sebelum bekerja, baca Bagian 3, ketentuan aktif Bagian 5–17 serta Lampiran A PRD. Lampiran B tetap riwayat. Tindakan membuat resource Google, menghubungkan database, memasang alat atau deployment membutuhkan penjelasan sasaran dan persetujuan pemilik sebelum dilaksanakan pada tahap terkait.

Dokumen Tahap 2:

- [Desain Teknis](docs/DESAIN_TEKNIS.md): schema, modul, kontrak UI–server, akses, commit/retry, hasil terverifikasi dan keluaran.
- [Checklist Pengujian](docs/CHECKLIST_PENGUJIAN.md): fixture/oracle, 120 skenario berujukan PRD, tahap pelaksanaan dan format bukti. Status penerimaan aplikasi tetap **Belum diuji**; pemeriksaan prototipe dicatat terpisah pada hasil Tahap 3.

Hasil Tahap 3: [prototipe UI](ui/index.html), [cara mencoba dan batas simulasi](ui/README.md), serta [hasil pemeriksaan UI dummy](uji-coba/tahap-3/HASIL_UI.md).

Logo perusahaan ditetapkan pemilik pada 27 Oktober 2026, PRD 13.1.2/#167: [logo_agrinas_palma_nusantara.jpeg](logo_agrinas_palma_nusantara.jpeg). Sumber ini dipertahankan; prototipe menggunakan [salinan identik di ui/assets](ui/assets/logo_agrinas_palma_nusantara.jpeg) untuk Login dan navigasi.

## Struktur workspace

```text
Fix Version 2.8/
├── AGENTS.md
├── PRD_Dashboard_Monitoring_AlatBerat_v2_8.md
├── logo_agrinas_palma_nusantara.jpeg
├── PANDUAN_PENGEMBANGAN.md
├── README.md
├── docs/
│   ├── DESAIN_TEKNIS.md
│   └── CHECKLIST_PENGUJIAN.md
├── ui/
│   ├── README.md
│   ├── index.html
│   ├── styles.css
│   ├── assets/
│   │   └── logo_agrinas_palma_nusantara.jpeg
│   └── js/
│       ├── domain.js
│       ├── fixtures.js
│       ├── dummy-adapter.js
│       ├── components.js
│       └── app.js
└── uji-coba/
    ├── README.md
    └── tahap-3/
        ├── HASIL_UI.md
        ├── domain-adapter.test.cjs
        ├── browser.test.cjs
        └── bukti/
```

- `src/`: fondasi Apps Script baru, primitive terpin dan build penyiapan privat terpisah.
- `tools/`: build/test lokal, alat konfigurasi privat dan clasp lokal yang dipasang setelah persetujuan.
- `ui/`: prototipe HTML/CSS/JavaScript dan adapter dummy yang terpisah dari tampilan.
- `uji-coba/`: skrip pemeriksaan, bukti prototipe, serta harness dan catatan lingkungan Google Tahap 4.

## Status dan urutan kerja

**Restrukturisasi dokumentasi, 31 Oktober 2026:** riwayat, ketentuan visual, ketentuan teknis yang disetujui, dan skenario minimum ditautkan dari PRD ke dokumen pendamping. Peta blok dan arsip mempertahankan keterlacakan PRD awal. Ini pekerjaan dokumentasi; status aplikasi, hasil uji terdahulu, dan empat temuan audit tidak berubah.

Tahap 1 menghasilkan pedoman pengembangan dan penyelarasan acuan. Tahap 2 menghasilkan Desain Teknis DT-1 dan Checklist CP-1. **Tahap 3 menghasilkan komponen UI bersama serta prototipe Login, Input Harian, Monitoring dan Rekap Kebun (27 Oktober 2026), dengan data dummy dan pemeriksaan lokal desktop/mobile.** Aturan kerja tetap AGENTS.md. PRD final, Desain Teknis dan Checklist tidak diubah pada Tahap 3.

Lingkungan Google percobaan dan harness Apps Script sudah dibuat; schema 18 sheet, enam kelompok uji transaksi serta probe cache berhasil. Sumber backend Tahap 5 tersedia; build bootstrap sudah terpasang pada Google dan hasil baca balik cocok. Satu Admin privat T5 sudah dibuat dan diverifikasi READY; source AppBundle serta instrumen uji sementara sudah cocok melalui baca balik. Uji login, batas role dan rangkaian Master DUMMY pada Google lulus; sesi uji pada tab dicabut dan AppBundle dikembalikan. Deployment penyiapan lama telah diarsipkan. Login/simpan/Edit/Hapus pada UI tetap simulasi dalam memori tab; refresh mengembalikan fixture awal. Kode, spreadsheet, konfigurasi dan kredensial lama tidak disalin.

**Audit lokal PRD, 30 Oktober 2026:** [laporan, matriks dan bukti](uji-coba/audit-prd-v2.8/20261030-192724/README.md) mencatat empat ketidaksesuaian pada audit fondasi yang direproduksi dengan provider tiruan. Tes existing dan pemeriksaan prototipe dummy lulus dalam batas yang dicatat; keempat temuan belum diperbaiki dan penerimaan seluruh aplikasi belum terbukti. Audit tidak memulai Tahap 6 atau mengubah source aplikasi/PRD.

1. Baca AGENTS.md → PRD → Pedoman → Desain Teknis dan Checklist. Parameter percobaan/KDF/renderer dalam desain harus dibuktikan pada tahap terkait, bukan dianggap sudah aman atau memenuhi kapasitas.
2. Tinjau [prototipe Tahap 3](ui/README.md) dan [bukti pemeriksaannya](uji-coba/tahap-3/HASIL_UI.md). Pemeriksaan prototipe tidak membuktikan keamanan, sesi atau penyimpanan server.
3. **Tahap 4 selesai untuk lingkungan dan pembuktian teknis awal (28 Oktober 2026).** Schema 18 sheet, enam kelompok transaksi, cache dua halaman, HtmlService privat dan XLSX/PDF/Print dummy berhasil. PDF perbaikan 9 halaman diperiksa seluruhnya; XLSX terbaca pada Excel dan Google Sheets. noble-hashes 2.4.0 dipilih sebagai basis KDF setelah vector Google lulus, 600.000 iterasi 3.770 ms; vector/state publik DRBG juga lulus. Lihat [hasil dan batas bukti](uji-coba/tahap-4/HASIL_TEKNIS.md), [DT-2](docs/ADENDUM_TEKNIS_TAHAP_4.md) dan [review kriptografi](uji-coba/tahap-4/REVIEW_KRIPTO.md). **Tahap 5 selesai untuk fondasi dan uji DUMMY yang tercatat**: [sumber fondasi](src/README.md), [DT-3](docs/ADENDUM_TEKNIS_TAHAP_5.md), [template kode Regional resmi](uji-coba/tahap-5/seed/README.md) dan [23 kelompok uji lokal yang lulus](uji-coba/tahap-5/HASIL_TEKNIS.md) tersedia. Sasaran baru T5 sudah disetujui dan spreadsheet/project baru sudah dibuat; [pemasangan aktual](uji-coba/tahap-5/ENVIRONMENT.md) telah dijalankan. Konfigurasi privat telah dipasang pemilik; satu Admin berhasil dibuat dan status READY tanpa commit tertunda terverifikasi. Uji login, batas akses dan Master DUMMY pada Google lulus; hasil serta batasnya dicatat pada hasil teknis. Deployment penyiapan lama telah diarsipkan. Ini belum membuktikan kesiapan produksi atau seluruh 120 skenario. Tahap 6 belum dimulai.
4. Uji setiap tahap dan catat hasil aktual; UI yang tampil bukan bukti bahwa autentikasi, penyimpanan atau keamanan sudah bekerja. Selesaikan satu tahap dan laporkan sebelum melanjutkan atas arahan pemilik.

Perubahan kebutuhan setelah finalisasi harus dicatat sebagai revisi baru. Jangan menambahkan fitur yang tidak disepakati atau memakai data operasional nyata untuk percobaan.
