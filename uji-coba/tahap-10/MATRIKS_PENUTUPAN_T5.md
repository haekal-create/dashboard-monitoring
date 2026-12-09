# Matriks penutupan T5

Nomor pada kolom Print merujuk urutan sampel historis di [bukti teknis Print](../print-google-akhir/HASIL_TEKNIS_PRINT.json). Bukti historis dicocokkan dengan kandidat dan filter sebelum dipakai untuk penutupan. Baris yang tersedia hanya menandai sampel, sedangkan variasi wajib tetap mengikuti checklist dan skenario UAT.

| Tampilan | Peran | Print | PDF | Excel |
|---|---|---|---|---|
| EXECUTIVE | Admin | Historis (1) | Cocok isi dan visual (5 halaman, 5,00 liter) | Cocok isi dan dibuka di Excel |
| EXECUTIVE | Viewer | Historis (7) | Cocok isi dan visual (5 halaman, 5,00 liter) | Cocok isi dan dibuka di Excel |
| ALAT_DASHBOARD | Admin | Historis (2) | Cocok isi dan visual (10 halaman, 23 laporan Selesai) | Cocok isi dan dibuka di Excel |
| ALAT_DASHBOARD | Viewer | Historis (8) | Cocok isi dan visual (10 halaman, 23 laporan Selesai) | Cocok isi dan dibuka di Excel |
| ALAT_DATA | Admin | Historis (3) | Cocok isi | Dibuka di Excel |
| ALAT_DATA | Viewer | Historis (9) | Cocok isi | Dibuka di Excel |
| ALAT_REKAP | Admin | Historis (4), dokumen cetak baru cocok isi | Cocok isi (72 halaman, 23 laporan) | Cocok isi dan dibuka di Excel (23 laporan) |
| ALAT_REKAP | Viewer | Historis (10), header membungkus | Historis, lihat tinjauan | Historis, dibuka di Excel |
| BBM_DASHBOARD | Admin | Historis (5) | Cocok isi dan visual (9 halaman, 311,00 liter) | Cocok isi dan dibuka di Excel |
| BBM_DASHBOARD | Viewer | Historis (11) | Cocok isi dan visual (9 halaman, 311,00 liter) | Cocok isi dan dibuka di Excel |
| BBM_REKAP | Admin | Historis (6) | Cocok isi dan visual (2 halaman, 311,00 liter) | Cocok isi dan dibuka di Excel (21 kelompok, 311,00 liter) |
| BBM_REKAP | Viewer | Historis (12) | Cocok isi dan visual (2 halaman, 311,00 liter) | Cocok isi dan dibuka di Excel (21 kelompok, 311,00 liter) |

PDF dan Excel Data Alat pascapemasangan tercatat dalam [hasil pemasangan](../tahap-9/kandidat-efisiensi-lokal/HASIL_PEMASANGAN.json). Kedua workbook terbaru terbuka di Microsoft Excel pada 24 November dengan rentang A1:J30 dan tanpa dialog perbaikan pada pembukaan yang diamati.

Pemeriksaan commit selesai untuk waktu pemeriksaan. Baca balik ketiga berkas sumber aktif cocok dengan kandidat. Pemilik mengonfirmasi bahwa penanda WRITE_FENCE_JSON tidak ada pada pemeriksaan privat Script Properties. Tidak ada transaksi tertunda yang perlu direkonsiliasi dari pemeriksaan ini.

Uji baca simultan lima sesi Viewer telah lulus pada 8 Desember 2026. Tingkat 10 dan 25 serta beban campuran masih terbuka. Volume Google memerlukan target pilot dan persetujuan persiapan fixture sesuai aturan proyek. Hasil peserta per tugas masih perlu catatan BH1, Riko, dan Raja.

PDF Rekap Alat Admin cocok pada seluruh 72 halaman dengan sampel Viewer setelah penyesuaian urutan filter dan waktu hasil. Urutan laporan 1–23 dan batas halaman diperiksa secara otomatis. Tabel halaman 2–72 cocok secara visual melalui perbandingan hasil render dengan sampel Viewer. Halaman 1, 64, 67, 69, dan 72 diperiksa langsung. Header Operator Inti dan Pembantu Operator membungkus di tengah kata. Pada Excel Rekap Admin, tanggal, meter, liter, dan faktor diperiksa sebagai sel numerik dengan gaya yang sesuai sampel. Nomor mesin dan rangka tetap teks dengan nol di depan.

## Pemeriksaan 30 November 2026

