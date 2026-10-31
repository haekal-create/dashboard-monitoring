# Audit kesesuaian PRD v2.8 — 30 Oktober 2026

**Hasil:** empat ketidaksesuaian pada audit fondasi backend terbukti dengan provider tiruan. Aplikasi secara keseluruhan belum dapat dinilai sesuai PRD karena UI masih prototipe dan alur laporan, halaman nasional serta keluaran aplikasi belum diimplementasikan. Source aplikasi, PRD, tes existing, build dan bukti historis tidak diubah.

Audit ini terbatas pada workspace v2.8, data dummy, pemeriksaan lokal dan pembacaan bukti Google yang sudah tersimpan. Tidak ada akses Google baru, deployment, instalasi atau perubahan resource. PRD Bagian 3, 5–17 dan Lampiran A menjadi acuan; Lampiran B adalah riwayat. Status historis dalam PRD/AGENTS tidak dianggap status implementasi saat ini.

## Hasil dan bukti

| Pemeriksaan | Hasil aktual | Batas bukti |
|---|---|---|
| Tes fondasi, transport, runtime probe dan finalizer existing | **39 lulus, 0 gagal** — [hasil](hasil-fondasi.txt) | Provider tiruan dan build tersimpan; bukan seluruh Google runtime. |
| Domain/adapter dummy existing | **12 kelompok lulus** — [hasil](hasil-domain.txt) | Simulasi memori, bukan backend laporan. |
| Batas tambahan UI dummy | **4 tes lulus** — [hasil](hasil-batas.txt) | Memeriksa 24 kombinasi Kondisi/Operasional/Status, nol/kosong, representasi, seluruh batas teks Unicode dan tahun/tanggal. |
| Browser prototipe User | **20 kelompok lulus** — [hasil](browser/hasil-browser.json), [log](hasil-browser-run.txt) | Chrome 156.0.8078.74; data dummy, bukan autentikasi/penyimpanan nyata. Lebar 1440, 1024, 768, 390 dan 320 px. |
| Pengujian independen audit | **1 lulus, 4 gagal** — [hasil dan detail](hasil-regresi.txt) | Kegagalan di bawah adalah temuan produk/backend; exit code 1 disengaja dan ekspektasi mengikuti PRD. Tes lulus memeriksa respons/audit tidak mengandung kredensial atau token fixture. |
| Struktur dan sintaks | **18 berkas sintaks lulus**; 18 sheet, laporan 29 kolom, relasi dua kolom, logo identik — [fakta](fakta-struktur.json) | Inspeksi source dan manifest, tidak membaca database Google saat audit. |
| Build dalam memori | **5/5 cocok** dengan hasil tersimpan — [hasil](hasil-build.txt) | Bundle aplikasi SHA-256 `0550b7a40929037891d6610638e619d0ce7afc91f03b8c0da62b58aab811595f`; bukan pemeriksaan ulang server Google. |
| Integritas workspace | **235 berkas acuan tidak berubah**, satu README utama diperbarui untuk menunjuk audit terhadap [baseline](baseline-sha256.json) | Tidak ada Git repository, sehingga pemeriksaan memakai checksum seluruh berkas pada cakupan skrip. README baru SHA-256 `53f2406853c6dd2c8774e145053427d9bf24d8c4f9a6b90ea7c95b02a6170cb8`. |
| Sanitasi bukti teks | **12 berkas diperiksa**, canary kredensial/token/hash/salt fixture tidak ditemukan | Pemeriksaan terarah pada nilai fixture; bukan bukti bahwa semua bentuk rahasia yang mungkin telah terdeteksi. |

Browser semula gagal diluncurkan dalam sandbox. Pengulangan dengan izin lingkungan yang diperlukan berhasil; output diarahkan ke folder `browser/` di dalam audit ini tanpa menimpa bukti Tahap 3. Sampel tangkapan layar desktop dan mobile diperiksa secara visual.

## Temuan yang terbukti

