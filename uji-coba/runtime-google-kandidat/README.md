# Uji runtime Google kandidat lengkap

## Penutupan rangkaian sampel Google — 12 November 2026

Login ulang Admin/User terverifikasi. Melalui User Kebun, hanya laporan dummy run GNS-GOOGLE-20261111-01 tanggal11Nov dihapus setelah konfirmasi. Monitoring User kosong; RekapBBM November menjadi0,00Liter/0kelompok; jumlah aset MESIN tetap3. Audit mencatat satu Hapus laporan Berhasil pada05:17:18. Master Rincian/aset dummy dipertahankan.

Audit12Nov berisi8kejadian: login Viewer, ekspor Excel/PDF Viewer, logout Viewer, login ulang Admin/User, hapus laporan dan logout User. Seluruhnya Berhasil. Logout User dan Admin sama-sama kembali ke login dengan pesan Anda telah keluar; audit logout Admin terakhir tidak dibaca kembali. Bukti baru: user-after-delete.png, admin-bbm-after-delete.png, admin-assets-after-delete.png, audit-delete.png, audit-user-logout.png, admin-logout-final.png.

**Status: sampel alur utama selesai dengan gerbang terbuka, belum lulus UAT penuh.** Sisa: GOOGLE-PDF-01 (batang grafik Executive), visual Print, penolakan endpoint langsung/lintas Kebun di Google, pemeriksaan pending/fence, variasi Master yang belum diuji, seluruh kombinasi halaman/format, kapasitas/konkurensi dan sesi peserta UAT. Tidak ada perubahan kode/deployment pada penutupan ini. Tidak menyimpulkan pending=false atau seluruh sesi server dicabut dari keberhasilan logout UI.

## Kemajuan setelah login Viewer — 12 November 2026

Viewer login terverifikasi. Executive pada tanggal laporan11Nov menunjukkan4,80Liter,1 laporan Baik dan3 aset posisi12Nov. Angka0,00 pada pembukaan awal sesuai filter tanggal12Nov, bukan kehilangan laporan. Data Monitoring menampilkan satu Selesai pada RecordID run yang sama; Detail baca-saja memuat29 kolom, meter2,00, faktor2,40 dan4,80Liter. Menu Master/Log/Pengaturan dan edit/hapus laporan tidak tersedia pada UI Viewer. Penolakan endpoint langsung/lintas Kebun belum dibuktikan Google.

Excel dan PDF RekapBBM Viewer November berhasil diunduh. Workbook ZIP/XML valid dengan satu baris, tanggal numerik46337 dan BBM numerik4.8. PDF satu halaman dirender dan diperiksa visual: tanggal11/11/2026, Type run dan4,80Liter terbaca. Bukti: viewer-detail-480.png, viewer-rekap-480.png, BBM_REKAP_VIEWER_480.xlsx/.pdf dan pdf-viewer-480-1.png. Tidak menyimpulkan seluruh halaman/format lulus dari sampel ini.

Logout Viewer melalui konfirmasi berhasil dengan pesan “Anda telah keluar.” Tab Admin dan User sudah menampilkan sesi berakhir/SESSION_EXPIRED; audit akhir dan uji hapus laporan run belum dilaksanakan karena memerlukan login ulang. Laporan dummy tetap tersimpan. Pending tetap belum diverifikasi, GOOGLE-PDF-01 tetap terbuka, visual Print tetap belum terverifikasi. Tidak ada perubahan kode atau deployment pada sesi ini. Catatan berikut adalah riwayat progres sebelumnya.

## Kemajuan setelah login User Kebun

User login pada DUMMY-T5-K1/Regional Sumut; konteks Kebun readonly dan Type baru tersedia dari master sesuai Rincian. Laporan dummy operasional11Nov2026 tersimpan sebagai Progres dengan meter1,25 JAM, faktor2,40 dan estimasi3,00Liter, terbaca di Monitoring User serta Data Admin. Record ID `493142b3-21a7-48dc-b544-fcfe1231efce`.

Status diubah menjadi Selesai pada ID yang sama; Data Admin menunjukkan1Selesai/0Progres dan DashboardBBM menghitung3,00Liter dari1laporan. Edit meter menjadi2,00 melalui konfirmasi menghasilkan4,80Liter pada RekapUser, DashboardBBM dan RekapBBM Admin; ID dan jumlah laporan tetap satu. Screenshot user-selesai/user-rekap-480/admin-bbm-480 menjadi bukti. Ini membuktikan perhitungan BigInt pada runtime Google untuk angka uji tersebut.

