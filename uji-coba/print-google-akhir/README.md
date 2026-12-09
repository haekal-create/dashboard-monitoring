# Pengujian akhir Print Google — Data Dummy

**Status 20 November 2026.** Monitoring Kebun T5 DUMMY mengonfirmasi 29 laporan `UAT-PRINT-FINAL-20261117`, terdiri dari 9 Selesai pada Oktober serta 18 Selesai dan 2 Progres pada November. Pada 17 November terlihat dua Selesai dan dua Progres. Dua laporan bermeter nol pada 23–24 Oktober terbaca sebagai OPERASI, kondisi Baik, 0,00 JAM × 0,00 Ltr/JAM = 0,00 Liter. Usulan menetapkan faktor 5,00 Ltr/JAM untuk kedua laporan. Perbedaan faktor tidak mengubah hasil nol. Detail bukti ada pada [catatan verifikasi laporan](FIXTURE_USULAN.json).

Admin dan Viewer masing-masing menambah empat sampel dengan data uji baru. Total bukti teknis kini **27 sampel dan 157 halaman**. Pada pemeriksaan input sebelumnya, konektor Sheets menolak akses baca (403). Tanggal dan status diverifikasi melalui Monitoring User Kebun.

### Print Admin dengan laporan baru — 20 November 2026

| Sampel | Hasil pemeriksaan |
|---|---|
| [Data Alat · Progres](ALAT_DATA_ADMIN_PROGRES_PRINT_20261120.pdf) | Tiga laporan Progres (dua dari data uji baru), 10 kolom dan satu halaman cetak. Kedua laporan baru bertanggal 17 November, masing-masing 1,00 JAM dan 5,00 Liter. |
| [Data Alat · Semua](ALAT_DATA_ADMIN_SEMUA_PRINT_20261120.pdf) | Klik dari halaman kedua layar menghasilkan seluruh 26 laporan (23 Selesai, 3 Progres) dalam empat halaman cetak. Baris ke-26 dengan 55,00 Liter ikut tercetak. Halaman cetak kedua hanya memuat satu baris. |
| [Rekap BBM · Tahun 2026](BBM_REKAP_ADMIN_YEAR_PRINT_20261120.pdf) | Klik dari halaman kedua layar menghasilkan 30 kelompok dan enam kolom dalam tiga halaman. Penjumlahan baris 346,00 Liter cocok dengan layar. Dua kelompok Oktober bernilai nol. Pada 17 November, dua laporan Selesai aset uji bergabung menjadi 10,00 Liter. |
| [Rekap Alat · 17 November](ALAT_REKAP_ADMIN_LONG_PRINT_20261120.pdf) | Empat laporan Selesai, 23 kolom dan 15 halaman. Tahun yang kosong dan identitas bernol awal tampil sesuai sampel. Ketiga teks panjang utuh. **Temuan tata letak:** Uraian Pekerjaan yang sama tercetak utuh di tiga halaman lanjutan Uraian Kegiatan (halaman 10–12). Sebagian judul kolom membungkus di tengah kata. |

Log Admin pada pukul 10:07:52 WIB menampilkan lima kejadian PRINT, termasuk satu permintaan Rekap Alat tanpa filter tanggal yang berhenti setelah dokumen siap. Rincian permintaan Rekap Alat bertanggal menunjukkan `rows: 4` dan `stage: HALAMAN_CETAK_DISIAPKAN`. Buka ulang dialog Chrome untuk keluaran tersebut tidak menambah kejadian yang terlihat. Retry melalui tombol aplikasi dengan filter yang sama masih perlu diuji. [Hasil terstruktur dan hash bukti](HASIL_TEKNIS_PRINT.json).

### Print Viewer dengan laporan baru — 20 November 2026

| Sampel | Hasil pemeriksaan |
|---|---|
| [Data Alat · Semua](ALAT_DATA_VIEWER_SEMUA_PRINT_20261120.pdf) | Seluruh 26 laporan (23 Selesai dan 3 Progres) tercetak dalam empat halaman dari halaman kedua layar. Seluruh 10 kolom dan baris terakhir dengan 55,00 Liter ikut tercetak. Halaman cetak kedua hanya memuat satu baris. |
| [Data Alat · Progres](ALAT_DATA_VIEWER_PROGRES_PRINT_20261120.pdf) | Satu halaman memuat tiga laporan Progres. Dua laporan fixture pada 17 November masing-masing memuat 1,00 JAM dan 5,00 Liter. |
| [Rekap BBM · Tahun 2026](BBM_REKAP_VIEWER_YEAR_PRINT_20261120.pdf) | Seluruh 30 kelompok dan enam kolom tercetak dalam tiga halaman dari halaman kedua layar. Total baris 346,00 Liter cocok dengan layar. Dua kelompok Oktober bernilai nol. Kelompok aset uji 17 November bernilai 10,00 Liter. |
| [Rekap Alat · 17 November](ALAT_REKAP_VIEWER_LONG_PRINT_20261120.pdf) | Empat laporan Selesai, 23 kolom, 15 halaman. Tahun kosong, nomor Mesin dan Rangka bernol awal, dan ketiga teks panjang terbaca. Uraian Pekerjaan yang sama tercetak utuh di halaman 10–12, sesuai temuan Admin. |