| Sampel | Baseline dan hasil |
|---|---|
| Executive Admin | T5 Data Dummy, 1 November 2026, semua wilayah. Waktu hasil 08.13.54 WIB. PDF memiliki lima halaman. Angka dan dua grafik cocok dengan layar: 5,00 liter, empat aset MESIN posisi 30 November, satu laporan Selesai kondisi Baik. Seluruh halaman terbaca. [PDF Executive Admin](../tahap-9/kandidat-efisiensi-lokal/EXECUTIVE_ADMIN_20261130.pdf) |
| Dashboard Monitoring Alat Admin | November 2026, semua wilayah, tanpa tanggal khusus. Waktu hasil 08.14.39 WIB. Sepuluh halaman PDF diperiksa. Matriks, subtotal, dan grafik menampilkan 23 laporan Selesai pada GENSET, terdiri dari 22 Baik dan satu Rusak Ringan. Tabel aset memuat tiga GENSET dan satu MESIN uji. Filter, judul dan kolom terbaca pada halaman lanjutan. [PDF Dashboard Alat Admin](../tahap-9/kandidat-efisiensi-lokal/ALAT_DASHBOARD_ADMIN_20261130.pdf) |
| Dashboard BBM Admin | November 2026, semua wilayah, tanpa tanggal khusus. Waktu hasil 08.16.19 WIB. Sembilan halaman PDF diperiksa. Total 311,00 liter dari 23 laporan dengan estimasi nonnol. Komposisi per Jenis dan Rincian sama-sama 311,00 liter. Tabel serta grafik terbaca. Tren tidak berlaku pada filter satu bulan. [PDF Dashboard BBM Admin](../tahap-9/kandidat-efisiensi-lokal/BBM_DASHBOARD_ADMIN_20261130.pdf) |
| Rekap BBM Viewer | Pemeriksaan kedua halaman PDF arsip dari 27 November, pukul 14.02.20 WIB. Semua enam kolom terbaca, termasuk Type Unit panjang yang membungkus. Header dan waktu hasil tercantum pada kedua halaman. Dua halaman memuat 12 dan sembilan kelompok, total 311,00 liter. [PDF Rekap BBM Viewer](../tahap-9/kandidat-efisiensi-lokal/BBM_REKAP_VIEWER_20261127.pdf) |

Tiga workbook Admin dibuka di Microsoft Excel tanpa dialog perbaikan yang terlihat. Struktur XLSX mengonfirmasi angka numerik dan waktu hasil. Executive pukul 08.20.27 WIB memuat 5,00 liter, empat aset dan satu laporan Baik. Dashboard Alat pukul 08.19.49 WIB memuat empat aset, 23 laporan, 22 Baik dan satu Rusak Ringan. Dashboard BBM pukul 08.16.19 WIB memuat 311,00 liter dan 23 laporan berkontribusi. [Excel Executive](../tahap-9/kandidat-efisiensi-lokal/EXECUTIVE_ADMIN_20261130.xlsx), [Excel Dashboard Alat](../tahap-9/kandidat-efisiensi-lokal/ALAT_DASHBOARD_ADMIN_20261130.xlsx), [Excel Dashboard BBM](../tahap-9/kandidat-efisiensi-lokal/BBM_DASHBOARD_ADMIN_20261130.xlsx).

Workbook Rekap BBM Admin yang diunduh dari hasil 08.40.07 WIB pada 30 November dan sampel Viewer dari 27 November dibuka di Microsoft Excel. Lembar Rekap BBM tampil pada A1:F25 tanpa dialog perbaikan. Kedua sampel memiliki enam kolom dan 21 kelompok dengan isi baris identik. Tanggal dan liter berupa sel numerik, dengan total 311,00 liter sesuai layar. [Excel Admin](../tahap-9/kandidat-efisiensi-lokal/BBM_REKAP_ADMIN_20261130.xlsx), [Excel Viewer](../tahap-9/kandidat-efisiensi-lokal/BBM_REKAP_VIEWER_20261127.xlsx).

Excel Rekap Alat Admin hasil 08.43.07 WIB pada 30 November dibuka di Microsoft Excel pada A1:W27 tanpa dialog perbaikan. Semua 23 laporan dan 23 kolom cocok dengan sampel terdahulu, termasuk tipe dan gaya tanggal, meter, liter, faktor, serta nomor mesin dan rangka bernol awal. [Excel Rekap Alat Admin](../tahap-9/kandidat-efisiensi-lokal/ALAT_REKAP_ADMIN_20261130.xlsx).

Tombol Print Rekap Alat Admin kemudian menyiapkan dokumen cetak dengan filter dan waktu hasil yang sama. Dokumen memuat laporan No. 1–23 dan 72 blok laporan. Kontrol tampilan dialog cetak tidak terbaca, sehingga jumlah halaman dan tata letak pratinjau baru belum dikonfirmasi. Jendela dokumen ditutup tanpa menyimpan atau mencetak.

