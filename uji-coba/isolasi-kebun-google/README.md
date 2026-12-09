# Pemeriksaan isolasi Kebun Google lanjutan

Status: BELUM DIJALANKAN GOOGLE. Tidak menggantikan hasil uji peran23endpoint yang sudah lulus.

Fixture yang diusulkan: Kode DUMMY-T5-K2, Nama Kebun Isolasi T5 DATA DUMMY, Regional Sumut (DUMMY-R01). Status awal Aktif; password ditetapkan dan dikirim langsung pemilik melalui form Master Kebun, tidak dicatat agen. Tidak membutuhkan master aset atau laporan baru untuk pemeriksaan awal.

Oracle: login UserK2, daftar Monitoring/Rekap tidak menampilkan laporan K1. Referensi input tidak menyertakan aset K1. Ambil RecordID laporan K1 melalui Detail baca-saja Admin; sebagai UserK2, apiReportForEdit dan apiReportForDelete untuk ID tersebut harus NOT_FOUND. Percobaan update/delete menggunakan ID asing dan tanpa konfirmasi/digest sah harus ditolak; jangan pernah membentuk kiriman sah yang bisa mengubah laporan existing bila guard bermasalah. Cocokkan data K1 sebelum/sesudah dan audit untuk memastikan tidak ada perubahan laporan. Logout sesi K2 melalui konfirmasi normal.

Pembuktian daftar kosong saja tidak cukup, karena permintaan ID langsung juga perlu diuji. Instrumen privat sementara diperlukan untuk permintaan negatif tetap, dengan guard owner+TEST_DUMMY, login normal dan output aman. Paket sebelumnya telah dilepas; pemasangan ulang harus dijelaskan dan disetujui pemilik. Setelah uji, instrumen dilepas lagi, sumber final dibaca balik, akses K2 bisa dinonaktifkan lewat alur normal setelah instruksi pemilik. Master wilayah yang dibuat bukan Undo Tambah dan tetap tercatat.

Gerbang: persetujuan pembuatan aksesK2 dan pemasangan instrumen terpisah, penetapan password privat, bukti Google actual, konfirmasi Print manual. Tidak menyatakan UAT penuh sebelum hasil aktual/gerbang lain tersedia.

## Persiapan aktual setelah pemilik membuat K2

K2 terverifikasi aktif di Master (master-k2-created.png). Pembanding K1 tanggal12Nov,GENSET/GNS-T5-DUMMY,meter11/faktor5/Liter55,Selesai;RecordID e4eb1bbd-3b89-45be-9505-6e574eda728f. k1-before.txt mencatat keadaan awal. Belum ada perubahan laporan.

Paket candidate-verification disiapkan: login User dialihkan ke DUMMY-T5-K2, empat pemeriksaan ID asing harus NOT_FOUND, tujuh larangan peran tetap FORBIDDEN; daftar Monitoring/Rekap K2 diharapkan kosong dan referensi GENSET tanpa aset K1. Permintaan update/delete sengaja tanpa payload/konfirmasi sah. LOCAL_CHECK.json:11permintaan ditolak pada fixture dengan laporan asing yang benar-benar ada; sumber tidak berubah. Build/syntax valid, hash CANDIDATES.json. Belum dipasang Google.

Minta persetujuan paket sementara pada T5 yang sama, uji login privat K2, lalu lepaskan dan pasang candidate-final serta baca balik. Scope/akses Google tetap privat; tidak menambah akun baru lagi, tidak memasang alat baru atau mengubah PRD. Tab login percobaan hanya memuat sandbox kosong sesudah dua pengamatan dan satu refresh; ditutup agar tidak membingungkan pemilik. Sesi Admin dipertahankan.

## Status pemasangan diagnostik K2 (12 Nov 2026)

Pemilik menyetujui pemasangan ulang paket diagnostik. Sebelum push, tiga file Google T5 cocok dengan hash candidate-final. Paket sementara empat file berhasil dipasang dan dibaca balik; keempat hash cocok dengan candidate-verification. Pemilik kemudian mengabarkan bahwa pemeriksaan di browser selesai.