Seluruh 23 halaman baru diperiksa secara visual. Jumlah baris serta kelompok BBM dicocokkan melalui ekstraksi PDF. Pembandingan teks Rekap Alat mengabaikan spasi pemenggalan baris dan menemukan tiga salinan identik Uraian Pekerjaan (satu di setiap halaman 10–12). Sesi ini tidak memeriksa log Viewer dari akun Admin. Temuan tata letak masih terbuka untuk perbaikan dan uji ulang. [Register temuan T10-PRINT-01](../tahap-10/TEMUAN_DAN_PERBAIKAN.md#temuan-teknis-print-google).

### Perbaikan lokal T10-PRINT-01

Perender Rekap Alat menampilkan setiap uraian satu kali. Jika panjangnya melebihi satu bagian, hanya potongan berikutnya yang muncul pada halamannya. Identitas laporan, judul kolom, dan konteks tetap ditampilkan di setiap bagian. [Perender](../../src/server/ReportRenderer.gs).

Sebanyak 101 tes regresi lokal lulus. Tes baru mereproduksi pengulangan sebelum perubahan dan memverifikasi keluaran Print Admin serta Viewer sesudahnya, termasuk pemenggalan 900/901 karakter Unicode dan satu audit ketika permintaan dengan ID yang sama diputar ulang. [Tes ekspor](../tahap-8/exports.test.cjs).

Keluaran kedua peran identik pada fixture lokal. PDF 15 halaman dari Chrome headless luring memuat 4 laporan. Ekstraksi tabel membuktikan Keterangan Rusak utuh dalam dua bagian, Uraian Pekerjaan muncul sekali, dan Uraian Kegiatan utuh dalam tiga bagian. Identitas, tahun kosong, dan nomor dengan nol di depan ikut terverifikasi. Tiga halaman blok uraian juga diperiksa secara visual.

### Pemasangan T10-PRINT-01 ke T5

Pemilik menyetujui pemasangan ke T5 `/dev` Data Dummy. Cadangan tiga berkas cocok dengan baca balik historis sebelum pemasangan. Pembandingan SHA-256 sesudah pemasangan menunjukkan ketiga berkas cocok dengan kandidat, dengan perubahan hanya pada `Code.gs` di blok perender Rekap Alat. Deployment baru tidak dibuat. [Catatan dan hash pemasangan](t10-print-01/PEMASANGAN_GOOGLE.json).

Uji ulang November 2026 memuat 23 laporan Selesai untuk setiap peran. Chrome menghasilkan 72 halaman per PDF. Inspeksi visual dan ekstraksi tabel difokuskan pada halaman 64–69 di setiap PDF, yang memuat seluruh tiga blok laporan uji 17 November. Uraian Pekerjaan muncul sekali. Uraian Kegiatan utuh dalam tiga bagian, Keterangan Rusak utuh dalam dua bagian, serta identitas, tahun kosong, dan nomor bernol awal terjaga. [Cetakan Admin](t10-print-01/REKAP_ADMIN_T5_SESUDAH.pdf) dan [cetakan Viewer](t10-print-01/REKAP_VIEWER_T5_SESUDAH.pdf).

Log Admin memuat dua kejadian Admin (10:59:06 dan 11:00:08 WIB) untuk dua klik Print yang memakai hasil Rekap Alat yang sama, serta satu kejadian Viewer (11:01:22 WIB). Ketiganya tercatat sebagai **Halaman cetak disiapkan**, masing-masing untuk 23 laporan. Pemutaran ulang ID permintaan yang sama baru dibuktikan secara lokal. T10-PRINT-01 ditutup untuk cakupan cetakan Rekap Alat yang diuji. Verifikasi melalui tombol PDF Google, variasi lain, dan kondisi commit terkini tetap dicatat sebagai pekerjaan terpisah.

### Uji tombol PDF Google Viewer

Rekap Alat Viewer, November 2026, semua wilayah dan jenis. Aplikasi menampilkan 23 laporan Selesai pada pukul 11:22:30 WIB. Hasil lama sempat meminta Muat Ulang. Dari hasil baru, tombol PDF mengunduh 72 halaman. Seluruh tabel cocok dengan keluaran Print Viewer setelah spasi pemenggalan baris diabaikan. Halaman 64–69 diperiksa secara visual dan melalui ekstraksi: ketiga uraian utuh, Uraian Pekerjaan muncul sekali, tahun kosong dan identitas bernol awal terjaga. Audit Viewer mencatat Unduh PDF berhasil pada 11:22:51 WIB. [PDF Rekap Alat Viewer](t10-print-01/PDF_GOOGLE_REKAP_ALAT_VIEWER.pdf) dan [catatan uji](t10-print-01/UJI_PDF_GOOGLE_VIEWER.json).

Executive Viewer tanggal 20 November menampilkan 0,00 Liter, empat aset dan nol laporan Selesai. Rekaman audit pada 11:24:11 WIB menunjukkan `EXECUTIVE`, format `PDF`, `rows: 0`, dan `FILE_DISIAPKAN`. Chrome menahan unduhan lama. Uji baru pada 21 November berhasil mengunduh PDF 5 halaman. Angka layar dan PDF cocok (0,00 Liter, empat aset MESIN, nol laporan Selesai). Grafik aset menampilkan batang untuk MESIN dan grafik kondisi menampilkan label nol tanpa batang. [PDF Executive Viewer](t10-print-01/PDF_GOOGLE_EXECUTIVE_VIEWER_20261121.pdf). Pemilik kemudian mengonfirmasi melalui percakapan bahwa sampel Executive Viewer dengan data nonnol sudah diuji dan sesuai. Berkas sampel dan angka rinci belum disertakan.

16 November 2026: paket pelaksanaan tersedia; **0/12 variasi Print peserta dijalankan**. Pratinjau Google belum diperiksa. Percobaan akses tercatat pada [observasi aktual](OBSERVASI_AKSES.json): tab T5 Admin dapat dibaca melalui Chrome native, tetapi pembacaan layar berikutnya gagal ScreenCaptureKit -3811/-3812. Hasil pemuatan Executive sesudah klik belum terverifikasi. Tidak ada permintaan Print atau pemasangan Google pada percobaan ini.

## Persiapan sesi

- Fasilitator memulihkan akses layar, memastikan URL /dev T5, label Data Dummy, identitas lingkungan/akses privat, dan sumber Google cocok kandidat melalui baca balik. Catat identitas/hash aktual; bukti pemasangan historis bukan verifikasi sumber hari ini. Jangan memasang diagnostik atau membuat fixture Google tanpa persetujuan spesifik AGENTS.md 2.6/6.
- Pemilik menetapkan jadwal; Riko menjalankan Admin, Raja menjalankan Viewer. Alias peserta tidak membuat akun baru. Login dilakukan privat; password/token tidak dicatat. Uji fasilitator dipisahkan dari sesi peserta.
- Gunakan fixture dummy yang sudah ada. Catat filter persis, waktu hasil, jumlah baris/kelompok dan angka pembanding dari layar sebelum Print. Sampel historis 55,00 Liter/3 aset bukan expected tetap untuk keadaan sekarang.
- Untuk setiap variasi catat browser/versi, perangkat, ukuran kertas, orientasi, skala, margin, header/footer browser dan cetak latar. Mulai dengan A4, skala 100%, pengaturan orientasi/margin aplikasi; catat pengaturan aktual jika pratinjau menggunakan default lain. Jangan mengubah preferensi global browser.

## Langkah per variasi

1. Buka halaman dan filter; tunggu hasil lengkap. Simpan baseline layar yang aman. Loading/gagal/hasil tidak sesuai filter tidak boleh dianggap kosong atau dilanjutkan sebagai hasil sah.
2. Peserta memilih Print melalui aplikasi dan konfirmasi yang tampil. Catat waktu, bantuan dan apakah popup/dialog terbuka. Jika popup diblokir, gunakan alur izin normal untuk situs ini setelah persetujuan pemilik; jangan melewati kebijakan akses blob.
3. Periksa setiap halaman pratinjau: judul, filter, waktu data, sumber/status, satuan dan penjelas estimasi; angka sesuai baseline, aset posisi hari ini berbeda dari jumlah laporan periode. Pastikan label/legenda, kolom dan teks lengkap, tanpa tumpang tindih/potongan, navigasi/tombol aplikasi tidak tercetak. Kriteria khusus tiap halaman ada pada lembar hasil.
4. Catat jumlah halaman dan nomor halaman yang diperiksa. Ambil bukti visual aman setiap halaman; samarkan identitas pribadi tanpa menyimpan rahasia. Save as PDF dari dialog boleh menjadi bukti tambahan dengan label **Print browser**, bukan konversi PDF Google endpoint.
5. Batalkan dialog setelah inspeksi; cetak kertas hanya bila diminta. Admin memeriksa audit: kejadian sebatas permintaan/disiapkan, tidak mengklaim kertas tercetak dan tidak menggandakan sukses karena batal/retry. Jangan memberikan akses Log kepada Viewer.
6. Isi hasil aktual pada [lembar hasil](HASIL_UAT_PRINT.json), tautkan bukti relatif dan identitas sesi. Akhiri sesi melalui Logout normal dan catat hasilnya. Jangan mencabut sesi pemilik yang tidak digunakan dalam sesi uji tanpa instruksi.

## Cakupan tambahan dan penilaian

Untuk kedua peran, jalankan enam halaman (12 variasi dasar). Di setiap variasi, catat setiap subrun beserta filter, hasil dan bukti pada actual/evidence. Variasi dasar belum Lulus sebelum subrun relevan berikut teramati:

| Halaman | Subrun minimum tambahan |
|---|---|
| Executive | Nonnol serta hasil laporan kosong/nol; ulangi nonnol dengan cetak latar mati untuk membuktikan batang SVG tetap terlihat |
| Dashboard Alat | Kategori nol dan Rincian tambahan; semua kategori/matriks tampil |
| Data Alat | Semua, Progres, Selesai; hasil melebihi satu halaman layar |
| Rekap Alat | Banyak halaman cetak, 23 kolom; teks Keterangan Rusak/Activity panjang, tahun kosong, identitas bernol awal |
| Dashboard BBM | Tanggal, Bulan, Kuartal, Tahun; tren sesuai konteks; nilai nol |
| Rekap BBM | Banyak halaman/kelompok termasuk nol; jumlah dan total seluruh hasil |

Jika fixture relevan belum tersedia, tandai subrun Terblokir; jangan mengklaim cakupan dari sampel satu baris. Pengadaan fixture Google memerlukan usulan/perizinan tersendiri. Bukti lokal lama boleh dirujuk sebagai bukti lokal, tidak menggantikan inspeksi Google.

User Kebun: periksa ketiadaan tombol Print dalam sesi BH1 terpisah. Penolakan endpoint dirujuk ke bukti 23 kasus pada perbaikan-keluaran-google dan 15 kasus isolasi-kebun-google, hanya setelah kecocokan versi/cakupan ditinjau. Catat belum diverifikasi bila tidak cocok; tidak mencoba RPC bebas dengan token peserta.

Lulus memerlukan semua subrun relevan, baseline cocok dan seluruh halaman terbaca. Gagal berarti hasil tidak sesuai; Terblokir berarti tidak dapat diuji. Bedakan halaman disiapkan, dialog terbuka, pratinjau terverifikasi dan cetak fisik. Catat temuan dengan ID, kasus/subrun, expected/actual, tingkat dampak, bukti dan versi; uji ulang pada versi baru tanpa menghapus bukti gagal. Jangan menandai Lulus hanya karena paket tersedia.

## Penyerahan dan penerimaan

Fasilitator membuat catatan sesi dari TEMPLATE_SESI Tahap 10, lalu memindahkan hasil Print yang teramati ke variasi UAT-A02/UAT-V02 terkait pada skenario induk, menyertakan run, waktu, bantuan dan bukti. Pertahankan variasi XLSX/PDF dan hasil historis. Temuan masuk register Tahap 10. Pemilik mengisi acceptance setelah meninjau hasil; agen tidak menerima atas nama peserta/pemilik. Penerimaan Print tidak menutup kapasitas, UAT penuh atau izin operasional.

Jalankan `node uji-coba/print-google-akhir/periksa.cjs` untuk memeriksa struktur dan keterlacakan paket. Ini tidak menguji aplikasi/Google. Status historis Tahap 10 tidak ditimpa dengan kelulusan baru yang belum ada.

Acuan: PRD 5, 7.6.3–7.6.7, 8.10, 9, 11, 13.3.2; CP-1 EXPORT-01–06/08–11; skenario UAT-A02/UAT-V02.

## Hasil teknis lanjutan — 16 November 2026

Setelah pemilik login Admin, tiga sampel Print Google berhasil dibuka melalui dialog browser dan disimpan sebagai PDF Print browser: Executive 5 halaman, Dashboard Alat 10 halaman, Data Alat 1 halaman. Seluruh 16 halaman dirender dengan Poppler runtime yang sudah tersedia dan diperiksa visual. Grafik nonnol tetap terlihat saat Background graphics mati; kategori nol tidak menjadi batang positif. Judul/filter/waktu, angka, tabel dan teks pada sampel sesuai layar; navigasi aplikasi tidak tercetak. Header/footer bawaan browser menambahkan URL blob dan nomor halaman. Halaman per bagian menyisakan ruang putih, tetapi isi sampel tidak terpotong.

Executive mengikuti tanggal 16 November: 50,00 Liter/3 aset MESIN/1 Baik. Dashboard Alat mengikuti November tanpa tanggal: 25 Rincian termasuk tambahan, aset GENSET 2 + Rincian tambahan 1, laporan GENSET Baik 2. Data Alat memuat dua laporan Selesai, 50,00 dan 55,00 Liter, dalam 10 kolom tanpa Detail. Perbedaan jumlah laporan antarhalaman sesuai filter yang berbeda.

[Hasil dan hash bukti](HASIL_TEKNIS_PRINT.json) mencatat batas tiap sampel; gambar seluruh halaman ada di bukti-teknis/. Dialog dibuka manual lewat Cmd+P/menu File pada tab cetak yang disiapkan aplikasi; dialog otomatis belum terbukti. Save as PDF membuktikan keluaran dialog browser, bukan cetak fisik atau endpoint PDF Google. Paper/scale tidak ditampilkan kontrol yang diperiksa dan tidak ditebak. Tidak ada pemasangan, pengubahan laporan/master, atau instrumen Google.

Setelah penyimpanan sampel ketiga, pembacaan state/ulang/getApp mengalami tiga timeoutReached. Rekap Alat, Dashboard/Rekap BBM Admin, seluruh Viewer, variasi kosong/Progres/pagination/teks panjang/periode BBM, audit Print/batal/retry serta baca balik source Google hari ini masih terbuka. Sesi Admin pemilik dipertahankan; keadaan terakhir sesudah timeout tidak diketahui. Pemeriksaan ini bukan sesi Riko/Raja; lembar UAT tetap 0/12 dijalankan.

## Rekap Alat Admin — pemeriksaan PDF tersimpan

Pemilik mengonfirmasi pratinjau muncul dan menyimpan PDF dengan nama bawaan blob di folder bukti proyek. Salinan deskriptif ALAT_REKAP_ADMIN_PRINT_20261116.pdf identik dengan sumber; enam halaman sudah dirender dan diperiksa. Metadata menunjukkan A3 landscape. Tiap laporan memiliki tiga blok, dengan No/Tanggal/Kebun/Type diulang agar identitas tidak hilang. Seluruh 23 kolom tercakup; Keterangan Rusak sesudah Kondisi, meter11×faktor5=55,00 dan meter10×faktor5=50,00 sesuai baseline 15:01:56 WIB. Judul/filter/waktu/estimasi ada pada seluruh halaman, kontrol aplikasi tidak tercetak.

Catatan tata letak minor: sebagian header membungkus di tengah kata (misalnya Pembantu dan Operasi), tetapi isi sampel tidak hilang/terpotong. Sampel ini belum membuktikan teks panjang, kondisi rusak, tahun kosong maupun nol awal. [Catatan Rekap](REKAP_ADMIN_PEMERIKSAAN.json) dan [hasil teknis gabungan](HASIL_TEKNIS_PRINT.json) mempertahankan riwayat hambatan serta hasil sesudah pemilik menyimpan bukti. Empat halaman aplikasi Admin telah diperiksa pada sampel (22 halaman cetak total); BBM/Viewer dan variasi lain tetap terbuka. Ini bukan hasil sesi peserta.

## Dashboard BBM Admin — sampel November

BBM_DASHBOARD_ADMIN_PRINT_20261116.pdf disimpan dari dialog browser dan seluruh9halaman diperiksa visual. Baseline15:11:19WIB menunjukkan105,00Liter dari2laporan berkontribusi; Jenis MESIN dan Rincian GENSET105,00Liter, kategori lain0,00. Dua grafik komposisi horizontal terlihat dengan Background graphics mati; seluruh25Rincian tercakup. Tren tidak tampil pada layar sampel dan tidak ditambahkan ke keluaran. Ini belum membuktikan variasi periode yang menampilkan tren. Judul/filter/waktu/estimasi/satuan terbaca, kontrol aplikasi tidak tercetak, isi sampel tidak terpotong.

Bukti5halaman aplikasi Admin kini tersedia (31halaman cetak total); Rekap BBM Admin serta seluruh Viewer/variasi tambahan/audit/baca balik sumber masih terbuka. Kontrol Chrome timeout sesudah Save Dashboard BBM dan pada pembacaan ulang setelah inspeksi PDF; sesi pemilik tidak dicabut. [Hasil teknis dan hash](HASIL_TEKNIS_PRINT.json) menjadi catatan sampel, bukan penerimaan UAT peserta.

## Rekap BBM Admin — sampel terakhir enam halaman Admin

BBM_REKAP_ADMIN_PRINT_20261116.pdf dibuka melalui dialog Print browser, disimpan dan diperiksa visual pada satu halaman. Enam kolom sesuai urutan, tanpa No/ID/CRO/Regional; kedua kelompok12/11 dan16/11 memuat55,00 dan50,00Liter. Jumlah105,00Liter sesuai baseline15:16:08WIB. Keluaran tidak menampilkan ringkasan total tersendiri; kecocokan total dibuktikan dengan penjumlahan dua kelompok. Judul/filter/waktu/sumber Selesai/estimasi/satuan terbaca, tabel tidak terpotong dan kontrol aplikasi tidak tercetak.

Seluruh enam halaman aplikasi Admin memiliki bukti sampel, total32halaman cetak diperiksa. Ini tidak menutup variasi lengkap: kelompok nol, pagination laporan, teks panjang, konteks periode lain, hasil kosong, dialog otomatis, audit/batal/retry, seluruh Viewer dan penerimaan peserta masih terbuka. Sesudah Save Rekap BBM, kontrol timeout; percobaan pembacaan ulang untuk audit juga timeout, sehingga audit tidak diklaim telah diperiksa. Tidak ada source readback baru atau pemasangan Google.

## Viewer — Executive dan Dashboard Alat

Pemilik login Viewer; layar menunjukkan role Viewer dan enam menu monitoring tanpa Master/Log/Pengaturan. Executive Viewer baseline15:19:08WIB:50,00Liter,3asetMESIN,1Baik; lima halaman Print browser diperiksa visual, kedua grafik tampak saat cetak latar mati. Dashboard Alat Viewer baseline15:20:59WIB:25Rincian, asetGENSET2/tambahan1,2laporanBaik; sepuluh halaman Print browser diperiksa visual. Matriks/subtotal/grafik dan semua kategori sesuai layar, konteks terbaca dan isi sampel tidak terpotong. Bukti pada EXECUTIVE_VIEWER_PRINT_20261116.pdf, ALAT_DASHBOARD_VIEWER_PRINT_20261116.pdf serta gambar halaman di bukti-teknis/; hash dicatat dalam hasil teknis.

Total8sampel (Admin6/Viewer2),47halaman cetak telah diperiksa. Data/Rekap Alat dan Dashboard/Rekap BBM Viewer masih terbuka. Reset sesi kontrol sempat memulihkan akses setelah Save Executive; setelah Save Dashboard Alat Viewer, getApp tetap timeout walaupun sudah dicoba ulang dan direset. Penyebab timeout belum terbukti; tidak dianggap kegagalan data/renderer. Sesi Viewer dipertahankan, UAT peserta tetap belum dijalankan.

## Viewer — Data Monitoring Alat

Sampel Viewer pada 16 November 2026 pukul 15:25:11 WIB memuat dua laporan Selesai, 0 Progres, dengan meter 10,00/11,00 JAM dan estimasi 50,00/55,00 Liter. Print browser dibuka manual, pratinjau satu halaman diperiksa, lalu disimpan sebagai [PDF bukti](ALAT_DATA_VIEWER_PRINT_20261116.pdf). Render A3 landscape satu halaman telah diperiksa visual: 10 kolom informasi tanpa Detail, tanggal dan angka sesuai layar, judul/filter/waktu/satuan terbaca, tanpa navigasi aplikasi atau isi terpotong. Header/footer Chrome menambahkan URL blob dan nomor halaman. [Hasil teknis](HASIL_TEKNIS_PRINT.json) memuat hash dan gambar bukti.

Kini 9 sampel (Admin 6/Viewer 3) dan 48 halaman cetak telah diperiksa. Rekap Alat serta Dashboard/Rekap BBM Viewer, variasi lain, audit, baca balik sumber dan penerimaan peserta masih terbuka. Save kembali menyebabkan timeout kontrol, tetapi PDF tersimpan utuh. Hasil ini bukan sesi peserta.

## Viewer — Rekap Monitoring Alat, 17 November 2026

Baseline 07:41:11 WIB, November 2026, tanggal kosong dan semua wilayah/Jenis/Rincian. Enam halaman [PDF Print Viewer](ALAT_REKAP_VIEWER_PRINT_20261117.pdf) diperiksa visual: dua laporan Selesai, 23 kolom lengkap dalam tiga blok per laporan, identitas diulang, meter 11,00/10,00 × faktor 5,00 = 55,00/50,00 Liter; tahun 2018/2015 sesuai layar. Keterangan Rusak berada sesudah Kondisi dan field kosong tetap kosong. Sebagian header membungkus di tengah kata (Pembantu dan Operasi); isi sampel tidak hilang. Teks panjang, kondisi rusak, tahun kosong dan nol awal belum dibuktikan.

Total 10 sampel Admin/Viewer dan 54 halaman cetak diperiksa. Dashboard/Rekap BBM Viewer, variasi tambahan, audit, baca balik sumber dan penerimaan peserta masih terbuka. Save kembali diikuti timeout kontrol; file tetap tersimpan. Hash dan gambar dicatat pada hasil teknis.

## Viewer — Dashboard BBM, 17 November 2026

Baseline 07:43:47 WIB: November 2026, tanggal kosong, semua wilayah/Jenis. Sembilan halaman [PDF Print Viewer](BBM_DASHBOARD_VIEWER_PRINT_20261117.pdf) diperiksa visual: total 105,00 Liter dari 2 laporan Selesai, MESIN/GENSET 105,00, seluruh 25 Rincian hadir; kategori nol tetap 0,00. Kedua grafik horizontal tampak saat cetak latar mati, teks/filter/waktu/satuan terbaca dan isi tidak terpotong. Ruang kosong antarbagian tetap besar. Tren tidak muncul pada layar maupun sampel cetak; periode tren belum teruji. Total 11 sampel/63 halaman cetak diperiksa. Rekap BBM Viewer, variasi lengkap, audit, readback dan UAT peserta masih terbuka. Save kembali diikuti timeout kontrol; PDF tersimpan.

## Viewer — Rekap BBM dan penutupan sampel dasar, 17 November 2026

Baseline 07:46:40 WIB: November 2026, tanggal kosong, semua wilayah/Jenis. Satu halaman [PDF Print Viewer](BBM_REKAP_VIEWER_PRINT_20261117.pdf) diperiksa visual: enam kolom tanpa No/ID/CRO/Regional; dua kelompok 12 dan 16 November berisi 55,00 + 50,00 = 105,00 Liter sesuai layar. Judul/filter/waktu/satuan dan isi tabel terbaca tanpa terpotong. Keluaran tidak memiliki ringkasan total tersendiri. Save berhasil dan kontrol kembali ke keluaran HTML Print. Hash dan gambar bukti dicatat dalam hasil teknis.

Seluruh enam halaman aplikasi untuk Admin dan Viewer kini memiliki bukti sampel: 12 sampel, 64 halaman cetak (32 per role). Ini menutup pemeriksaan sampel dasar yang teramati. Dua sampel Rekap Alat memiliki catatan header membungkus di tengah kata. Variasi kosong/Progres/pagination/teks panjang/periode tren, audit Print/batal/retry, baca balik sumber Google terkini dan penerimaan peserta tetap terbuka. Dialog Print dibuka manual melalui Chrome; cetak fisik tidak dilakukan. Lembar peserta tetap 0/12 diuji, sehingga keseluruhan gate Print/UAT belum dinyatakan lulus.

## Percobaan variasi Executive kosong — 17 November 2026

Navigasi dari Rekap BBM ke Executive Viewer berhasil; tanggal otomatis 17 November 2026 dengan November/tahun2026 dan semua wilayah. Halaman tetap menampilkan “Memuat data / Memeriksa sumber dan sesi”, tombol Excel/PDF/Print nonaktif. Setelah menunggu beberapa kali, membaca ulang state, mencoba Muat Ulang (klik AX gagal elementHasNoFrame, klik koordinat berdasarkan screenshot memberi fokus ke Muat Ulang) serta shortcut reload, baseline selesai belum diperoleh. Penyebab belum terbukti. Subrun dicatat BLOCKED_LOADING_NOT_EMPTY_RESULT; bukan hasil kosong sah dan bukan kegagalan renderer Print yang telah terbukti. Tidak ada permintaan Print baru, variasi periode/batal/retry belum dijalankan. Total tetap12sampel/64halaman, UAT peserta tetap0. Pemulihan halaman/sesi oleh pemilik dibutuhkan sebelum pemeriksaan UI dilanjutkan.

## Executive Viewer nol dan batal/buka ulang dialog — 17 November 2026

Sesudah pemilik memulihkan halaman, baseline07:59:38WIB tanggal17November menunjukkan0,00Liter dan0laporan semua kondisi, sementara aset saat ini3MESIN. Kelima halaman [PDF Print nol](EXECUTIVE_VIEWER_ZERO_PRINT_20261117.pdf) diperiksa visual: angka/filter/waktu/satuan sesuai layar, batang3aset tampak dan semua kondisi0 tidak memiliki batang positif. Tidak ada isi terpotong. Hambatan pemuatan sebelumnya dipertahankan sebagai riwayat.

Cancel pada dialog Print Chrome berhasil kembali ke HTML. Membuka File > Print pada keluaran yang sama berhasil menampilkan lagi5halaman, kemudian PDF disimpan. Ini membuktikan batal/buka ulang dialog browser; permintaan Print ulang melalui aplikasi dan dampak audit belum diperiksa. Save diikuti timeout kontrol tetapi PDF tersimpan. Total12sampel dasar+1sampel tambahan,69halaman cetak diperiksa; UAT peserta tetap0. Executive nol Admin, variasi Data/BBM/Rekap, audit dan readback masih terbuka.

## Percobaan filter status Viewer — 17 November 2026

Data Alat Viewer baseline08:02:46WIB selesai dimuat:2laporan/0Progres/2Selesai,50,00 dan55,00Liter. Filter Status Penginput tetapSemua setelah percobaan klik/keyboard. Kontrol sempat melaporkan user changed app dan noWindowsAvailable; pembacaan ulang dilakukan, screenshot terakhir tidak utuh. Status percobaan BLOCKED_UI_CONTROL; tidak ada Print baru dan tidak ada klaim hasil Progres/Selesai. Total tetap13sampel/69halaman. Pemilihan Progres secara manual dibutuhkan untuk melanjutkan.

## Data Viewer — Progres kosong, 17 November 2026

Pemilik memilih Progres; baseline08:04:38WIB menegaskan pembacaan sumber berhasil,0laporan/0Progres/0Selesai. November2026, tanggal kosong dan filter lainSemua. Satu halaman [PDF Print Progres kosong](ALAT_DATA_VIEWER_PROGRES_EMPTY_PRINT_20261117.pdf) diperiksa visual: judul, filterProgres, waktu, satuan dan10header kolom terbaca tanpa potongan; tidak ada baris laporan. PDF menampilkan header tabel saja tanpa pesan kosong tersendiri. Ini membuktikan hasil kosong, belum membuktikan isi laporan Progres atau pagination karena fixture tidak memiliki laporan Progres pada konteks ini.

Total12sampel dasar+2tambahan,70halaman cetak diperiksa. StatusSelesai secara eksplisit, periodeBBM, variasi fixture, audit/readback dan UAT peserta masih terbuka. Save diikuti timeout tetapi PDF tersimpan.

## Data Viewer — Selesai, 17 November 2026

Baseline08:08:42WIB, November2026, tanggal kosong, filter StatusPenginputSelesai dan lainnyaSemua:2laporan/0Progres/2Selesai. Satu halaman [PDF Print Selesai](ALAT_DATA_VIEWER_SELESAI_PRINT_20261117.pdf) diperiksa visual:10kolom tanpaDetail, tanggal16/12November, meter10,00/11,00JAM, estimasi50,00/55,00Liter dan statusSelesai sesuai layar. Judul/filter/waktu/satuan serta tabel terbaca tanpa potongan. Save diikuti timeout kontrol, file tersimpan.

Viewer Data kini memiliki sampelSemua,Progres kosong,Selesai. Isi laporanProgres/pagination belum terbukti. Total12sampel dasar+3tambahan,71halaman diperiksa. PeriodeBBM dan variasi lain, audit, readback serta UAT peserta tetap terbuka.

## BBM Viewer tanggal16November — 17 November2026

Baseline10:37:57WIB:50,00Liter/1laporanSelesai, MESIN/GENSET50,00,25Rincian. Sembilan halaman BBM_VIEWER_DATE_PRINT_20261117.pdf diperiksa visual, konteks tanggal/waktu/satuan dan angka cocok layar, grafik terlihat dan isi tidak terpotong. Tren tidak tampil di layar maupun cetak. Save berhasil. Total16sampel/80halaman diperiksa. Kuartal/tahun/nol, audit,readback dan UAT peserta masih terbuka.

## BBM Viewer Kuartal IV — 17 November2026

Baseline13:08:33WIB,2026/BulanSemua/Kuartal4/tanggal kosong:105Liter/2laporan. Sebelas halaman BBM_VIEWER_Q4_PRINT_20261117.pdf diperiksa visual:25Rincian, grafik komposisi, tren garis dan tabel Oktober0/November105/Desember0 sesuai layar. Konteks/satuan terbaca tanpa potongan; ruang kosong antarbagian besar. Save timeout tetapi file tersimpan. Total17sampel/91halaman. Tahun/nol, variasi fixture,audit/readback/UAT peserta masih terbuka.

## BBM Viewer tahunan — 17 November2026

Baseline13:11:11WIB,seluruh2026:105Liter/2laporan. Sebelas halaman BBM_VIEWER_YEAR_PRINT_20261117.pdf diperiksa visual; komposisi25Rincian dan tren12bulan lengkap,November105,bulan lain0 sesuai layar. Konteks/satuan/grafik/tabel terbaca tanpa potongan. Save timeout tetapi PDF tersimpan. Total18sampel/102halaman diperiksa. BBM nol, variasi fixture,audit/readback/UAT peserta masih terbuka.

## BBM Viewer nol Oktober — 17 November2026

Baseline13:13:17WIB,Oktober2026,tanggal kosong:0Liter/0laporan berkontribusi. Sembilan halaman BBM_VIEWER_ZERO_PRINT_20261117.pdf diperiksa visual;25Rincian/5Jenis seluruhnya0,tanpa batang positif. Konteks/waktu/satuan terbaca tanpa potongan. Save timeout tetapi PDF tersimpan. Total19sampel/111halaman. Viewer DashboardBBM memiliki sampel tanggal/bulan/kuartal/tahun/nol; cakupan Admin,variasi fixture,audit/readback dan UAT peserta masih terbuka.

## Audit Print — 17 November2026

Admin membuka Log dengan tanggal17November, baseline13:16:07WIB:15kejadian,10PRINT. Seluruh labelPRINT adalah “Halaman cetak disiapkan”, modulPRINT, hasilBerhasil. Rincian Executive08:00:33 menyatakan targetEXECUTIVE,rows0,fetchedAt00:59:38.320Z,stageHALAMAN_CETAK_DISIAPKAN sesuai sampel07:59:38WIB. Hanya satu kejadian Executive tercatat untuk permintaan yang dialognya dibatalkan dan dibuka ulang melalui Chrome; tidak ada kejadian tambahan dari buka ulang dialog browser pada daftar hari ini. Label/detail tidak mengklaim kertas tercetak. Retry melalui tombol aplikasi dan audit16November belum diperiksa; seluruh aturan idempotensi belum dinyatakan lulus. Sesi Admin dipertahankan. Jumlah bukti cetak tetap19sampel/111halaman.

## Pelaksanaan rencana penutupan

Baca balik3berkas T5 ke readback-final berhasil; seluruhSHA256 cocok kandidat final CANDIDATES isolasi Kebun. READBACK_FINAL.json menjadi bukti kecocokan sumber; pending commit belum diverifikasi. Tidak ada push/deployment. Pemeriksa periksa.cjs diperluas untuk hash, halaman, bukti sampel tambahan dan oraclefixture; lulus19sampel/111halaman.

FIXTURE_USULAN.json dan PERSETUJUAN_FIXTURE.md disiapkan:1aset khusus,29laporan (27Selesai/2Progres),26kelompok BBM termasuk2nol dan1kelompok gabungan,total tambahan125LiterSelesai. Tambahan1laporan atas rancangan28diperlukan untuk menguji pagination kelompok sekaligus agregasi. Belum dibuat diGoogle; menunggu persetujuan spesifik. Pembersihan permanen menunggu persetujuan terpisah.

## Persetujuan fixture diterima

Pemilik menyetujui1aset dan29laporan sesuai usulan. Belum ada aset/laporan ditambahkan. Sesi Admin ditemukan pada tab T5 lain, tetapi navigasi keMaster gagal elementHasNoFrame dan screenshot putih. Diperlukan pembukaan Master Alat Kebun secara manual untuk memulihkan kontrol. Persetujuan tetap berlaku; tidak perlu diminta ulang untuk cakupan sama.

## Fixture aset dibuat — 18 November2026

AsetGENSET UAT-PRINT-FINAL-20261117,berlaku23Oktober2026,berhasil ditambahkan melaluiAdmin padaKebunT5DUMMY. DaftarMaster08:07:54WIB menampilkan3masterGENSET (sebelumnya2),termasukTypebaru dan tanggalbenar. PermintaanSimpan dikirim sekali; errorScreenCaptureKit saat verifikasi dipulihkan dengangetApp,bukan mengulang simpan. Master hanya memuatType/tanggal,nomor/tahun akan diisi pada laporan. Belum ada29laporan dibuat. TabUserKebun berada dilogin; menunggu loginprivat pemilik.

## Form laporan fixture — 18November2026

UserKebunK1 sudah login danTypeuji tersedia. Pengisian sebagian terbaca melaluiAX,tetapi screenshot tidak konsisten dan pilihanSatuan tetapPilihSatuan; percobaan klikkoordinat gagalnoWindowsAvailable. SimpanLaporan belum dikirim. Jumlah tetap1aset/0laporan fixture. Jangan menganggap isian form telah tersimpan.

## Kiriman laporan pertama — 18November2026

Laporan1tanggal17November,TypeUAT-PRINT-FINAL-20261117,Selesai,RusakRingan,meter1JAM×5=5Liter,nomorberawal000,tahun kosong dan3teks panjangberpenanda akhir diperiksa padaform. KonfirmasiYaSimpanSelesai dikirimsekali. HalamanMenyimpan lalu form aktifdenganOperatorIntikosong; keberhasilan belum dikonfirmasi dari daftar karena navigasiMonitoring gagalelementHasNoFrame. Dicatat kiriman1,hasilbelumpasti,jumlahtersimpanunknown. Jangan membuatulang sebelum readbackMonitoring.

## Laporan1 terkonfirmasi diMonitoring

MonitoringUserK1 dimuat08:15:58WIB menampilkan satu barisTypeUAT-PRINT-FINAL-20261117,tanggal17November,statusSelesai,total7laporanNovember. AXdan screenshot diperiksa; kirimanpertama terkonfirmasi tersimpan. Detail lengkap belum dibaca karena klikEdit gagalelementHasNoFrame/noWindowsAvailable. Fixture terverifikasi1aset/1laporan,28laporan tersisa. Laporan1 tidak dikirimulang.

## Kiriman laporan2 — 18November2026

Tanggal16November,Typeuji,Selesai,Baik,1JAM×5=5Liter,nomorberawal000,tahunkosong danpenandalaporan2 diverifikasi padaform/konfirmasi. Kiriman dikirimsekali. Form kembaliaktif setelahMenyimpan; daftarbelumterverifikasi karenaelementHasNoFrame. Jumlah1laporanterkonfirmasi,1kirimanmenungguverifikasi; jangan kirimulang.

## Laporan2 terkonfirmasi diMonitoring

Daftar08:32:20WIB menampilkan masing-masing satu laporanTypeuji tanggal16dan17November,statusSelesai,total8laporanNovember. AXdan screenshot diperiksa. Fixture2laporan terkonfirmasi,27tersisa. NavigasiInputHarian gagalelementHasNoFrame/noWindowsAvailable; belum ada kirimanlaporan3.

## Kirimanlaporan3 — 18November2026

Form/konfirmasi tanggal15November,Typeuji,Selesai,Baik,1JAM×5=5Liter danpenandalaporan3 cocok. YaSimpanSelesai dikirimsekali. MasihMenyimpan kemudianpembacaan gagalScreenCaptureKit-3811; belumdikonfirmasi diMonitoring.2laporanterkonfirmasi+1kirimanbelumpasti. Jangan kirimulang.

## Kirimanlaporan4

Tanggal14November,Typeuji,Selesai,Baik,1JAM×5=5Liter,penandalaporan4 terverifikasi di form/konfirmasi dan dikirimsekali. Formkembaliaktif; Monitoringbelumterbaca karenaScreenCaptureKit-3811.3laporanterkonfirmasi+1kirimanmenungguverifikasi.

## Laporan4terkonfirmasi dan form5

Monitoring08:59:29WIB menampilkanTypeuji tanggal14–17November masing-masingsekali,Selesai,total10laporanNovember.4fixtureterkonfirmasi. Form5tanggal13November,meter1/faktor5/nomorberawal000/penandalaporan5 terisi;GENSETdipilih. Pembacaanlanjut gagalScreenCaptureKit-3811; belumSimpan.

## Kirimanlaporan5

Tanggal13November,Typeuji,Selesai,Baik,meter1JAM×faktor5=5Liter danpenandalaporan5 diverifikasi dalamkonfirmasi. Kirimansekali; masihMenyimpan setelahbeberapa pembacaan.4terkonfirmasi,1menunggu baca balik. Tidak dikirimulang.