Kandidat lokal dan tiga berkas arsip baca balik Google cocok byte demi byte. Percobaan baca balik baru melalui clasp berhenti karena kredensial CLI tidak tersedia. Bukti sumber Google tetap mengacu pada pemeriksaan 24 November.

## Pemeriksaan dashboard Viewer — 30 November 2026

| Sampel | Hasil |
|---|---|
| Executive | T5 Data Dummy, 1 November 2026, semua wilayah, 08.46.27 WIB. PDF lima halaman memuat 5,00 liter, empat aset MESIN, satu laporan Selesai kondisi Baik, serta kedua grafik. [PDF Viewer](../tahap-9/kandidat-efisiensi-lokal/EXECUTIVE_VIEWER_20261130.pdf) |
| Dashboard Monitoring Alat | November 2026, semua wilayah, 08.47.50 WIB. PDF sepuluh halaman memuat 23 laporan Selesai, terdiri atas 22 Baik dan satu Rusak Ringan, serta empat aset. [PDF Viewer](../tahap-9/kandidat-efisiensi-lokal/ALAT_DASHBOARD_VIEWER_20261130.pdf) |
| Dashboard BBM | November 2026, semua wilayah, 08.49.15 WIB. PDF sembilan halaman memuat 311,00 liter dari 23 laporan yang berkontribusi dan dua grafik komposisi. [PDF Viewer](../tahap-9/kandidat-efisiensi-lokal/BBM_DASHBOARD_VIEWER_20261130.pdf) |

Isi halaman PDF Viewer dibandingkan dengan hasil render PDF Admin yang telah diperiksa pada filter sama. Area isi cocok pada seluruh halaman. Teks hasil, filter, dan keterbacaan kepala dokumen diperiksa terpisah untuk sampel Viewer.

Workbook Viewer Executive pukul 08.51.30 WIB, Dashboard Monitoring Alat pukul 08.50.48 WIB, dan Dashboard BBM pukul 08.49.15 WIB masing-masing dibuka di Microsoft Excel dengan tiga lembar aktif dan tanpa dialog perbaikan yang terlihat. Struktur XLSX cocok dengan sampel Admin untuk filter, isi, tipe dan gaya sel. [Excel Executive Viewer](../tahap-9/kandidat-efisiensi-lokal/EXECUTIVE_VIEWER_20261130.xlsx), [Excel Dashboard Alat Viewer](../tahap-9/kandidat-efisiensi-lokal/ALAT_DASHBOARD_VIEWER_20261130.xlsx), [Excel Dashboard BBM Viewer](../tahap-9/kandidat-efisiensi-lokal/BBM_DASHBOARD_VIEWER_20261130.xlsx).

## Uji akses bersamaan di Google — 27 November 2026

| Sesi independen | Status | Bukti |
|---|---|---|
| 1 | Pembanding fungsional tersedia | Viewer, Rekap BBM November 2026, semua wilayah, 14.02.20 WIB. Hasil 21 kelompok dan 311,00 liter. Uji ulang menghasilkan waktu hasil 14.07.04 WIB dengan angka yang sama. Waktu batas mulai dan akhir permintaan tidak dapat dipastikan karena pembacaan browser terputus-putus. |
| 5 | Percobaan belum konklusif | Pemilik melaporkan lima sesi siap. Empat tab Viewer terbaca dengan hasil pembanding yang benar, satu tab tidak menampilkan isi yang dapat dibaca. Percobaan Muat Ulang empat tab belum menghasilkan waktu hasil baru yang dapat dikonfirmasi. |
| 10, 25 | Belum dijalankan | Menunggu bukti permintaan tumpang tindih pada lima sesi. |

Gunakan Rekap BBM November 2026 dengan filter semua wilayah sebagai permintaan baca yang sama di setiap sesi Viewer. Catat baseline baru jika data dummy berubah sebelum putaran dimulai. Catat awal dan akhir permintaan per alias sesi dalam satu acuan waktu, hasil kelompok/liter dan galat. Untuk putaran dengan N sesi, periksa bahwa awal paling akhir mendahului akhir paling awal agar semua permintaan terbukti aktif bersamaan. Tingkat yang tidak memenuhi pemeriksaan ini tetap belum terbukti. Naikkan 1 → 5 → 10 → 25 setelah tingkat sebelumnya berhasil. Hentikan pada perbedaan data, akses silang, timeout, atau galat kuota.

