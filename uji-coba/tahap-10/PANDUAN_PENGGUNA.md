# Panduan calon pengguna — lingkungan percobaan

**Panduan ini disiapkan untuk uji DATA DUMMY. Belum merupakan pengesahan aplikasi operasional.** Gunakan hanya alamat lingkungan uji yang diberikan fasilitator secara privat setelah diverifikasi. Berkas `ui/index.html` adalah prototipe dummy; membuka HTML kandidat secara langsung juga tidak menghubungkannya ke Apps Script. Jangan mengisi data kegiatan nyata.

## Masuk dan keluar

User Kebun memilih tab User Kebun → Regional → Kebun → password aplikasi. Admin/Viewer memilih tab Admin/Viewer → Role → password aplikasi. Password aplikasi berbeda dari password akun Google. Masukkan sendiri secara privat. Jangan menebak berulang bila tidak yakin: lima kegagalan berturut-turut menjeda login akses tersebut lima menit menurut server. Hubungi fasilitator; aplikasi tidak menyediakan pemulihan password Admin.

Remember Login tidak dicentang secara default; gunakan hanya perangkat uji yang sesuai. Sesi biasa berakhir pada30 menit tanpa aktivitas atau8 jam; Remember pada24 jam tanpa aktivitas atau7 hari, mana yang lebih dahulu. Aktivitas tidak memperpanjang batas absolut. Data/form yang belum tersimpan jangan dianggap tersimpan ketika meninggalkan halaman atau sesi habis.

Pilih Logout dan konfirmasi untuk mengakhiri sesi yang digunakan. Batal tetap di aplikasi. Bila muncul pesan bahwa pencabutan server belum dapat dikonfirmasi, tampilan terlindungi sudah ditutup, tetapi keberhasilan pencabutan belum pasti. Beri tahu fasilitator agar aksi yang sama diverifikasi; jangan menyimpulkan INTERNAL_ERROR berarti server belum mengubah sesi. Logout bukan Hapus laporan dan bukan pencabutan semua sesi akun.

## User Kebun — BH1

1. Buka **Input Harian**. Kebun mengikuti sesi dan terkunci; tanggal awal hari ini menurut server. Pilih tanggal operasional yang benar, termasuk tanggal susulan bila aset masih berlaku.
2. Pilih Rincian dan Type Unit dari daftar Master Kebun. Jenis otomatis. Jika Type tidak tersedia, periksa tanggal/Rincian lalu hubungi fasilitator/Admin; jangan mengetik Type bebas atau memilih aset Kebun lain.
3. Isi meter, faktor, satuan dan isian wajib lainnya. Angka menggunakan koma desimal, contoh `1,01` dan `0,50`; hasil **Estimasi Kebutuhan BBM =0,51 Liter**. Nol sah, kosong berbeda dari nol. Jangan memakai pemisah ribuan, format ilmiah atau angka negatif. Liter dihitung server, bukan diubah manual.
4. Pilih Kondisi dan Status Operasional secara terpisah. Kondisi: Baik/Rusak Ringan/Rusak Sedang/Rusak Berat. Keterangan Rusak wajib untuk kondisi rusak. Tahun/operator/helper dan isian opsional lain boleh kosong sesuai validasi form.
5. **Progres** dapat disimpan tanpa konfirmasi Selesai; **Selesai** memerlukan konfirmasi setelah validasi. Batal tidak menyimpan. Kedua status tetap dapat diedit, tetapi hanya Selesai berkontribusi pada ringkasan nasional/BBM.
6. Tunggu kepastian hasil. Bila hasil belum pasti, gunakan pemeriksaan status yang tersedia dan bantuan fasilitator; jangan membuat kiriman baru untuk mengganti aksi yang belum diketahui. Bila simpan sudah terverifikasi tetapi daftar gagal dimuat, Muat Ulang daftar, bukan membuat laporan lagi.

**Monitoring** menampilkan lima kolom: Tanggal, Rincian, Type Unit, Status Penginput, Aksi. Filter Status/Tanggal/Bulan menyaring catatan Kebun sesi. Edit membuka form lengkap pada halaman ini; perubahan memakai catatan yang sama. Jika ada konflik tab, baca data terbaru dan tinjau kembali, jangan menimpa versi terbaru secara paksa.