Nomor F-01–F-04 adalah kondisi yang terbukti pada uji lokal, bukan klaim bahwa data Google historis telah diperiksa ulang. Semua pengujian memakai fixture terpisah; satu aksi/retry diperiksa tidak menambah perubahan atau audit ganda sebelum assertion requirement yang gagal.

### F-01 — Penolakan validasi dicatat sebagai Gagal

- **PRD:** 11.2, penolakan validasi/otorisasi yang pasti berstatus `Ditolak`; `Gagal` untuk kegagalan yang dipastikan.
- **Reproduksi:** Admin mengirim `RINCIAN_CREATE` dengan Jenis tidak sah, lalu mengulang request yang sama. Server menolak `INVALID_KIND` dan master tetap sama, tetapi satu baris audit menyimpan `OUTCOME = Gagal`.
- **Lokasi:** [App.gs](../../../src/server/App.gs), cabang penanganan penolakan mutasi; [tes existing](../../tahap-5/tests/backend.test.cjs) juga secara eksplisit mengharapkan `Gagal`.
- **Dampak/prioritas:** sedang; laporan audit tidak membedakan penolakan yang diharapkan dari kegagalan layanan.
- **Rekomendasi untuk tugas perbaikan terpisah:** klasifikasikan penolakan yang dapat dipastikan sebagai `Ditolak`, pertahankan satu receipt/audit pada retry, lalu perbarui ekspektasi tes lama sesuai PRD tanpa melemahkan pemeriksaan.

### F-02 — Audit reset Kebun kehilangan Kebun sasaran

- **PRD:** 11.1–11.2, reset CP1 oleh Admin harus dapat ditelusuri dengan aktor Admin dan Kebun sasaran CP1.
- **Reproduksi:** Admin mereset akses `DUMMY-K1` dan mengulang request identik. Reset dan replay berhasil, serta hanya satu event dibuat; `TARGET_KEBUN` pada event bernilai `null`.
- **Lokasi:** [Mutation.gs](../../../src/server/Mutation.gs), penentuan sasaran berdasarkan konteks Kebun aktor. Aktor Admin tidak mempunyai `ctx.kebun`.
- **Dampak/prioritas:** tinggi untuk keterlacakan; filter Kebun sasaran tidak dapat menemukan kejadian berdasarkan field tersebut. Halaman Log belum tersedia, sehingga perilaku filter UI belum diuji.
- **Rekomendasi:** tentukan target Kebun dari objek sasaran yang sudah diverifikasi server di dalam transaksi, bukan dari klaim client atau Kebun aktor. Pertahankan tidak adanya rahasia pada audit dan sifat satu event per aksi.

### F-03 — Logout melalui capability kehilangan identitas aktor

- **PRD:** 6.2 dan 11, Logout terkonfirmasi dicatat satu kali dengan aktor/Role yang relevan.
- **Reproduksi:** User Kebun sah memanggil `apiCompleteLogout` dengan capability valid dan mengulangi panggilan. Sesi User dicabut, sesi Admin tetap sah dan hanya satu log dibuat, tetapi audit menyimpan `ACTOR_VERIFIED = false` serta aktor/Role kosong.
- **Lokasi:** [App.gs](../../../src/server/App.gs), jalur capability memanggil audit dengan konteks aktor kosong; [Mutation.gs](../../../src/server/Mutation.gs) menyimpan field kosong dari konteks tersebut.
- **Dampak/prioritas:** tinggi untuk keterlacakan Logout yang dipulihkan setelah respons hilang. Tidak ditemukan bukti pada pengujian ini bahwa capability memberi akses baca atau mencabut sesi lain.
- **Rekomendasi:** setelah capability diverifikasi, gunakan identitas sesi/akses yang terikat di server untuk audit. Jangan menghidupkan kembali sesi, membuka akses data, mencatat capability, atau mensyaratkan sesi autentikasi yang masih aktif untuk retry pencabutan.

### F-04 — Koreksi aset tidak mencatat detail sebelum/sesudah