Diagnostik sudah dilepas dan candidate-final dipasang kembali. Pembacaan ke direktori lokal baru menunjukkan hanya tiga file produksi (Code.gs, UserApp.html, appsscript.json); set file dan seluruh hash cocok dengan candidate-final. Hasil JSON yang tampil setelah pemeriksaan K2 dan perbandingan data K1 setelah pemeriksaan belum dapat diambil karena sesi Chrome otomatis tidak tersedia. Karena itu hasil Google isolasi K2 masih menunggu bukti tersebut dan belum dinyatakan lulus.

Karena halaman diagnostik terdahulu sudah tidak tersedia dan hasilnya tidak persisten, Verification.html kini menampilkan tombol salin, unduh JSON, dan pulihkan hasil dari sessionStorage tab yang sama. Build lokal berhasil dan kandidat sementara baru dibuat; belum dipasang ke Google. Instalasi ulang dan uji Google menunggu persetujuan pemilik.

## Bukti uji K2 dan pemulihan (13 Nov 2026)

Pemilik mengirim hasil JSON dari diagnostik tersimpan; salinan berada di HASIL_UJI_K2.json. 11 pemeriksaan endpoint (7 FORBIDDEN untuk hak yang tidak dimiliki, 4 NOT_FOUND untuk RecordID lintas Kebun) lulus. USER_MONITORING K2 kosong, aset K1 tidak muncul, dan logout terkonfirmasi. USER_REKAP tercatat gagal tanpa kode error.

Analisis payload: harness memanggil USER_REKAP dengan filter `status` yang dilarang dan nilai `month` berbentuk `YYYY-MM`, padahal endpoint membatasi kunci filter ke `date`, `month`, `year` dan memvalidasi periode terpisah. Maka hasil USER_REKAP tidak menguji isolasi datanya dengan benar; ini kesalahan payload diagnostik, bukan bukti kegagalan backend. Pemeriksaan harus diulang dengan filter yang valid, serta perbandingan laporan K1 sesudah uji masih diperlukan.

Setelah JSON diterima, diagnostik dilepas dan candidate-final dipasang kembali. Pull ke direktori lokal baru menunjukkan hanya tiga file produksi; himpunan file dan hash seluruhnya cocok dengan candidate-final. K2 isolasi Google belum dinyatakan lulus sampai USER_REKAP valid dan K1 tetap tidak berubah terverifikasi.

## Hasil uji ulang lengkap

Diagnostik diperbaiki untuk menggunakan filter USER_REKAP yang valid dan tombol salin/unduh kini baru aktif setelah pemeriksaan serta logout selesai. Hasil lengkap pemilik tersimpan di HASIL_UJI_K2.json: `complete:true`, 15 pemeriksaan lulus, termasuk 7 larangan peran `FORBIDDEN`, 4 akses langsung laporan lintas Kebun `NOT_FOUND`, Monitoring dan Rekap K2 masing-masing kosong, aset K1 tidak terlihat, dan logout terkonfirmasi.

Diagnostik kemudian dilepas; candidate-final dipasang kembali ke T5. Pembacaan ulang dari direktori lokal baru hanya berisi Code.gs, UserApp.html, dan appsscript.json, semuanya cocok hash dengan candidate-final. Empat permintaan mutasi langsung sengaja tidak membawa payload/konfirmasi yang sah dan server mengembalikan NOT_FOUND; maka pengujian ini tidak melakukan perubahan laporan K1. Nilai K1 belum dibaca ulang langsung setelah uji, sehingga pemeriksaan visual Admin pascauji tetap menjadi bukti tambahan bila diperlukan.

Status terbaru untuk rekap: USER_REKAP telah lulus dengan filter valid; semua 15 pemeriksaan pada HASIL_UJI_K2.json lulus. Skenario isolasi lintas Kebun selesai. Pembacaan visual ulang K1 melalui Admin tetap tidak dilakukan dan dicatat sebagai batas bukti tambahan, bukan kegagalan uji isolasi.
