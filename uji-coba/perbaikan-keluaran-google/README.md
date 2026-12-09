# Perbaikan grafik PDF dan verifikasi Google

Status: **kandidat final terpasang dan cocok baca balik; diagnostik sudah dilepas. Grafik PDF Executive Google lulus pada sampel Admin;23 penolakan endpoint Google lulus. Print baru terbukti disiapkan, pratinjau manual belum diverifikasi. Belum UAT penuh.**

## Perubahan dan bukti lokal

`src/server/ReportRenderer.gs`: batang CSS background diganti SVG rect dengan posisi/ukuran proporsional dari data yang sama. Grafik garis mempunyai kelas tersendiri agar ukuran tidak terpengaruh. Print color adjustment exact ditambahkan untuk warna tabel. Tidak mengubah agregat, filter, hak akses, skema, atau sumber data.

Masalah lama direproduksi dengan Chromium lokal, printBackground=false: teks grafik ada tetapi batang hilang. Kandidat baru tetap menggambar batang walaupun printBackground=false dan color-adjust=economy. Perbandingan visual halaman4: executive-before-4.png vs executive-fixed-4.png; Kondisi pada executive-fixed-5.png. Ini bukti lokal atas mekanisme masalah, bukan bukti konversi Google telah lulus.

- REGRESI.txt:38 tes ekspor/laporan/monitoring lulus. Perbandingan fixture historis sekarang membandingkan isi laporan; geometri SVG diuji terpisah agar bukti lama tidak ditimpa.
- VERIFIKASI_LOKAL.txt:3 kelompok lulus:23 permintaan endpoint terlarang untuk tiga role tanpa perubahan tabel, isolasi laporan yang benar-benar dimiliki Kebun lain pada fixture lokal, dan inspector owner-only yang tidak menghapus pending fence.
- PRINT_LOCAL.json:3 kelompok grafik lulus geometri, kategori nol, tanpa kontrol aplikasi; PDF tanpa latar untuk Executive/Alat/BBM tersedia. Executive memuat9 batang (5Jenis,4Kondisi).
- artifacts/:7 set XLSX/PDF/HTML dari renderer yang diperbaiki; hasil historis Tahap8 dipertahankan. PDF lokal memakai Chromium, bukan Google HtmlService.
- regresi-browser/suite-8/HASIL.json:8 kelompok UI lokal lulus, termasuk popup Print berisi laporan tanpa kontrol aplikasi, ekspor/checksum/retry dan batas Viewer.
- CANDIDATES.json:hash kandidat sementara/final; build kanonis berhasil. Manifest/HTML aplikasi tidak berubah.

## Paket konkret untuk Google

Sasaran hanya project T5 TEST_DUMMY `1rfa2YHWkuXAzzs-PnrzEpxmBTjpv6zJzEvCfOcVkLI1zuQAhheoFU_Gq`, webapp privat yang sudah digunakan, bukan deployment operasional/public atau database baru.

1. Tarik ulang source Google sebelum pemasangan dan cocokkan dengan kandidat sebelumnya; simpan backup. Jika berbeda, tinjau perubahan sebelum menimpa.
2. Pasang candidate-verification (Code.gs,UserApp.html,Verification.html,appsscript.json). Halaman biasa tetap aplikasi; `?verify=1` adalah instrumen sementara yang wajib memeriksa identitas owner aktif/efektif dan environment TEST_DUMMY.
3. Pemilik login normal secara privat. Uji PDF Executive Admin/Viewer pada hasil nonnol yang sama; unduh dan render PDF baru, periksa kedua grafik/angka/konteks. Nol tidak digambar sebagai batang positif.
4. Jalankan uji endpoint pada halaman verifikasi dengan login normal tiap role. Kasus tetap, bukan RPC bebas. Password dikosongkan setelah pengiriman; token hanya di memori dan tidak masuk output. Hasil aman hanya endpoint/aksi/kode/lulus. Login/logout tetap mengubah sesi/audit melalui endpoint biasa; permintaan negatif memakai ID tidak ada dan diharapkan FORBIDDEN. Bila hasil tak terduga, hentikan pemeriksaan dan tinjau.
5. Baca ownerVerificationState sebelum/sesudah. Pembacaan menggunakan p.lock, bukan repo.locked, supaya tidak meresolusi/menghapus WRITE_FENCE_JSON. Hasil hanya boolean fence/setup, hitungan dan korelasi audit/receipt laporan run. Pending=true tidak diperbaiki dengan menghapus property; diagnosis terpisah diperlukan.
6. Print Google: pengguna memeriksa pratinjau/dialog cetak dan kedua grafik secara manual. Akses blob sebelumnya ditolak kebijakan browser; tidak diakali lewat saluran lain. Uji lokal popup/renderer tidak cukup untuk mengklaim pratinjau Google lulus. Catat apakah hanya halaman disiapkan, dialog tampil atau benar-benar dicetak.
7. Sesudah bukti terkumpul, pasang candidate-final yang tidak mengandung instrumen/Verification.html; baca balik dan cocokkan3hash. Jangan mengubah scope/akses, reset akun, atau menghapus data operasional. Periksa login akhir setelah pelepasan instrumen.

**Isolasi lintas Kebun Google masih perlu fixture dua Kebun dengan laporan berbeda**. Instrumen23kasus ini membuktikan pembatasan role langsung, bukan menggantikan bukti tersebut. Siapkan fixture dummy kedua melalui alur Master/User normal pada rangkaian terpisah dan jangan menyatakan UAT penuh dari hasil subset ini.

## Batas persetujuan