- **PRD:** 10.2.9 dan 11, audit koreksi harus mencakup ID aset, konteks Kebun/Rincian dan Type/tanggal sebelum serta sesudah.
- **Reproduksi:** Admin mengoreksi Type dan Berlaku Mulai aset dummy dengan versi sah dan mengulang request identik. Koreksi berhasil dan menghasilkan satu event untuk ID aset, tetapi `DETAIL_JSON` adalah `{}`; Kebun sasaran juga kosong sebagaimana F-02.
- **Lokasi:** [Masters.gs](../../../src/server/Masters.gs), detail default tidak diisi pada cabang `ASSET_CORRECT`; audit disimpan oleh [App.gs](../../../src/server/App.gs).
- **Dampak/prioritas:** tinggi untuk keterlacakan koreksi; nilai sebelum perubahan tidak dapat ditentukan dari event yang dihasilkan. Tidak ada bukti pengujian ini bahwa laporan historis ikut berubah.
- **Rekomendasi:** bentuk ringkasan sebelum/sesudah dari master tervalidasi di dalam lock dan simpan bersama mutasi, receipt serta audit pada batch yang sama. Uji juga penetapan, perubahan dan pembatalan jadwal Hapus sesuai PRD 11, tanpa menyimpan rahasia.

## Status kesesuaian menurut area

| Area | Keadaan yang teramati |
|---|---|
| UI User | Prototipe Login → Input Harian → Monitoring → Rekap Kebun berjalan pada data dummy. Domain dan browser lulus sesuai batas di atas; belum terhubung ke sesi, otorisasi dan penyimpanan server. |
| Fondasi akses/Master | Facade login, sesi, Logout, Master, Pengaturan akses dan referensi Input tersedia. Uji lokal existing lulus; empat cacat audit di atas terbukti. Ini tidak membuktikan seluruh variasi sesi/race atau keamanan Google. |
| Skema/commit | Source mendefinisikan 18 sheet, laporan 29 kolom, relasi dua kolom dan metadata terpisah. Mekanisme receipt/fence Master diuji lokal; operasi laporan dan batch laporan/relasi/metadata/audit belum tersedia. |
| Laporan User | Endpoint Input/Edit/Hapus, relasi dan pembacaan laporan nyata belum tersedia; perilaku pada adapter dummy bukan bukti transaksi aplikasi. |
| Dashboard/Monitoring Admin-Viewer dan BBM | Belum tersedia; angka aset posisi hari ini, agregat Selesai, F1 dan penyajian grafik belum dapat diuji pada aplikasi. |
| Keluaran/hasil terverifikasi | Facade load/page/Excel/PDF/Print aplikasi belum tersedia. Bukti Tahap 4 merupakan eksperimen dummy terbatas, bukan bukti integrasi atau kelulusan keluaran produk. |
| Log/Pengaturan | Audit otomatis fondasi ada dengan F-01–F-04; halaman Log dan UI Pengaturan belum tersedia. |
| Kapasitas | Target 100.000 baris, pengguna simultan, kuota dan batas berkas belum dibuktikan untuk aplikasi. |

Pemeriksaan dua arah terhadap facade dan whitelist existing tidak menemukan jalur generik CRUD spreadsheet atau endpoint mutasi laporan yang dipublikasikan. `apiActivity`, `apiCompleteLogout` dan transport JSON merupakan mekanisme teknis yang dijelaskan Desain Teknis; keberadaannya sendiri bukan fitur produk tambahan. Pemeriksaan ini tidak membuktikan bahwa seluruh kemungkinan perilaku tambahan sudah tercakup.

**Perbedaan kontrak teknis:** contoh DT-1 memakai `serverTime` dan `AFTER_CORRECTION`, sementara facade saat ini mengembalikan `serverTimeISO` dan `CORRECT_OR_RELOAD`. Ini perbedaan dokumentasi/kontrak integrasi, bukan perubahan kebutuhan bisnis PRD. Selaraskan kontrak yang dipakai UI dan dokumentasinya pada tugas integrasi yang berwenang; jangan diam-diam mengganti format yang sudah digunakan tanpa tes kompatibilitas.