Untuk menilai catatan putaran, jalankan `node uji-coba/tahap-10/periksa-akses-simultan.cjs hasil-putaran.json`. Bentuk masukan: objek dengan `level`, `expected` (angka `groups` dan `totalLiter`), dan `sessions`. Setiap sesi memuat `alias`, `role` (Viewer), `start` dan `end` (waktu permintaan ISO 8601 dengan zona waktu dan milidetik), `status` (OK atau galat yang diamati), serta angka `groups` dan `totalLiter`. Ambil waktu dari permintaan aktual pada perangkat dengan jam tersinkron. Arsipkan hanya waktu, hasil, dan status yang sudah disanitasi. Periksa bukti sesi independen dan filter secara terpisah sebelum menyatakan putaran lulus.

[Template putaran lima Viewer](TEMPLATE_PUTARAN_5_VIEWER.json) memuat angka pembanding terakhir. Perbarui angka pembanding jika baseline berubah. Jalankan satu kali Muat Ulang per sesi sesuai aba-aba yang sama. Salin hanya nilai ringkasan waktu permintaan dan hasil. Jangan arsipkan HAR, header, atau payload.

Pemilik membuka satu sesi Viewer. Muat Ulang pada 14.17.53,316 WIB menghasilkan timestamp data 14.17.55 WIB dan terlihat pada 14.18.03,861 WIB, dengan 21 kelompok dan 311,00 liter. Selisih klik hingga pembacaan yang mengonfirmasi hasil baru adalah batas atas observasi UI, karena Chrome masih menunjukkan hasil lama pada 14.17.58,878 WIB. Putaran lima sesi belum berjalan.

Pada 30 November, satu jendela T5 yang terjangkau di Chrome menampilkan Admin. Kontrol browser per tab masih gagal. Putaran lima sesi Viewer terblokir sampai sesi independen dan waktu permintaan aktual dapat diakses. Tingkat 10 dan 25 masih menunggu.

Pemilik kemudian membuka sesi Viewer yang bisa dikendalikan. Rekap BBM November 2026 semua wilayah kembali menunjukkan 21 kelompok dan 311,00 liter pada hasil 08.52.11 WIB. Ini pembanding fungsional baru. Menu jendela Chrome hanya menampilkan satu jendela aplikasi T5, sehingga putaran lima sesi belum dijalankan.

### Uji ulang satu sesi pada 30 November

Rekap BBM Viewer, November 2026, semua wilayah. Dua hasil baru pada 08.59.13 dan 08.59.49 WIB tetap menunjukkan 21 kelompok dan 311,00 liter. Klik pengulangan kedua dimulai pada 08.59.45,664 WIB. Panel Network tetap memperlihatkan empat permintaan sebelum dan sesudah klik ini, sehingga interval permintaan yang menghasilkan data baru belum terverifikasi. Chrome hanya menjangkau satu jendela T5. Data hasil dan batas bukti tercatat pada [catatan pemasangan dan akses bersamaan](../tahap-9/kandidat-efisiensi-lokal/HASIL_PEMASANGAN.json).

### Uji lima tab Viewer dalam satu profil Chrome

Pada 30 November 2026, lima tab Viewer di profil FIKRI memuat Rekap BBM November 2026 untuk semua wilayah. Kelimanya menampilkan waktu hasil baru dan nilai yang sama, 21 kelompok dan 311,00 liter. Tab T5 lama yang tidak dapat dibaca diganti dengan tab baru.

| Tab | Klik Muat Ulang (WIB) | Waktu hasil baru (WIB) |
|---|---|---|
| 6 | 11.44.41,510 | 11.44.43 |
| 5 | 11.44.43,944 | 11.44.46 |
| 4 | 11.44.44,934 | 11.44.47 |
| 3 | 11.44.45,922 | 11.44.49 |
| 1 | 11.44.46,929 | 11.44.50 |

Lima klik berlangsung dalam 5,419 detik dengan perpindahan tab beruntun. Hasil membuktikan konsistensi pembacaan lima tab dari sesi Viewer yang sama. Interval permintaan dan tumpang tindih seluruh permintaan belum terukur. Putaran lima sesi independen serta tingkat 10 dan 25 tetap terbuka.

### Pemeriksaan lima tab Viewer setelah login ulang — 3 Desember 2026

Setelah pengguna mengonfirmasi login terakhir, lima tab diperiksa sebagai Viewer. Putaran fungsional memakai Rekap BBM Desember 2026, Semua CRO, Regional dan Kebun, memakai periode bawaan yang sama pada kelima tab. Pembanding sebelum putaran dan kelima hasil baru menunjukkan 0 kelompok dan 0,00 liter. Pemeriksaan ini mencakup variasi periode tanpa hasil.