Belum ada push/resource Google baru pada pekerjaan ini. Pemasangan sementara dan final memerlukan persetujuan menurut AGENTS.md2.6. Persetujuan sebelumnya memasang kandidat awal tidak otomatis mencakup instrumen baru. Setelah disetujui, lakukan rangkaian1–7 tanpa meminta ulang untuk paket yang sama. Hentikan jika target/hash berbeda atau hasil transaksi tidak pasti.

## Menjalankan ulang lokal

```sh
node tools/build.cjs
APN_ARTIFACT_DIR="$PWD/uji-coba/perbaikan-keluaran-google/artifacts" node uji-coba/tahap-8/render-samples.cjs
node uji-coba/perbaikan-keluaran-google/print-regression.cjs
node --test uji-coba/tahap-8/exports.test.cjs uji-coba/tahap-6/reports.test.cjs uji-coba/tahap-7/monitoring.test.cjs uji-coba/perbaikan-keluaran-google/verification.test.cjs
node uji-coba/perbaikan-keluaran-google/browser.cjs 8
node uji-coba/perbaikan-keluaran-google/build-verification.cjs
```

## Bukti Google 12 November 2026

Backup before-google cocok versi sebelumnya (Code82c0619e…). Push4berkas berhasil, semuanya cocok readback-google; PEMASANGAN_GOOGLE.json mencatatnya. STATUS_GOOGLE_BEFORE.json: ready=true, pending=false, writeFence/rngFence/bootstrapEnabled=false. Pembacaan tidak meresolusi fence. Terdapat1laporan/1relasi/1metadata; laporan run lama tidak ada dan3receipt terkait mempunyai audit/TX. Laporan yang kini ada tidak disentuh. Status ini berlaku pada waktu pemeriksaan, bukan jaminan semua transaksi masa depan. Halaman verifikasi disiapkan untuk input password Admin secara privat. PDF/Print/penolakan endpoint Google belum diuji pada kandidat baru; diagnostik tetap sementara sampai rangkaian selesai.

## Hasil endpoint Admin Google

ADMIN_ENDPOINTS_GOOGLE.json:6/6 permintaan terlarang ditolak FORBIDDEN (get edit/delete, create/update/delete laporan, input references). Logout diagnostik pertama belum terkonfirmasi karena instrumen mengirim payload kosong; server memerlukan confirmed=true. Kesalahan instrumen diperbaiki, paket sementara dipasang ulang dan4berkas cocok baca balik. Sesi percobaan pertama tidak diklaim sudah dicabut. STATUS_GOOGLE_AFTER_ADMIN.json tetap pending=false dan hitungan1/1/1. Uji Viewer disiapkan, PDF menunggu login Admin aplikasi.

Setelah pembaruan, dua percobaan pemuatan diagnostik hanya menampilkan sandboxFrame kosong; form Viewer belum berhasil disiapkan otomatis. Pengujian dihentikan pada login/pemuatan, tanpa mengklaim Viewer/PDF/Print lulus. Pemilik perlu menyegarkan halaman dan mengisi login privat saat formulir tampil.

## Pemulihan pemuatan dan uji ulang Admin

Halaman kini memuat normal. ADMIN_ENDPOINTS_GOOGLE_RETEST.json menunjukkan6/6 penolakan FORBIDDEN dan logoutConfirmed=true sesudah payload instrumen diperbaiki. Bukti percobaan pertama tetap dipertahankan. Viewer disiapkan pada tab136066774, User Kebun pada136066775; tab aplikasi Admin136066764 masih memerlukan login privat untuk PDF. Pengujian lanjutan menunggu pengisian password langsung pemilik, tidak ada password/token dibaca agen.

## Hasil akhir Google

HASIL_GOOGLE.json mencatat Admin6/6, Viewer10/10, User7/7 penolakan FORBIDDEN; ketiga sesi diagnostik ulang logoutConfirmed=true. Grafik PDF Google Executive telah diperiksa pada seluruh5halaman:55,00Liter,3asetMESIN,1laporanBaik; kedua batang nonnol dan latar tabel terlihat, kategori nol tetap berlabel tanpa batang positif. GOOGLE-PDF-01 ditutup untuk sampel ini; PDF Viewer pada renderer baru belum diuji ulang. File EXECUTIVE_GOOGLE_FIXED.pdf dan google-fixed-1..5.png tersedia.

Print Executive Google menampilkan halaman cetak disiapkan. Isi blob/pratinjau dan cetak fisik belum dibuktikan; pemilik perlu memeriksa manual kedua grafik, angka, konteks, dan ketiadaan navigasi pada dialog cetak. Tidak melewati pembatasan browser.

STATUS_GOOGLE_FINAL_CHECK.json sebelum pemasangan final menunjukkan ready=true,pending=false; write/RNG/bootstrap tidak aktif. Ini pembacaan pada waktu tercatat. Kandidat final dipasang, hasil baca balik tepat3berkas cocok hash pada FINAL_GOOGLE.json, tidak berisi ownerVerificationState/Verification.html. Aplikasi final dimuat ulang, sesi Admin terpulihkan dan data55,00Liter/3aset/1Baik kembali terbaca. Tab diagnostik ditutup. Satu laporan existing kini dipertahankan tanpa mutasi oleh agen.

Sisa gerbang: Print manual; uji Google lintas2Kebun dengan fixture nyata; variasi halaman/format dan PDFViewer; kapasitas/konkurensi; sesi peserta UAT. Tidak menyatakan UAT penuh atau operasional siap dari23sampel penolakan endpoint.