## Matriks dan batas penerimaan

- [MATRIKS_CP1.md](MATRIKS_CP1.md) mencatat seluruh **120** ID CP-1. **2 Gagal** (`AUDIT-01`, `AUDIT-03`) karena sedikitnya satu variasi terbukti gagal; **118 Belum diuji untuk penerimaan penuh**. Sebagian mempunyai bukti parsial lokal/Google historis; label tersebut tidak berarti tidak pernah ada pengujian apa pun.
- [matriks-persyaratan.json](matriks-persyaratan.json) menginventarisasi **1.636 baris aktif PRD**, termasuk **98 koreksi Lampiran A**, dengan nomor baris, status, temuan dan kandidat CP-1. Baris inventaris mencakup contoh dan konteks, sehingga bukan 1.636 persyaratan independen. Kandidat rujukan berbasis bagian/topik perlu ditinjau per variasi; bukan bukti kelulusan. Satu pengantar Lampiran A adalah konteks tanpa kandidat CP langsung.
- Bukti Google tersimpan [suite runtime](../../tahap-5/BUKTI_RUNTIME_SETELAH_PERBAIKAN.json), [Logout](../../tahap-5/BUKTI_LOGOUT_RUNTIME.json), [transport](../../tahap-5/BUKTI_TRANSPORT_GOOGLE.json) dan [baca balik bundle](../../tahap-5/APP_FINAL_READBACK.json) berasal dari 30 Oktober 2026 dan fixture kecil `TEST_DUMMY`. Hasil historisnya terbatas pada apa yang diperiksa instrumen saat itu; audit ini tidak memeriksa ulang server, deployment, status saat ini atau isi log Google.
- Oracle F1–F5 pada CP-1 tetap menjadi dasar pengujian integrasi. F3 telah diuji sebagian pada UI dummy; F2/F5 diuji sebagian dengan interleaving/fault provider tiruan. F1, F4 dan keseluruhan variasi F2/F3/F5 belum dibuktikan pada aplikasi terintegrasi. Halaman belum tersedia dan pengujian Google baru berada di luar scope audit ini.

## Menjalankan ulang

Dari root workspace, dengan dependensi yang sudah tersedia:

```sh
node uji-coba/tahap-3/domain-adapter.test.cjs
node --test uji-coba/tahap-5/tests/backend.test.cjs uji-coba/tahap-5/tests/transport-contract.test.cjs uji-coba/tahap-5/tests/runtime-probe.test.cjs uji-coba/tahap-5/tests/finalizer.test.cjs
node --test uji-coba/audit-prd-v2.8/20261030-192724/domain-batas.test.cjs
node --test uji-coba/audit-prd-v2.8/20261030-192724/audit-regresi.test.cjs
node uji-coba/audit-prd-v2.8/20261030-192724/browser-terisolasi.cjs
node uji-coba/audit-prd-v2.8/20261030-192724/verifikasi-build.cjs
node uji-coba/audit-prd-v2.8/20261030-192724/integritas.cjs
node uji-coba/audit-prd-v2.8/20261030-192724/cek-bukti.cjs
python3 uji-coba/audit-prd-v2.8/20261030-192724/buat-matriks.py
```

Tes `audit-regresi.test.cjs` saat ini **diharapkan keluar dengan status gagal** karena empat temuan belum diperbaiki. Runner browser menulis ulang hanya subfolder `browser/` audit ini; simpan salinan run bila perlu mempertahankan bukti saat ini. Jangan menjalankan skrip browser Tahap 3 langsung bila tidak ingin menimpa bukti historisnya. Pembuatan ulang matriks tidak mengubah CP-1 atau PRD.

Perbaikan source, integrasi Tahap 6 dan pengujian Google atau kapasitas memerlukan tugas berikutnya sesuai aturan proyek. Audit tidak mengubah PRD, tidak menyatakan aplikasi siap produksi, dan tidak mengklaim data operasional pernah diuji.