| Tab | Klik Muat Ulang (WIB) | Waktu hasil baru (WIB) |
|---|---|---|
| 5 | 08.41.03,335 | 08.41.05 |
| 4 | 08.41.04,234 | 08.41.07 |
| 3 | 08.41.05,114 | 08.41.09 |
| 2 | 08.41.06,014 | 08.41.10 |
| 1 | 08.41.06,928 | 08.41.12 |

Rentang klik 3,593 detik. Waktu pada layar mencatat waktu hasil. Identitas sesi yang berbeda dan interval mulai–selesai setiap permintaan belum diverifikasi, sehingga kelulusan simultan belum tercatat.

### Kesiapan uji ulang — 7 Desember 2026

Dari lima tab T5, tab 1 sudah berada di halaman masuk, tab 2–4 menampilkan hasil Viewer 3 Desember lalu kembali ke halaman masuk dengan pesan sesi berakhir setelah Muat Ulang, dan tab 5 aktif sebagai Admin. Empat formulir masuk aplikasi tersedia. Tidak ada putaran simultan baru. Sebelum pengulangan, uji pencatatan waktu mulai dan selesai permintaan pada satu sesi aktif agar hasil putaran lima sesi dapat dinilai menggunakan pemeriksa bukti yang sudah tersedia.

### Validasi pencatatan Network — 7 Desember 2026

Satu sesi Viewer aktif berhasil memuat ulang Rekap BBM Desember 2026 untuk semua wilayah. Klik dicatat pukul 09.24.50,710 WIB. Chrome Network menampilkan callback baru dengan HTTP 200 dan durasi 1,81 detik. Panel Timing menampilkan awal relatif pada 12,93 detik pada garis waktu tab itu. Waktu hasil baru pada aplikasi 09.24.52 WIB, dengan 0 kelompok dan 0,00 liter. Bukti ini memvalidasi bahwa waktu relatif transport dapat dibaca untuk satu sesi. Garis waktu antartab belum disejajarkan dan pemeriksaan lima sesi belum dijalankan. Tiga tab sebelumnya dan satu tab tambahan tersedia untuk login Viewer terpisah. Sesi Admin tetap tersedia untuk audit.

### Putaran Viewer — 8 Desember 2026

Kelima tab T5 tampil sebagai Viewer dan membuka Rekap BBM Desember 2026 untuk semua wilayah. Lima percobaan klik Muat Ulang berlangsung dari 07.59.57,400 sampai 08.00.00,971 WIB (3,571 detik). Tab 2–5 menghasilkan waktu baru pada 07.59.59, 08.00.01, 08.00.02, dan 08.00.03 WIB. Tab 1 mempertahankan waktu hasil awal pada putaran ini, lalu menampilkan hasil baru pukul 08.00.26 WIB setelah diulang terpisah. Nilai semua hasil baru tetap 0 kelompok dan 0,00 liter. Data ini membuktikan pembacaan fungsional pada lima tab. Identitas sesi yang berbeda dan irisan waktu permintaan pada satu acuan jam belum terverifikasi.

### Persiapan pencatat sementara

[Pencatat lima sesi Viewer](pencatat-simultan/README.md) menyiapkan build lokal dengan jadwal baca bersama, alias unik per sesi dalam putaran, serta waktu awal dan akhir panggilan. Build dan simulasi lokal berhasil. Clasp melaporkan Not logged in. Sumber aktif belum dibaca balik kembali dan pencatat belum dipasang di Google.

### Pencatat sementara terpasang

Baca balik sebelum pemasangan cocok dengan arsip awal. Ketiga berkas kemudian dicadangkan. Baca balik setelah pemasangan cocok dengan paket pencatat sementara. Panel uji telah muncul pada sesi Viewer dan tiga tab terkonfirmasi siap. Dua tab T5 lainnya belum menampilkan isi yang dapat dikendalikan. Status simultan masih terbuka. [Catatan pemasangan](pencatat-simultan/README.md).

### Lima sesi Viewer lulus uji baca simultan — 8 Desember 2026

Lima alias sesi unik menghasilkan 21 kelompok dan 311,00 liter pada Rekap BBM November 2026, Semua Wilayah. Kelima panggilan mulai dalam rentang 6 ms dan tumpang tindih selama 2.333 ms pada acuan jam browser yang sama. Pemeriksa mengembalikan RECORDS_MATCH tanpa kegagalan. Ketiga berkas T5 asli dipulihkan dan dicocokkan melalui baca balik. Cakupan bukti adalah lima sesi Viewer dengan pembacaan ini. [Bukti putaran dan pemulihan](pencatat-simultan/README.md).