Ekspor Admin RekapBBM November: BBM_REKAP_GOOGLE_480.xlsx valid dan berisi satu baris, tipe tanggal numerik serta nilai BBM numerik4.8; PDF satu halaman berhasil diunduh/dirender/diperiksa, label/Type/tanggal/4,80Liter terbaca. Ekspor halaman/role lain belum dianggap lulus dari sampel ini. Temuan grafik PDF Executive tetap terbuka.

Print berstatus “Halaman cetak disiapkan”; popup blob terbentuk. Pengamatan isi ditolak kebijakan keamanan browser karena protokol blob tidak diizinkan. Tidak mencoba jalur alternatif untuk melewati pembatasan; visual Print dan pencetakan fisik belum terbukti. Keterbatasan ini bukan kegagalan transaksi yang sudah terbukti.

Hak akses UI teramati: User tanpa Master/ekspor, Admin tanpa aksi tulis laporan. Penolakan endpoint langsung/lintasKebun belum diuji Google. Tab Viewer terpisah disiapkan untuk login privat pemilik. Laporan sengaja dipertahankan untuk uji Viewer; Hapus laporan/cleanup seluruh sesi/pending masih menunggu akhir rangkaian. Tidak menghapus laporan existing.

## Kemajuan setelah login Admin

Login Admin terverifikasi. Keenam halaman monitoring dapat dibaca; laporan pada konteks teramati kosong. Tambah Rincian `MESIN UJI GOOGLE 20261111` (MESIN), ubah warna #527A8A→#123ABC, tambah aset `GNS-GOOGLE-20261111-01` pada `DUMMY-T5-K1`, jadwal13Nov dan pembatalannya berhasil melalui UI Google. Master baru tetap tersimpan; tidak ada Undo Tambah. Executive berubah dari2 ke3 aset MESIN. Koreksi Type/penggantian jadwal/status wilayah belum diuji pada run ini.

Excel Executive diunduh, ZIP/XML valid, tiga sheet memuat konteks filter/BBM0/asetMESIN3/Kondisi0 yang sesuai layar. PDF Google diunduh dan seluruh5 halaman dirender serta diperiksa. **Temuan GOOGLE-PDF-01:** batang grafik MESIN3 tidak terlihat pada halaman4 meskipun angka dan label terbaca; latar tabel juga hilang. Keluaran PDF belum lulus penuh. Hipotesis latar CSS belum dibuktikan; belum ada perubahan kode/deployment untuk temuan ini. Print, keluaran halaman lain dan Viewer belum diuji.

Audit Google menampilkan delapan kejadian: satu Login Admin dan tujuh aksi Master/ekspor yang sesuai, masing-masing Berhasil. Pending/fence belum diperiksa langsung; cleanup/logout belum dilakukan karena pengujian lintas peran masih berlangsung. Tab Admin dipertahankan, tab User terpisah disiapkan untuk input password privat pemilik. Status aktual per kasus dan bukti ada pada STATUS.json; catatan awal berikut bersifat historis.

**Dimulai, menunggu login Admin secara privat oleh pemilik.** [STATUS.json](STATUS.json) mencatat 12 kelompok kasus dan hasil aktual yang belum diuji; bukan kelulusan UAT.

Tab T5 yang sudah terbuka digunakan kembali. Portal, banner Data Dummy dan pemuatan pilihan login dari server teramati. Form Admin sudah dipilih; belum ada password yang diambil agen atau sesi aplikasi terautentikasi yang diverifikasi pada run ini.

Urutan: login Admin → baca Master/monitoring → mutasi Master dummy khusus run → login User Kebun dummy → simpan/baca ulang/edit laporan → hak akses dan keluaran Admin/Viewer → hapus hanya laporan dummy buatan run ini → logout/cleanup/bukti. Master yang berhasil ditambah tetap tersimpan menurut PRD; tidak menyediakan Undo Tambah. Laporan existing dan konfigurasi privat dipertahankan.

Sasaran: project TEST_DUMMY T5 sesuai paket pemasangan. Pengikatan database/status pending tetap belum diperiksa ulang; jangan menyatakan false/aman dari tampilan portal saja. Jika respons mutasi tidak pasti, hentikan kiriman baru dan verifikasi aksi yang sama. Password Admin/User/Viewer diisi langsung pemilik pada halaman privat, tidak dikirim ke chat/log/bukti. Tidak ada pemasangan instrumen tambahan atau deployment baru pada persiapan ini.