Hapus Permanen hanya dari Monitoring. Tinjau catatan terbaru pada konfirmasi. Batal tidak menghapus; konfirmasi menghapus catatan secara permanen dan tidak menyediakan pemulihan. Master aset tetap. Jika versi berubah, muat terbaru dan konfirmasi ulang sebelum aksi baru.

**Rekap Kebun** menampilkan kedua status dengan filter Tanggal/Bulan/Tahun serta dua kartu Submit. Tanggal tabel adalah operasional; kartu Submit mengikuti waktu input catatan yang masih tersimpan. Edit tidak menambah jumlah submit; Hapus dapat menguranginya. User Kebun tidak memiliki Excel/PDF/Print dan tidak membaca Kebun lain.

## Admin — Riko; Viewer — Raja

Keduanya membaca **Executive Dashboard, Dashboard Monitoring Alat, Data Monitoring Alat, Rekap Monitoring Alat, Dashboard BBM, Rekap BBM**. Pilih filter periode/wilayah; Bulan dan Kuartal tidak aktif bersamaan. Executive awalnya tanggal hari ini, halaman pemantauan lain bulan berjalan dengan Tanggal kosong. Catat konteks dan waktu data sebelum membandingkan angka.

- **Jumlah aset saat ini** adalah posisi aset yang berlaku hari ini, berbeda dari jumlah laporan periode. Mengganti bulan laporan tidak menjumlahkan stok antarhari.
- Dashboard/Rekap nasional/BBM memakai Selesai. Data Monitoring dapat menampilkan Progres/Selesai/Semua, sebelas kolom termasuk tombol Detail; Detail29 bidang baca-saja. Rekap Monitoring23 kolom individual Selesai; Rekap BBM6 kolom agregat per tanggal/Kebun/Rincian/Type.
- **Estimasi Kebutuhan BBM** bukan konsumsi aktual. Laporan nol tetap sah; jumlah laporan berkontribusi positif berbeda dari jumlah aset unik.
- Muat Ulang membaca hasil terbaru. Loading/gagal bukan angka0. Jika hasil lama tidak tersedia atau kedaluwarsa, muat ulang dengan filter yang benar sebelum mengeluarkan berkas.
- Excel/PDF/Print terdapat pada halaman sumber dan mencakup seluruh hasil filter terverifikasi. Data Alat diekspor10 kolom tanpa tombol Detail. Keluaran adalah salinan; edit berkas tidak mengubah aplikasi. Print menyatakan halaman cetak disiapkan, bukan kertas telah tercetak. Jika terlalu besar, persempit filter; jangan menganggap file sebagian sebagai lengkap.

**Admin tidak menginput, mengedit, menghapus atau mengubah status laporan User. Viewer tidak mengelola Master/Log/Pengaturan.** Keduanya boleh keluaran yang tersedia pada enam halaman.

Admin dapat membuka **Log Aktivitas**, memakai filter waktu kejadian/Role/aktivitas/Kebun sasaran dan Detail baca-saja. Tidak ada Export/Print/Hapus log. Login gagal tidak membuktikan identitas seseorang. Log Hapus bukan sarana memulihkan laporan.

Pada **Pengaturan**, Admin mengganti password sendiri dengan password lama, atau membuat satu Viewer pertama bila belum ada/reset Viewer. Reset hanya akses sasaran dan mencabut sesi lamanya. Password baru harus diisi privat dan dikonfirmasi. Jangan menguji perubahan password Admin tanpa pemilik yang mengetahui password lama dan menyiapkan login ulang privat. Aplikasi tidak menyediakan Forgot/Reset Admin. Hasil ganti Admin yang belum pasti diselesaikan melalui verifikasi/login normal, bukan pengiriman ulang buta.

**Batas kandidat saat ini:** UI Master Wilayah/Rincian/Alat belum terhubung dalam navigasi Admin. Jangan mengikuti petunjuk menu yang tidak ada atau menggantinya dengan mengedit Sheet langsung. Tugas pengelolaan Master dicatat Terblokir sampai implementasi dan verifikasinya selesai.

## Bila terjadi masalah

Catat tugas, waktu WIB, halaman, pesan/kode aman dan apa yang terlihat, lalu beri tahu fasilitator. Jangan menyertakan password/token/capability, konfigurasi privat, URL berisi pengenal sesi, atau tangkapan layar kredensial. Isian aktif dipertahankan bila memungkinkan saat validasi gagal; meninggalkan form tidak menyediakan autosave. Hentikan aktivitas jika terlihat data Kebun lain atau hasil penyimpanan belum pasti.
