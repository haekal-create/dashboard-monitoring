# Product Requirements Document (PRD)
# Sistem Dashboard Monitoring Operasional Kendaraan & Alat Berat — Multi-Regional

| | |
|---|---|
| **Nama Produk** | Sistem Dashboard Monitoring Operasional Kendaraan & Alat Berat |
| **Versi Dokumen** | **2.8 — Final** |
| **Status** | Disetujui pemilik sebagai landasan pembuatan prototipe, UI dan implementasi bertahap (#166). Ketentuan aktif mengikuti Bagian 5–14; finalisasi PRD bukan pernyataan bahwa aplikasi telah selesai atau lulus pengujian. |
| **Tanggal** | 21 September 2026 |
| **Tanggal Finalisasi** | 26 Oktober 2026 |
| **Pembaruan Terakhir** | 27 Oktober 2026 — #167 menetapkan berkas logo perusahaan dari pemilik sebagai aset identitas resmi sistem. Versi tetap v2.8 Final; aturan bisnis yang sudah disepakati tetap berlaku. |
| **Pemilik Produk** | *(diisi nama PIC)* |

---

**Riwayat dokumen:** seluruh riwayat revisi dan jejak keputusan dipertahankan pada [Lampiran B](#lampiran-b--riwayat-revisi-dan-jejak-keputusan). Bagian utama memuat ketentuan aktif; riwayat yang sudah digantikan bukan aturan yang dijalankan bersamaan.

> **Acuan terbaru:** PRD **v2.8 final**, keputusan sampai #167. Bagian 3 memetakan topik, Bagian 5–14 memuat ketentuan detail, dan Bagian 15 merangkum aturan inti. Lampiran B adalah riwayat, bukan aturan lama yang dijalankan bersamaan. #166 menetapkan versi final dari revisi v2.7 terakhir (#165); #167 menambahkan penetapan aset logo perusahaan, tanpa menambah fitur/role atau mengubah skema laporan/penghubung.

**Dasar pengembangan v2.8:** dokumen ini menggantikan PRD v2.7 sebagai acuan aktif pembuatan prototipe, UI dan kode. Versi lama dipertahankan sebagai arsip. Penyebutan versi lama atau status “belum final v2.8” di Lampiran B menjelaskan keadaan saat keputusan historis dicatat, bukan status dokumen ini. Pekerjaan berikutnya dan batas pelaksanaan aktual dijelaskan pada Bagian 17; kode/mockup/skill referensi lama tidak menggantikan ketentuan terbaru dalam PRD ini.

---

## Daftar Isi

1. [Latar Belakang & Tujuan](#1-latar-belakang--tujuan)
2. [Ruang Lingkup](#2-ruang-lingkup)
   - 2.1 [Keputusan Arsitektur: Database Tetap Google Sheets](#21-keputusan-arsitektur-database-tetap-google-sheets)
3. [Ringkasan Keputusan Aktif](#3-ringkasan-keputusan-aktif)
4. [Definisi & Istilah](#4-definisi--istilah)
5. [Peran Pengguna & Hak Akses (RBAC)](#5-peran-pengguna--hak-akses-rbac)
6. [Arsitektur Informasi — Sidebar Navigasi](#6-arsitektur-informasi--sidebar-navigasi)
   - 6.2 [Logout — Cakupan Sesi dan Konsistensi Aksi](#62-logout--cakupan-sesi-dan-konsistensi-aksi)
   - 6.3 [Parameter Sesi dan Remember Login](#63-parameter-sesi-dan-remember-login)
   - 6.4 [Keadaan Filter Saat Berpindah Halaman](#64-keadaan-filter-saat-berpindah-halaman--keputusan-144)
7. [Modul 1 — Monitoring Alat Berat](#7-modul-1--monitoring-alat-berat)
   - 7.4.7 [Keadaan Awal Input Harian](#747-keadaan-awal-input-harian--keputusan-143)
   - 7.4.8 [Batas Tahun, Teks dan Hasil Perhitungan](#748-batas-tahun-teks-dan-hasil-perhitungan--keputusan-149151)
8. [Modul 2 — Monitoring BBM Alat Berat](#8-modul-2--monitoring-bbm-alat-berat-penajaman-109111-22-oktober-2026)
9. [Keluaran Laporan — Tanpa Navigasi Terpisah](#9-keluaran-laporan--tanpa-navigasi-terpisah)
10. [Modul 4 — Master Data](#10-modul-4--master-data)
   - 10.4 [Master Wilayah dan Akses User Kebun Terpadu](#104-master-wilayah-dan-akses-user-kebun-terpadu)
   - 10.5 [Master Rincian Alat — Tambah Rincian dan Ubah Warna](#105-master-rincian-alat--tambah-rincian-dan-ubah-warna)
11. [Modul 5 — Log Aktivitas](#11-modul-5--log-aktivitas)
   - 11.1 [Halaman, Filter dan Pemuatan Log](#111-halaman-filter-dan-pemuatan-log)
12. [Modul 6 — Pengaturan](#12-modul-6--pengaturan)
   - 12.5 [Buat Akses dan Reset Password Viewer](#125-buat-akses-dan-reset-password-viewer-di-pengaturan)
   - 12.6 [Ketentuan Password](#126-ketentuan-password)
   - 12.7 [Pembatasan Percobaan Login](#127-pembatasan-percobaan-login)
   - 12.8 [Penyiapan Awal Database Baru dan Admin Pertama](#128-penyiapan-awal-database-baru-dan-admin-pertama)
13. [Kebutuhan Non-Fungsional, UI/UX & Standar Teknis](#13-kebutuhan-non-fungsional-uiux--standar-teknis)
   - 13.3 [Landasan Teknis Implementasi dan Pengujian Bertahap](#133-landasan-teknis-implementasi-dan-pengujian-bertahap)
14. [Model Data (Ringkasan Entitas)](#14-model-data-ringkasan-entitas)
15. [Aturan Bisnis Kunci (Rangkuman)](#15-aturan-bisnis-kunci-rangkuman)
16. [Usulan Fase Pengembangan](#16-usulan-fase-pengembangan)
17. [Status Akhir Dokumen](#17-status-akhir-dokumen)
18. [Lampiran A — Peta Koreksi Mockup UI](#lampiran-a--peta-koreksi-mockup-ui-baru-v27)
19. [Lampiran B — Riwayat Revisi dan Jejak Keputusan](#lampiran-b--riwayat-revisi-dan-jejak-keputusan)

---

## 1. Latar Belakang & Tujuan

Sistem sebelumnya (v1.0) berupa Google Sheets + Apps Script Web App yang memungkinkan teknisi wilayah menginput data monitoring alat berat harian tanpa mengedit spreadsheet langsung. Seiring kebutuhan organisasi berkembang ke skala **nasional dengan banyak kebun**, dibutuhkan:

- **Kontrol akses berjenjang** (Admin nasional vs. User per-Kebun vs. Viewer) agar data antar-kebun tidak saling tercampur/terhapus oleh pihak yang tidak berwenang.
- **Struktur navigasi (sidebar) yang enterprise-grade**, memisahkan Executive Dashboard, Monitoring Alat, Monitoring BBM, Master Data, Log Aktivitas, dan Pengaturan sesuai peran. Laporan/unduhan tersedia pada halaman masing-masing, tanpa kelompok Laporan & Analisis terpisah (#113).
- **Catatan operasional harian** — setiap laporan tersimpan sebagai entri tersendiri berdasarkan tanggal operasional, kemudian dapat direkap per tanggal, bulan, kuartal, atau tahun sesuai halaman dan hak akses. Laporan harian sebelumnya tidak ditimpa oleh laporan hari berikutnya.
- **Dashboard Admin/Viewer yang dapat memfilter tampilan** berdasarkan Regional (kelompok kebun), Kebun spesifik, dan periode (Bulan/Kuartal/Tahun) — lihat referensi UI di Bagian 7.6.

**Tujuan produk:**
1. Memberikan visibilitas kondisi & estimasi kebutuhan BBM alat berat/kendaraan per Kebun, Regional dan nasional, diperbarui saat halaman dimuat, filter berubah atau Muat Ulang; bukan janji pembaruan otomatis setiap detik.
2. Memastikan integritas data lewat kontrol akses berbasis peran (role-based access control).
3. Mengotomasi perhitungan Estimasi Kebutuhan BBM dan klasifikasi jenis alat agar input teknisi lapangan seminimal mungkin namun tetap akurat.
4. Menyediakan laporan & dashboard yang dapat difilter fleksibel (Bulanan/Kuartalan/Tahunan, per Regional/per Kebun/nasional) serta siap-cetak/siap-ekspor.

---

## 2. Ruang Lingkup

### Termasuk dalam lingkup (in-scope) dokumen ini
- Struktur peran tetap **Admin, User Kebun, dan Viewer**. Alur User, Executive/Monitoring Alat/BBM, serta Master/Log/Pengaturan mengikuti bagian aktif 5–12. Batas Admin tetap #60–#62; hak keluaran Viewer #70. Pelaksanaan landasan teknis dan pengujian mengikuti 13.3; bukan pernyataan bahwa hak Admin atau aturan Master yang sudah ditetapkan masih terbuka (#163).
- Struktur navigasi/sidebar mengikuti ketentuan per peran; tiga menu kerja User adalah Input Harian → Monitoring → Rekap Kebun (#91), dengan Logout sebagai aksi keluar. Input Monitoring hanya untuk User Kebun.
- Menu/halaman **Ringkasan Nasional dihapus** sesuai #71 karena tercakup dalam Executive Dashboard. **Analisis Nasional juga dihapus menurut keputusan terbaru #113**, bukan lagi halaman yang menunggu pembahasan. Monitoring Alat tetap sesuai keputusan yang berlaku pada 7.6.3–7.6.8.
- **Rekap CRO, Rekap Regional, Rekap Bulanan, dan Rekap Tahunan dihapus sebagai fitur/halaman/navigasi terpisah** sesuai #112. **Export Laporan dan Analisis Nasional beserta kelompok Laporan & Analisis dihapus** sesuai #113. Filter wilayah/periode serta keluaran Excel/PDF/Print tetap pada halaman yang telah disepakati, tanpa pusat unduhan atau analisis tambahan.
- **Master CRO, Regional & Kebun menjadi satu halaman dengan tiga tab** menurut #114. #116 mengizinkan Tambah CRO, tanpa Edit/Hapus/Nonaktifkan CRO; sepuluh CRO adalah data awal, bukan batas maksimum. Pendaftaran Kebun dan akses/password tetap satu form menurut #115; **navigasi Master Akses dihapus**, bukan data akses internal. Kode/status/tindakan wilayah dan Reset Password Kebun mengikuti #117–#120/10.4. Kelola akses global ditempatkan di Pengaturan menurut #121; usulan Super Admin ditolak menurut #145; tetap satu kredensial global Admin dan satu Viewer, bukan akun per orang. Pengamanan #95–#97 yang belum digantikan tetap berlaku; sisa penjelasan 10.4.4.
- **Master Rincian Alat** menggantikan nama Master Rincian Alat & Dropdown (#126–#130). Admin boleh **Tambah Rincian Alat** dan **Ubah Warna**; 23 Rincian adalah data awal, lima Jenis tetap. Tidak ada tab Dropdown Sistem atau pengelolaan bebas nilai sistem. Rincian tambahan dipakai lintas halaman menurut urutan kelompok Jenis, sedangkan aset/Type tetap didaftarkan terpisah pada Master Alat Kebun. Rincian 10.5.
- **Log Aktivitas dan akses sesi (#131–#135, #138–#142):** Log baca-saja khusus Admin dengan filter/Detail/pagination; Pengaturan fokus password Admin/Viewer, termasuk pembuatan satu akses Viewer pertama oleh Admin bila belum ada (#153), reset Kebun tetap di Master Wilayah. Logout biasa mencabut sesi yang digunakan, sedangkan ganti/reset password mencabut seluruh sesi lama akses sasaran; tidak mengakhiri sesi pengguna lain. Parameter sesi/Remember Login, password dan pembatasan login ditetapkan pada 6.3/12.6/12.7. Super Admin tidak digunakan (#145); log tetap disimpan tanpa penghapusan otomatis; arsip/ekspor log tidak termasuk versi ini (#154).
- Modul 1 mencakup alur harian User, master satu baris per aset terdaftar dalam Kebun, Type dropdown, serta Monitoring Admin/Viewer pada 7.6.3–7.6.8. Pembaruan #80–#108 mencakup koreksi master/histori wilayah/akses Admin, grafik/keluaran/penanda/rentang aset, urutan CRO numerik, Hapus hanya tanggal mendatang, dan perpindahan melalui dua aksi manual. Skema laporan tetap 29 kolom; tidak ada migrasi/perubahan kode atau spreadsheet aktual. Batas pendataan #107–#108 telah ditetapkan; database baru tanpa migrasi data lama ditetapkan #152/10.2.5; rincian teknis tetap perlu dirancang; tidak menambah fitur reaktivasi. Modul Monitoring BBM diperjelas menurut #109–#111/Bagian 8, termasuk grafik serta persetujuan A–F default/pemuatan/pagination/ekspor; implementasi dan pengujiannya tetap perlu dikerjakan, tanpa perubahan pada lima halaman yang telah direview.
- **Landasan teknis disetujui #159–#162:** metadata versi dan hasil kiriman pada sheet internal terpisah, hasil ringkasan sementara/daftar besar terverifikasi, penyiapan database baru terlindungi dan pengujian setiap tahap mengikuti 13.3. Dirumuskan untuk Desain Teknis/Checklist Pengujian pendamping, bukan menu, tambahan kolom bisnis atau pelaksanaan pembuatan kode/database sekarang.
- Executive mengikuti 7.6/#82: Total Estimasi Kebutuhan BBM dan Kondisi dari laporan Selesai periode aktif, **aset per Jenis selalu posisi hari ini**, dua diagram batang horizontal, filter wilayah/periode/default hari ini, tanpa Search. Muat Ulang/keluaran Admin/Viewer konsisten dengan tampilan; tidak ada keluaran Google Sheets.
- Keputusan arsitektur: platform tetap **Google Sheets + Apps Script** — **final**.

### Tidak termasuk (out-of-scope) pada dokumen versi ini
- Halaman/navigasi Export Laporan, Analisis Nasional, empat rekap terpisah, dan kelompok Laporan & Analisis (#112–#113). Rancangan pusat unduhan/grafik perbandingan nasional serta ilustrasi sebelumnya bukan kebutuhan implementasi atau fitur tertunda; penghapusannya tidak menambah grafik/format baru pada halaman lain.
- Desain UI kit final secara menyeluruh — referensi visual tersedia pada paket mockup "Apex Fleet Engine" dengan koreksi wajib di **Lampiran A**; token desain resmi ada di Bagian 13.1.1.
- Input BBM aktual, Budget/Realisasi dan varians anggaran tidak termasuk cakupan. Monitoring BBM pada Bagian 8 tetap termasuk cakupan sebagai agregasi **Estimasi Kebutuhan BBM**, bukan pencatatan pengeluaran BBM aktual.

### 2.1 Keputusan Arsitektur: Database Tetap Google Sheets

**Dikonfirmasi:** sistem ini **tetap dibangun di atas Google Sheets + Google Apps Script**, melanjutkan fondasi teknis v1.0 — bukan migrasi ke aplikasi web + database relasional terpisah. Organisasi menerima seluruh konsekuensi teknis di bawah ini sebagai trade-off yang disadari:

| Keterbatasan yang Diterima | Penjelasan |
|---|---|
| Bukan database relasional sesungguhnya | Tidak ada foreign key/constraint otomatis; validitas data bergantung pada validasi dropdown & kode Apps Script. |
| Row-Level Security bersifat manual | Isolasi data per-Kebun (Bagian 5.3) **harus diimplementasikan manual di kode Apps Script** (filter server-side berdasarkan identitas login), bukan fitur bawaan database. |
| Kuota & performa Apps Script | Eksekusi skrip dibatasi ±6 menit per pemanggilan, ada kuota harian; volume data sangat besar berpotensi memperlambat pembacaan/rekap. |
| **Login aplikasi tanpa email** | Aplikasi memakai kredensial internal tanpa email: User Kebun memilih Regional, Kebun, lalu Password; Admin dan Viewer memilih Role lalu Password. Validasi kredensial, peran, dan cakupan data wajib dilakukan server-side pada setiap aksi. |
| Concurrency terbatas | `LockService` digunakan untuk mencegah benturan mutasi terkait, bukan jaminan kapasitas pengguna simultan atau pengganti commit atomik. Jumlah pengguna, volume data dan waktu respons yang didukung harus dibuktikan melalui pengujian menurut Bagian 13; tidak mengklaim pasti memadai untuk puluhan/ratusan/ribuan pengguna (#158). |
| Audit trail tidak benar-benar *immutable* | "Append-only" pada Log Aktivitas hanya bisa ditegakkan lewat konvensi kode; akses langsung ke file spreadsheet fisik sebaiknya dibatasi ke 1–2 pengelola teknis file (bukan role aplikasi tambahan). |

**Rekomendasi implementasi:**
- **Data akses internal** tetap mencakup akses Kebun (referensi Kebun, hash/salt password, status akses) dan akses global Admin/Viewer. #114–#115 menggabungkan antarmuka akses User Kebun ke Master CRO, Regional & Kebun dan menghapus navigasi Master Akses, bukan menghapus pemisahan data/kewenangan tersebut. Password tidak boleh disimpan sebagai teks biasa. Kelola akses global berada di Pengaturan (#121/12); usulan Super Admin sudah ditolak (#145), satu Admin awal disiapkan pada database baru (#152/12.8); Admin dapat membuat satu Viewer pertama bila belum ada (#153/12.5), tanpa banyak akun global atau jalur pemulihan.
- **Struktur data tetap flat/denormalized** — kolom Kode Kebun **dan** Kode Regional (grouping-nya) disimpan langsung di tiap baris data, agar rumus `COUNTIFS`/`SUMIFS` dapat merekap per-Kebun maupun per-Regional (kelompok kebun) tanpa `JOIN`.
- Arsip data/log bukan fitur versi ini; perubahan pengarsipan bila kapasitas kelak memerlukan harus dibahas/disetujui terpisah. Log mengikuti kebijakan tetap pada 11.3.

---

## 3. Ringkasan Keputusan Aktif

Bagian ini adalah indeks aturan yang **berlaku**, bukan pengulangan keputusan historis. Rincian pada bagian tujuan/acuan di bawah tetap menentukan field, filter dan perilaku. Seluruh **167 jejak keputusan** beserta revisi yang digantikan dipertahankan di Lampiran B; nomor # pada bagian utama merujuk jejak tersebut.

| Tema | Aturan aktif | Acuan |
|---|---|---|
| Role dan navigasi | Admin, User Kebun, Viewer; tanpa Super Admin. Database baru dimulai dengan satu Admin; Admin membuat satu akses Viewer pertama bila belum ada, bukan banyak akun per orang. | 5–6, 12.5, 12.8 |
| User Kebun | Satu akun/satu pengguna operasional per Kebun; Input Harian → Monitoring → Rekap Kebun. Monitoring hanya Tanggal, Rincian, Type Unit, Status Penginput, Aksi; form Edit tetap lengkap. | 7.2, 7.7–7.10 |
| Keadaan awal/filter | Input awal memakai Kebun sesi, tanggal hari ini dan isian alat kosong. Filter diingat per halaman selama sesi aktif, bukan autosave form atau satu filter paksa lintas menu. | 6.4, 7.4.6–7.4.7 |
| Data laporan/aset | Laporan 29 kolom, RELASI_LAPORAN_ASET dua kolom dalam file yang sama; satu aset master dapat dirujuk banyak laporan. Versi dan bukti kiriman berada di META_LAPORAN/HASIL_KIRIMAN, bukan kolom bisnis baru (#159). Periode YYYY-MM diturunkan dari TANGGAL saat pengolahan, bukan kolom laporan tambahan (#157). | 7.3–7.3.1, 10.2, 13.3.1 |
| Input/Edit/Hapus | User berwenang pada Kebunnya; Type dropdown master, validasi/rentang tanggal, konfirmasi Selesai/Hapus, versi/lock/retry dan mutasi konsisten. Admin/Viewer tidak mengubah laporan. | 7.4–7.9 |
| Angka/status | Meter × Faktor menghasilkan estimasi Liter yang wajib sah/terbatas dan dapat disimpan; koma dua desimal. Tahun opsional empat digit ≤ tahun operasional; batas teks sesuai 7.4.8. Tidak ada pemakaian memakai nilai 0,00 sehingga Liter otomatis nol; isian wajib kosong tetap ditolak (#155). Status tetap. | 7.4–7.7 |
| Dashboard/Monitoring | Aset selalu posisi hari ini; Kondisi/BBM dari laporan Selesai periode. Data Monitoring Admin/Viewer boleh kedua status dan Detail baca-saja. | 7.6–7.6.8 |
| Rekap/keluaran | Rekap Admin 23 kolom Selesai; User 12 kolom kedua status tanpa ekspor; Rekap BBM enam kolom agregat. Admin/Viewer boleh Excel/PDF/Print seluruh hasil terverifikasi. Ringkasan sementara/versi daftar mengikuti #160; hasil tidak dapat dipastikan meminta Muat Ulang. | 7.6.5, 7.10, 8–9, 13.3.2 |
| Master | Tiga halaman Master; Kebun/password terpadu, Rincian dinamis, satu baris per aset dengan Type pembeda/rentang berlaku. Nama Rincian/Type yang diketik Admin maksimal 100 karakter (#156); User tetap memilih dropdown. Histori dan batas Hapus tetap. | 10 |
| Log/password/sesi | Log khusus Admin, disimpan tanpa penghapusan otomatis/arsip/ekspor pada versi ini; password 8–64, sesi biasa 8 jam/30 menit tidak aktif, Remember Login 7 hari/24 jam tidak aktif, lima kegagalan/jeda lima menit. Lokasi reset dan tanpa pemulihan Admin tetap. | 6.2–6.3, 11–12 |
| Kebaruan/istilah | Muat saat dibuka/filter berubah/Muat Ulang; bukan push real-time. Search bukan fitur lingkup sekarang; seluruh Rincian master, termasuk tambahan, harus tercakup. | 7.6.2, 8.6–8.10, 10.5 |
| Identitas visual | Logo resmi sistem memakai logo_agrinas_palma_nusantara.jpeg yang diberikan pemilik; pertahankan gambar utuh, rasio dan warna asli. | 13.1.2 |
| Batas dan pekerjaan tersisa | #159–#163 menetapkan landasan teknis dan penjelasannya; #164–#165 mempertegas ketentuan aktif/batas versi; #166 menetapkan PRD v2.8 final. PRD menetapkan perilaku, Desain Teknis cara memenuhi dan Checklist pembuktian. Status pelaksanaan dipusatkan pada 17. | 10.2.5, 12.8, 13.3, 17 |

---

## 4. Definisi & Istilah

| Istilah | Arti |
|---|---|
| **Admin** | Pengawas data nasional lintas Kebun/Regional/CRO dan pengelola sistem sesuai RBAC. Tidak menginput laporan operasional dan tidak mengedit/menghapus laporan User Kebun. Dapat memperoleh salinan laporan melalui Export/Unduh serta Print. Master, Log dan Akses/Pengaturan mengikuti Bagian 10–12; pelaksanaan teknis mengikuti 13.3. |
| **User Kebun** | Satu akun dengan satu pengguna operasional untuk satu Kebun. Login memilih Regional, Kebun, dan Password; hanya dapat mengelola data Kebun tersebut. |
| **Viewer** | Pengguna skala nasional yang tidak boleh mengubah data sumber atau mengelola sistem, tetapi boleh memperoleh salinan laporan melalui Excel (.xlsx), PDF, dan Print sesuai #70. |
| **Kebun / Wilayah** | Unit kerja lapangan tempat data diinput, contoh: CP1, CP2, BJI. Inilah unit akses sesungguhnya untuk User Kebun. |
| **Regional** | Kelompok/gabungan beberapa Kebun (contoh: "Regional Kalbar" menaungi CP1, CP2, BJI). Dipilih sebelum Kebun pada login User Kebun untuk menyaring daftar Kebun, dan dipakai sebagai dimensi filter Admin/Viewer; bukan peran atau hak akses lintas-Kebun. |
| **CRO** *(baru v2.6)* | Kelompok/gabungan beberapa **Regional** — level tertinggi dalam struktur organisasi. Sepuluh CRO pada 10.1 adalah data awal; CRO baru dapat ditambahkan menurut #116. CRO **murni dimensi struktur/filter tampilan** untuk Admin/Viewer, bukan peran atau syarat login User Kebun. |
| **Catatan Operasional Harian** | Laporan satu alat pada tanggal operasional yang dipilih. Setiap input baru mendapat Record ID baru, termasuk laporan hari berikutnya dari alat yang sama dan input susulan. Mengedit laporan memakai Record ID yang sama. Menggantikan model snapshot satu laporan per alat per bulan. |
| **Aset, Rincian, dan Entri** | Aset adalah alat fisik; Rincian adalah klasifikasi seperti GENSET atau EXCAVATOR; entri adalah catatan laporan. Contoh 4 GENSET + 2 MESIN LAS + 1 EXCAVATOR + 2 BAK BESI + 1 TRAKTOR + 2 AMBULANCE = **12 aset, 6 Rincian**, dengan jumlah entri yang dapat bertambah setiap hari. |
| **Record ID** | UUID internal yang dibuat sistem untuk membedakan setiap entri monitoring serta menjadi acuan Edit/Hapus dan audit. Bukan Kode Unit dan bukan identitas tetap alat fisik lintas bulan. |
| **Master Alat Kebun / ID Master Alat** | Satu baris master adalah satu aset terdaftar pada Kebun dan Rincian tertentu, dengan Type Unit serta Berlaku Mulai. ID tetap untuk pendaftaran tersebut, bukan isian/kode yang wajib dihafal User atau pelacak fisik global lintas-Kebun. Pada perpindahan manual #106, penerima mendapat pendaftaran/ID baru dan histori asal tetap. Berbeda dari Record ID laporan harian. |
| **Jumlah Aset Saat Ini** | COUNT ID master yang berlaku hari ini Asia/Jakarta: Berlaku Mulai ≤ hari ini dan Tanggal Penghapusan kosong atau hari ini < Tanggal Penghapusan, sesuai wilayah/klasifikasi. Tidak dijumlahkan antarhari atau mengikuti periode laporan. |
| **Tanggal Penghapusan Aset** | Tanggal mulai aset dikeluarkan dari daftar aktif/hitungan. Batas akhir eksklusif: tanggal penghapusan 10 berarti hari terakhir berlaku adalah 9. Berbeda dari waktu Admin menyimpan penetapan dan bukan penghapusan laporan harian. |
| **Rincian Alat** | Nama spesifik unit, mis. "EXCAVATOR", "GENSET", "BADANG" — menentukan Jenis Alat secara otomatis. |
| **Jenis Alat** | Kategori hasil klasifikasi otomatis dari Rincian: MESIN / ALAT BERAT / ALAT ANGKUT / ALAT LANGSIR / KENDARAAN OPERASIONAL. |
| **Status Operasional** | Status unit pada kolom #16 `OPERASI/TIDAK OPERASI`, dengan pilihan `OPERASI`, `TIDAK OPERASI`, atau `STANDBY`. STANDBY menyatakan unit sedang menunggu atau belum digunakan; kondisi fisik unit dicatat tersendiri pada KONDISI. |
| **Faktor Konsumsi BBM** | Angka yang diisi user untuk kebutuhan BBM per satuan meter: L/KM, L/HM, atau L/JAM. Menggantikan kolom RASIO KONSUMSI yang sebelumnya dihitung otomatis dari liter aktual. |
| **Estimasi Kebutuhan BBM** | Hasil otomatis Nilai Meter × Faktor Konsumsi BBM, disimpan pada kolom LITER dan ditampilkan dalam Liter. Teks **LTR/KM atau Ltr/HM** ditampilkan di bawah input Faktor Konsumsi; **KM/HM/JAM** di bawah Nilai Meter. |
| **Status Penginput Alat Berat** | Status penyelesaian input: **Selesai** atau **Progres**. |

> ⚠️ **Catatan akses:** pemilihan Regional saat login User Kebun hanya untuk menyaring pilihan Kebun. Setelah login berhasil, server menetapkan satu Kode Kebun pada sesi dan menolak akses ke Kebun lain pada setiap endpoint/aksi.

---

## 5. Peran Pengguna & Hak Akses (RBAC)

### 5.1 Ringkasan 3 Peran

| Peran | Cakupan Data (akses login) | Deskripsi Singkat |
|---|---|---|
| **Admin** | Nasional (seluruh Kebun & Regional) | Memantau laporan dan mengelola Master/Akses/Pengaturan; **tidak Input, Edit, atau Hapus laporan operasional User Kebun**. Export/Unduh dan Print diperbolehkan tanpa mengubah data monitoring sumber. Master mengikuti Bagian 10, Log Bagian 11 dan Akses/Pengaturan Bagian 12; pelaksanaan teknis mengikuti 13.3 (#163). |
| **User Kebun** | **1 Kebun** (dipilih saat login) | Input, edit, dan Hapus Permanen catatan Kebunnya sendiri; tidak bisa melihat atau menghapus data Kebun lain. |
| **Viewer** | Nasional (fixed, read-only terhadap data sumber) | Melihat dashboard/data nasional serta Export Excel (.xlsx), PDF, dan Print. Tidak Input/Edit/Hapus/Import atau mengelola Master/Akses/Pengaturan/Log Aktivitas. |

### 5.2 Matriks Hak Akses Detail

| Hak Akses / Fitur | Admin | User Kebun | Viewer |
|---|:---:|:---:|:---:|
| Login ke sistem | ✅ (Role Admin + Password) | ✅ (Regional + Kebun + Password) | ✅ (Role Viewer + Password) |
| Lihat Dashboard Nasional (filter Regional/Kebun/periode) | ✅ | ❌ | ✅ |
| Lihat data Kebun lain | ✅ | ❌ | ✅ (read-only) |
| Lihat data Kebun sendiri | ✅ | ✅ | ✅ |
| Input laporan operasional | ❌ | ✅ (hanya kebunnya) | ❌ |
| Edit laporan operasional | ❌ | ✅ (seluruh data di Kebunnya) | ❌ |
| **Hapus laporan operasional permanen** | ❌ | ✅ (hanya Kebun sesi, melalui Data Monitoring) | ❌ |
| Import file ke data monitoring | ❌ (tidak tersedia) | ❌ | ❌ |
| Export / Unduh Laporan | ✅ (salinan file, tanpa mengubah data monitoring sumber) | ❌ | ✅ (Excel .xlsx/PDF; salinan, bukan perubahan sumber) |
| Print / cetak laporan | ✅ | ❌ | ✅ |
| Kelola Master Data | ✅ | ❌ | ❌ |
| Tambah aset pada Master Alat Kebun | ✅ (bukan input laporan operasional) | ❌ | ❌ |
| Tetapkan Hapus aset master dengan tanggal berlaku | ✅ (konfirmasi; laporan User tidak dihapus) | ❌ | ❌ |
| Ubah/Batalkan Jadwal Hapus master sebelum berlaku | ✅ (konfirmasi, versi, dan validasi server; bukan pemulihan aset yang sudah keluar) | ❌ | ❌ |
| Koreksi Type Unit/Berlaku Mulai master secara terbatas | ✅ (10.2.9; ID aset/histori laporan tetap) | ❌ | ❌ |
| Pilih Type Unit dari master untuk laporan | ❌ (tanpa input operasional) | ✅ (hanya master Kebun sesi dan Rincian terpilih) | ❌ |
| Kelola User | ✅ (pendaftaran/reset Kebun di Master Wilayah; satu Viewer pertama/reset di Pengaturan) | ❌ | ❌ |
| Ganti password Admin dengan password lama | ✅ (12.2; sesi Admin lama dicabut setelah berhasil) | ❌ | ❌ |
| Reset/pemulihan password Admin yang terlupakan | ❌ (tidak tersedia) | ❌ | ❌ |
| Reset password User Kebun/Viewer | ✅ (bukan reset Admin) | ❌ | ❌ |
| Menonaktifkan/menghapus satu-satunya akses Admin atau mengganti Role-nya | ❌ (12.1; ditolak server) | ❌ | ❌ |
| Lihat Log Aktivitas | ✅ | ❌ | ❌ |
| Akses Pengaturan sistem | ✅ | ❌ | ❌ |

**Batas operasional terbaru (keputusan #54 dan #60–#62):** cakupan nasional Admin merupakan hak baca, bukan izin membuat atau mengubah laporan User Kebun. Admin tidak dapat melakukan Input, Edit, Hapus, atau mengganti status laporan operasional. Tidak ada jalur Import file yang menulis ke data monitoring. Asal pencatatan mengacu pada metadata AKTOR INPUT yang diisi server dan tidak diubah saat Edit. Pembatasan berlaku di server pada seluruh jalur, bukan hanya menyembunyikan tombol. Kewenangan pengelolaan Master mengikuti Bagian 10, Log Bagian 11 dan Akses/Pengaturan Bagian 12; pelaksanaan teknis mengikuti 13.3. Kewenangan tersebut tetap terpisah dari hak atas laporan operasional (#163).

**Hak keluaran Viewer terbaru (#70):** Admin **dan Viewer** boleh Export Excel (.xlsx)/PDF serta Print pada halaman yang menyediakannya. Hak ini membaca data dan menghasilkan salinan; bukan izin mengubah laporan operasional, Master, Akses, atau Pengaturan. Validasi sesi/peran berlaku juga ketika mengekspor hasil ringkasan yang sebelumnya sudah dimuat. Audit otomatis aktivitas Viewer tidak memberi Viewer akses melihat/mengedit Log Aktivitas. User Kebun tetap tanpa Export/Print.

### 5.3 Struktur Akses: Kebun (login) vs. Regional (struktur & filter)

```
Akses LOGIN (siapa boleh lihat/input/edit apa):
   Admin        → baca laporan seluruh Kebun; tanpa Input/Edit/Hapus laporan operasional
   User Kebun    → TEPAT 1 Kebun (pilih Regional → CP1 → Password; lalu data CP1 saja)
   Viewer       → seluruh Kebun, read-only

Dimensi FILTER TAMPILAN (hanya ada di Dashboard Admin & Viewer, bukan akses):
   CRO (kelompok Regional, mis. "CRO 6" = Regional Kalbar; lihat daftar 10 CRO di Bagian 10.1)
   Regional (kelompok Kebun, mis. "Regional Kalbar" = CP1 + CP2 + BJI; dipilih untuk menyaring Kebun saat login User Kebun)
   Kebun (spesifik satu kebun)
   Tahun (wajib) + Bulan **atau** Kuartal
   Tanggal operasional (opsional; khusus Executive Dashboard default hari ini, lihat 7.6)
   → Admin/Viewer bebas memilih: tampilkan SEMUA (nasional), persempit ke 1 CRO (rollup
     beberapa Regional di dalamnya), ke 1 Regional (rollup beberapa kebun di dalamnya),
     atau ke 1 Kebun spesifik.
```

- **User Kebun** memilih Regional dan Kebun hanya pada layar login (CRO **tidak** menjadi bagian alur login — lihat catatan keputusan #24 pada Lampiran B). Setelah masuk, filter CRO/Regional/Kebun tidak ditampilkan dan datanya otomatis = Kebun pada sesi tersebut.
- **Admin & Viewer** melihat filter CRO, Regional & Kebun secara bersamaan (Regional otomatis menyesuaikan begitu CRO dipilih; Kebun otomatis menyesuaikan begitu Regional dipilih), sesuai referensi UI di Bagian 7.6.
- Relasi data: 1 CRO memiliki banyak Regional; 1 Regional hanya dimiliki 1 CRO; 1 Regional memiliki banyak Kebun; 1 Kebun hanya dimiliki 1 Regional; setiap Kebun memiliki 1 akun dengan 1 pengguna operasional User Kebun.

### 5.4 Batas Admin pada Laporan Operasional (revisi 19 Oktober 2026)

- Admin masuk melalui **Role Admin → Password**, lalu membuka **Executive Dashboard**. Admin dapat membaca laporan nasional dan menggunakan halaman pemantauan/laporan sesuai hak aksesnya, tetapi tidak membuka form Input Monitoring untuk membuat laporan.
- Laporan operasional pada sisi Admin bersifat **baca-saja**: tidak ada tombol maupun hak server untuk Tambah, Edit, Hapus, atau mengubah Progres/Selesai pada laporan User Kebun. Hak baca nasional tidak menjadi pengecualian atas larangan ini.
- Input, perbaikan, perubahan status, dan Hapus Permanen laporan dilakukan User Kebun melalui alur yang sudah disepakati. Ketentuan form, Record ID, validasi, kiriman ganda, benturan Edit, dan batas Kebun tidak berubah.
- **Export/Unduh Laporan** menghasilkan salinan file dari data yang dibaca. File Excel/PDF yang diperoleh Admin tidak menjadi jalur penulisan kembali; mengedit file unduhan tidak memengaruhi laporan sumber. Tidak ada fitur Import untuk memasukkan file ke data monitoring.
- Admin tetap mengelola Master Data, akses/password, serta Pengaturan dan melihat Log Aktivitas sesuai haknya. Pengelolaan Master Data mengikuti ketentuan Bagian 10, Log Aktivitas mengikuti Bagian 11, dan Akses/Pengaturan mengikuti Bagian 12. Rincian teknis pelaksanaan mengikuti Bagian 13.3. Kewenangan tersebut tidak memberikan izin kepada Admin untuk membuat, mengedit, menghapus, atau mengubah status laporan operasional User Kebun (#163).
- Tidak ada perintah menghapus catatan historis atau mengganti AKTOR INPUT pada data yang mungkin sudah ada. Ketentuan ini mengubah landasan hak akses dan alur berikutnya, bukan melakukan migrasi atau menghapus data apa pun.
- **Batas pembahasan:** #60–#79 tetap mengatur hak operasional/keluaran/konsistensi; #80–#108 mengatur master/dropdown/aset/Rekap, keamanan/konsistensi, grafik/keluaran/penanda/rentang, CRO numerik, Hapus hanya mendatang, dan perpindahan manual. Admin/Viewer boleh keluaran tanpa mengubah laporan User; pengelolaan master hanya Admin, bukan Hapus/Edit laporan. Batas kesalahan pendataan #107–#108 sudah ditetapkan; database baru tanpa migrasi data lama ditetapkan #152/10.2.5; rincian teknis tetap perlu dirancang; tidak ada keluaran Google Sheets atau fitur mutasi.

---

## 6. Arsitektur Informasi — Sidebar Navigasi

*(Struktur menu mengikuti pembatasan peran terbaru: Input Monitoring hanya untuk User Kebun (#60); Ringkasan Nasional dikeluarkan (#71); enam menu Laporan & Analisis dihapus (#112–#113); Master Akses tidak lagi menjadi navigasi karena akses User Kebun terintegrasi pada Master Wilayah (#114–#115). Pohon berikut adalah inventaris modul, bukan seluruh menu yang ditampilkan kepada setiap peran. Navigasi User dibatasi tiga menu kerja sesuai #91 di bawah.)*

```
🏠 DASHBOARD UTAMA
   • Executive Dashboard                        (lihat referensi UI, Bagian 7.6)

🌱 MONITORING ALAT
   • Dashboard Monitoring Alat Berat
   • Input Monitoring Alat Berat                🔒 User Kebun saja (Admin/Viewer: tidak muncul)
   • Data Monitoring Alat Berat
   • Rekap Monitoring Alat Berat (laporan)

📦 MONITORING BBM ALAT BERAT                    (revisi v2.7 — lihat Bagian 8)
   • Dashboard BBM Alat Berat                   (total estimasi kebutuhan per konteks filter)
   • Rekap BBM Alat Berat                       (rincian estimasi per CRO/Regional/Kebun/Rincian)

   ⛔ Dihapus pada v2.7: "Data BBM Alat Berat", "Monitoring Budget BBM Alat Berat",
      "Monitoring BBM Alat Berat", "Monitoring Realisasi BBM Alat Berat" — tidak lagi
      relevan karena BBM bukan modul input terpisah (keputusan #31).

🗃️ MASTER DATA                                  🔒 Admin saja
   • Master CRO, Regional & Kebun
   • Master Rincian Alat
   • Master Alat Kebun

📋 LOG AKTIVITAS                                🔒 Admin saja

⚙️ PENGATURAN                                   🔒 Admin saja
🚪 LOGOUT
```

**Penghapusan Ringkasan Nasional (#71):** Dashboard Utama hanya Executive. Analisis Nasional yang dahulu dipertahankan kemudian dihapus menurut #113. Monitoring Admin/Viewer tetap: Dashboard jumlah aset per Rincian + matriks/grafik laporan Kondisi, Data Monitoring kedua status dengan Detail baca-saja, dan Rekap lengkap individual Selesai (7.6.3–7.6.8/#83–#84). Form Input tetap User Kebun saja. Master Alat Kebun hanya Admin, bukan halaman input laporan.

**Penghapusan kelompok Laporan & Analisis (#112–#113):** Rekap CRO, Rekap Regional, Rekap Bulanan, Rekap Tahunan, Export Laporan, dan Analisis Nasional tidak ditampilkan maupun dibuat sebagai halaman/fitur terpisah. Kelompok navigasinya juga dihapus, bukan dibiarkan kosong. Filter wilayah/periode, halaman Rekap Monitoring Alat/Rekap BBM/Rekap Kebun, serta tombol Excel/PDF/Print yang telah disepakati tidak dihapus atau diganti. Tidak menambahkan grafik/tabel analisis baru ke halaman lain sebagai pengganti.

**Master Data terpadu (#114–#130):** hanya tiga navigasi Master: **Master CRO, Regional & Kebun**, **Master Rincian Alat**, dan **Master Alat Kebun**. Halaman pertama mempunyai tiga tab internal CRO/Regional/Kebun, bukan tiga navigasi tambahan; CRO dapat ditambah saja (#116), tab Kebun mencakup identitas dan akses/password User Kebun, termasuk pendaftaran awal dalam satu form dan Reset Password terpisah dari Edit identitas. Tidak ada navigasi Master Akses. Master Rincian menyediakan Tambah Rincian/Ubah Warna tanpa tab Dropdown Sistem (10.5). Kelola akses global Admin/Viewer ditempatkan pada **Pengaturan yang sudah ada** (#121), bukan menu pengganti baru. Super Admin tidak digunakan menurut #145; tiga role, kredensial global dan pengamanan yang berlaku tetap (10.4.4/12).

**Navigasi User Kebun — tiga menu kerja, urutan tetap (#91):**

| Urutan | Nama menu desktop/mobile | Halaman dan fungsi |
|---|---|---|
| 1 | **Input Harian** | Form Input Monitoring Alat Berat; halaman awal setelah login, untuk laporan baru. |
| 2 | **Monitoring** | Data Monitoring Alat Berat menurut 7.9; melihat/filter laporan Kebun, Edit lengkap, dan Hapus Permanen. Bukan Dashboard Monitoring Admin/Viewer. |
| 3 | **Rekap Kebun** | Rekap Monitoring User menurut 7.10; dua kartu submit, filter periode, tabel baca-saja berurut tanggal → Rincian. |

Nama **Input Monitoring**, **Data Monitoring**, dan **Rekap Monitoring User** pada spesifikasi menunjuk tiga halaman tersebut, bukan menu tambahan. Tidak ada Dashboard User/Dashboard Monitoring User maupun submenu BBM terpisah untuk User. Informasi meter/faktor/estimasi BBM tetap mengikuti isian/kolom yang sudah ditetapkan, tanpa menambahkan ringkasan baru. **Logout tetap tersedia sebagai aksi keluar dengan konfirmasi, bukan halaman laporan/menu kerja keempat.**

**Perilaku per peran:** Setelah login berhasil, **User Kebun langsung diarahkan ke Input Harian (Input Monitoring)** pada desktop maupun mobile, dengan Kebun terkunci dari sesi. Hanya tiga menu kerja di atas yang ditampilkan; seluruh hasil terbatas pada Kebun sesi, tanpa filter Regional/Kebun setelah login (5.3). Dashboard Utama, Master Data, Pengaturan, Log Aktivitas dan halaman Monitoring BBM tidak ditampilkan kepada User; User tetap tanpa Export/Print. **Admin tidak melihat menu Input Monitoring dan tidak memiliki aksi Edit/Hapus pada laporan operasional User Kebun**; Admin dapat membaca laporan nasional, Export/Unduh, Print pada halaman yang menyediakannya, dan mengelola sistem sesuai RBAC. Viewer melihat dashboard, data dan laporan yang diizinkan serta **Excel (.xlsx), PDF, dan Print** pada halaman masing-masing, tanpa mengubah sumber; Master Data, Pengaturan, serta Log Aktivitas tidak ditampilkan. Tidak ada navigasi Export Laporan/Analisis Nasional untuk peran mana pun (#113). Halaman awal Admin/Viewer tetap Executive Dashboard.

### 6.1 Navigasi Mobile (baru v2.7)

Struktur sidebar di atas berlaku untuk viewport desktop dan tablet. Pada viewport **mobile (< 768px)**, navigasi menyesuaikan per peran:

| Peran | Navigasi mobile |
|---|---|
| **User Kebun** | **Bottom navigation tiga tab kerja + satu aksi Logout (empat kontrol, tetap/sticky di bawah layar).** Sidebar tidak ditampilkan sama sekali. |
| **Admin & Viewer** | Sidebar yang sama dengan desktop, disajikan sebagai **off-canvas drawer** yang dibuka dari ikon menu pada topbar. Bottom-nav tidak dipakai karena jumlah menunya terlalu banyak. |

**Spesifikasi bottom navigation User Kebun:**

| # | Tab | Ikon (Material Symbols) | Tujuan | Catatan |
|---|---|---|---|---|
| 1 | **Input Harian** | `edit_note` | Form Input Monitoring Alat Berat | Tab default setelah login |
| 2 | **Monitoring** | `content_paste_search` | Data Monitoring Alat Berat (Kebun sesi) + tombol Edit dan Hapus Permanen per baris | Hapus wajib konfirmasi; boleh menampilkan badge titik bila ada entri Progres |
| 3 | **Rekap Kebun** | `bar_chart` | Rekap Monitoring untuk Kebun sesi: dua kartu submit, filter Tanggal/Bulan/Tahun, dan tabel berurut tanggal → Rincian sesuai 7.10 | Baca-saja, tanpa Export/Print (matriks 5.2) |
| — | **Logout** | `logout` | Aksi mengakhiri sesi, bukan tab halaman laporan | Wajib memunculkan dialog konfirmasi sebelum mencabut sesi |

**Aturan:**
- Bottom-nav bersifat *sticky* dan wajib menghormati *safe area* perangkat (notch/home indicator).
- Tab aktif memakai warna **Primary** `#1B5E20`; tab non-aktif memakai `#475569`.
- Bottom-nav **tidak menambah hak akses apa pun** — seluruh endpoint tetap divalidasi server-side terhadap peran dan Kode Kebun pada sesi (Bagian 13, Isolasi Data).
- Tiga tab kerja tersebut memetakan tiga menu User pada desktop dengan nama/urutan yang sama sesuai #91, **bukan modul baru**. Logout merupakan aksi terpisah, bukan halaman keempat. Tidak ada halaman yang eksklusif mobile atau Dashboard/BBM tambahan khusus desktop User.

### 6.2 Logout — Cakupan Sesi dan Konsistensi Aksi

**Keputusan #134–#135.** Berlaku pada Admin, User Kebun dan Viewer di desktop/mobile. Logout adalah aksi mengakhiri sesi, bukan menghapus data, menonaktifkan akun atau mengganti Role/password. Tidak menambah navigasi/halaman baru.

**A. Alur konfirmasi:**

1. Tekan **Logout** → tampilkan konfirmasi keluar menggunakan komponen dialog resmi proyek. **Batal** menutup dialog tanpa mencabut sesi atau membuang form yang masih terbuka.
2. **Keluar** meminta server mencabut **sesi yang sedang digunakan**, bukan seluruh sesi sebuah akun atau seluruh pengguna. Setelah pencabutan terkonfirmasi, bersihkan data sesi dan Remember Login terkait di browser, tutup tampilan terlindungi lalu kembali ke halaman login.
3. User Kebun/Viewer tetap tidak memperoleh profil atau Pengaturan. Logout tidak melewati syarat login berikutnya, tidak mengaktifkan wilayah/akun nonaktif dan tidak menyediakan pemulihan password.

**B. Sesi yang sama berbeda dengan akun yang sama:**

- Dua tab yang memakai **pengenal sesi yang sama** kehilangan akses setelah sesi tersebut dicabut, meskipun tampilan salah satu tab belum dimuat ulang. Server menolak pemakaian sesi itu; respons lama tidak mengembalikan data terlindungi.
- Sesi berbeda pada perangkat/browser lain **tidak otomatis dicabut oleh Logout biasa**, walaupun Role/akses akunnya sama. Tidak menyediakan aksi Logout semua perangkat melalui persetujuan ini.
- Logout Admin tidak mencabut sesi User Kebun/Viewer; Logout CP1 tidak mencabut sesi CP2/Admin/Viewer. Jangan membersihkan seluruh penyimpanan sesi/cache autentikasi global.
- **Ganti/reset password berbeda:** keberhasilan perubahan password mencabut **seluruh sesi lama akses sasaran**, termasuk Remember Login, sesuai 12.2/12.5/10.4.7. Tidak mengubah aturan tersebut menjadi hanya satu sesi.

**C. Laporan/mutasi yang bersamaan dengan Logout:**

1. Penentu adalah urutan commit di server, bukan waktu klik atau diterimanya respons browser. Pencabutan sesi dan mutasi yang terkait memakai pemeriksaan/penguncian bersama; baca ulang sesi terbaru di dalam lock sebelum commit mutasi.
2. Mutasi yang commit sah terlebih dahulu tetap tersimpan. Logout sesudahnya tidak melakukan rollback, menghapus laporan/relasi/master atau mengganti hasil yang sudah berhasil.
3. Bila pencabutan sesi commit terlebih dahulu, permintaan mutasi yang belum commit dengan sesi tersebut ditolak, tanpa data parsial. Menutup tampilan atau membatalkan permintaan browser bukan bukti bahwa simpan belum terjadi.
4. Isian/perubahan yang belum tersimpan dibuang setelah keluar sesuai 7.4.2; hasil yang sudah tersimpan tetap. Respons terlambat dari sesi lama tidak menghidupkan akses, membuka kembali form atau mengubah halaman login menjadi halaman terlindungi.

**D. Koneksi terputus dan audit:**

- Jika pencabutan server belum dapat dipastikan, bersihkan tampilan/data sesi lokal serta Remember Login terkait dan beri penjelasan **“Keluar dari tampilan ini; pencabutan sesi di server belum dapat dikonfirmasi karena koneksi terputus.”** Jangan menyatakan seluruh proses Logout server pasti berhasil atau memakai Remember Login untuk masuk kembali otomatis.
- Pembersihan browser tidak dianggap bukti bahwa pengenal sesi sudah tidak berlaku di server. Penanganan verifikasi/retry pencabutan sesi yang sama saat koneksi tersedia harus dirancang pada tahap teknis, tanpa membuka akses data/aksi lain atau mencabut sesi berbeda. Sesi tetap dibatasi masa berlakunya; revisi ini tidak menjanjikan pencabutan seketika ketika server tidak dapat dihubungi.
- Catat Logout yang terkonfirmasi sesuai hasil server satu kali, tanpa menyimpan token. Percobaan yang hasilnya belum pasti tidak diberi log keberhasilan palsu; retry tidak menjadi keberhasilan Logout kedua atau menghapus audit sebelumnya.

**E. Batas sesi yang ditetapkan:** sesi biasa dan Remember Login mengikuti #138–#139/6.3. Masa habis/nonaktif/password berubah mengikuti pemeriksaan server dan tidak menunggu persetujuan dialog Logout manual. Batas waktu tidak mengubah cakupan Logout per sesi atau pencabutan seluruh sesi lama sasaran akibat ganti/reset password.

**Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Batal pada dialog Logout | Sesi/form tetap; tidak mencatat keberhasilan Logout. |
| Admin keluar saat User CP1 menginput | Hanya sesi Admin sasaran berakhir; CP1 tetap bekerja sesuai aksesnya. |
| Dua tab menggunakan sesi yang sama | Pencabutan berlaku untuk keduanya; permintaan/hasil terlambat tidak menghidupkan akses. |
| Perangkat lain menggunakan sesi berbeda untuk akses yang sama | Sesi berbeda tetap sampai Logout/pencabutan/kedaluwarsanya sendiri; perubahan password tetap mencabut seluruh sesi lama sasaran. |
| Simpan sah commit lebih dahulu | Data tersimpan tetap; Logout bukan pembatalan transaksi yang sudah berhasil. |
| Logout commit lebih dahulu | Tolak mutasi belum commit dari sesi lama, tanpa data parsial. |
| Respons Logout hilang atau server tidak dapat dihubungi | Bersihkan lokal dan nyatakan hasil server belum terkonfirmasi; tidak menjanjikan pencabutan seketika atau mencabut pihak lain. |

### 6.3 Parameter Sesi dan Remember Login

**Keputusan #138–#139.** Berlaku untuk **Admin, User Kebun dan Viewer**, tanpa role/akun atau navigasi baru. Login yang valid membuat sesi dengan waktu penerbitan, aktivitas terakhir dan keadaan pencabutan/revisi kredensial yang diverifikasi server.

**A. Dua mode sesi:**

| Mode saat login | Batas absolut sejak login berhasil | Batas tanpa aktivitas | Default |
|---|---|---|---|
| **Sesi biasa** | **8 jam** | **30 menit** | Remember Login tidak dicentang. |
| **Remember Login** | **7 hari** | **24 jam** | Hanya jika dipilih saat login. |

1. Sesi berakhir pada **batas yang lebih dahulu tercapai**: waktu login + batas absolut, atau aktivitas terakhir yang sah + batas tanpa aktivitas. Pada waktu yang tepat sama dengan batas, sesi sudah tidak berlaku. Aktivitas berikutnya tidak menggeser waktu login/batas absolut.
2. Contoh sesi biasa: login pukul 08.00, tanpa aktivitas berakhir pukul 08.30. Jika terus aktif, tetap berakhir paling lambat pukul 16.00. Remember Login tidak memberi tambahan tujuh hari di akhir sesi biasa; sejak login memakai batas mode yang dipilih, maksimal tujuh hari dan dapat berakhir lebih cepat karena 24 jam tidak aktif.
3. Remember Login **default tidak dicentang**. Admin dianjurkan memakai sesi biasa; rekomendasi ini bukan larangan memakai Remember Login atau kewenangan baru. Menutup tab/browser tidak dianggap sebagai pencabutan sesi server yang sudah terkonfirmasi. Jika pengenal sesi masih tersedia saat aplikasi dibuka lagi, server tetap memeriksa batas mode tersebut sebelum membuka halaman terlindungi.
4. Mode/batas diterapkan **per sesi**, bukan satu penghitung aktivitas untuk seluruh akun atau semua pengguna. Tab yang memakai sesi sama berbagi keadaan sesi tersebut; aktivitas CP1 tidak memperpanjang sesi CP2/Admin/Viewer, dan sesi berbeda dari akun yang sama tidak saling memperpanjang. Mengganti mode memerlukan login baru, bukan mengubah deadline sesi lama dari client.

**B. Aktivitas yang diperhitungkan:**

- Aktivitas nyata meliputi penggunaan menu/filter, tindakan muat data/simpan yang disengaja serta pengisian form aktif. Server memakai waktu penerimaan aktivitas yang sah, bukan timestamp yang bebas ditentukan client. Permintaan tanpa sesi/otorisasi sah tidak memperpanjang sesi.
- Saat User mengetik cukup lama tanpa mengirim form, client boleh mengirim **penanda aktivitas yang dibatasi frekuensinya**. Ini bukan autosave: tidak mengirim isi laporan/password, tidak menulis data bisnis dan tidak menjalankan panggilan server setiap ketikan. Penanda hanya dikirim karena aktivitas nyata dan diverifikasi sebelum batas sesi tercapai; interval teknis ditentukan/diuji agar tidak membebani Apps Script.
- Tab yang hanya terbuka, polling otomatis, pemuatan ulang otomatis di latar belakang atau penanda aktivitas tanpa interaksi nyata tidak mempertahankan sesi. Navigasi/filter yang disengaja berbeda dari polling latar belakang.
- Server memeriksa masa berlaku **sebelum** memperbarui aktivitas terakhir. Sesi habis/dicabut tidak boleh dihidupkan lagi oleh penanda aktivitas, permintaan terlambat, respons lama atau Remember Login. Gangguan koneksi tidak menghentikan hitungan waktu server.

**C. Penyimpanan, otorisasi dan berakhirnya sesi:**

1. Remember Login hanya menyimpan pengenal sesi yang dilindungi untuk dipakai kembali; **bukan password, hash/salt, isian form, atau hak akses yang dipercayai dari browser**. Role, Kode Kebun dan status akses tetap diverifikasi server. Tidak membuat token pembaruan yang diam-diam melampaui batas absolut.
2. Setiap endpoint terlindungi memeriksa sesi terbaru, waktu server, status akses dan revisi kredensial. Untuk mutasi, periksa kembali di dalam penguncian bersama **sebelum commit**; permintaan yang baru diproses setelah sesi berakhir tidak boleh commit hanya karena tombol ditekan lebih awal. Mutasi yang sudah commit sah sebelum batas tetap tersimpan, bukan dihapus akibat kedaluwarsa.
3. Saat sesi kedaluwarsa, tutup tampilan terlindungi, bersihkan penanda sesi/Remember Login terkait dan arahkan ke login dengan penjelasan sesi berakhir. **Isian belum tersimpan dibuang** sesuai batas perlindungan form yang disepakati; laporan/master yang sudah tersimpan tetap. Respons lama tidak membuka kembali tampilan sesi lama. Jika browser belum mengetahui kedaluwarsa, penolakan server tetap berlaku.
4. Logout biasa mencabut satu sesi menurut 6.2. Ganti/reset password mencabut seluruh sesi lama akses sasaran menurut 12.2/12.5/10.4.7; Nonaktif mengikuti 10.4.6. Mengaktifkan kembali akun atau membuka aplikasi tidak menghidupkan sesi yang telah dicabut. Login ulang yang sah diperlukan.
5. Metadata sesi/aktivitas merupakan data internal autentikasi; **bukan kolom bisnis ke-30 atau kolom ketiga RELASI_LAPORAN_ASET**. Rancangan penyimpanan, perlindungan token, konsistensi waktu/aktivitas serta pengujian kapasitas tetap pekerjaan implementasi, bukan bukti keamanan aplikasi sudah teruji.

**Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Sesi biasa login 08.00 tanpa aktivitas | Tidak berlaku mulai 08.30; penanda sesudahnya tidak memulihkan sesi. |
| Sesi biasa terus aktif sejak 08.00 | Tetap tidak berlaku mulai 16.00; aktivitas 15.59 tidak menggeser batas. |
| Remember Login tanpa aktivitas 24 jam | Berakhir walaupun tujuh hari belum tercapai. |
| Remember Login terus aktif hingga hari ketujuh | Tetap berakhir pada batas tujuh hari sejak login, tanpa perpanjangan otomatis. |
| Mengetik lama pada form aktif | Penanda aktivitas dibatasi frekuensinya; bukan autosave atau panggilan setiap ketikan. |
| Tab dibiarkan terbuka/polling latar belakang | Tidak dianggap aktivitas yang mempertahankan sesi. |
| Sesi habis saat mutasi belum commit | Periksa ulang di server dan tolak mutasi belum sah; commit terdahulu tetap, tidak ada data parsial. |
| Password berubah atau Logout, lalu aplikasi dibuka dengan pengenal lama | Tolak sesi lama sesuai cakupan pencabutan, bukan login otomatis. |
| Sesi berbeda/akses lain masih aktif | Tidak dipanjangkan/dicabut oleh aktivitas atau kedaluwarsa sesi sasaran. |

---

### 6.4 Keadaan Filter Saat Berpindah Halaman — Keputusan #144

Berlaku untuk halaman yang memang mempunyai filter sesuai hak role, tanpa menambah kontrol atau memperluas akses. **Pilihan filter diingat per halaman selama sesi aktif**, bukan satu Global Filter yang memaksa semua halaman memakai pilihan/periode yang sama.

1. **Pembukaan pertama** tanpa konteks tautan memakai default masing-masing halaman: Executive hari ini; Monitoring Alat/BBM bulan berjalan dengan Tanggal kosong; Rekap Kebun mengikuti 7.10; Log mengikuti 11.1. Default halaman lain tetap mengikuti bagiannya, bukan disalin dari Executive.
2. **Kembali melalui navigasi** ke halaman yang sudah dibuka memakai pilihan filter terakhir halaman tersebut. Contoh Dashboard Monitoring CP1/Juni → Rekap BBM → kembali ke Dashboard Monitoring: pilihan CP1/Juni tetap. Filter Rekap BBM tidak otomatis diganti menjadi CP1/Juni.
3. **Lihat Data** dari Dashboard adalah konteks eksplisit yang mendahului filter Data Monitoring tersimpan: bawa filter asal, Status Selesai dan Kondisi bila relevan, dengan Status Operasional Semua sesuai 7.6.3. Konteks tersebut menjadi pilihan filter terakhir Data Monitoring. Ini tidak mengubah status laporan.
4. Saat halaman dibuka kembali, muat sumber terbaru dengan filter tersebut, kembali ke halaman pertama pada daftar berpaginasi dan gunakan waktu pemuatan sukses yang baru. Yang diingat adalah pilihan filter, bukan baris/pagination/hasil ekspor lama atau dialog Edit. Perpindahan halaman pagination dalam daftar yang tetap terbuka masih memakai hasil konsisten menurut #79/7.6.7; bukan selalu membaca versi baru.
5. **Muat Ulang** mempertahankan filter. Perubahan filter mengikuti validasi/cascade yang sudah ada dan kembali ke halaman pertama. Filter yang tidak lagi sah diselaraskan atau ditolak dengan penjelasan, bukan dipakai dari penyimpanan browser tanpa pemeriksaan server.
6. Pilihan filter boleh disimpan sebagai preferensi sementara halaman pada konteks browser/sesi tersebut, tanpa isi laporan/password atau data hasil nasional. **Refresh pada sesi yang masih sah mempertahankan pilihan filter terakhir**, tetapi memuat ulang sumber dan tidak memulihkan isian form. Tidak mensyaratkan sinkronisasi pilihan antar-tab/perangkat.
7. Logout, sesi berakhir/dicabut atau login baru membersihkan/mengabaikan preferensi sesi lama; pembukaan pertama kembali memakai default. Remember Login tidak menghidupkan preferensi sebagai pengganti sesi sah atau memperluas akses.
8. **Filter bukan isian laporan.** Form Input/Edit tetap dibuang saat ditinggalkan, refresh, ditutup atau sesi berakhir menurut 7.4.2. Tanggal Input Harian adalah isian form, bukan preferensi filter yang dipulihkan. Keadaan awal Input mengikuti 7.4.7; setelah simpan berhasil mengikuti 7.4.6.

**Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Buka Executive pertama kali pada sesi baru | Default hari ini dan wilayah Semua, bukan filter sesi lama. |
| Dashboard CP1/Juni → menu lain → kembali | Filter Dashboard CP1/Juni tetap; hasil dimuat terbaru dan daftar kembali ke halaman pertama bila berlaku. |
| Data Monitoring sebelumnya Semua/Progres lalu dibuka lewat Lihat Data | Konteks Dashboard dan Status Selesai mendahului preferensi sebelumnya; tanpa hak ubah laporan. |
| Form User terisi lalu pindah Monitoring dan kembali ke Input | Isian laporan lama dibuang; Input memakai Kebun sesi, tanggal hari ini dan isian alat kosong. |
| Input susulan disimpan berhasil | Tetap di Input, tanggal susulan dipertahankan sesuai 7.4.6; bukan diganti hari ini karena aturan pembukaan ulang. |
| Refresh halaman dengan filter pada sesi sah | Pilihan filter tetap, sumber dimuat ulang; tidak memulihkan form Input/Edit atau mempercayai filter browser sebagai otorisasi. |
| Logout/sesi habis lalu login lagi | Preferensi sesi lama tidak dipakai dan tidak mengembalikan akses atau form. |

---

## 7. Modul 1 — Monitoring Alat Berat

### 7.1 Tujuan
Membangun sistem monitoring/verifikasi kondisi aktual alat berat & kendaraan di lapangan, mencakup kondisi fisik alat, penggunaan BBM, dan status operasional.

### 7.2 Prinsip Data: Catatan Operasional Harian

**Satu input baru = satu catatan laporan pada TANGGAL operasional yang dipilih**, dengan Record ID internal unik. Laporan tanggal berikutnya dibuat sebagai **entri baru**; laporan hari sebelumnya tetap tersimpan. Model ini menggantikan aturan lama snapshot satu laporan per alat per bulan.

**Kewajiban harian:** seluruh aset yang dimiliki Kebun wajib dibuatkan laporan setiap hari, termasuk aset berstatus STANDBY dan TIDAK OPERASI. Status tidak bekerja bukan alasan melewatkan laporan. Nilai meter 0 tetap sah sesuai validasi numerik; tidak ada kewajiban mengisi nilai positif hanya agar laporan diterima. User memeriksa isi dan jumlah laporan terhadap aset sebenarnya secara manual, tanpa pengecekan kelengkapan otomatis oleh sistem.

Satu Kebun dapat melaporkan banyak aset dari **seluruh Rincian Alat terdaftar**, termasuk tambahan Admin menurut 10.5, dalam lima Jenis resmi pada tanggal/bulan yang sama. **Di master**, setiap aset pada Kebun + Rincian yang sama memiliki Type pembeda yang diisi Admin. **Di laporan**, Type yang dipilih boleh berulang karena aset itu dilaporkan setiap hari. Tahun Perolehan/nomor opsional boleh sama atau kosong sesuai validasi; tidak digunakan untuk menggabungkan laporan. Setiap laporan menyimpan meter, estimasi BBM, kondisi, operator, dan kegiatan sendiri, dengan Record ID berbeda. Ketentuan ini berlaku untuk GENSET dan seluruh Rincian, bukan hanya satu kategori alat.

**Contoh harian #87:** Admin sudah menyimpan aset `Kebun CP1 → GENSET → Type GNS-012` pada Master Alat di spreadsheet, dengan tanggal berlaku yang mencakup 1–2 Juni 2026. Senin **1 Juni**, User memilih GENSET lalu GNS-012 dari dropdown dan menyimpan laporan pertama. Selasa **2 Juni**, User kembali memilih GENSET/GNS-012 dan membuat laporan baru, bukan Edit laporan Senin. **Tetap satu aset master, tetapi dua laporan dengan Record ID berbeda**; laporan Senin tidak tertimpa. Pola yang sama berlanjut setiap hari selama aset berlaku. `GNS-012` adalah contoh Type yang ditentukan Admin, bukan format Kode Unit otomatis yang diwajibkan sistem.

**Urutan input bebas:** user boleh memasukkan GENSET, lalu MESIN LAS, lalu GENSET lagi, atau urutan lainnya. Banyak input pada tanggal yang sama dengan seluruh atribut sama tetap diterima; Type Unit yang sama tidak memblokir input. Angka jumlah alat dalam contoh bukan batas jumlah entri. Pengelompokan menurut urutan Jenis/Rincian master hanya diterapkan saat membaca Rekap, tanpa mengubah urutan input/penyimpanan; daftar tidak dibatasi GENSET sampai AMBULANCE setelah Rincian baru ditambahkan.

**Input susulan diperbolehkan:** pada tanggal 2, user dapat membuat laporan baru dengan TANGGAL = tanggal 1 untuk melengkapi laporan hari tersebut. Sistem tidak memaksa tanggal operasional sama dengan tanggal submit, tetapi **tanggal masa depan ditolak** menurut hari berjalan Asia/Jakarta. TIMESTAMP INPUT tetap waktu penyimpanan sebenarnya, bukan tanggal yang dimundurkan. Rekap dan filter operasional mengikuti TANGGAL; kartu jumlah submit mengikuti TIMESTAMP INPUT.

**Edit berbeda dari pelaporan hari berikutnya:** Edit memperbarui laporan yang dipilih pada Record ID yang sama, tanpa menambah baris. Untuk mencatat kegiatan hari berikutnya, gunakan Input Monitoring dan buat entri baru agar riwayat hari sebelumnya tidak tergantikan.

**Batas identifikasi (revisi #80–#83):** Record ID membedakan laporan, sedangkan ID Master Alat membedakan aset terdaftar. Type Unit dipilih dari master sesuai 10.2, bukan disimpulkan dari kesamaan teks/nomor opsional. Jumlah laporan tetap bukan jumlah aset. Kehadiran master tidak otomatis mengaktifkan larangan laporan ganda per aset/tanggal, pemeriksaan kelengkapan, atau penentuan kondisi terakhir aset; aturan tersebut belum ditambahkan.

**Rekap periode** membaca catatan harian yang tanggal operasionalnya termasuk periode terpilih. Estimasi BBM dijumlahkan dari Selesai dalam periode aktif. Jumlah aset Executive/Dashboard Monitoring dihitung terpisah dari master pada posisi hari ini menurut #82–#83, bukan snapshot laporan bulan terakhir.

### 7.3 Struktur Data — Tabel `DATA_MONITORING_ALAT_BERAT` (29 kolom)

| # | Kolom | Sumber di Form | Tipe | Wajib |
|---|---|---|---|:---:|
| 1 | RECORD ID | Otomatis (UUID sistem) | Teks | — (read-only) |
| 2 | NO | Otomatis (nomor tampilan) | Angka urut | — |
| 3 | TANGGAL | Input tanggal | Tanggal | ✅ |
| 4 | NAMA KEBUN | Otomatis dari master Kebun terbaru di server berdasarkan Kode Kebun sesi saat menyimpan laporan baru (#123); label historis tersimpan tetap, bukan pilihan input Admin | Teks | ✅ |
| 5 | RINCIAN | Dipilih user dari Master Rincian Alat (lihat 7.5) | Teks | ✅ |
| 6 | JENIS ALAT | **Otomatis** dari Rincian (lihat 7.5) | Teks | — (read-only) |
| 7 | TYPE UNIT | Label Type Unit dari pilihan Master Alat Kebun sesuai Kebun sesi, Rincian, dan tanggal operasional; bukan teks bebas | Teks | ✅ |
| 8 | TAHUN PEROLEHAN | Input angka langsung oleh user; boleh kosong jika tidak diketahui | Angka | Opsional |
| 9 | NO. MESIN | Input teks langsung oleh user | Teks | Opsional |
| 10 | NO. RANGKA | Input teks langsung oleh user | Teks | Opsional |
| 11 | KONDISI | Dropdown (Master Data) — **tepat 4 nilai**: Baik / Rusak Ringan / Rusak Sedang / Rusak Berat | Teks | ✅ |
| 12 | NILAI METER (KM/HM/JAM) | **Satu input angka tunggal**, format koma desimal (mis. 5,00); angka 0,00 sah | Angka | ✅ |
| 13 | LITER | **Otomatis** = NILAI METER × FAKTOR KONSUMSI BBM; label tampilan **Estimasi Kebutuhan BBM**, hasil dalam Liter | Angka | — (read-only) |
| 14 | FAKTOR KONSUMSI BBM | Input angka langsung oleh user, format koma desimal (mis. 2,00), dalam L/KM, L/HM, atau L/JAM; 0,00 sah | Angka | ✅ |
| 15 | SATUAN | Dropdown satuan meter (Master Data): KM / HM / JAM, dipilih user | Teks | ✅ |
| 16 | OPERASI/TIDAK OPERASI | Dropdown Status Operasional (Master Data): **OPERASI / TIDAK OPERASI / STANDBY** | Teks | ✅ |
| 17 | OPERATOR INTI | Input teks; tidak bergantung pada isian Pembantu Operator | Teks | Opsional |
| 18 | PEMBANTU OPERATOR | Input teks; boleh diisi meskipun Operator Inti kosong | Teks | Opsional |
| 19 | SIO/SIM | Input teks bebas langsung oleh user | Teks | Opsional |
| 20 | URAIAN PEKERJAAN | Input teks bebas langsung oleh user | Teks | Opsional |
| 21 | KETERANGAN RUSAK | Input teks | Teks | **Wajib jika KONDISI = Rusak Ringan/Rusak Sedang/Rusak Berat; opsional jika Baik** |
| 22 | URAIAN KEGIATAN UNIT | Input textarea; boleh kosong, termasuk alat rusak/tidak berkegiatan | Teks panjang | Opsional |
| 23 | KODE KEBUN | Otomatis dari sesi User Kebun | Teks | — (read-only) |
| 24 | KODE REGIONAL | Otomatis dari Kebun saat disimpan | Teks | — (read-only) |
| 25 | **KODE CRO** *(baru v2.6)* | Otomatis dari Regional saat disimpan (lihat 10.1) | Teks | — (read-only) |
| 26 | STATUS PENGINPUT ALAT BERAT | Dropdown: **Selesai** / **Progres** | Teks | ✅ |
| 27 | AKTOR INPUT | Otomatis: `User Kebun – [Kode Kebun]`; metadata historis yang sudah ada dipertahankan | Teks | — (read-only) |
| 28 | TIMESTAMP INPUT | Otomatis (waktu submit) | Tanggal+jam | — (read-only) |
| 29 | TIMESTAMP UPDATE | Otomatis setiap perubahan | Tanggal+jam | — (read-only) |

> **Penegasan v2.7 (keputusan #27, #28 & #33–#37, diperbarui #80–#85).** Tabel **29 kolom bisnis laporan** di atas menggantikan skema lama setelah penghapusan KODE UNIT dan FISIK; FAKTOR KONSUMSI BBM menggantikan RASIO KONSUMSI. Skema kolom laporan tetap **lengkap dan tertutup**; entitas Master Alat dan referensi teknis baru dijelaskan terpisah di bawah/10.2. Implementasi tidak boleh menambah `METER AWAL`, `METER AKHIR`, selisih meter, KONDISI di luar empat nilai resmi, RFU, atau "Kondisi Prima". Mockup mengikuti Lampiran A.

**Aturan pengisian identitas dan kolom terkunci:** User memilih Rincian lalu **Type Unit wajib dari dropdown Master Alat Kebun**. Admin mendaftarkan aset, bukan menginput laporan operasional. Tahun Perolehan, No. Mesin, dan No. Rangka tetap diisi User secara opsional. Edit memakai pilihan/validasi master yang sama; Admin tetap tidak boleh mengedit/menghapus laporan User. Tidak ada pilihan/generator Kode Unit atau kalibrasi master. Jenis dan LITER tetap otomatis; Kode Kebun berasal dari sesi dan Regional/CRO mengikuti relasi yang diverifikasi server. **Nama Kebun untuk laporan baru dibaca dari master terbaru di server berdasarkan kode sesi**, bukan label sesi lama (#123). Laporan menyimpan label nama/Type sebagai histori, bukan menggantinya otomatis setiap master berubah; rincian 10.4.8 B.

**Lokasi relasi ditetapkan (#89):** referensi aset disimpan permanen di **RELASI_LAPORAN_ASET**, terpisah dari DATA_MONITORING_ALAT_BERAT tetapi dalam file spreadsheet yang sama. Pasangan RECORD_ID → ID_MASTER_ALAT menghubungkan laporan dengan MASTER_ALAT_KEBUN. Skema laporan tetap **29 kolom**, tanpa kolom ID aset ke-30 atau isian baru User. Teks Type/nomor baris spreadsheet bukan foreign key. Struktur, perilaku mutasi, dan konsistensi mengikuti 7.3.1; database baru tanpa impor/pemetaan data lama ditetapkan #152/10.2.5. Histori yang kelak terbentuk pada database baru tetap dilindungi.

**Hubungan satu aset–banyak laporan:** CP1/GENSET/GNS-012 didaftarkan Admin sekali dengan ID master tetap. Laporan 1 Juni dan 2 Juni punya Record ID berbeda, tetapi masing-masing mendapat satu baris penghubung ke ID master yang sama. User cukup memilih Type dropdown; server memeriksa ID/Kebun/Rincian/tanggal dan menyimpan label Type pada laporan. Banyak laporan tidak menambah master, Edit satu laporan tidak mengubah laporan lain, dan Type sama di Kebun lain tidak menggabungkan aset. ID tetap internal, bukan Kode Unit atau isian tambahan.

#### 7.3.1 Penyimpanan Relasi Laporan–Aset — Sheet Penghubung Final (#89)

**A. Pembagian penyimpanan dalam satu file spreadsheet:**

| Sheet | Fungsi dan batas |
|---|---|
| **MASTER_ALAT_KEBUN** | Aset yang didaftarkan Admin, dengan ID_MASTER_ALAT internal unik/tetap, Kebun, Rincian, Type, Berlaku Mulai, Tanggal Penghapusan, serta metadata master sesuai 10.2. Bukan laporan harian. |
| **DATA_MONITORING_ALAT_BERAT** | Tepat 29 kolom pada 7.3, termasuk RECORD ID laporan dan label TYPE UNIT saat disimpan. Tidak ditambah kolom ID master, tidak diisi ID yang disisipkan ke teks Type/uraian. |
| **RELASI_LAPORAN_ASET** | Sheet teknis penghubung dengan dua kolom pada bagian B. Tidak menyalin Tanggal/Kondisi/meter/Liter atau seluruh isi laporan. Bukan menu, form, atau laporan ekspor baru. |
| **META_LAPORAN** | Metadata versi per Record ID laporan yang masih tersimpan, terpisah dari 29 kolom laporan dan penghubung dua kolom; acuan versi saat Edit/Hapus. Rincian 13.3.1/#159. |
| **HASIL_KIRIMAN** | Bukti/pemetaan hasil operasi untuk memeriksa retry aksi yang sama; terikat aktor/cakupan, sasaran dan identitas isi yang relevan, tanpa payload rahasia atau salinan laporan untuk pemulihan. Rincian 13.3.1/#159. |

**B. Skema RELASI_LAPORAN_ASET — tepat dua kolom:**

| Urutan | Kolom | Tipe dan aturan |
|---|---|---|
| 1 | **RECORD_ID** | Teks, wajib, unik. Nilainya sama persis dengan kolom **RECORD ID** pada DATA_MONITORING_ALAT_BERAT; satu baris penghubung untuk satu laporan. |
| 2 | **ID_MASTER_ALAT** | Teks, wajib; mengacu ID_MASTER_ALAT yang ada pada MASTER_ALAT_KEBUN. Boleh berulang karena satu aset memiliki banyak laporan harian. |

- Setiap laporan baru, baik Progres maupun Selesai, wajib punya tepat satu pasangan aset yang sah. Satu aset boleh memiliki nol/banyak laporan; tidak otomatis membuat laporan atau pemeriksaan kelengkapan harian.
- Record ID laporan dan ID master dibuat sistem, tidak diketik/dihafal User. Jangan memakai nomor baris, urutan dropdown, nama Type saja, tanggal, atau kombinasi Type + tanggal sebagai ID laporan/penghubung. Keunikan dan referensi ditegakkan kode server, bukan diasumsikan menjadi constraint otomatis Google Sheets.
- Contoh konseptual: aset GNS-012 memiliki ID master M1; tiga laporan harian L1/L2/L3 menghasilkan pasangan L1 → M1, L2 → M1, L3 → M1. M1/L1 adalah singkatan ilustratif, bukan format kode baru. Jumlah aset tetap satu; tidak ada keunikan baru per aset + tanggal yang melarang keputusan input identik sebelumnya.

**C. Perilaku setiap aksi:**

| Aksi | Perlakuan laporan, relasi, dan master |
|---|---|
| **Input laporan baru** | Server memvalidasi sesi User, Kebun/Rincian/rentang berlaku aset, field, dan kiriman. Buat Record ID baru; simpan 29 kolom laporan beserta satu pasangan Record ID → ID master dalam satu operasi konsisten. Master tidak bertambah. |
| **Edit laporan** | Cari berdasarkan Record ID dan periksa versi. Pertahankan Record ID/TIMESTAMP INPUT. Jika aset pilihan tetap, pasangan tetap; jika User memilih aset sah lain, perbarui ID_MASTER_ALAT pada pasangan yang sama bersamaan dengan laporan. Tidak menambah baris pasangan atau mengubah laporan lain. |
| **Hapus Permanen laporan oleh User** | Hapus laporan dan baris penghubung dengan RECORD_ID yang sama secara bersama, setelah pemeriksaan hak Kebun/konfirmasi dan kesamaan versi laporan yang dikonfirmasi (#92/7.9). Versi berubah → tolak dan minta konfirmasi baru atas data terbaru. Aset master tidak dihapus atau dikurangi. Tidak menghapus baris lain berdasarkan posisi sheet atau kemiripan Type. |
| **Hapus master oleh Admin pada tanggal berlaku** | Simpan Tanggal Penghapusan pada master menurut 10.2.7. Ubah/Batalkan Jadwal sebelum berlaku mengikuti #93/10.2.8 pada ID master yang sama. Pertahankan ID/data acuan aset, seluruh laporan terdahulu, dan pasangan historisnya. Tidak melakukan cascade delete laporan/relasi atau pemulihan aset yang sudah keluar. |
| **Retry aksi yang sama** | Ikuti penanda kiriman dan hasil persisten 7.4.4. Tidak membuat laporan/pasangan kedua, mengulang Edit usang, atau menghidupkan kembali laporan/pasangan yang sudah dihapus. RECORD_ID unik pada penghubung bukan pengganti mekanisme retry. |

**D. Konsistensi penyimpanan dan keamanan:**

1. Semua baca/tulis memeriksa sesi/peran/cakupan di server. User memilih aset hanya dalam Kebun sesinya, Rincian, dan tanggal operasional yang sah; jangan mempercayai ID master/Type/Kebun dari client tanpa pemeriksaan. Admin/Viewer tidak memperoleh jalur menambah/mengedit/menghapus laporan lewat sheet penghubung. Penghubung hanya diubah otomatis oleh proses laporan yang berwenang, bukan CRUD master manual.
2. Pada jalur tulis, baca ulang kondisi/versi/relasi yang menentukan keputusan di dalam penguncian bersama **LockService**, dipakai konsisten oleh seluruh jalur mutasi terkait. **Termasuk kelayakan sesi/akses terbaru setelah kemungkinan Nonaktif wilayah/akun:** pemeriksaan sebelum menunggu lock saja tidak cukup. Mutasi akses terkait memakai penguncian bersama yang sama; hasil mengikuti urutan commit server pada #124/10.4.8 C. Lock mencegah benturan proses aplikasi, **bukan transaksi database atau pengganti atomic write**. Akses langsung ke spreadsheet database tetap dibatasi; menyembunyikan tab bukan kontrol keamanan.
3. Mutasi laporan dan penghubung wajib menjadi **satu permintaan `spreadsheets.batchUpdate` Google Sheets API**, dengan subrequest sel/baris yang sesuai dalam file spreadsheet yang sama, sehingga keduanya diterapkan bersama atau tidak diterapkan. Dua pemanggilan append/update/delete terpisah yang hanya dibungkus lock tidak memenuhi persyaratan ini. Google mendokumentasikan penerapan bersama subrequest pada [Batch requests](https://developers.google.com/workspace/sheets/api/guides/batch); cakupan lock dijelaskan pada [Class Lock](https://developers.google.com/apps-script/reference/lock/lock). **Penetapan #159:** mutasi laporan/penghubung beserta perubahan META_LAPORAN, bukti keberhasilan pada HASIL_KIRIMAN dan audit keberhasilan terkait menjadi subrequest dalam batch yang sama. Pada Hapus, metadata aktif laporan ikut dihapus tetapi bukti hasil/audit dipertahankan. Tidak memecah penulisan keberhasilan tersebut ke pemanggilan sesudah commit atau menambah kolom ketiga penghubung; rincian 13.3.1.
4. Jangan melaporkan sukses sebelum hasil mutasi terkait dapat dipastikan. Timeout/respons hilang tidak membuktikan belum tersimpan; verifikasi hasil aksi yang sama sebelum retry. Jika satu bagian batch tidak valid, jangan meninggalkan atau mengklaim laporan/relasi parsial berhasil. Isian form tetap mengikuti 7.4.2; kegagalan pemuatan tampilan sesudah commit bukan alasan menginput ulang laporan.
5. Sertakan audit keberhasilan aksi dalam batch commit yang sama sesuai #159/Bagian 11; invalidasi cache laporan/relasi terkait setelah commit terverifikasi. Saat membuka Edit, ambil laporan/pasangan yang sah dan pastikan konsistensi sebelum menyimpan perubahan baru. Relasi hilang/ganda/tidak cocok bukan alasan menebak aset dari teks Type atau membuat referensi baru diam-diam; laporkan masalah integritas untuk penanganan, tanpa menghilangkan laporan historis dari pembacaan. Data lama hanya referensi, bukan sumber pemetaan/migrasi (#152/10.2.5).
6. Baca laporan/pasangan/master secara berkelompok dan lakukan pencarian berdasarkan ID di server; jangan melakukan panggilan spreadsheet per sel/laporan atau mengirim seluruh penghubung nasional ke browser User. Batas kapasitas/latensi diuji sesuai 13, tanpa janji volume tidak terbatas.

**E. Tampilan dan perhitungan tetap:**

- Form User tetap memilih Type, tanpa ID master/Record ID tambahan yang perlu diisi. Daftar/Rekap menampilkan label Type dari laporan tersimpan, tidak mengganti histori dari label master secara otomatis.
- Jumlah aset berasal dari master yang berlaku hari ini, **bukan COUNT baris penghubung**. Jumlah laporan/BBM/Kondisi berasal dari laporan menurut status/filter yang sudah ditetapkan. Relasi tidak mengaktifkan kondisi aset terakhir, RFU, kelengkapan otomatis, atau larangan laporan bertanggal sama.
- Data Monitoring/Rekap/ekspor tidak membuang laporan terdahulu hanya karena master sudah keluar hari ini. Skema tetap 29 kolom; Rekap Admin/Viewer kini 23 kolom menurut #101, sedangkan Rekap User, filter, hak keluaran, dan waktu hasil tetap. Sheet penghubung tidak menjadi tab laporan yang diunduh atau menu Master baru.

**F. Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| GNS-012 dilaporkan tanggal 1 dan 2 Juni | Satu aset master, dua Record ID laporan, dua baris penghubung ke ID master yang sama. |
| Type sama pada CP1 dan CP2 | Referensi master berbeda; User masing-masing tidak dapat memilih ID aset Kebun lain. |
| Laporan Progres kemudian diedit menjadi Selesai tanpa mengganti aset | Record ID/pasangan tetap satu; status/kontribusi berubah sesuai aturan laporan. |
| Edit mengganti pilihan Type ke aset lain yang sah | Record ID tetap; pasangan yang sama diperbarui, bukan ditambah menjadi dua. |
| Hapus satu laporan harian | Laporan/pasangannya hilang bersama; master dan laporan hari lain tetap. |
| Konfirmasi Hapus laporan terbuka, lalu laporan yang sama diedit di tab lain | Aksi Hapus dari versi lama ditolak; laporan/relasi tetap. Muat ulang dan konfirmasi lagi sebelum Hapus baru. |
| Hapus master berlaku tanggal 10, laporan tanggal 8 sudah ada | Mulai 10 master keluar stok aktif; laporan/pasangan tanggal 8 tetap ada dan laporan Selesai tetap terhitung sesuai filter. |
| Salah satu subrequest mutasi laporan/relasi tidak valid | Seluruh batch tidak diterapkan; tidak ada laporan tanpa pasangan atau pasangan tanpa laporan yang diklaim berhasil. |
| Batch berhasil tetapi respons hilang, lalu retry | Kepastian hasil dikembalikan untuk aksi yang sama; laporan/pasangan tidak ganda dan tidak hidup kembali setelah Hapus. |
| Relasi hilang/ganda atau referensi tidak cocok ditemukan | Masalah integritas dilaporkan; jangan menebak dari Type/nomor baris atau menyembunyikan histori. Database baru tetap wajib menjaga integritas; data lama tidak dimigrasikan. |

### 7.4 Validasi Form
- Field bertanda ✅ wajib diisi.
- TANGGAL merupakan tanggal operasional yang valid, boleh hari ini atau lebih awal dari hari submit untuk melengkapi hari yang terlewat. **Tanggal masa depan ditolak pada Input/Edit untuk Progres maupun Selesai**, dengan hari berjalan dihitung di server dalam zona waktu Asia/Jakarta. Validasi tanggal tidak hanya mengandalkan jam atau batas kalender browser. Pesan: **"Tanggal operasional tidak boleh melebihi hari ini."** TIMESTAMP INPUT selalu waktu simpan sebenarnya. Contoh tanggal operasional 25 Oktober yang dikirim 26 Oktober: filter/baris laporan serta keluaran Admin/Viewer memakai 25 Oktober; waktu submit/log tetap 26 Oktober. Kartu Submit User menghitung waktu input, bukan tanggal operasional (#148). Hak User tetap tanpa Export/Print. Setiap input baru menghasilkan Record ID baru; kesamaan tanggal dan atribut tidak menjadi alasan penolakan. Input tidak wajib berurutan menurut Rincian.
- NILAI METER, FAKTOR KONSUMSI BBM, dan SATUAN **wajib pada Tambah/Edit untuk Progres maupun Selesai**, termasuk OPERASI, STANDBY, dan TIDAK OPERASI. Nilai Meter/Faktor harus berupa angka terbatas ≥ 0; negatif, bukan angka, tak hingga, atau kosong ditolak.
- Angka **0,00** adalah nilai valid dan **berbeda dari kosong**. User dapat melaporkan alat rusak/tidak digunakan dengan Nilai Meter 0,00. Sistem tidak mengganti isian kosong menjadi 0 secara diam-diam dan tidak memaksa angka positif. Penegasan #155: jika tidak ada pemakaian, User mengisi Nilai Meter 0,00; Faktor dan Satuan tetap diisi/dipilih sesuai keadaan dan aturan wajib. Liter otomatis menjadi 0,00, bukan diketik langsung oleh User.
- LITER dihitung ulang di server sebagai NILAI METER × FAKTOR KONSUMSI BBM pada setiap Tambah/Edit; nilai LITER kiriman client tidak dijadikan sumber perhitungan. Jika operand valid dan salah satunya 0, LITER = 0,00. Jika meter/faktor/satuan belum lengkap pada form, hasil belum ditampilkan sebagai angka final dan penyimpanan ditolak. Rumus ini tidak memakai pembagian. Hasil perkalian dan hasil pembulatan juga wajib berupa angka terbatas ≥ 0 yang dapat disimpan, bukan hanya kedua operandnya (7.4.8).
- Format Nilai Meter/Faktor/LITER mengikuti aturan desimal Indonesia pada Bagian 7.4.1. Validasi dan normalisasi berlaku di client serta server; server tetap sumber validasi akhir.
- RINCIAN dipilih dari daftar resmi. **TYPE UNIT wajib dipilih dari master** pada Input/Edit, untuk Progres maupun Selesai. Server memeriksa Kebun sesi/Rincian dan **Berlaku Mulai ≤ TANGGAL operasional**, serta **TANGGAL operasional < Tanggal Penghapusan** jika tanggal penghapusan sudah ditetapkan. Gunakan tanggal operasional, bukan hari submit, untuk pilihan historis. Mengubah tanggal/Rincian memuat ulang pilihan dan mengosongkan pilihan yang tidak sah tanpa menghapus isian lain. TAHUN PEROLEHAN tetap opsional; bila diisi harus tahun positif empat digit, bilangan bulat dan tidak melebihi tahun tanggal operasional sesuai 7.4.8. Kosong tidak diisi otomatis.
- **OPERATOR INTI dan PEMBANTU OPERATOR opsional secara independen** pada Input/Edit, untuk Progres maupun Selesai dan seluruh status operasional. Boleh hanya Operator Inti, hanya Pembantu Operator, keduanya, atau keduanya kosong. Tidak ada syarat minimal salah satu nama wajib, termasuk saat OPERASI; alat rusak/tidak dioperasikan juga boleh tanpa nama operator.
- NO. MESIN dan NO. RANGKA opsional; kekosongan maupun kesamaan atribut identitas antar-entri tidak menyebabkan penolakan, penggabungan, atau penimpaan entri.
- SIO/SIM dan URAIAN PEKERJAAN berupa teks bebas dan opsional pada input maupun edit. Keduanya boleh disimpan kosong, termasuk saat status Selesai; tidak ada kewajiban memilih nilai dari daftar atau validasi ke Master Dropdown. Isian teks mengikuti validasi dan pengamanan teks umum aplikasi.
- **URAIAN KEGIATAN UNIT opsional** pada Input/Edit, untuk Progres maupun Selesai, seluruh Kondisi dan Status Operasional. Kosong sah, termasuk saat alat rusak atau tidak berkegiatan. Tidak memaksa kalimat pengganti, mengisi otomatis dari field lain, atau menghapus teks yang sudah diisi hanya karena Kondisi berubah. Ini berbeda dari KETERANGAN RUSAK yang tetap wajib jika Kondisi ≠ Baik.
- Tidak ada validasi Kode Unit atau Master Kalibrasi; **keanggotaan Master Alat Kebun wajib diverifikasi server** sesuai #81. Record ID baru untuk setiap laporan baru; Edit memakai Record ID yang sama. Jika pilihan master kosong, tampilkan pesan agar User menghubungi Admin untuk pendataan, bukan memberi pilihan Type bebas/menulis master dari form User.
- Beberapa **laporan** dengan Rincian/Type/tahun/nomor sama tetap entri terpisah sesuai Record ID; khususnya aset yang sama wajib dilaporkan lagi setiap hari dengan Type dropdown yang sama. Jangan menganggap dua aset master dalam Kebun + Rincian yang sama boleh memakai Type tanpa pembeda (#85). Penegasan harian #87 tidak mengubah keputusan sebelumnya yang juga mengizinkan laporan bertanggal sama; kesamaan atribut bukan kunci deduplikasi otomatis.
- Satuan FAKTOR KONSUMSI BBM harus mengikuti SATUAN: KM → L/KM, HM → L/HM, JAM → L/JAM. Hasil estimasi LITER selalu dalam Liter. Field FISIK tidak tersedia pada input maupun edit.
- **KONDISI** hanya menerima 4 nilai resmi: `Baik`, `Rusak Ringan`, `Rusak Sedang`, `Rusak Berat`. Nilai di luar daftar ini ditolak server-side.
- **Status Operasional wajib dipilih** pada Input/Edit untuk Progres maupun Selesai. Kolom `OPERASI/TIDAK OPERASI` hanya menerima `OPERASI`, `TIDAK OPERASI`, atau `STANDBY`. Kosong dan nilai di luar daftar ditolak server-side; jangan mengganti kosong menjadi OPERASI secara otomatis. STANDBY tidak mengubah aturan KONDISI, Keterangan Rusak, atau Status Penginput.
- **KETERANGAN RUSAK**: wajib hanya jika KONDISI ∈ {Rusak Ringan, Rusak Sedang, Rusak Berat}; boleh kosong jika KONDISI = Baik.
- RINCIAN hanya nilai terdaftar di Master Rincian Alat (7.5).

#### 7.4.1 Format Angka Indonesia

- Nilai Meter, Faktor Konsumsi, dan Estimasi Kebutuhan BBM ditampilkan dengan **koma dan dua angka desimal**, misalnya **0,00**, **1,00**, **5,00**, **2,50**, dan **10,00**. Berlaku pada Input, Edit, Data Monitoring, Rekap, dashboard, dan laporan.
- User dapat mengetik bilangan bulat atau satu/dua angka desimal, misalnya `5`, `5,0`, atau `5,00`; setelah selesai mengisi, tampilan dinormalisasi menjadi `5,00`. Kosong tetap kosong dan memicu validasi wajib.
- Isian menggunakan koma sebagai pemisah desimal; **titik desimal, beberapa koma, huruf, dan lebih dari dua angka di belakang koma ditolak** dengan pesan format yang jelas. Input `5.00` tidak boleh dipotong atau dibaca sebagai 5 secara diam-diam. Isian angka tidak memakai pemisah ribuan; contoh seribu ditulis `1000,00`.
- Sistem memvalidasi seluruh string angka lalu mengubahnya ke nilai numerik untuk kalkulasi. Nilai di Google Sheets disimpan sebagai **angka**, dengan format tampilan yang sesuai locale Indonesia, agar tetap dapat dijumlahkan; koma pada tampilan bukan alasan menyimpan angka sebagai teks.
- Perhitungan dilakukan secara numerik. Hasil estimasi LITER dibulatkan ke dua angka desimal saat disimpan, dan agregat memakai nilai LITER tersimpan agar total konsisten dengan baris yang terlihat. Bilangan 0 tetap sah.
- Contoh: Nilai Meter **5,00**, Faktor **2,00**, Satuan **JAM** menghasilkan **10,00 Liter**. Nilai Meter **0,00** dan Faktor **2,00** menghasilkan **0,00 Liter**.
- Format dua angka desimal tidak diterapkan pada Tahun Perolehan, nomor tampilan, atau penghitung laporan; ketiganya tetap bilangan bulat. Field teks seperti Type Unit, No. Mesin, dan No. Rangka tidak diubah oleh aturan format angka.

#### 7.4.2 Mempertahankan Isian & Penanganan Kegagalan

Ketentuan berlaku pada **Input Monitoring** dan **form Edit di Data Monitoring**, untuk target Progres maupun Selesai, **selama form dan sesi masih aktif**. Batas pembuangan isian mengikuti keputusan #55.

- Selama form dan sesi tetap aktif, seluruh isian user dipertahankan ketika validasi gagal, server menolak penyimpanan karena isian/operasi, atau koneksi terputus. Jangan menjalankan reset form, menutup form Edit, atau berpindah halaman otomatis karena kegagalan tersebut. **Sesi kedaluwarsa/dicabut merupakan pengecualian:** akhiri akses, buang isian belum tersimpan, dan minta login kembali tanpa pemulihan form.
- Kesalahan field ditampilkan dekat field terkait, field ditandai, dan fokus diarahkan ke kesalahan pertama. User hanya memperbaiki isian yang salah; nilai lain tetap tersedia. Kesalahan umum yang tidak terkait field ditampilkan pada area pesan form.
- Contoh format angka salah: **"Gunakan koma sebagai pemisah desimal, misalnya 2,00."** Contoh field wajib kosong: **"Nilai Meter wajib diisi. Gunakan 0,00 jika tidak ada pemakaian."** Contoh keterangan kerusakan: **"Keterangan Rusak wajib diisi untuk kondisi ini."** Angka 0,00 tidak memicu pesan kosong.
- Setelah field diperbaiki, evaluasi ulang pesan field itu dan estimasi LITER tanpa menghapus isian lain. Server tetap memvalidasi seluruh payload; pesan penolakan server yang terkait field dikembalikan ke field bersangkutan.
- Saat pengiriman berjalan, tampilkan **"Menyimpan..."** dan cegah klik Simpan berulang/pengiriman paralel atas aksi yang sama. Simpan nilai yang dikirim agar tanggapan dikaitkan dengan kiriman yang tepat.
- Jika koneksi terputus atau timeout, tampilkan **"Koneksi terputus. Isian Anda tetap tersedia. Sedang memeriksa status penyimpanan."** Jangan langsung menyatakan data pasti gagal tersimpan: server dapat sudah menyimpan meskipun respons belum diterima.
- Periksa status pengiriman sebelum retry. Setiap aksi simpan memiliki **pengenal pengiriman internal**; pengiriman ulang aksi yang sama memakai pengenal yang sama dan mengembalikan hasil simpan sebelumnya bila sudah berhasil. Jangan membuat Record ID baru hanya karena respons pertama tidak sampai. Pengenal ini adalah mekanisme internal, bukan Kode Unit atau kolom bisnis tambahan. Aturan lengkap pencegahan kiriman ganda dan batasnya mengikuti **7.4.4**.
- Pencegahan pengiriman ganda didasarkan pada **aksi/pengenal pengiriman**, bukan kesamaan tanggal, Rincian, Type Unit, atau seluruh atribut. Input baru yang sengaja dibuat dengan isi sama memakai aksi baru dan tetap diterima. Jika status pengiriman belum dapat dipastikan, pertahankan isian dan beri pesan **"Status penyimpanan belum dapat dipastikan. Periksa kembali saat koneksi tersedia."** Jangan mengirim ulang otomatis sebagai entri baru.
- Jika server memastikan penolakan/gagal tanpa penyimpanan dan sesi masih valid, user dapat memperbaiki isian atau mencoba lagi. Jika keberhasilan sudah dipastikan, tampilkan pesan sukses dan terapkan perilaku **7.4.6**: Input tetap pada halamannya dan hanya mereset isian alat; Edit diselesaikan di Data Monitoring. Pada Edit, penutupan form **otomatis karena simpan** hanya dilakukan setelah keberhasilan dipastikan; user tetap boleh menutup form sendiri dengan konsekuensi isian/perubahan belum tersimpan dibuang. Penolakan karena versi catatan berubah mengikuti 7.4.5 dan tidak memicu reset.
- **Batas penyimpanan sementara:** tidak ada autosave atau pemulihan isian setelah **pindah menu, menutup form Edit, refresh, menutup tab/browser, logout, atau sesi berakhir**. Kejadian tersebut membuang isian/perubahan belum tersimpan tanpa dialog khusus perubahan belum disimpan, tetapi **tidak menghapus laporan yang sudah tersimpan di server**. Menutup form Edit membuang perubahan lokal saja; catatan asli di server tetap ada. Membuka kembali Input menampilkan form awal, sedangkan membuka kembali Edit memuat nilai yang tersimpan di server, bukan perubahan lokal yang dibuang.
- Membatalkan/menutup **dialog konfirmasi Selesai** hanya kembali ke form dan tetap mempertahankan isian; ini berbeda dari menutup form Edit atau meninggalkan halaman. Konfirmasi Selesai, Hapus Permanen, dan Logout yang telah ditetapkan tetap berlaku; tidak ada tambahan dialog khusus perubahan belum disimpan.
- Menutup form/tab atau berakhirnya sesi ketika kiriman sudah berjalan tidak membuktikan penyimpanan di server dibatalkan. Laporan yang sudah berhasil tersimpan tetap ada; jangan menghapus laporan server hanya karena halaman ditinggalkan. Isian yang tertahan di form belum menjadi entri Progres sampai operasi simpan berhasil. Tidak ada pemulihan isian lintas halaman atau sesi pada lingkup ini.

#### 7.4.3 Konfirmasi Simpan Progres/Selesai

1. User memilih target Progres atau Selesai lalu menekan Simpan.
2. Jalankan validasi field terlebih dahulu. Jika ada kesalahan, tampilkan pesan sesuai 7.4.2 dan pertahankan form; belum ada penyimpanan atau dialog konfirmasi Selesai.
3. Jika target **Progres**, langsung kirim permintaan simpan setelah validasi, **tanpa dialog konfirmasi**. Termasuk saat mengubah Selesai → Progres; setelah berhasil, kontribusi laporan dikeluarkan dari agregat sesuai aturan status.
4. Jika target **Selesai**, tampilkan dialog **"Simpan sebagai Selesai?"** dengan ringkasan Tanggal operasional, Kebun, Rincian, Type Unit, Operator, Nilai Meter/Satuan, Faktor Konsumsi, dan Estimasi Kebutuhan BBM dalam format koma. Field opsional kosong ditampilkan netral.
5. Teks konfirmasi: **"Setelah disimpan, laporan ini akan masuk perhitungan Admin dan Viewer sesuai filter periode dan wilayah. Laporan tetap dapat diedit."** Sediakan tombol **Kembali ke Form** dan **Ya, Simpan Selesai**.
6. Memilih Kembali ke Form/menutup dialog tidak mengubah data server, tidak membuat Record ID baru, dan mempertahankan seluruh isian, termasuk target status yang sedang dipilih. User dapat memperbaiki isian atau memilih Progres.
7. Memilih Ya, Simpan Selesai mengirim kiriman yang dikonfirmasi. Server memvalidasi akses/isian dan menghitung ulang nilai turunan; kegagalan mengikuti 7.4.2. Klik berulang dan retry aksi yang sama tidak menggandakan penyimpanan.
8. Konfirmasi wajib pada **setiap simpan dengan target Selesai** di Input maupun Edit: Progres → Selesai, Selesai → Selesai, dan entri baru Selesai. Memilih opsi status saja belum menyimpan atau mengubah KPI. Ketentuan ini tidak menambahkan peran persetujuan Admin atau mengunci catatan Selesai.

#### 7.4.4 Pencegahan Kiriman Ganda — Poin F

**Prinsip:** retry dari **satu aksi simpan** tidak boleh menggandakan laporan. **Laporan baru**, termasuk laporan hari berikutnya untuk aset/Type yang sama, memakai aksi dan Record ID baru. Sistem membedakan pengiriman ulang dari laporan baru; tidak melarang Type dropdown berulang dan tidak menebak identitas aset dari kesamaan teksnya.

Contoh: laporan GENSET/GNS-012 tanggal 1 Juni dengan estimasi **10,00 Liter** tersimpan tetapi respons sukses hilang. Retry kiriman yang sama tetap satu laporan/10,00 Liter, bukan dua laporan/20,00 Liter. Pada 2 Juni, User membuat laporan baru untuk GENSET/GNS-012 dengan estimasi 10,00 Liter: sah sebagai laporan kedua. Total periode yang mencakup kedua tanggal menjadi 20,00 Liter jika keduanya Selesai dan sesuai filter, sementara jumlah aset master tetap satu.

**Ketentuan yang menjadi acuan implementasi berikutnya:**

1. Setiap aksi simpan Input/Edit memiliki **penanda pengiriman internal** yang terikat pada akun/Kebun yang berwenang, jenis aksi, isi kiriman, serta Record ID sasaran untuk Edit. User tidak mengisi atau memilih penanda ini. Penanda bukan Kode Unit dan tidak mengubah skema bisnis 29 kolom; lokasi bukti/pemetaan hasilnya ditetapkan pada HASIL_KIRIMAN (#159/13.3.1), sedangkan rincian struktur fisik dirumuskan pada Desain Teknis.
   Penanda kiriman berbeda dari RECORD_ID/ID_MASTER_ALAT pada penghubung. Hasil kiriman wajib mencakup konsistensi laporan/pasangan pada 7.3.1; retry tidak boleh menggandakan salah satunya. Penghubung tetap dua kolom, bukan tempat menyisipkan metadata kiriman tambahan tanpa spesifikasi.
2. Penanda dibuat untuk satu kiriman yang telah lolos validasi client dan, jika target Selesai, telah dikonfirmasi. Mengetik form atau membatalkan dialog Selesai tidak menyimpan laporan. Server tetap memvalidasi sesi, hak akses, dan isian sebelum menerima perubahan.
3. Selama kiriman berjalan, cegah pengiriman paralel/klik Simpan berulang atas aksi yang sama. Tanggapan harus dikaitkan dengan isi yang benar-benar dikirim, bukan dengan form yang mungkin sudah ditinggalkan atau diubah.
4. Retry kiriman yang sama memakai **penanda dan isi yang sama**. Penanda yang sama dengan isi, jenis aksi, akun/Kebun, atau sasaran berbeda tidak boleh digunakan untuk menjalankan perubahan lain. Jika kiriman sebelumnya belum jelas hasilnya, jangan mengirim versi perubahan sebagai laporan baru sebelum status kiriman sebelumnya dipastikan.
5. Server menyimpan hasil/pemetaan kiriman secara andal di HASIL_KIRIMAN dan memeriksanya sebelum mengulang operasi tulis (#159). Bukti keberhasilan disimpan konsisten dengan commit laporan/pasangan/versi/audit menurut 13.3.1. Jika sudah berhasil, kembalikan kepastian hasil tanpa membuat Record ID lain atau mengulangi pembaruan. Jika masih diproses, tampilkan status menunggu; jika dipastikan gagal tanpa penyimpanan, retry dapat dilanjutkan. Pemeriksaan dan keputusan tulis harus terlindungi dari kiriman bersamaan.
6. Penanda/hasil kiriman tidak boleh hanya bergantung pada state browser, tombol nonaktif, atau cache sementara. Kehilangan informasi verifikasi bukan bukti bahwa laporan belum tersimpan; jangan menjadikannya alasan untuk menulis ulang sebagai entri baru. Tidak ada klaim transaksi berhasil/gagal sebelum hasilnya dapat dipastikan.
7. Retry yang sudah berhasil tidak menambah penghitung submit, tidak menggeser TIMESTAMP INPUT, dan tidak memperbarui TIMESTAMP UPDATE sekali lagi. Retry Edit lama juga tidak boleh menimpa perubahan yang lebih baru; retry Tambah/Edit setelah laporan dihapus tidak boleh membuat laporan tersebut muncul kembali. Tampilan membaca keadaan laporan terkini.
8. Input baru yang sengaja dibuat setelah kiriman sebelumnya selesai memakai **penanda baru** dan Record ID baru. Kesamaan Rincian, Type Unit, Tanggal, Tahun Perolehan, nomor opsional, maupun seluruh nilai lain tidak memblokir laporan baru.
9. Ketentuan ini tidak memperluas hak akses: hasil kiriman tetap hanya dapat diperiksa oleh akun/peran yang berwenang. Penyimpanan laporan operasional dilakukan User Kebun pada Kebun sesinya; Admin dan Viewer tidak memiliki hak Input/Edit laporan.
10. Jika penyimpanan sudah dipastikan berhasil tetapi muat ulang tabel/rekap gagal, bedakan kedua hasil tersebut: laporan tetap tersimpan, yang gagal hanya pemuatan tampilan. Tawarkan muat ulang data, bukan menyuruh user membuat laporan yang sama lagi.

**Contoh penerimaan/pengujian:**

| Kejadian | Hasil yang diharapkan |
|---|---|
| Simpan berhasil tetapi pesan sukses tidak diterima; user mencoba kembali kiriman yang sama | Tetap satu laporan pada Record ID yang sama; estimasi dan penghitung tidak menjadi dua kali. |
| Tombol Simpan ditekan berulang saat kiriman pertama masih berjalan | Tidak membuat pengiriman tulis paralel atau baris tambahan untuk aksi yang sama. |
| Penanda kiriman lama dipakai dengan meter/status/Record ID yang berbeda | Tidak diterima sebagai retry kiriman yang sama; hasil kiriman lama harus dipastikan terlebih dahulu. |
| User membuat laporan tanggal berikutnya untuk aset/Type yang sama | Diterima sebagai laporan harian baru dengan penanda dan Record ID berbeda; tidak menambah master aset atau menimpa laporan sebelumnya. |
| Retry Edit yang sudah berhasil datang setelah laporan diperbarui lagi atau dihapus | Tidak menimpa nilai lebih baru dan tidak menghidupkan kembali laporan yang telah dihapus. |
| Hasil penyimpanan belum dapat diverifikasi | Beri pesan status belum pasti; jangan menganggap pasti gagal atau otomatis membuat laporan baru. |

**Batas sesuai keputusan #55:** fitur ini **bukan autosave atau pemulihan form**. Setelah pindah menu, menutup form/tab, refresh, atau sesi berakhir, isian dan konteks kiriman lokal dibuang. Kiriman yang sudah diterima server mungkin tetap berhasil. Jika user kembali setelah respons yang belum pasti, periksa laporan tersimpan melalui Data Monitoring sebelum membuat laporan pengganti. Form baru yang sengaja diisi ulang tidak dapat otomatis disimpulkan sebagai duplikasi laporan sebelumnya hanya dari kesamaan atribut. Risiko input ulang manual tersebut tetap menjadi batas pemeriksaan manual; tidak ditangani dengan melarang laporan identik.

#### 7.4.5 Perlindungan Edit dari Form Lama / Dua Tab

**Prinsip:** dua tab milik user yang sama boleh digunakan, tetapi form Edit yang memuat versi lama tidak boleh menimpa perubahan catatan yang sudah tersimpan dari tab lain. Ketentuan berlaku pada **Record ID yang sama**, baik Progres maupun Selesai, dan tidak menambah peran, Kode Unit, atau kolom bisnis baru.

Penanda versi internal yang mengenali setiap perubahan juga dipakai untuk konfirmasi **Hapus Permanen** menurut #92/7.9. Menghapus tidak cukup hanya memeriksa Record ID/Kebun; versi yang dikonfirmasi harus tetap sama saat commit. Ini tidak menambah tombol Hapus pada form Edit atau mengubah aturan Edit di bawah.

1. Saat membuka Edit, muat nilai terbaru dari server beserta **penanda versi internal** catatan. Penanda bukan isian User; versi per Record ID disimpan pada META_LAPORAN menurut #159/13.3.1. Detail fisik/verifikasi ditulis pada Desain Teknis. Verifikasi harus dapat membedakan pembaruan yang berdekatan waktunya, bukan hanya mengandalkan jam tampilan berpresisi detik.
2. Saat menyimpan aksi Edit baru, server memvalidasi sesi, hak akses, isian, keberadaan Record ID, dan versi yang menjadi dasar form. **Baca versi terbaru, bandingkan, lalu putuskan pembaruan di dalam bagian tulis yang dikunci**, bukan membandingkan di browser saja.
3. Jika versi masih sesuai, perbarui Record ID yang sama, pertahankan TIMESTAMP INPUT, perbarui TIMESTAMP UPDATE, dan perbarui nomor versi pada META_LAPORAN dalam batch commit yang sama sehingga form lama dapat dikenali pada simpan berikutnya (#159).
4. Jika versi sudah berubah, **tolak penyimpanan dari form lama tanpa menimpa data terbaru**. Tampilkan pesan **"Laporan ini telah berubah di tab lain. Muat data terbaru sebelum menyimpan kembali."** Pertahankan isian lokal selama form/sesi aktif agar user dapat meninjaunya; jangan menutup, mereset, menggabungkan, atau menimpa otomatis.
5. User dapat meninjau isian yang tertahan lalu menutup dan membuka kembali Edit untuk memuat nilai server terbaru sebelum memperbaiki dan menyimpan kembali. Menutup form tetap membuang perubahan lokal sesuai 7.4.2; tidak ada pemulihan otomatis atau pilihan memaksa timpa versi terbaru.
6. Jika catatan telah dihapus ketika form lama masih terbuka, beri pesan bahwa laporan tidak ditemukan/telah dihapus dan jangan membuatnya kembali sebagai entri baru. Pemilihan sasaran selalu berdasarkan Record ID, bukan nomor urut baris.
7. **Bedakan benturan versi dari retry:** jika aksi Edit dengan penanda pengiriman yang sama sudah berhasil, tangani sebagai hasil kiriman sebelumnya sesuai 7.4.4, bukan menjalankan Edit ulang atau menolak seolah-olah aksi tersebut belum pernah berhasil. Pemeriksaan versi melindungi **aksi perubahan baru** yang berasal dari form lama.
8. Menyimpan laporan berbeda pada dua tab tidak dianggap benturan catatan yang sama. Perlindungan ini tidak mengubah keputusan satu pengguna operasional per Kebun maupun larangan Admin mengedit input User Kebun.

**Contoh:** tab A dan B membuka catatan dengan meter 5,00. Tab A menyimpan 6,00. Tab B yang masih memakai versi lama mencoba menyimpan 7,00: penyimpanan tab B ditolak, catatan tetap 6,00, dan user diberi tahu untuk memuat versi terbaru. Jika user kemudian membuka ulang Edit dan memang ingin mengubah 6,00 menjadi 7,00, perubahan tersebut dapat disimpan sebagai aksi Edit baru setelah validasi/konfirmasi yang berlaku.

#### 7.4.6 Perilaku Setelah Simpan Berhasil

**Input Monitoring — berlaku untuk Progres maupun Selesai:**

- Hanya setelah keberhasilan kiriman dipastikan, tampilkan pesan sukses dan **tetap di halaman Input Monitoring**. Jangan mengarahkan user otomatis ke Data Monitoring atau Rekap.
- Pertahankan **Kebun yang terkunci dari sesi** beserta konteks organisasinya dan **tanggal operasional yang dipilih untuk laporan tadi**. Jangan mengganti tanggal pilihan menjadi hari ini secara otomatis, termasuk pada input susulan.
- Kosongkan isian laporan alat: Rincian, Type Unit, Tahun Perolehan, No. Mesin, No. Rangka, Kondisi, Nilai Meter, Faktor Konsumsi, Satuan Meter, Status Operasional, Operator Inti, Pembantu Operator, SIO/SIM, Uraian Pekerjaan, Keterangan Rusak, Uraian Kegiatan Unit, dan Status Penginput. Pilihan kembali ke keadaan belum dipilih, bukan membawa nilai laporan sebelumnya.
- Kosongkan **Jenis Alat** dan **Estimasi Kebutuhan BBM** yang diturunkan dari isian alat. Estimasi tidak ditampilkan sebagai angka final 0,00 ketika meter/faktor/satuan berikutnya belum diisi. Bersihkan penanda kesalahan field laporan yang sudah selesai, tanpa langsung menampilkan kesalahan wajib untuk form baru yang belum diisi.
- Laporan berikutnya menggunakan aksi simpan dan penanda pengiriman baru; Record ID baru dibuat saat laporan berikutnya benar-benar disimpan. Jangan memakai kembali identitas kiriman atau Record ID laporan sebelumnya sebagai entri baru. Atribut identik tetap diperbolehkan.
- Reset hanya berlaku untuk **form/kiriman yang keberhasilannya telah dipastikan**. Respons terlambat tidak boleh menghapus isian form baru, membuka kembali form yang sudah ditutup, atau memindahkan user yang sudah meninggalkan halaman. Pembuangan form karena tindakan user tetap mengikuti 7.4.2.
- Validasi gagal, simpan ditolak, benturan versi, koneksi terputus, status kiriman belum pasti, atau membatalkan dialog Selesai **tidak memicu reset setelah sukses**. Isian tetap mengikuti batas form/sesi yang telah ditetapkan.

**Edit di Data Monitoring:** setelah berhasil, user tetap di Data Monitoring, form Edit ditutup dan daftar diperbarui sesuai filter aktif. Catatan tetap memakai Record ID dan TIMESTAMP INPUT yang sama; urutan tidak berubah menjadi input baru. Tidak ada pengalihan ke Input Monitoring dan tidak ada reset form Input lain yang mungkin terbuka di tab berbeda.

#### 7.4.7 Keadaan Awal Input Harian — Keputusan #143

Pada login baru, pembukaan Input Harian tanpa form aktif, atau pembukaan ulang setelah form dibuang sesuai 7.4.2, gunakan keadaan awal berikut:

- **Kebun terkunci** dari kode sesi yang diverifikasi server; konteks nama/wilayah mengikuti master terbaru menurut #123, bukan pilihan Kebun bebas.
- **Tanggal operasional awal = hari ini Asia/Jakarta menurut server**. User boleh menggantinya ke tanggal sebelumnya yang sah; tanggal masa depan tetap ditolak. Jangan memakai tanggal laporan yang dahulu dibuang sebagai pemulihan form.
- Rincian, Type, Tahun Perolehan, nomor mesin/rangka, Kondisi, Meter, Faktor, Satuan, Status Operasional, kedua operator, SIO/SIM, uraian, Keterangan Rusak dan Status Penginput kosong/belum dipilih. Tidak menetapkan Progres, OPERASI atau Baik secara otomatis.
- Jenis dan Estimasi Kebutuhan BBM belum berisi hasil final; jangan menampilkan 0,00 sebagai hasil perhitungan ketika operand belum lengkap. Pilihan Type dimuat setelah konteks tanggal/Rincian sah, menurut master Kebun sesi.

**Sesudah Input berhasil**, aturan khusus 7.4.6 tetap: pertahankan Kebun dan tanggal operasional yang dipilih, kosongkan isian alat. **Pindah menu/refresh/menutup form/tab/sesi berakhir** tetap membuang isian yang belum tersimpan. Membuka kembali Input tidak menghidupkan form lama; tanggal kembali ke hari ini. Edit tetap memuat laporan server yang dipilih, bukan keadaan awal Input. Filter halaman daftar yang diingat menurut 6.4 tidak termasuk tanggal/isian form Input Harian.

#### 7.4.8 Batas Tahun, Teks dan Hasil Perhitungan — Keputusan #149–#151

Ketentuan berlaku pada Input dan Edit, untuk Progres maupun Selesai. Client memberi petunjuk; server memvalidasi kembali sebelum commit. Saat validasi gagal, isian dipertahankan selama form/sesi masih aktif menurut 7.4.2; tidak menyimpan sebagian laporan/pasangan atau memotong nilai diam-diam.

**A. Tahun Perolehan (#149):** tetap opsional. Jika diisi, terima tahun positif empat digit dalam bilangan bulat; tolak 0, huruf, desimal atau tahun yang melebihi tahun pada TANGGAL operasional. Jangan memakai tahun waktu submit sebagai batas atau membuat tahun perkiraan. Contoh laporan operasional 31 Desember 2025 yang dikirim Januari 2026 tidak boleh memakai Tahun Perolehan 2026; kosong tetap sah. Tidak ditambahkan batas bawah bisnis seperti tahun 1900.

**B. Panjang maksimum teks laporan (#150):**

| Isian teks | Maksimum karakter |
|---|---:|
| No. Mesin | 100 |
| No. Rangka | 100 |
| Operator Inti | 100 |
| Pembantu Operator/Helper | 100 |
| SIO/SIM | 100 |
| Uraian Pekerjaan | 1.000 |
| Keterangan Rusak | 2.000 |
| Uraian Kegiatan Unit | 3.000 |

Hitung karakter Unicode (code point) secara konsisten di client/server, bukan byte. Nilai melewati batas ditolak dengan pesan pada field dan tidak dipotong otomatis. Status wajib/opsional tidak berubah: Keterangan Rusak wajib jika Kondisi bukan Baik; isian opsional boleh kosong.

**Type Unit dan Rincian tetap bukan isian teks bebas User.** User memilih Rincian terdaftar dan Type dari Master Alat Kebun; Jenis otomatis. **Penetapan #156:** Nama Rincian saat Tambah Rincian dan Type Unit saat Tambah/koreksi aset oleh Admin masing-masing **wajib, maksimal 100 karakter**. Hitung karakter Unicode (code point) secara konsisten di client/server; nilai lebih dari 100 ditolak pada field tanpa pemotongan dan isian dipertahankan selama form/sesi aktif. Batas ini berlaku pada isian master oleh Admin, bukan mengubah dropdown User atau membuka Edit nama Rincian. Validasi keunikan/referensi dan batas tindakan master tetap (10.2/10.5). Ini menggantikan redaksi #150 bahwa batas kedua isian tersebut belum disetujui.

**C. Meter, Faktor dan hasil Liter (#151):** validasi seluruh string angka menurut 7.4.1. Kedua operand harus angka terbatas ≥ 0; hitung ulang di server, lalu periksa hasil perkalian **dan hasil pembulatan dua desimal** juga terbatas, tidak negatif dan dapat direpresentasikan/disimpan sebagai angka pada penyimpanan yang dipakai. Operand sah tidak menjamin hasil perkalian tidak overflow. Jangan menyimpan NaN, Infinity, teks hasil, atau angka yang tidak dapat ditulis dengan benar; jangan mengumumkan sukses sebelum hasil simpan terverifikasi.

Jika hasil tidak sah/tidak dapat disimpan, tolak sebelum commit laporan/relasi dan tampilkan kesalahan perhitungan dekat Meter/Faktor; isian tetap tersedia menurut 7.4.2. Jika salah satu operand 0 dan keduanya sah, hasil 0,00 tetap valid. Tidak ditambahkan ambang maksimum bisnis atau penjumlahan Nilai Meter lintas KM/HM/JAM. **Penegasan nol/kosong #155:** tidak ada pemakaian dilaporkan dengan Meter 0,00 dan isian wajib lainnya tetap lengkap; server menghasilkan Liter 0,00. Meter/Faktor kosong bukan permintaan membuat Liter nol, dan Liter belum final sebelum isian lengkap.

**Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Tahun kosong; tahun empat digit ≤ tahun operasional | Kosong sah; tahun terisi diterima bila syarat lainnya terpenuhi. |
| Tahun 0, desimal/huruf, atau melampaui tahun operasional | Tolak pada field tanpa mengubah isian lain atau menyimpan laporan sebagian. |
| Teks tepat batas / melewati batas | Tepat batas diterima; lewat batas ditolak tanpa pemotongan. |
| Rincian/Type dimanipulasi di luar master Kebun/tanggal yang sah | Tolak server; batas teks bukan pengganti validasi referensi. |
| Meter 5,00 × Faktor 2,00 / Meter 0,00 × Faktor 2,00 | Simpan Liter 10,00 / 0,00 sebagai angka. |
| Operand terbatas tetapi produk/pembulatan tidak sah atau tidak dapat disimpan | Tolak, tanpa penulisan parsial laporan/relasi; pertahankan form aktif. |
| Tidak ada pemakaian: Meter 0,00, Faktor valid dan Satuan dipilih | Liter otomatis 0,00; User tidak mengisi Liter secara manual. |
| Meter/Faktor kosong, meskipun hasil pada client dimanipulasi menjadi 0 | Tolak penyimpanan; kosong bukan angka nol dan hasil kiriman client bukan sumber kalkulasi. |
| Admin mengetik Nama Rincian/Type tepat 100 atau lebih dari 100 karakter | Tepat 100 dapat diterima jika syarat lainnya sah; lebih dari 100 ditolak tanpa pemotongan. User tetap dropdown. |

### 7.5 Aturan Bisnis — Auto-Mapping Rincian → Jenis Alat (Master Dinamis, #127)

Tabel berikut memuat **23 Rincian data awal**, bukan batas maksimum pilihan. Admin dapat menambah Rincian melalui 10.5, dengan memilih salah satu dari **lima Jenis tetap** di bawah. Hubungan Rincian → Jenis yang disimpan pada master menjadi sumber otomatis pada registrasi aset dan laporan; User tidak mengetik Rincian/Jenis sendiri. Validasi server membaca master terdaftar, bukan hanya daftar 23 nilai yang ditanam tetap dalam kode.

| Rincian Alat (dipilih) | Jenis Alat (otomatis) |
|---|---|
| GENSET, MESIN LAS, MESIN KOMPRESOR, POMPA AIR, GERINDA | **MESIN** |
| EXCAVATOR, GRADER, VIBRO ROLLER, BULLDOZER, BACKHOE LOADER, CRAWLER | **ALAT BERAT** |
| DUMP TRUCK, BAK BESI, BAK KAYU | **ALAT ANGKUT** |
| BADANG, TRAKTOR, MINI TRAKTOR | **ALAT LANGSIR** |
| SINGLE CABIN, DOUBLE CABIN, SUV, MPV, MINI BUS, AMBULANCE | **KENDARAAN OPERASIONAL** |

### 7.5.1 Pengisian Identitas Alat & Estimasi Kebutuhan BBM

User memilih **Rincian** dari Master Rincian Alat, termasuk tambahan Admin; **Jenis Alat otomatis** sesuai 7.5. **Type Unit wajib dipilih dari dropdown Master Alat Kebun yang sudah disimpan Admin di spreadsheet**, sesuai Kebun sesi/Rincian/rentang tanggal operasional. **Type tidak bisa diisi langsung oleh User**, pada Input maupun Edit; pengelolaan Type di master tetap hak Admin. Aset yang sama dilaporkan lagi setiap hari dengan Type pilihan yang sama dan Record ID laporan baru. Tahun Perolehan, No. Mesin/Rangka, kedua operator, dan **Uraian Kegiatan Unit opsional**; Status Operasional wajib. Edit hanya memperbarui laporan yang dipilih, bukan master atau laporan tanggal lain.

User wajib memilih **Satuan Meter** (`KM`, `HM`, atau `JAM`) serta mengisi **Nilai Meter** dan **Faktor Konsumsi BBM**, termasuk untuk Progres. Sistem menghitung **Estimasi Kebutuhan BBM** dalam Liter. **LITER = NILAI METER × FAKTOR KONSUMSI BBM**. Contoh: **5,00 HM × 2,00 L/HM = 10,00 Liter**. Angka 0,00 sah untuk alat rusak/tidak digunakan. User tidak mengisi total liter secara manual.

**Penamaan dan teks tampilan wajib:**

- Label input **Nilai Meter**, dengan teks tepat di bawahnya **KM/HM/JAM**.
- Label input **Faktor Konsumsi**, dengan teks tepat di bawahnya **LTR/KM atau Ltr/HM**.
- Label hasil otomatis **Estimasi Kebutuhan BBM**, dengan satuan angka hasil **Liter**. Teks satuan per meter berada pada input Faktor Konsumsi. Jika SATUAN = JAM, satuan faktor yang digunakan dalam perhitungan dan tabel adalah **Ltr/JAM**; teks pendamping yang diminta tetap dicantumkan pada input.
- Isian user: **Nilai Meter**, **Satuan Meter**, dan **Faktor Konsumsi BBM**. Hasil **Estimasi Kebutuhan BBM (Liter)** read-only dan diperbarui saat nilai meter, faktor, atau satuan berubah.
- Field **FISIK** dihapus. Kondisi dan Keterangan Rusak tetap mengikuti aturan yang sudah ditetapkan.
- Hasil estimasi tidak diberi label pemakaian/konsumsi aktual, realisasi, atau volume BBM yang telah diukur.

**Pengganti ketentuan lama:** Master Unit dan Master Kalibrasi Unit yang bergantung pada Kode Unit tidak dipakai dalam alur revisi ini. Evaluasi otomatis terhadap standar/batas normal/peringatan per Kode Unit dibatalkan; sistem tidak menampilkan penilaian konsumsi Normal/Boros tanpa standar yang ditetapkan. Analisis Budget vs Realisasi tetap dihapus sesuai keputusan #31.

### 7.6 Executive Dashboard — Ringkasan Aset Saat Ini & Laporan Periode (revisi 22 Oktober 2026)

Halaman awal **Admin dan Viewer** berisi angka ringkas serta dua diagram batang horizontal, bukan detail laporan. **Dua sumber dibedakan:** aset dari Master Alat Kebun **posisi hari ini**, sedangkan BBM/Kondisi dari laporan **Selesai dalam periode terpilih**. #82 menggantikan basis hitungan per Jenis pada #65–#66; default/filter dan hak keluaran sebelumnya tetap.

**A. Header halaman:**

| Elemen | Spesifikasi |
|---|---|
| Judul halaman | "Executive Dashboard" |
| Subjudul | Konteks periode/wilayah laporan serta label **Aset posisi [tanggal hari ini Asia/Jakarta]**. Tanggal acuan aset bukan tanggal operasional yang difilter. |
| Tombol aksi (kanan atas) | **Muat Ulang**, **Excel (.xlsx)**, **PDF**, dan **Print**, tersedia bagi **Admin dan Viewer**. Muat Ulang mempertahankan filter aktif; keluaran memakai hasil tampilan yang sah sesuai bagian E/G. Tidak ada tombol salinan Google Sheets atau akses ke spreadsheet database. |
| Waktu data | **Data diperbarui pada [tanggal dan waktu Asia/Jakarta]**, berdasarkan waktu pengambilan data yang berhasil, bukan waktu klik tombol/ekspor. |
| Identitas peran | Tampilkan Admin atau Viewer sesuai sesi. Kedua peran tidak memiliki hak mengubah laporan operasional. |

**B. Filter Executive Dashboard:**

| Elemen | Spesifikasi |
|---|---|
| **Tahun** | Wajib. Default mengikuti tahun hari ini menurut zona waktu Asia/Jakarta. |
| **Bulan / Kuartal** | Opsional dan saling eksklusif; tidak boleh keduanya aktif. Default Bulan berjalan dan Kuartal kosong. Tidak ada Semester. Jika Bulan, Kuartal, dan Tanggal kosong, cakupan adalah seluruh Tahun terpilih. |
| **Tanggal** | Tanggal operasional tertentu, bukan waktu submit. **Default hari ini**, dengan Tahun/Bulan yang sesuai. Dapat dikosongkan untuk menampilkan seluruh tanggal dalam periode terpilih. Bila diisi, tanggal harus termasuk Tahun dan Bulan/Kuartal aktif. |
| **CRO** | Pilih satu atau Semua; default Semua. Memilih CRO membatasi daftar Regional dan Kebun di bawahnya, termasuk jika Regional masih Semua. |
| **Regional** | Daftar hanya Regional dalam CRO aktif. Contoh **CRO 1 → Regional Sumut dan Regional Aceh**. Jika CRO = Semua, seluruh Regional tersedia. Default Semua. |
| **Kebun** | Daftar hanya Kebun dalam Regional yang dipilih. Contoh **Regional Aceh → hanya Kebun Regional Aceh**. Jika Regional = Semua tetapi satu CRO dipilih, daftar Kebun tetap dibatasi CRO tersebut. Default Semua. |

**Perilaku filter:**
- **Semua/Nasional**: menampilkan rollup seluruh CRO, Regional & Kebun.
- **1 CRO dipilih**: menampilkan rollup seluruh Regional (dan Kebun di dalamnya) di bawah CRO tersebut.
- **1 Regional dipilih**: menampilkan rollup seluruh Kebun di bawah Regional tersebut.
- **1 Kebun dipilih**: menampilkan data kebun tersebut saja.
- Untuk **laporan**, Tahun, Bulan/Kuartal, Tanggal bila diisi, CRO, Regional, dan Kebun digabungkan (**AND**). Untuk **aset**, gunakan wilayah yang sama tetapi tanggal acuannya selalu hari ini; filter periode laporan tidak membatasi master. Tidak ada angka yang tetap nasional ketika satu Kebun dipilih. Perbedaan tanggal acuan selalu diberi label pada layar/keluaran.
- Mengganti CRO/Regional mereset pilihan turunannya yang sudah tidak sesuai. Mengganti Tahun/Bulan/Kuartal juga mereset Tanggal jika berada di luar periode baru. Pilihan periode/tanggal yang bertentangan harus diselaraskan sebelum data dimuat, bukan dipakai untuk menghitung konteks campuran.
- Untuk melihat seluruh bulan, kosongkan Tanggal. Untuk seluruh kuartal, pilih Kuartal, kosongkan Bulan dan Tanggal. Pemilihan tanggal/periode tidak mengubah tanggal atau status laporan sumber.
- **Tidak ada Search/pencarian global pada Executive Dashboard.** Halaman memakai filter di atas; ketentuan tanpa Search pada seluruh halaman dalam lingkup saat ini mengikuti 7.6.2.

**C. Angka ringkas yang diminta:**

| Kelompok | Isi yang ditampilkan | Dasar perhitungan |
|---|---|---|
| **Total Estimasi Kebutuhan BBM** | Satu total dalam Liter, memakai koma dan dua desimal | `SUM(LITER)` dari laporan Selesai yang sesuai seluruh filter. Ini **estimasi** berdasarkan Nilai Meter × Faktor Konsumsi, bukan konsumsi aktual terukur. Label ini telah disetujui; tidak menggunakan label konsumsi aktual dan tidak menambah input realisasi BBM. |
| **Jumlah Aset Saat Ini — per Jenis Alat** | Lima angka: **Mesin, Alat Berat, Alat Angkut, Alat Langsir, Kendaraan Operasional** | COUNT ID master yang berlaku hari ini: **Berlaku Mulai ≤ hari ini** dan **Tanggal Penghapusan kosong atau hari ini < Tanggal Penghapusan**, menurut Asia/Jakarta serta **wilayah yang dipilih pada filter**, bukan Status Aktif akun/wilayah (#98). Jumlahkan seluruh Rincian dalam masing-masing Jenis. Tidak bergantung pada laporan/Selesai atau periode laporan. Hapus master tidak menghapus kontribusi laporan lama. |
| **Jumlah laporan per Kondisi** | Empat angka: **Baik, Rusak Ringan, Rusak Sedang, Rusak Berat** | `COUNT` Record ID laporan Selesai per KONDISI yang sesuai filter. Keempat kategori dihitung; kondisi rusak tidak dikeluarkan hanya karena meter/LITER = 0. |

**Contoh dua hitungan:** 12 aset terdaftar yang sudah berlaku hari ini tetap menghasilkan **12 aset saat ini**, walaupun periode terpilih memuat 360 laporan Selesai. Empat Kondisi menghitung 360 laporan itu; BBM menjumlahkan LITER dari laporan tersebut. Memilih satu tanggal mempersempit laporan/Kondisi/BBM, **tidak mengubah angka 12 aset**. Aset tanpa laporan tetap dihitung dari master. Nama Type sama di CP1 dan CP2 tidak membuat aset kedua Kebun tergabung.

**Penegasan wilayah #98:** CP1 memiliki 10 aset berlaku, kemudian akses akun/wilayah CP1 dinonaktifkan tanpa penetapan Hapus aset → jumlah aset CP1 tetap 10 pada konteks wilayah yang sesuai. Status akses menentukan kelayakan login, bukan pengeluaran inventaris. Prinsip yang sama berlaku pada Dashboard Monitoring, footer Master, rollup Regional/CRO/Nasional, dan keluaran; tetap ikuti keterlacakan wilayah nonaktif pada 10.3.

**Tidak menyamakan satuan:** aset = COUNT ID master; Kondisi = COUNT Record ID Selesai; BBM = SUM LITER estimasi. Total lima Jenis aset **tidak wajib sama** dengan total empat Kondisi laporan. Progres tidak masuk agregat laporan, tetapi status laporan sama sekali tidak mengurangi jumlah master aset. Sukses tanpa laporan dapat menghasilkan BBM/Kondisi 0 sementara aset tetap > 0; sukses tanpa master berlaku menghasilkan aset 0, bukan kesimpulan tidak ada laporan. Kegagalan salah satu sumber tidak diubah menjadi 0 atau dicampur dengan hasil sumber lainnya.

**D. Visualisasi yang ditetapkan:**

Sesudah angka ringkas, tampilkan **dua diagram batang horizontal** berikut, bukan diagram donat atau tambahan grafik tren:

| Grafik | Kategori dan nilai |
|---|---|
| **Jumlah Aset Saat Ini per Jenis Alat** | Lima batang dalam urutan Mesin, Alat Berat, Alat Angkut, Alat Langsir, Kendaraan Operasional. Nilai sama dengan angka aset pada bagian C, disertai tanggal acuan hari ini. |
| **Jumlah Laporan per Kondisi** | Empat batang dalam urutan Baik, Rusak Ringan, Rusak Sedang, Rusak Berat. Setiap nilai sama dengan hitungan Kondisi pada bagian C. |

- Sumbu nilai dimulai dari 0 dan memakai bilangan bulat: **jumlah aset** pada grafik Jenis, **jumlah laporan Selesai** pada grafik Kondisi. Nama kategori/angka terbaca tanpa bergantung pada warna/hover; tidak menyajikan keduanya sebagai bagian dari satu total yang sama.
- Kelima Jenis dan keempat Kondisi tetap tersedia walaupun nilainya 0. Jika seluruh hasil kosong, tampilkan keadaan kosong sesuai filter bersama angka 0, bukan kategori atau data contoh buatan.
- Grafik Jenis memakai master posisi hari ini sesuai wilayah; grafik Kondisi memakai Selesai sesuai periode/wilayah. Masing-masing harus sama dengan kelompok angka sumbernya, bukan dipaksakan sama satu sama lain. Kondisi bukan kondisi terakhir seluruh aset.
- Ikuti tipografi/token resmi Bagian 13.1/13.1.1. Warna Kondisi konsisten dengan semantik Baik/Rusak Ringan/Rusak Sedang/Rusak Berat; warna kategori alat tidak menggantikan makna warna Kondisi.
- Pada layar lebar kedua grafik dapat berdampingan; pada layar kecil ditumpuk tanpa memotong nama kategori atau angka.

**E. Keluaran yang ditetapkan:**

- **Excel (.xlsx):** ringkasan BBM, tabel jumlah aset per Jenis, dan jumlah laporan per Kondisi. Cantumkan periode laporan, wilayah, **tanggal acuan aset posisi hari ini**, serta waktu pengambilan hasil; bukan unduhan database atau daftar detail operasional. PDF/Print juga wajib membedakan kedua dasar tanggal/satuan.
- **PDF dan Print:** ringkasan Executive Dashboard dengan judul, konteks filter, waktu pengambilan data, angka, dan kedua grafik dalam tata letak ramah cetak. Navigasi dan tombol aplikasi tidak menjadi isi laporan cetak.
- Keluaran memakai **hasil ringkasan yang sama dengan tampilan saat aksi dimulai**, termasuk filter, angka/grafik, dan waktu pengambilan datanya; bukan membaca ulang sumber lalu diam-diam menghasilkan angka/konteks berbeda. Contoh: hasil layar berisi 100 laporan; User kemudian menghapus satu laporan; ekspor hasil layar tersebut tetap 100 dengan waktu pengambilan yang sama. Setelah **Muat Ulang**, hasil baru menjadi 99 apabila masih sesuai filter.
- Server membentuk atau memverifikasi salinan hasil agregat beserta konteks/waktunya dan memeriksa sesi/peran ketika hasil tersebut diekspor. Jangan mempercayai angka, label filter, atau penanda hasil yang dapat diubah client. Penanda hasil internal tidak menambah kolom bisnis atau menjadi Kode Unit; ini salinan ringkasan untuk tampilan/ekspor, **bukan pengembalian model snapshot aset bulanan** atau pemulihan laporan yang dihapus.
- Saat aksi dimulai, hasil/filter/waktu yang dipilih diikat menjadi satu konteks keluaran. Pergantian filter atau Muat Ulang setelah itu tidak mengubah konteks file/cetakan yang sedang dibuat. Jika hasil terpilih tidak tersedia atau tidak dapat diverifikasi lagi, tampilkan kesalahan dan minta **Muat Ulang**; jangan mengekspor data terbaru sebagai pengganti tanpa memperbarui tampilan.
- **Excel/PDF/Print tidak tersedia selama memuat, setelah gagal, atau ketika hasil tidak cocok dengan filter aktif.** Kegagalan keluaran tidak mengubah laporan sumber dan tidak dianggap keluaran berhasil. Seluruh hasil yang berhasil adalah salinan tanpa penulisan kembali ke database.
- **Tidak ada keluaran/salinan Google Sheets pada lingkup yang disepakati.** Google Sheets tetap database. Hak Excel/PDF/Print adalah **Admin dan Viewer**; User Kebun tetap tidak memilikinya.

**F. Batas isi Executive Dashboard:**

- Tidak menampilkan tabel rinci, identitas tiap alat, daftar operator, uraian pekerjaan/kegiatan, kartu jumlah Progres/Selesai, atau panel penjelasan proses data. Pemeriksaan catatan, Detail baca-saja dan penghitung administratif Progres/Selesai mengikuti **Data Monitoring pada 7.6.4**; laporan individual lengkap Selesai mengikuti **Rekap Monitoring pada 7.6.5**. Ini rujukan ke ketentuan yang sudah ada, bukan pembahasan fitur atau kewajiban kartu baru (#165).
- Tiga kelompok angka pada bagian C tetap ada di Executive Dashboard. Pernyataan memindahkan bagian ringkasan/KPI sebelumnya dipahami sebagai memindahkan detail/status dan pembahasan proses, **bukan menghapus angka ringkas yang baru diminta**.
- Dokumentasi rumus/penyaringan dalam PRD adalah acuan implementasi; bukan teks penjelasan proses yang harus ditampilkan pada halaman Executive Dashboard.
- Dua diagram batang horizontal dan keluaran Excel (.xlsx)/PDF/Print tetap sesuai #66–#70, dengan sumber/label grafik Jenis diganti oleh #82. Tidak menambahkan konsumsi aktual, grafik lain, kondisi aset terakhir, atau keluaran Google Sheets.
- Tidak ada Input, Edit, Hapus, Import, atau persetujuan laporan operasional oleh Admin maupun Viewer. Export/Unduh dan Print tetap berupa salinan tanpa perubahan data sumber. Audit otomatis boleh mencatat permintaan keluaran Viewer tanpa memberi Viewer akses mengubah atau melihat Log Aktivitas.

**G. Muat Ulang, pemuatan, dan konsistensi hasil:**

1. Muat data saat halaman dibuka, filter berubah, atau **Muat Ulang** ditekan. Muat Ulang mempertahankan seluruh filter yang dipilih, termasuk tanggal; tidak mengembalikan filter ke hari ini/nasional. Default hari ini diterapkan ketika halaman pertama kali dibuka.
2. Pada pemuatan sukses, bentuk **satu paket hasil terverifikasi** yang berisi agregat master aset dan agregat laporan beserta konteks/waktu/tanggal acuan masing-masing, lalu perbarui seluruh angka/grafik bersama. Tidak mencampur dua versi yang berubah di tengah pembacaan; mekanisme verifikasi ditetapkan pada rancangan teknis. Jumlah aset lima Jenis harus sama dengan total aset master wilayah tersebut, **bukan** total laporan empat Kondisi. Jika salah satu sumber gagal atau tidak dapat dipastikan, paket belum berhasil dan keluaran tidak tersedia.
3. Setiap permintaan memiliki penanda urutan/konteks internal. Hanya respons dari **permintaan terbaru** yang masih sesuai sesi, halaman, dan filter aktif yang boleh mengganti tampilan. Respons lama diabaikan, termasuk ketika filter sama tetapi permintaan Muat Ulang yang lebih baru sudah dimulai. Respons yang datang setelah logout/sesi berakhir tidak mengembalikan akses.
4. Saat menunggu, tampilkan indikator memuat dan nonaktifkan Excel/PDF/Print. Jangan mencampur angka/grafik lama dengan sebagian hasil baru atau menampilkan hasil filter sebelumnya seolah-olah sesuai filter aktif.
5. Jika pemuatan gagal, tampilkan pesan **Gagal memuat data** dan opsi mencoba lagi melalui Muat Ulang; jangan mengganti kegagalan dengan angka 0 atau grafik kosong yang diklaim sebagai hasil sukses. Waktu terakhir sukses tidak diganti dengan waktu kegagalan. Hasil lama, jika masih diperlihatkan, wajib ditandai sebagai hasil sebelumnya beserta konteks/waktu aslinya dan tidak boleh diekspor dari keadaan gagal.
6. Nilai **0** hanya setelah pembacaan sumber berhasil. BBM/Kondisi 0 tidak berarti Kebun tidak memiliki aset. Aset 0 berarti belum ada master yang berlaku untuk wilayah/klasifikasi itu, bukan bukti fisik semua alat tidak ada. Tidak satu pun menyatakan seluruh laporan telah lengkap atau seluruh aset tidak beroperasi.
7. Input/Edit/Hapus/status User menginvalidasi cache laporan; Tambah/penetapan Hapus master menginvalidasi cache aset/dropdown terkait. Penambahan laporan tidak menambah master; Hapus laporan tidak mengurangi aset. Cache aset memperhitungkan pergantian hari, Berlaku Mulai, dan Tanggal Penghapusan Asia/Jakarta. Mulai tanggal penghapusan, pemuatan baru tidak menghitung aset tersebut tanpa perlu laporan/aksi Hapus kedua. Muat Ulang mengambil hasil terbaru; tidak menjanjikan push ke layar terbuka. Hasil lama tetap berlabel tanggal acuannya dan perlu Muat Ulang.
8. **Data diperbarui pada** memakai waktu pengambilan data yang berhasil menurut server Asia/Jakarta, bukan waktu perubahan terakhir salah satu laporan, waktu respons diterima browser, atau waktu file diunduh. Jika hasil dipakai ulang, konteks dan waktu pengambilan aslinya tetap melekat. Hasil lama yang dipilih untuk ekspor sesuai bagian E tidak dianggap data terbaru setelah perubahan sumber.
9. Permintaan baca, Muat Ulang, dan keluaran selalu memeriksa sesi/peran **Admin atau Viewer** di server sebelum mengembalikan hasil. Parameter filter diperiksa terhadap periode dan hierarki CRO/Regional/Kebun yang sah; manipulasi parameter tidak memberi User Kebun akses nasional. Cache/penanda hasil tidak melewati pemeriksaan sesi dan cakupan akses.

**H. Skenario verifikasi minimum:**

| Skenario | Hasil yang diharapkan |
|---|---|
| Admin/Viewer memuat 100 laporan; User menghapus 1 Selesai yang sesuai filter | Tampilan terbuka tetap hasil 100 dengan waktu aslinya; ekspor hasil itu tetap 100. Muat Ulang menghasilkan 99 dan waktu pengambilan baru. |
| Filter Aceh diminta, lalu Sumut; respons Aceh tiba terakhir | Tetap menampilkan Sumut; respons Aceh tidak mengubah angka/grafik/waktu. |
| Muat Ulang dua kali untuk filter sama; respons pertama tiba terakhir | Hanya respons permintaan terbaru yang dipakai. |
| Koneksi/permintaan gagal saat filter berubah | Tampilkan gagal memuat, bukan 0 atau hasil filter lama yang dianggap baru; Excel/PDF/Print tidak tersedia. |
| Pembacaan sukses tetapi tidak ada laporan Selesai yang sesuai | BBM/Kondisi 0 dengan keadaan kosong laporan; jumlah aset tetap dari master, dapat > 0. Ekspor hasil sah ini boleh untuk Admin/Viewer. |
| Master berisi 12 aset berlaku, periode berisi 360 Selesai | Lima Jenis berjumlah 12 aset posisi hari ini; empat Kondisi berjumlah 360 laporan periode. Tidak dianggap selisih/kesalahan; grafik/keluaran memakai satuan dan tanggal acuan berbeda yang jelas. |
| Periode laporan diubah dari satu hari ke satu tahun, wilayah sama | BBM/Kondisi berubah sesuai laporan; jumlah aset posisi hari ini tetap. |
| Aset berlaku besok, lalu hari server berganti | Belum dihitung hari ini; masuk pada pemuatan sukses hari berlakunya tanpa perlu laporan baru. Cache usang tidak boleh mempertahankan hitungan lama. |
| Viewer memakai Excel/PDF/Print lalu mencoba Edit/Hapus atau mengakses pengelolaan sistem | Keluaran laporan yang sah diizinkan; Edit/Hapus/Master/Akses/Pengaturan/Log Aktivitas tetap ditolak. |
| User Kebun memanggil permintaan Executive nasional atau keluaran secara langsung; sesi lain kedaluwarsa | Server menolak sesuai sesi/peran; tidak mengembalikan data atau file. |

### 7.6.1 Aturan Global Filter & Periode Data Harian (revisi 18 Oktober 2026)

1. **Tahun wajib** dipilih. Pengguna kemudian dapat memilih **Bulan** *atau* **Kuartal**, bukan keduanya sekaligus. Memilih Bulan harus mengosongkan Kuartal; memilih Kuartal harus mengosongkan Bulan.
2. Konteks periode/wilayah diterapkan konsisten pada angka dan grafik di setiap halaman. **Executive Dashboard tetap mengikuti Tanggal/default hari ini pada 7.6**. **Monitoring Alat Admin/Viewer** kini memiliki Tanggal opsional dan default bulan berjalan/Tanggal kosong sesuai persetujuan 7.6.6, bukan karena otomatis menyalin Executive. Dashboard/Rekap BBM serta halaman laporan lain mengikuti ketentuannya sendiri; filter User Kebun tetap 7.9–7.10.
3. Data dan agregat membaca catatan yang **TANGGAL operasionalnya berada dalam konteks filter aktif**. Pada tampilan Bulan, seluruh laporan harian bulan tersebut termasuk input susulan diperhitungkan; tidak membawa data dari bulan di luar filter.
4. Total estimasi liter/Kondisi laporan Selesai mengikuti periode operasional. **Jumlah aset** Executive/Dashboard Monitoring berasal dari Master Alat Kebun **selalu posisi hari ini**, terlepas Tahun/Bulan/Kuartal/Tanggal laporan (#82–#83). Stok ini tidak dijumlahkan antarhari/bulan dan bukan snapshot laporan bulan terakhir. Label tanggal acuan aset wajib berbeda dari periode laporan.
5. Contoh valid: Tahun = `2026`, Bulan = `Juni`, CRO = `CRO 6`, Regional = `Regional Kalbar`, Kebun = `CP1`. Data yang dibaca adalah seluruh laporan bertanggal operasional Juni 2026 untuk CP1, termasuk yang disubmit belakangan. Contoh `Bulan = Juni` dan `Kuartal = Q1` tidak valid karena filter periode saling eksklusif. Contoh wilayah harus mengikuti relasi Master; CP1 tidak ditempatkan pada Regional Riau 1/CRO 2.
6. Untuk **User Kebun**, Kode Kebun dikunci dari sesi login Regional → Kebun → Password (CRO tidak menjadi bagian alur login, lihat keputusan #24 pada Lampiran B). Seluruh hasil otomatis terbatas pada Kebun tersebut. **Data Monitoring** mengikuti Bagian 7.9: hanya Status Penginput, Tanggal, dan Bulan, dengan tahun terkandung dalam nilai Bulan. **Rekap Monitoring** mengikuti Bagian 7.10: hanya Tanggal, Bulan, dan Tahun, tanpa Kuartal atau filter Status Penginput. Admin dan Viewer dapat memakai seluruh Global Filter (termasuk CRO) sesuai hak aksesnya.
7. Agregat **laporan** Modul 1 hanya menghitung Selesai sesuai 7.7. Jumlah aset master tidak bergantung pada Status Penginput; bukan pengecualian untuk memasukkan Progres ke agregat laporan.
8. **Urutan CRO numerik #104/#116:** setiap daftar pilihan CRO serta tampilan/keluaran Admin/Viewer yang mengelompokkan/mengurutkan CRO memakai urutan angka **CRO 1 → CRO 2 → … → CRO 10 → CRO berikutnya yang resmi terdaftar**. Sepuluh CRO adalah data awal, bukan batas pilihan. Gunakan nilai urutan angkanya, bukan perbandingan teks label yang dapat menghasilkan CRO 1 → CRO 10 → CRO 2. Kode CRO tetap identitas teks yang sama, bukan diubah/dinomori ulang. Pada laporan, urutkan seluruh hasil sebelum pagination dan gunakan urutan yang sama pada unduhan/cetakan. Pengelompokan Regional/Kebun dan perhitungan tidak berubah; aturan ini tidak menambah CRO pada login/navigasi User.

### 7.6.2 Tanpa Search dalam Lingkup Saat Ini

Executive Dashboard, ketiga halaman Monitoring Alat Admin/Viewer, Dashboard/Rekap BBM, Monitoring/Rekap User, Master yang telah disepakati dan Log Aktivitas **tidak menyediakan Search/pencarian teks**. Gunakan filter yang telah ditetapkan masing-masing halaman. Input/Edit tetap form laporan, bukan halaman pencarian baru.

Acuan Global Search lama hanya riwayat pada Lampiran B; bukan fitur cadangan yang harus diimplementasikan, bukan kewajiban debounce Search atau alasan membuka data nasional. Penyaringan data/validasi otorisasi tetap server-side menurut Role dan Kode Kebun sesi.

### 7.6.3 Dashboard Monitoring Alat Admin/Viewer — Matriks Rincian & Kondisi (disepakati 19 Oktober 2026)

**Pemisahan fungsi (#72, diperbarui #83–#84):** Dashboard menampilkan jumlah aset saat ini per Rincian dari master, serta kondisi **laporan periode** melalui matriks/grafik. Data Monitoring memeriksa kedua status dengan Detail baca-saja; Rekap menyajikan laporan individual Selesai lengkap. Laporan tetap membaca `DATA_MONITORING_ALAT_BERAT`, bukan membuat entitas operasional baru. Admin/Viewer boleh baca serta Excel (.xlsx)/PDF/Print, tanpa Input/Edit/Hapus/Import/persetujuan/perubahan status. Pengelolaan Master Alat oleh Admin terpisah dari hak ubah laporan.

**Isi Dashboard (#73):**

- **Di atas matriks**, tampilkan **Jumlah Aset Saat Ini per Rincian Alat**, dengan tanggal acuan hari ini Asia/Jakarta. Hitung ID Master Alat yang sudah berlaku pada Kebun/wilayah serta Jenis/Rincian terpilih. Pada satu Kebun, tampilkan aset tiap Rincian Kebun itu; pada Regional, jumlahkan aset Kebun di Regional; prinsip yang sama berlaku bagi CRO/Nasional. Nilai 0 hanya setelah pembacaan master sukses. Filter periode laporan tidak mengubah stok aset ini. Tampilkan semua Rincian dalam klasifikasi yang difilter, termasuk yang bernilai 0, tanpa isian jumlah manual.
- Tampilan utama adalah **matriks Rincian Alat × empat Kondisi**, dikelompokkan menurut **Mesin, Alat Berat, Alat Angkut, Alat Langsir, Kendaraan Operasional**. Kolom matriks: **Rincian Alat, Jumlah Laporan Selesai, Baik, Rusak Ringan, Rusak Sedang, Rusak Berat**, serta aksi **Lihat Data**.
- Baris mengikuti seluruh Rincian master sesuai filter Jenis/Rincian, termasuk tambahan baru; urutan mengikuti kelompok Jenis dan urutan Rincian pada 7.5/7.10/10.5.4, tanpa batas 23 baris. Nilai kategori tanpa laporan adalah 0 setelah pembacaan sukses. Subtotal kelompok Jenis berasal dari jumlah baris di kelompok tersebut, bukan inventaris aset atau KPI baru.
- Seluruh nilai adalah **COUNT Record ID berbeda berstatus Selesai** yang sesuai periode/wilayah/alat. Setiap laporan hanya masuk satu Rincian dan satu Kondisi. Pada setiap baris, `Jumlah Laporan Selesai = Baik + Rusak Ringan + Rusak Sedang + Rusak Berat`; subtotal dan total mengikuti kumpulan laporan yang sama, bukan halaman pagination tertentu.
- **Grafik kondisi per Rincian** menjadi pendamping matriks berupa **diagram batang horizontal bertumpuk** (#99). Satu batang untuk setiap Rincian resmi dalam filter, dengan empat segmen berurutan **Baik → Rusak Ringan → Rusak Sedang → Rusak Berat**. Urutan Rincian mengikuti matriks; sumbu mendatar dimulai dari 0 dan memakai jumlah laporan Selesai absolut/bilangan bulat, bukan normalisasi 100%. Panjang total batang sama dengan Jumlah Laporan Selesai baris matriks; nilai tiap segmen sama dengan sel Kondisi terkait. Rincian bernilai 0 tetap tersedia dengan label/angka 0, bukan batang data contoh.
- Grafik memakai filter/hasil pemuatan yang sama dengan matriks, tanpa Progres, klaim RFU/kesiapan/aset unik/kondisi terakhir, atau konsumsi aktual. Legenda empat Kondisi, nama Rincian, dan angka dapat dibaca tanpa bergantung pada warna/hover; segmen memakai warna semantik Kondisi resmi 13.1.1, bukan warna kategori Rincian. Tata cetak/layar kecil menjaga keterbacaan seluruh kategori dan angka; bentuk grafik Executive tidak berubah.
- Warna Kondisi/Status mengikuti token semantik resmi 13.1/13.1.1. Label/badge Rincian menggunakan warna visual Rincian pada Master, tidak menggantikan makna warna Kondisi. Tipografi Poppins serta navigasi/tabel responsif mengikuti standar UI proyek.
- Header memuat konteks periode/wilayah/alat, penjelas **Laporan Selesai**, waktu data, **Muat Ulang**, **Excel (.xlsx), PDF, Print**. Filter/default mengikuti 7.6.6; pemuatan/keluaran mengikuti 7.6.7. Tidak ada Search atau filter Status Penginput pada Dashboard ini.
- Blok aset mengecualikan master sejak Tanggal Penghapusan menurut 10.2.7. Matriks/grafik tetap membaca laporan Selesai yang tersimpan, termasuk laporan aset tersebut sebelum dikeluarkan. Jangan menyaring laporan historis berdasarkan status aktif master hari ini.
- **Bukan satu penyebut yang sama:** contoh 4 aset GENSET saat ini dan 120 laporan GENSET Selesai dalam sebulan sah. Angka stok tidak menjadi total kolom Kondisi, persentase kondisi/kesiapan, atau indikator kelengkapan. Belum ada aturan memilih kondisi terakhir dari satu aset; jangan menyimpulkan seluruh aset telah dilaporkan dari kesamaan jumlah.

**Lihat Data dari matriks:**

1. Aksi dari satu Rincian membawa Tahun, Bulan/Kuartal, Tanggal bila dipakai, CRO/Regional/Kebun, Jenis, dan Rincian yang sedang ditinjau ke **Data Monitoring Admin/Viewer**.
2. Jika aksi berasal dari satu sel Kondisi, bawa juga Kondisi tersebut; jika dari total Rincian, Kondisi = Semua. **Status Penginput wajib = Selesai**, bukan default Semua. Status Operasional = Semua karena tidak menjadi filter Dashboard ini; jangan membawa filter pemeriksaan lama yang tidak berasal dari konteks Dashboard.
3. Data Monitoring memakai konteks tersebut dan halaman pertama. Jika sumber belum berubah, jumlah hasil sama dengan hitungan matriks yang dipilih. Jika User telah mengubah/menghapus/menambah data, hasil pemuatan terbaru boleh berbeda dan harus memiliki konteks/waktu pengambilan yang jelas, bukan dipaksakan sama dengan hasil lama.
4. Dari daftar, Admin/Viewer hanya membuka **Detail** baca-saja. Aksi ini bukan akses ke form Input/Edit User Kebun.

### 7.6.4 Data Monitoring Alat Admin/Viewer — Catatan Individual & Detail (disepakati 19 Oktober 2026)

**Tujuan (#74):** memeriksa laporan lintas Kebun satu per satu. Setiap Record ID tetap satu catatan; atribut Type Unit/tahun/nomor opsional yang sama tidak menggabungkan baris. **Progres dan Selesai** dapat ditampilkan. Default saat membuka halaman tanpa konteks adalah **Status Penginput = Semua**; konteks dari Lihat Data Dashboard memakai Selesai sebagaimana 7.6.3.

**Kolom utama daftar:**

| Urutan | Kolom | Perilaku |
|---|---|---|
| 1 | **Tanggal Operasional** | Dari TANGGAL, bukan waktu submit. |
| 2 | **Kebun dan Regional** | Identitas wilayah laporan; cakupan CRO tersedia pada konteks filter dan Detail. Pengelompokan/otorisasi memakai kode, bukan kemiripan nama. |
| 3 | **Rincian Alat** | Rincian resmi; Jenis dapat menjadi teks pendamping dari mapping yang tersimpan. |
| 4 | **Type Unit** | Teks laporan, bukan identitas aset unik. |
| 5 | **Kondisi** | Empat nilai resmi dengan label/pill konsisten. |
| 6 | **Status Operasional** | OPERASI, TIDAK OPERASI, atau STANDBY; terpisah dari Kondisi dan Status Penginput. |
| 7 | **Nilai Meter dan Satuan** | Koma dua desimal dengan KM/HM/JAM yang sesuai. |
| 8 | **Estimasi Kebutuhan BBM** | LITER dalam Liter, koma dua desimal; bukan konsumsi aktual. |
| 9 | **Operator Inti** | Boleh kosong; tampilkan penanda netral, bukan nama Pembantu Operator atau nama buatan. |
| 10 | **Status Penginput** | Progres atau Selesai, hanya sebagai informasi/filter. |
| 11 | **Detail** | Tombol membuka catatan baca-saja berdasarkan Record ID. |

**Detail catatan:**

- Tampilkan identitas laporan dan wilayahnya, Rincian/Jenis/Type Unit, Tahun Perolehan, No. Mesin/Rangka, Kondisi, meter/satuan/faktor konsumsi/Liter, Status Operasional, kedua operator, SIO/SIM, uraian pekerjaan, keterangan rusak, uraian kegiatan, Status Penginput, Record ID, AKTOR INPUT, TIMESTAMP INPUT, dan TIMESTAMP UPDATE. Metadata tampil baca-saja; bukan isian atau kolom bisnis baru.
- Detail dibuka dalam modal/panel baca-saja di Data Monitoring. Tidak ada Simpan, Edit, Hapus, Ubah Status, Setujui, Tolak, atau Input Data Baru. Jika laporan perlu diperbaiki, perbaikan tetap oleh User Kebun sesuai RBAC; tidak menambahkan alur persetujuan Admin.
- Server memeriksa sesi/peran serta mencari catatan berdasarkan Record ID. Jika catatan telah dihapus/tidak tersedia, tampilkan pemberitahuan dan minta Muat Ulang daftar; jangan membuka catatan lain berdasarkan nomor urut. Jika nilai telah berubah sejak daftar dimuat, jelaskan pembaruan dan tampilkan waktu data yang benar, tidak mengklaim versi lama sebagai data terkini.
- Tahun/nomor/Operator/SIO/SIM/uraian opsional yang kosong tidak diberi tanda kesalahan. Penanda kosong dibedakan dari angka 0 yang sah. Detail tidak menjadi jalur melihat atau mengubah Log Aktivitas bagi Viewer.

**Urutan, penghitung, dan tindakan:**

- Daftar diurutkan **TIMESTAMP INPUT menurun → Record ID** sebagai pembanding stabil, lalu dipaginasi di server. Edit tidak membuat laporan baru atau menaikkan urutan berdasarkan TIMESTAMP UPDATE. Input susulan bertanggal lama bisa berada di atas menurut waktu masuk tetapi tetap mengikuti filter TANGGAL operasional.
- Saat berpindah halaman, baris dan jumlah hasil tetap merujuk hasil pemuatan yang sama sesuai **#79/7.6.7**. Jangan menyisipkan halaman dari versi sumber yang berbeda; jika konsistensinya tidak dapat dipastikan, beri pemberitahuan dan minta Muat Ulang, lalu setelah berhasil kembali ke halaman pertama dengan filter tetap.
- Tampilkan jumlah hasil; bila menampilkan pembagian Progres/Selesai, keduanya merupakan **penghitung administratif** dari seluruh hasil filter aktif, bukan KPI kondisi/aset/BBM. Contoh filter Semua: 12 laporan = 8 Selesai + 4 Progres. Jika Status Penginput dipersempit, penghitung juga mengikuti filter itu; jangan diam-diam memakai konteks berbeda.
- Tabel detail boleh menampilkan nilai Liter laporan Progres, tetapi tidak menjumlahkannya ke KPI/grafik BBM atau Kondisi. Tidak menambahkan kartu total BBM campuran Progres/Selesai di halaman pemeriksaan ini.
- Aksi halaman hanya **Muat Ulang, Excel (.xlsx), PDF, Print**, filter/pagination, serta **Detail**. Tidak ada Search. Filter/default pada 7.6.6 dan aturan keluaran seluruh hasil filter pada 7.6.7.
- **Kolom unduhan/cetakan #100:** Excel/PDF/Print memakai **10 kolom informasi urutan 1–10** pada daftar di atas, dalam urutan yang sama dan seluruh hasil filter terverifikasi. Kolom ke-11 adalah tombol Detail di aplikasi dan **tidak dimasukkan** sebagai kolom file/cetakan atau tautan pembuka form. Detail tetap baca-saja di aplikasi; keluaran Data Monitoring bukan unduhan otomatis seluruh 29 kolom dan bukan Rekap lengkap.

### 7.6.5 Rekap Monitoring Alat Admin/Viewer — Laporan Individual Lengkap Selesai (revisi 22 Oktober 2026)

**#84 menggantikan format agregat #75; #101 menambahkan Keterangan Rusak sehingga menjadi 23 kolom.** Rekap khusus **Admin/Viewer**, hanya laporan **Selesai**, satu Record ID = satu baris. Progres tidak masuk dan tidak ada filter Status Penginput. Data Monitoring tetap halaman pemeriksaan kedua status/Detail; Rekap menjadi tabel laporan lengkap yang dapat diunduh/dicetak. Rekap User Kebun pada 7.10 **tidak diubah**. Keterangan Rusak berasal dari kolom laporan yang sudah ada, bukan isian/kolom database baru.

**Kolom dan urutan tetap:**

| No. | Kolom tampilan | Sumber / makna |
|---|---|---|
| 1 | **No** | Nomor urut hasil setelah filter/pengurutan, berlanjut antarhalaman; bukan Record ID/ID master. |
| 2 | **Tanggal Input** | **TANGGAL operasional pilihan User**, bukan TIMESTAMP INPUT. Gunakan penjelas header “Tanggal operasional” agar tidak tertukar dengan waktu submit. |
| 3 | **Nama Kebun** | NAMA KEBUN laporan. |
| 4 | **Rincian** | RINCIAN laporan. |
| 5 | **Jenis Alat** | JENIS ALAT laporan. |
| 6 | **Type Unit** | Label TYPE UNIT yang tersimpan pada laporan. |
| 7 | **Tahun Perolehan** | Boleh kosong. |
| 8 | **No Mesin** | Boleh kosong. |
| 9 | **No Rangka** | Boleh kosong. |
| 10 | **Kondisi** | Baik / Rusak Ringan / Rusak Sedang / Rusak Berat. |
| 11 | **Keterangan Rusak** | KETERANGAN RUSAK tersimpan; wajib ketika Kondisi bukan Baik, opsional jika Baik. Ditampilkan utuh pada laporan, bukan digantikan label Kondisi. |
| 12 | **Nilai Meter** | Angka koma dua desimal. |
| 13 | **Liter** | LITER otomatis; beri penjelas **Estimasi Kebutuhan BBM**, satuan Liter, bukan konsumsi aktual. |
| 14 | **Faktor Konsumsi BBM** | Angka koma dua desimal; satuan faktor mengikuti Satuan meter. |
| 15 | **Satuan** | KM / HM / JAM. |
| 16 | **Operasi/Tidak Operasi/Standby** | Status Operasional: OPERASI / TIDAK OPERASI / STANDBY. |
| 17 | **Operator Inti** | Opsional. |
| 18 | **Pembantu Operator** | Opsional, independen dari Operator Inti. |
| 19 | **SIO/SIM** | Teks opsional. |
| 20 | **Uraian Pekerjaan** | Teks opsional. |
| 21 | **Uraian Kegiatan** | URAIAN KEGIATAN UNIT, opsional; boleh kosong termasuk alat rusak/tidak berkegiatan. |
| 22 | **Regional** | Wilayah laporan dari kode yang tersimpan. |
| 23 | **CRO** | Wilayah laporan dari kode yang tersimpan. |

- Tidak lagi menggabungkan laporan menjadi satu baris wilayah/Rincian, dan tidak menampilkan kolom jumlah aset atau empat subtotal Kondisi sebagai pengganti detail. Type sama di banyak tanggal tetap tampil sebagai banyak laporan.
- Filter tetap 7.6.6: periode/wilayah serta Jenis/Rincian; tanpa Search. Header memuat periode, wilayah/alat, **Laporan Selesai**, waktu data, **Muat Ulang, Excel (.xlsx), PDF, Print**.
- Urutan wilayah yang sudah ditetapkan dipertahankan: **CRO menurut angka seluruh master terdaftar (#104/#116)** → Regional → Kebun, lalu kelompok Jenis/urutan resmi Rincian; di dalam kelompok urut **TANGGAL menaik → TIMESTAMP INPUT menaik → Record ID** agar stabil. Seluruh kelompok CRO 1 mendahului CRO 2 dan seterusnya, termasuk penambahan CRO setelah sepuluh data awal; jangan menempatkan CRO 10 di antara CRO 1 dan CRO 2 karena urutan teks. Filter satu Kebun menampilkan laporan Kebun itu saja. Pengurutan dilakukan sebelum pagination dan sama pada layar/Excel/PDF/Print.
- Excel memuat **23 kolom termasuk Keterangan Rusak** dan seluruh hasil filter. PDF/Print memakai urutan/isi yang sama, format landscape dengan pembagian kolom/halaman serta pengulangan identitas baris/header yang terbaca; tidak mengecilkan 23 kolom sampai tidak terbaca atau memotong kolom/uraian panjang diam-diam. Rincian tata cetak dan batas ukuran diuji sebelum implementasi selesai.
- **Makna tipe isian pada keluaran #101:** pertahankan Type Unit, No Mesin, No Rangka, SIO/SIM, nama, kode/label, dan uraian sebagai teks termasuk nol di depan; jangan ditafsirkan sebagai rumus. Nilai Meter/Faktor/Liter tetap angka dengan tampilan koma dua desimal; Tahun Perolehan berupa tahun tanpa desimal bila diisi, dan Tanggal Input tetap tanggal operasional. Nilai opsional kosong tetap kosong/penanda netral, tidak berubah menjadi 0; angka 0 yang sah tidak dikosongkan. Prinsip ini juga berlaku pada field yang sama di unduhan Data Monitoring, tanpa menambah kolomnya.
- Keterangan Rusak **masuk pada layar Rekap dan ketiga keluaran**, serta tetap tersedia di Detail Data Monitoring. Validasi laporan User tidak berubah. Status Selesai dinyatakan pada konteks; TIMESTAMP INPUT/UPDATE dan ID tidak menggantikan Tanggal Input atau menambah kolom tampilan. Urutan CRO kini numerik menurut #104/7.6.1, bukan perubahan identitas/hierarki.
- Sumber tetap laporan harian, bukan daftar master aset. Tidak membuat sheet laporan operasional baru atau penguncian periode. Input susulan/Edit/Hapus User dapat mengubah hasil pemuatan berikutnya; konsistensi pagination/ekspor seluruh hasil mengikuti 7.6.7, bukan hanya halaman terlihat.
- Pengunduhan Rekap ini tetap melalui tombol Excel/PDF/Print pada halaman yang sama. Tidak ada halaman laporan nasional duplikat atau Analisis Nasional terpisah menurut #112–#113; ini tidak mengubah sumber, kolom, atau format Rekap di atas.

### 7.6.6 Filter & Default Monitoring Alat Admin/Viewer (disepakati 19 Oktober 2026)

**Filter dasar tiga halaman (#76):**

| Filter | Aturan dan default |
|---|---|
| **Tahun** | Wajib; default tahun berjalan menurut Asia/Jakarta. |
| **Bulan / Kuartal** | Opsional dan eksklusif. Default Bulan berjalan, Kuartal kosong. Memilih salah satunya mengosongkan yang lain; tanpa keduanya dan tanpa Tanggal, cakupan seluruh Tahun terpilih. Tidak ada Semester. |
| **Tanggal** | Opsional, default **kosong**; berdasarkan TANGGAL operasional. Jika diisi harus berada dalam Tahun serta Bulan/Kuartal aktif. Berbeda dari Executive yang tetap default hari ini. |
| **CRO → Regional → Kebun** | Default Semua. Pilihan turunannya dibatasi induk; jika Regional Semua tetapi CRO tertentu dipilih, Kebun tetap terbatas CRO itu. Pilihan turunan yang tidak sesuai direset sebelum pemuatan. |

**Tambahan per halaman:**

| Halaman | Filter pemeriksaan | Status sumber |
|---|---|---|
| **Dashboard Monitoring Alat** | **Jenis Alat, Rincian Alat**; default Semua | Matriks/grafik laporan **Selesai**; aset terpisah dari master posisi hari ini. Tanpa filter Kondisi/Status Operasional/Status Penginput. |
| **Data Monitoring Alat** | **Jenis Alat, Rincian Alat, Kondisi, Status Operasional, Status Penginput**; default Semua | Progres/Selesai sesuai Status Penginput; default Semua kecuali konteks dari Dashboard. |
| **Rekap Monitoring Alat** | **Jenis Alat, Rincian Alat**; default Semua | **Selesai** tetap; tanpa filter Status Penginput. |

- Semua filter digabungkan **AND** dengan batas peran server. Rincian hanya menampilkan pilihan dalam Jenis terpilih; jika Jenis Semua, seluruh Rincian resmi tersedia. Mengubah Jenis mereset Rincian yang tidak sesuai.
- Khusus blok **aset saat ini** di Dashboard, hanya wilayah dan Jenis/Rincian yang menyaring master. Tanggal/Bulan/Kuartal/Tahun tetap menyaring laporan saja, sesuai jawaban pemilik #82–#83; tidak menjumlahkan stok sepanjang periode.
- Perubahan Tahun/Bulan/Kuartal menyelaraskan atau mengosongkan Tanggal yang keluar dari periode; input periode/wilayah/alat tidak sah ditolak sebelum hasil ditampilkan. Server memvalidasi kembali kombinasi, bukan hanya bergantung pada dropdown client.
- Default di atas berlaku ketika halaman pertama kali dibuka **dalam sesi tanpa konteks dari tautan**. Kembali/refresh pada sesi sah memakai filter terakhir per halaman menurut 6.4. Lihat Data membawa konteks eksplisit pada 7.6.3 yang mendahului preferensi tersimpan, bukan kembali ke default Semua/bulan berjalan. Muat Ulang mempertahankan seluruh filter, bukan kembali ke default.
- Perubahan filter kembali ke halaman pertama pada daftar yang dipaginasi. Filter periode/wilayah dan filter pemeriksaan dapat dikelompokkan secara visual agar mudah dipahami; tidak mengubah arti/kewajibannya.
- **Tidak ada Search/kotak pencarian teks atau pencarian global pada ketiga halaman Monitoring Alat Admin/Viewer.** Pencarian Type Unit/Operator tidak ditambahkan pada revisi ini; kebutuhan pencarian baru memerlukan keputusan tersendiri, bukan otomatis menghidupkan acuan Search lama pada 7.6.2.
- Filter dan hak User Kebun pada 7.9–7.10 **tetap utuh**. Kontrol baru Admin tidak ditambahkan ke halaman User, dan default Executive hari ini tidak diubah.

### 7.6.7 Batas Data, Pemuatan, Pagination & Keluaran Monitoring (disepakati 19 Oktober 2026)

**Batas makna data (#77):**

1. Record ID mengidentifikasi laporan; ID Master Alat mengidentifikasi aset terdaftar. Jumlah aset berasal dari master, bukan deduplikasi teks Type/nomor opsional. Relasi master tidak otomatis menetapkan kondisi terakhir, riwayat/durasi rusak, larangan laporan ganda, atau kelengkapan harian. Laporan beratribut identik tetap tidak digabungkan. Tidak ada Kode Unit/generator/kalibrasi per Kode Unit.
2. Kondisi, Status Operasional, dan Status Penginput independen. Baik tidak harus OPERASI; STANDBY bukan nilai Kondisi; Selesai bukan berarti alat beroperasi. Tidak menambahkan validasi yang membatalkan kombinasi sah hanya berdasarkan asumsi tersebut.
3. Isian opsional kosong dan nilai 0 yang sah bukan temuan kesalahan. Laporan Selesai dengan meter/LITER 0 tetap masuk jumlah laporan/Kondisi. Jangan menyimpulkan tidak ada aset/laporan lengkap dari angka 0 atau keberadaan sebagian laporan.
4. Liter boleh dijumlahkan sebagai **estimasi** dari Selesai sesuai konteks. KM/HM/JAM tidak dijumlahkan bersama dan Faktor tidak dirata-ratakan langsung. Blok stok aset Dashboard hanya dari master posisi hari ini; tidak mencampurkan stok dengan jumlah laporan, KPI BBM campuran, RFU, atau konsumsi aktual.
5. Laporan periode lalu tetap dapat berubah akibat input susulan/Edit/Hapus User. Tidak menambahkan penutupan periode, persetujuan Admin, atau pelarangan Edit/Hapus User. Perubahan Master tidak menjadi perintah menulis ulang data historis. Ekspor/salinan hasil tidak mengunci sumber atau memulihkan laporan yang dihapus.

**Pemuatan, hak akses, dan performa (#78):**

- Tiga halaman memuat data saat dibuka, filter berubah, atau Muat Ulang ditekan. Tampilkan waktu pengambilan data sukses dari server Asia/Jakarta. Hanya respons permintaan terbaru pada sesi/halaman/konteks aktif yang diterapkan, termasuk beberapa Muat Ulang pada filter sama; respons lama atau respons setelah sesi berakhir diabaikan.
- Angka, matriks/grafik, jumlah hasil, dan baris tampilan yang dimuat sebagai satu hasil tidak boleh mencampur konteks/versi berbeda. Saat memuat/gagal atau hasil tidak sesuai filter, Excel/PDF/Print tidak tersedia. Gagal memuat menampilkan pesan/coba lagi melalui Muat Ulang, **bukan angka 0**. Nol/keadaan kosong hanya sesudah pembacaan sukses.
- Input/Edit/Hapus/perubahan status User mengubah sumber dan menginvalidasi cache terkait. Pemuatan sumber berikutnya saat membuka halaman, mengubah filter, atau Muat Ulang menggunakan sumber terbaru; Muat Ulang tidak menyajikan agregat usang. Perpindahan halaman pagination Data Monitoring tetap mengikuti versi hasil pada #79, bukan diam-diam memuat versi sumber berbeda. Invalidasi server tidak menjanjikan push/pembaruan otomatis tiap detik pada layar yang masih terbuka. Hasil lama tetap memiliki waktu pengambilan aslinya, bukan waktu klik/unduh.
- Perubahan Master Alat yang diizinkan serta pergantian hari/Berlaku Mulai juga memperbarui cache aset dan dropdown terkait. Dashboard mengambil master/laporan sebagai satu paket hasil terverifikasi sesuai 7.6.G, dengan tanggal acuan aset dan periode laporan yang berbeda tetapi jelas. Kegagalan satu sumber bukan hasil 0; Hapus laporan tidak menghapus aset dan penambahan aset tidak membuat laporan otomatis.
- Terapkan filter pada data yang berhak dibaca; hitung agregat/penghitung **seluruh hasil filter**, urutkan sesuai halaman, lalu lakukan pagination di server untuk daftar besar. Jangan menghitung dashboard/rekap hanya dari baris halaman terlihat. Jangan mengirim semua baris nasional ke browser hanya untuk menyembunyikan atau memaginasi di client.
- **Konsistensi antarhalaman Data Monitoring (#79, disepakati 21 Oktober 2026):** selama penelusuran pagination, seluruh baris halaman, urutan, jumlah hasil, dan waktu data merujuk satu hasil pemuatan yang sama. Penambahan, Edit/perubahan status, atau Hapus oleh User di antara permintaan halaman tidak boleh menyebabkan laporan berulang/terlewat karena halaman baru memakai versi sumber berbeda. Jika hasil lama masih tersedia dan dapat diverifikasi server, lanjutkan dengan hasil tersebut dan waktu pengambilan aslinya; perpindahan halaman bukan Muat Ulang sumber terbaru. Jika hasil itu tidak tersedia atau konsistensinya tidak dapat dipastikan lagi, jangan tampilkan halaman pengganti atau menafsirkannya sebagai 0. Beri pemberitahuan bahwa data perlu dimuat ulang, hentikan penelusuran versi yang tidak terverifikasi, dan nonaktifkan Excel/PDF/Print sampai pemuatan berhasil. **Muat Ulang** mengambil sumber terbaru, mempertahankan seluruh filter, dan kembali ke halaman pertama. Jangan mencampur halaman atau penghitung dari versi berbeda; respons versi lama yang tiba setelah Muat Ulang diabaikan. Mekanisme penyimpanan/verifikasi internal ditentukan pada tahap teknis, tanpa kolom bisnis baru atau kewajiban menaruh seluruh hasil di browser; ketentuan ini tidak mengubah alur User Kebun maupun pemeriksaan Detail berdasarkan Record ID pada 7.6.4.
- Gunakan pembacaan berkelompok dan minimalkan panggilan spreadsheet berulang. Cache harus memperhatikan peran/cakupan, filter, kebaruan, ukuran, dan invalidasi; bukan melewati otorisasi. Kapasitas, jumlah pengguna, ukuran keluaran, dan waktu respons diuji sebagai batasan proyek; target 100.000 baris bukan jaminan PDF/cetak nasional tanpa batas.
- Semua permintaan daftar/agregat, Detail, Muat Ulang, dan keluaran memeriksa sesi/peran Admin atau Viewer di server. User Kebun tidak dapat meminta data nasional melalui manipulasi filter/penanda hasil. Admin/Viewer tetap ditolak pada jalur Input/Edit/Hapus/ubah status laporan; Viewer tidak mendapat akses Master/Akses/Pengaturan/Log Aktivitas. Teks bebas dirender aman sesuai Bagian 13.

**Keluaran Excel (.xlsx), PDF, dan Print:**

- **Dashboard:** jumlah aset per Rincian posisi hari ini beserta tanggal acuan, serta matriks/subtotal/grafik horizontal bertumpuk laporan Selesai periode aktif, sama dengan layar. **Data Monitoring:** seluruh catatan yang lolos filter, termasuk Progres bila dipilih, dengan **10 kolom informasi urutan 1–10 pada 7.6.4 tanpa tombol Detail**, bukan agregat KPI Progres. **Rekap:** seluruh laporan individual Selesai dengan **23 kolom termasuk Keterangan Rusak** pada 7.6.5. Setiap keluaran memuat judul, filter, status sumber, dan waktu data; aset dan laporan tidak dicampur satu satuan.
- Cakupan adalah **seluruh hasil filter**, bukan hanya satu halaman tabel. Tindakan keluaran menjelaskan cakupan/jumlah hasil. Filter/pengurutan/baris yang dipilih saat aksi dimulai tidak berubah karena pengguna kemudian berpindah halaman/filter.
- Seperti Executive pada 7.6.E/G, keluaran memakai hasil/konteks/waktu yang dibentuk atau diverifikasi server, tidak mempercayai angka/penanda dari client. Perubahan sumber setelah tampilan dimuat tidak diam-diam menghasilkan file dengan angka/isi berbeda. Jika hasil yang sama tersedia dan sah, gunakan salinan tersebut; jika tidak dapat diverifikasi/tersedia lagi, minta Muat Ulang sebelum membuat keluaran pengganti.
- Pada daftar yang dipaginasi, konsistensi berlaku untuk **seluruh hasil filter**, bukan hanya baris yang pernah terlihat di browser. Mekanisme internal harus dapat memastikan versi/isi hasil lengkap; jika tidak dapat dipastikan, ekspor ditolak dengan permintaan Muat Ulang. Tidak mewajibkan seluruh data ditaruh di browser atau hanya mengandalkan cache sementara yang dapat hilang; rancangan penyimpanan/verifikasi internal ditentukan pada tahap teknis, bukan kolom bisnis tambahan.
- Rekap individual yang dipaginasi mengikuti prinsip konsistensi #79 yang sama: nomor urut, baris, jumlah hasil, dan keluaran mengacu satu hasil terverifikasi; hasil tidak tersedia meminta Muat Ulang ke halaman pertama dengan filter tetap, bukan menyisipkan versi baru.
- Bila cakupan melebihi batas teknis yang dibuktikan pengujian, jelaskan batas dan minta filter dipersempit. Jangan diam-diam memotong hasil menjadi halaman pertama atau mengklaim keluaran parsial sebagai seluruh hasil. Kegagalan keluaran tidak mengubah sumber dan tidak dicatat sebagai keluaran berhasil.
- Keluaran diizinkan bagi **Admin dan Viewer**, bukan User Kebun. Tetap berupa salinan tanpa Import/sinkronisasi balik atau unduhan spreadsheet database/akses hash password/log. Tidak ada keluaran Google Sheets. Permintaan keluaran dicatat otomatis dengan aktor/peran sesuai Bagian 11, tanpa memberi Viewer hak mengelola log.

### 7.6.8 Skenario Verifikasi Monitoring Alat Admin/Viewer

| Skenario | Hasil yang diwajibkan |
|---|---|
| Sumber berisi 50 Selesai dan 3 Progres sesuai periode/wilayah | Dashboard dan Rekap menghitung 50; Data Monitoring Status Semua memiliki 53 catatan dan pembagian administratif 50/3. |
| Matriks GENSET Rusak Berat = 1; terdapat pula 2 GENSET Rusak Berat berstatus Progres | Lihat Data membawa Status Selesai dan Kondisi Rusak Berat sehingga hasil 1 jika sumber belum berubah; bukan 3. |
| Dua laporan berbeda memiliki seluruh atribut sama | Tetap dua catatan/kontribusi sesuai Record ID; tidak disatukan atau dianggap satu aset teridentifikasi. |
| Meter 0, operator/tahun opsional kosong pada laporan Selesai | Tetap dihitung; kosong opsional bukan kesalahan dan 0 bukan kosong. |
| Laporan tanggal 1 disubmit tanggal 2 | Filter operasional tanggal 1 menemukan laporan; urutan Data Monitoring berdasarkan waktu submit sebenarnya. |
| User mengedit Selesai, memindah tanggal, mengubah ke Progres, atau menghapus | Pemuatan berikutnya mengikuti nilai/periode/status/keberadaan terbaru, tanpa duplikasi. Rekap historis dapat berubah; layar terbuka tidak dijanjikan push otomatis. |
| Hasil filter 100 catatan, satu halaman menampilkan 25 | Jumlah hasil/agregat berasal dari seluruh 100; ekspor Data Monitoring seluruh hasil berisi 100, bukan 25. |
| Setelah halaman 1 dimuat, User menambah/menghapus/mengedit laporan sebelum Admin/Viewer meminta halaman 2 | Jika hasil lama masih tersedia dan terverifikasi, halaman 2 serta jumlah hasil tetap memakai versi dan waktu data yang sama tanpa laporan berulang/terlewat. Jika tidak dapat dipastikan, halaman 2 pengganti tidak ditampilkan; beri pemberitahuan dan minta Muat Ulang. Setelah berhasil, kembali ke halaman 1 dengan filter tetap dan jumlah/baris terbaru; jangan mencampur dua versi. |
| Hasil pagination tidak tersedia atau tidak terverifikasi, lalu respons halaman lama tiba setelah Muat Ulang | Jangan menyatakan hasil 0 atau mengizinkan ekspor dari versi tidak terverifikasi. Respons lama diabaikan; hanya hasil pemuatan terbaru yang sah boleh mengganti daftar/jumlah/waktu data. |
| Filter berubah atau Muat Ulang berulang; respons lama tiba terakhir | Hanya respons terbaru diterapkan, tidak mencampur angka/baris/grafik/konteks/waktu. |
| Pemuatan gagal dibandingkan pembacaan sukses tanpa hasil | Gagal menampilkan kesalahan dan keluaran tidak tersedia; sukses kosong menampilkan 0/keadaan kosong dan keluaran kosong yang sah boleh dibuat. |
| Data berubah sebelum ekspor dan isi hasil lengkap lama tidak dapat diverifikasi lagi | Minta Muat Ulang; jangan ekspor nilai terbaru/halaman parsial sebagai hasil tampilan lama. |
| Filter Bulan/Kuartal aktif bersamaan, tanggal keluar periode, Regional/Rincian tidak cocok induk | Selaraskan pilihan sebelum pemuatan dan tolak parameter tidak sah di server; jangan memuat konteks campuran. |
| Buka Monitoring langsung, buka dari Lihat Data, lalu Muat Ulang | Langsung: bulan berjalan/Tanggal kosong; dari Dashboard: konteks dibawa dan Selesai; Muat Ulang mempertahankan filter. Executive tetap default hari ini. |
| Viewer meminta daftar/Detail/Excel/PDF/Print, lalu mencoba Edit atau akses Master/Log; User meminta nasional | Baca/keluaran Viewer yang sah diizinkan; aksi ubah/pengelolaan dan akses nasional User ditolak server. |
| Rekap Admin dibandingkan Rekap User dan laporan nasional lama | Admin/Viewer menampilkan individual Selesai dalam 23 kolom termasuk Keterangan Rusak; User tetap format 7.10 dan kedua status. Format agregat lama tidak dijalankan bersamaan. |
| Matriks GENSET berisi Baik 3, Ringan 2, Sedang 1, Berat 0 | Grafik GENSET satu batang horizontal bertumpuk total 6 dengan segmen 3/2/1/0, bukan 6 aset atau grafik 100%; grafik/matriks/keluaran sama. |
| Data Monitoring ditampilkan dengan 11 kolom termasuk tombol Detail | Excel/PDF/Print berisi 10 kolom informasi tanpa tombol/kolom Detail, meliputi seluruh hasil filter terverifikasi. |
| Laporan Selesai Rusak Berat memiliki Keterangan Rusak panjang | Rekap layar dan Excel/PDF/Print memuat keterangannya pada kolom setelah Kondisi, tidak hanya di Detail atau dipotong diam-diam. |
| Type/No Mesin bernilai teks dengan nol awal, isian opsional kosong, dan Liter 0 | Keluaran menjaga teks/nol awal, kosong tetap kosong, Liter tetap angka 0,00; teks pengguna tidak menjadi rumus. |
| Laporan operasional tanggal 1 disimpan tanggal 2, Progres kemudian menjadi Selesai | Tanggal Input Rekap Admin/Viewer tetap tanggal 1; setelah pemuatan baru tampil sebagai satu baris pada Record ID yang sama, bukan dua atau tanggal 2. |
| CP1 memiliki 4 GENSET, CP2 memiliki 3 GENSET di master berlaku | Filter CP1: 4 aset GENSET; Regional yang memuat keduanya: 7 ditambah Kebun lain yang sesuai. Mengubah periode laporan tidak mengubah aset posisi hari ini. Matriks Kondisi tetap menghitung laporan, bukan angka 4/7. |
| Laporan KM, HM, JAM berada pada hasil yang sama | Tidak ada total meter campuran/faktor rata-rata langsung atau klaim konsumsi aktual/RFU/aset unik. |

### 7.7 Logika Status Penginput Alat Berat (Selesai/Progres)

**Alur input.** Setiap input data baru oleh **User Kebun** memiliki dropdown wajib **Status Penginput**: **Progres** atau **Selesai**. Kedua status tetap dapat diedit oleh User Kebun pada Kebun sesinya sesuai RBAC. **Admin tidak menginput laporan operasional dan tidak boleh mengedit/menghapus laporan User Kebun**, termasuk mengubah statusnya. Status Penginput yang dapat dipilih sebagai filter Admin tidak mengubah status laporan sumber.

**Perilaku simpan User Kebun:** validasi berlaku untuk kedua status. **Progres tanpa konfirmasi**, sedangkan **Selesai wajib konfirmasi ringkasan setelah validasi**, pada Input maupun Edit, sesuai 7.4.3. Isian dipertahankan saat gagal sesuai 7.4.2; Selesai tetap dapat diedit.

**Sesudah simpan:** Input yang berhasil tetap berada di Input Monitoring dengan Kebun/tanggal dipertahankan dan isian alat dikosongkan sesuai 7.4.6. Edit yang berhasil tetap diselesaikan di Data Monitoring; aksi Edit baru dari versi form lama ditolak sesuai 7.4.5. Ketentuan berlaku untuk Progres maupun Selesai.

**Ringkasan administratif status.** Jumlah Progres/Selesai diperiksa pada **Data Monitoring Admin/Viewer** sesuai 7.6.4 sebagai penghitung catatan, bukan KPI kondisi/aset/BBM. Kartu status tidak ditempatkan pada Executive. **Matriks/grafik laporan** Dashboard dan Rekap Admin/Viewer hanya memakai Selesai; blok aset Dashboard terpisah dari status laporan.

**Efek terhadap KPI agregat (BBM & Kondisi/Rusak) — FINAL:**

| Status | Efek terhadap KPI Agregat (Total Estimasi Kebutuhan BBM, jumlah laporan berkondisi rusak, dsb.) |
|---|---|
| **Selesai** | Masuk agregat **laporan** BBM/Kondisi dan Rekap lengkap Admin/Viewer sesuai filter. Tidak menambah jumlah aset master. |
| **Progres** | Tidak masuk agregat laporan/Rekap Admin/Viewer. Tetap dapat tampil individual di Data Monitoring serta Rekap User sesuai aturan halamannya. Status ini tidak mengurangi aset master; penghitung administratif status bukan KPI BBM/Kondisi/aset. |

**Perubahan status.** Saat User Kebun yang berwenang berhasil menyimpan status **Selesai**, catatan masuk ke sumber perhitungan grafik/KPI/rekap Selesai Admin/Viewer pada filter yang sesuai; jika diubah kembali menjadi Progres, kontribusinya dikeluarkan. Status `Selesai` tetap dapat diedit sesuai RBAC. Hasil perhitungan baru mengikuti sumber terbaru, tetapi layar Executive/Monitoring yang masih terbuka diperbarui saat pemuatan berikutnya sesuai 7.6.G/7.6.7; tidak menjanjikan push otomatis. Admin dan Viewer tidak boleh mengubah status laporan buatan User Kebun.

**Sisi User Kebun.** Setelah input melalui halaman Input Monitoring, tersedia tombol **Edit** dan **Hapus Permanen** pada baris data Kebunnya di Data Monitoring. Edit membuka form lengkap tanpa berpindah halaman dan memperbarui Record ID yang sama, termasuk Progres ↔ Selesai, tanpa membuat baris baru. Hapus Permanen mengikuti konfirmasi dan pembatasan Kebun pada Bagian 7.9, untuk Progres maupun Selesai. Data Monitoring tetap tidak memiliki tombol Input Data Baru.

### 7.8 Alur Data (End-to-End)

**Prasyarat baru:** Admin menambahkan aset lewat Master Alat Kebun/Type pembeda/Berlaku Mulai. Tombol Hapus pada master memakai tanggal berlaku dan konfirmasi (10.2.7); mulai tanggal itu aset keluar dari daftar aktif/hitungan, bukan menghapus laporan User sebelumnya. Master menjadi sumber dropdown menurut tanggal operasional, bukan laporan operasional baru.

```
User Kebun (login: pilih Regional → Kebun → Password; lalu terkunci di Kebunnya)
   → Form Input Monitoring Alat Berat
   │  (halaman awal setelah login untuk User Kebun; tidak tersedia bagi Admin/Viewer)
   │  (Rincian dipilih → Type Unit wajib dari master Kebun sesi/tanggal operasional;
   │   Tahun Perolehan/No. Mesin/Rangka opsional;
   │   Nilai Meter & Faktor Konsumsi diisi user; Jenis Alat & estimasi LITER otomatis;
   │   Status Operasional & Progres/Selesai wajib dipilih; kedua operator opsional;
   │   Tanggal tidak melebihi hari berjalan Asia/Jakarta;
   │   Keterangan Rusak wajib jika Kondisi ≠ Baik)
   ▼
Validasi → Progres: langsung simpan / Selesai: konfirmasi ringkasan sebelum kirim
   → Penanda kiriman internal: periksa hasil kiriman yang sama terlebih dahulu (7.4.4)
      (sudah berhasil → kembalikan kepastian hasil tanpa menulis ulang)
   → Untuk kiriman baru: buat Record ID entri baru / gunakan Record ID yang sama saat Edit
   → Verifikasi master, versi, dan pasangan dalam penguncian tulis bersama (LockService)
   → Simpan DATA_MONITORING_ALAT_BERAT (29 kolom) + RELASI_LAPORAN_ASET
      + perubahan META_LAPORAN + bukti keberhasilan HASIL_KIRIMAN + audit keberhasilan
      bersama dalam satu spreadsheets.batchUpdate pada file yang sama (7.3.1/13.3.1)
      (Edit baru: Record ID tetap; versi usang ditolak; pasangan diperbarui jika aset diganti)
   → Input berhasil: tetap di Input Monitoring; pertahankan Kebun/tanggal, kosongkan isian alat
   → Edit berhasil: tetap di Data Monitoring; tutup form Edit dan perbarui daftar
   → Gagal/timeout: pertahankan isian selama form/sesi aktif; periksa status sebelum retry (7.4.2)
   → Pindah menu/tutup form/sesi berakhir: buang isian belum tersimpan, bukan laporan server
   ▼
Dashboard Admin/Viewer: baca laporan nasional sesuai periode/wilayah dan ketentuan halaman
Executive Dashboard: default hari ini + filter Tanggal/periode/wilayah; tanpa Search/detail laporan
   (aset per Jenis = master posisi hari ini; BBM/Kondisi = laporan Selesai periode terpilih)
   (dua diagram batang horizontal pada Executive; tanpa Input/Edit/Hapus laporan operasional;
    Monitoring mengikuti 7.6/8, pengelolaan Master/Log/Pengaturan mengikuti 10–12)
Executive Admin/Viewer: Muat Ulang mempertahankan filter; hanya respons terbaru ditampilkan
   → Excel (.xlsx)/PDF/Print memakai hasil ringkasan tampilan yang sama beserta filter/waktu data
   (tanpa perubahan sumber; gagal memuat bukan hasil 0; tanpa push otomatis tiap detik)
Monitoring Alat Admin/Viewer: default bulan berjalan, Tanggal kosong, wilayah/alat Semua; tanpa Search
   → Dashboard: aset per Rincian posisi hari ini di atas matriks; matriks/grafik = laporan Selesai periode
      → Lihat Data membawa periode/wilayah/alat/Kondisi serta Status Selesai
   → Data Monitoring: catatan individual Progres/Selesai (default Semua tanpa konteks), Detail baca-saja
   → Rekap Monitoring: 23 kolom laporan individual Selesai termasuk Keterangan Rusak; Tanggal Input = tanggal operasional
   → Filter/urut sebelum pagination; jumlah/ekspor dari seluruh hasil filter, bukan halaman terlihat
   (Muat Ulang, respons terbaru, waktu data, hasil ekspor konsisten; tanpa hak ubah laporan sumber)
User Kebun — tiga menu kerja berurutan, tanpa Dashboard User terpisah (#91):
   1. Input Harian (Input Monitoring): halaman awal/form laporan baru untuk Kebun sesi
   2. Monitoring (Data Monitoring): filter Status Penginput + Tanggal + Bulan,
      Edit lengkap / Hapus Permanen per Record ID
      (tanpa Search dan tanpa tombol Input Data Baru; tambah melalui Input Harian)
   3. Rekap Kebun (Rekap Monitoring User): dua kartu submit + filter Tanggal/Bulan/Tahun + tabel baca-saja
   (urut tanggal operasional menaik, lalu kelompok Jenis dan seluruh Rincian menurut urutan master per tanggal)
Logout tetap aksi keluar dengan konfirmasi, bukan halaman laporan keempat.
```

### 7.9 Data Monitoring User Kebun — Filter, Edit & Hapus Permanen (revisi 18 Oktober 2026)

Halaman **Data Monitoring Alat Berat** memakai nama menu **Monitoring** pada desktop/mobile User sesuai #91. Halaman ini menampilkan entri Kebun pada sesi login, bukan Dashboard Monitoring Admin/Viewer. Setiap Record ID merupakan satu entri terpisah untuk **seluruh Rincian Alat**. Kesamaan rincian, tipe, tahun perolehan, atau nomor mesin/rangka tidak menggabungkan baris.

**Susunan tabel Monitoring User ditetapkan ringkas (#147):**

| Kolom | Isi |
|---|---|
| **Tanggal** | Tanggal operasional pada kolom TANGGAL, bukan waktu submit. |
| **Rincian** | Rincian Alat tersimpan pada laporan. |
| **Type Unit** | Type yang dipilih dari master; boleh muncul lagi pada laporan harian berikutnya. |
| **Status Penginput** | Badge Progres atau Selesai pada catatan. |
| **Aksi** | Edit dan Hapus Permanen untuk Record ID yang dipilih. |

Tepat **lima kolom**; tidak menambahkan kolom No, Operator Inti, Kondisi, Jenis, Meter, Faktor, Liter, Kebun atau Detail pada daftar utama ini. Operator tetap opsional dan tersimpan, tersedia pada form Edit lengkap/Rekap Kebun, serta pada halaman Admin sesuai spesifikasinya. Ini menggantikan redaksi lama yang meminta Operator Inti muncul pada daftar Monitoring User, **bukan menghapus field laporan atau menyederhanakan form Edit**. Record ID tetap penanda internal per baris.

**Tidak ada tombol Input Data Baru pada halaman ini.** User menambahkan entri melalui halaman **Input Monitoring**, sedangkan Data Monitoring menyediakan daftar catatan, filter, muat ulang, pagination, **Edit**, dan **Hapus Permanen**.

**Hanya tiga kontrol filter yang ditampilkan, dengan urutan tetap:**

| Urutan | Filter | Perilaku |
|---|---|---|
| 1 | **Status Penginput** | Pilihan **Semua, Progres, atau Selesai**. Semua menampilkan kedua status; filter ini hanya menyaring daftar dan tidak mengubah status entri. |
| 2 | **Tanggal** | Menyaring tanggal operasional pada kolom TANGGAL, bukan timestamp input/update. Boleh dikosongkan untuk menampilkan seluruh tanggal pada Bulan terpilih. |
| 3 | **Bulan** | Memilih bulan beserta tahun dalam nilainya (`YYYY-MM`) untuk menentukan periode data. Tahun menjadi bagian pemilihan Bulan, tanpa kontrol Tahun terpisah. Bulan wajib dipilih; pembukaan pertama dalam sesi memakai bulan berjalan, kembali/refresh sesi sah memakai pilihan terakhir menurut 6.4. |

**Aturan tampilan dan penyaringan:**

- Tidak ada Search/kotak pencarian teks, filter Kondisi, filter Jenis Alat, atau filter Rincian Alat. Tidak ada kontrol CRO, Regional, Kebun, Tahun terpisah, Kuartal, atau filter lanjutan tersembunyi pada halaman ini.
- Status Penginput, Tanggal (jika diisi), dan Bulan diterapkan bersamaan (**AND**), ditambah batas Kebun dari sesi yang ditegakkan server-side. Tanggal yang dipilih harus berada dalam Bulan terpilih; pilihan yang bertentangan harus diselaraskan sebelum daftar dimuat.
- Saat filter berubah, daftar dimuat ulang dari halaman pertama; jumlah hasil dan pagination mengikuti filter aktif. Tidak ada hasil menampilkan keadaan kosong sesuai filter, bukan data Kebun/periode lain.
- Tidak adanya filter/kolom tambahan tidak menghapus informasi Kondisi, Jenis, Operator atau isian lain dari catatan; informasi tetap tersedia sesuai form Edit lengkap dan Rekap yang disepakati. Tabel utama tetap lima kolom di atas. Kode Unit dan FISIK tetap dihapus.
- Tombol Edit dan Hapus Permanen tersedia pada setiap entri Kebun sesi, termasuk Progres dan Selesai. Edit menggunakan Record ID yang sama; Hapus menghapus catatan dengan Record ID tersebut setelah konfirmasi. Import, Export, dan Print tetap tidak tersedia bagi User Kebun.
- Penyaringan daftar tidak mengubah aturan KPI: entri Progres tetap dapat dilihat, tetapi agregat hanya menghitung Selesai. Data Monitoring memakai tiga filter di atas. Filter Executive Dashboard Admin/Viewer mengikuti Bagian 7.6 tanpa Search; pencarian pada halaman lain mengikuti lingkup Bagian 7.6.2.

**Alur Edit di halaman Data Monitoring:**

1. User memilih **Edit** pada baris catatan yang akan diperbarui.
2. Form edit lengkap dibuka pada halaman Data Monitoring, misalnya dalam modal/panel, tanpa mengarahkan user ke halaman Input Monitoring. Form memuat nilai terbaru yang tersimpan pada Record ID yang dipilih beserta penanda versi internal sesuai 7.4.5.
3. Field dan aturan validasi mengikuti form Input Monitoring terbaru. Seluruh isian yang dapat diisi user pada Input Monitoring juga dapat diedit di sini: Tanggal, Rincian, Type Unit, Tahun Perolehan, No. Mesin/No. Rangka, Nilai Meter, Satuan Meter, Faktor Konsumsi BBM, Kondisi, Status Operasional, Operator/Helper, SIO/SIM, Uraian Pekerjaan, Keterangan Rusak, dan Uraian Kegiatan Unit. Field turunan/internal tetap otomatis atau terkunci, termasuk Kebun sesi, Jenis Alat, estimasi LITER, Record ID, dan metadata pencatatan.
4. User memilih Progres/Selesai lalu menyimpan: Progres tanpa konfirmasi, Selesai dengan konfirmasi setelah validasi (7.4.3). Server memvalidasi akses/isian/master, menghitung nilai turunan, dan memverifikasi versi dalam penguncian tulis. **Record ID yang sama** diperbarui bersama pasangannya di RELASI_LAPORAN_ASET melalui satu batch atomik (7.3.1); jika aset diganti, perbarui pasangan, bukan buat laporan/pasangan kedua. Versi usang ditolak sesuai 7.4.5. TIMESTAMP INPUT tetap, TIMESTAMP UPDATE/versi diperbarui. Retry aksi sama mengikuti 7.4.4 tanpa menulis ulang atau menimpa perubahan sesudahnya.
5. Setelah keberhasilan dipastikan, user tetap di Data Monitoring, form Edit ditutup, dan daftar diperbarui mengikuti filter aktif sesuai 7.4.6. Bila status/tanggal hasil edit tidak lagi sesuai filter, catatan tetap tersimpan tetapi tidak tampak pada hasil filter. Membatalkan dialog, penolakan validasi, atau konflik versi tidak mengubah data server dan mempertahankan isian selama form/sesi aktif. Saat koneksi terputus/timeout, **form tidak ditutup otomatis dan status kiriman diperiksa** sebelum retry; jangan menganggap penyimpanan pasti belum terjadi.

**Urutan catatan:** hasil daftar diurutkan berdasarkan **TIMESTAMP INPUT menurun (terbaru di atas)**, lalu dipaginasi. Entri baru dari halaman Input Monitoring muncul paling atas pada halaman pertama ketika sesuai filter aktif. Mengedit catatan hanya memperbarui catatan tersebut; perubahan TIMESTAMP UPDATE tidak menjadikannya input baru atau mengubah urutannya berdasarkan waktu edit.

**Alur Hapus Permanen — proyek magang, dengan pemeriksaan versi (#92):**

1. User menekan **Hapus Permanen** pada satu baris Monitoring (Data Monitoring). Tindakan mengacu pada **Record ID**, bukan nomor urut tampilan atau kesamaan Type Unit. Setelah pemeriksaan sesi/Kebun, ambil **laporan terbaru beserta penanda versi internal** dari server untuk bahan konfirmasi; jangan hanya memakai isi daftar yang mungkin sudah lama.
2. Tampilkan dialog konfirmasi berisi Tanggal, Rincian, Type Unit, Operator, dan Status Penginput dari versi laporan yang baru dimuat. Jelaskan **"Catatan akan dihapus permanen dan tidak dapat dipulihkan melalui aplikasi."** Sediakan tombol **Batal** dan **Hapus Permanen**. Memilih Batal tidak mengubah data. Versi bukan isian/kode yang diketik User; cukup disertakan sebagai konteks internal dari laporan yang dikonfirmasi.
3. Konfirmasi membuat satu aksi Hapus dengan penanda kiriman internal, terikat pada akun/Kebun, jenis aksi Hapus, Record ID, dan versi yang dikonfirmasi. Cegah klik/pengiriman paralel atas aksi yang sama. Terapkan prinsip hasil persisten/retry 7.4.4 pada aksi ini: penanda/hasil bukan hanya state browser/cache, bukan kolom bisnis baru, dan tidak dapat dipakai ulang untuk sasaran/versi berbeda. Memuat versi terbaru dan mengonfirmasi kembali menghasilkan aksi baru, bukan mengubah isi retry lama.
4. Server memvalidasi sesi dan peran User Kebun, lalu memeriksa hasil aksi yang sama sebelum menjalankan penghapusan baru. Untuk aksi baru, **baca laporan/relasi/versi berdasarkan Record ID, verifikasi KODE KEBUN dari sesi, dan bandingkan versi di dalam penguncian bersama 7.3.1**. Parameter Kebun dari client tidak memberi akses ke Kebun lain. **Admin dan Viewer ditolak untuk Hapus laporan operasional**; hak baca nasional tidak memberi pengecualian.
5. Jika versi berubah, **tolak Hapus tanpa mengubah laporan/relasi/master**. Beri pesan **"Laporan ini telah berubah sejak ditampilkan. Muat data terbaru dan konfirmasi kembali sebelum menghapus."** Batalkan otorisasi konfirmasi lama; jangan otomatis menghapus versi terbaru, menggabungkan, atau melewati konfirmasi kedua. User dapat memuat laporan terbaru, meninjau, lalu mengonfirmasi Hapus lagi. Penanda versi harus mengenali perubahan berdekatan waktu sesuai 7.4.5, bukan jam tampilan berpresisi detik.
6. Jika sasaran sudah tidak ada, beri pemberitahuan bahwa laporan sudah dihapus/tidak tersedia dan perbarui daftar; jangan menghapus baris lain atau membuat laporan kembali. **Bedakan dari retry aksi yang sudah berhasil:** hasil aksi Hapus yang sudah tercatat berhasil dikembalikan tanpa menjalankan Hapus ulang, meskipun baris laporan kini sudah tidak ada. Jangan mengklaim aksi ini berhasil hanya karena sasaran hilang jika hasil aksi tersebut belum terverifikasi.
7. Jika versi tetap sesuai dan seluruh pemeriksaan sah, hapus catatan pada DATA_MONITORING_ALAT_BERAT dan pasangan RECORD_ID yang sama pada RELASI_LAPORAN_ASET secara bersama melalui satu batch atomik, dengan penguncian/validasi 7.3.1. Master aset tidak dihapus. Penanda/hasil aksi tetap metadata teknis, bukan penanda dibatalkan/soft delete atau status bisnis baru. Jangan mengumumkan sukses sebelum hasil penghapusan dapat dipastikan; respons hilang diperiksa sebagai aksi yang sama, bukan izin menghapus sasaran lain.
8. Catat satu aktivitas untuk penghapusan yang benar-benar berhasil pada Log Aktivitas, termasuk aktor, waktu, Kebun, Record ID, versi yang dihapus/ringkasan identitas. Retry berhasil tidak menggandakan aksi/audit. Log tetap terbatas untuk Admin dan tidak menyediakan fitur pemulihan catatan.
9. Setelah berhasil, user tetap di Monitoring, daftar/pagination/jumlah hasil dimuat ulang sesuai filter aktif, dan cache terkait di-invalidasi. Catatan tidak lagi muncul di Rekap. Jika berstatus Selesai, kontribusinya ke estimasi BBM dan agregat kondisi juga dihapus dari perhitungan; Progres sejak awal tidak berkontribusi pada agregat tersebut. Kegagalan muat ulang sesudah Hapus berhasil bukan alasan menjalankan Hapus lain.
10. Kartu Submit Hari Ini/Bulan Ini menghitung catatan yang masih tersimpan menurut TIMESTAMP INPUT. Menghapus catatan yang termasuk rentang kartu mengurangi penghitung yang sesuai; menghapus input lama di luar rentang tidak mengubah kartu waktu berjalan.

**Skenario verifikasi Hapus berbasis versi:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Laporan tidak berubah setelah dialog konfirmasi dimuat | Hapus laporan/relasi bersama; master tidak berubah. |
| Tab A membuka konfirmasi; tab B mengubah meter/status/Type/tanggal laporan yang sama | Hapus tab A ditolak. Muat ulang dan konfirmasi atas versi terbaru wajib sebelum Hapus baru. Berlaku untuk Progres dan Selesai. |
| Hapus dan Edit laporan yang sama berjalan bersamaan | Jika Edit commit lebih dulu, versi Hapus lama ditolak; jika Hapus commit lebih dulu, Edit ditolak karena sasaran tidak ada dan tidak membuatnya kembali. |
| Laporan lain diedit ketika konfirmasi Hapus terbuka | Tidak otomatis menggagalkan Hapus; pemeriksaan versi berlaku pada Record ID sasaran. |
| Hapus berhasil tetapi respons hilang; kiriman yang sama dicoba lagi | Kembalikan kepastian hasil yang tersimpan; tidak menghapus baris lain, membuat ulang laporan, atau menggandakan audit. |

**Batas lingkup:** Batalkan Entri/soft delete, daftar entri dibatalkan, tempat sampah, dan pemulihan tidak termasuk proyek magang. Gagasan pembatalan yang dapat dipulihkan dicadangkan untuk pengembangan skripsi dan tidak ditambahkan pada skema 29 kolom ini. Rekap tetap baca-saja tanpa tombol Hapus; tindakan Hapus User Kebun hanya berada di Data Monitoring.

### 7.10 Rekap Monitoring User Kebun — Tampilan & Urutan Final (revisi 18 Oktober 2026)

**Rekap Kebun** adalah nama menu pada desktop maupun mobile sesuai #91; **Rekap Monitoring User** dalam spesifikasi merujuk halaman yang sama, bukan menu lain. Halaman ini membaca catatan harian yang sudah tersimpan untuk Kebun sesi; tidak membuat entri tambahan. Isinya dibatasi pada **dua kartu submit**, **tiga filter periode**, lalu **tabel rincian entri**, ditambah Type Unit, Operator, dan badge status yang telah disetujui pengguna.

**Dua kartu yang ditampilkan:**

| Kartu | Keterangan | Perhitungan |
|---|---|---|
| **Submit Hari Ini** | Entri tersimpan hari ini | Jumlah Record ID pada Kebun sesi dengan TIMESTAMP INPUT pada hari berjalan, zona waktu Asia/Jakarta. |
| **Submit Bulan Ini** | Entri tersimpan bulan ini | Jumlah Record ID pada Kebun sesi dengan TIMESTAMP INPUT pada bulan dan tahun berjalan, zona waktu Asia/Jakarta. |

Kedua kartu adalah **penghitung administratif entri tersimpan**, mencakup Progres dan Selesai; bukan KPI agregat kondisi atau estimasi BBM. Edit tidak menambah jumlah submit karena Record ID dan TIMESTAMP INPUT tetap sama. Label "Hari Ini" dan "Bulan Ini" tetap mengacu waktu berjalan; filter periode di bawahnya menyaring tabel riwayat. Tidak ada kartu kondisi Baik/Rusak, grafik, atau kartu total BBM tambahan pada halaman ini.

Penghitung membaca catatan yang masih tersimpan. Jika catatan dihapus permanen dari Data Monitoring, penghitung berkurang bila TIMESTAMP INPUT catatan tersebut termasuk rentang kartu. Jumlah aksi submit historis di Log Aktivitas tidak dipakai sebagai nilai kedua kartu ini.

**Input susulan:** laporan tanggal 1 yang disubmit tanggal 2 menambah Submit Hari Ini pada tanggal 2 dan muncul di tabel saat filter Tanggal = 1. Kartu mengukur waktu pengiriman, sedangkan tabel mengukur tanggal operasional; keduanya tidak boleh tertukar. User memeriksa kelengkapan laporan tanggal terlewat melalui daftar rekap, lalu menambahkan catatan yang kurang dari Input Monitoring dengan tanggal operasional yang sesuai.

Pemeriksaan manual mencakup **seluruh aset**, termasuk STANDBY/TIDAK OPERASI. Rekap membantu user meninjau setiap laporan; jumlah baris saja tidak menjadi bukti otomatis semua aset sudah terwakili karena atribut yang sama tetap diperbolehkan.

**Filter tepat di atas tabel, dengan urutan tetap:**

| Urutan | Filter | Perilaku |
|---|---|---|
| 1 | **Tanggal** | Opsional; pilih tanggal operasional tertentu dalam Bulan/Tahun yang aktif, atau kosongkan untuk seluruh tanggal di periode tersebut. |
| 2 | **Bulan** | Pilih satu bulan, atau Semua Bulan untuk melihat seluruh tahun terpilih. Jika Tanggal diisi, Bulan harus sesuai dengan tanggal itu. |
| 3 | **Tahun** | Wajib; menentukan tahun data. Default pembukaan pertama dalam sesi adalah Tahun dan Bulan berjalan, dengan Tanggal kosong. Kembali/refresh sesi sah memakai filter terakhir menurut 6.4. |

Ketiga filter diterapkan bersamaan pada **TANGGAL operasional**, dengan Kebun otomatis dari sesi. Tidak ada Search, filter Status Penginput, Jenis/Rincian Alat, Kondisi, CRO, Regional, Kebun, atau Kuartal. Pilihan tanggal/bulan/tahun yang bertentangan diselaraskan sebelum tabel dimuat. Tabel menampilkan **semua entri Progres maupun Selesai** yang sesuai filter sebagai baris individual. Entri Progres tetap dikecualikan dari KPI kondisi/BBM pada dashboard lain.

**Kolom tabel yang ditampilkan, mengikuti screenshot dengan koreksi PRD terbaru:**

| Urutan | Kolom | Tampilan |
|---|---|---|
| 1 | **Tanggal** | Tanggal operasional entri. |
| 2 | **Kebun** | NAMA KEBUN yang tersimpan pada laporan tersebut, bukan label sesi/master terbaru; identitas dan batas akses tetap Kode Kebun sesi (#136). |
| 3 | **Rincian** | Rincian Alat yang dipilih saat input. |
| 4 | **Jenis Alat** | Kategori otomatis dari Rincian. |
| 5 | **Type Unit** | Label pilihan dropdown master yang tersimpan pada laporan; boleh berulang antarlaporan harian, bukan Record ID laporan. |
| 6 | **Kondisi** | Baik / Rusak Ringan / Rusak Sedang / Rusak Berat. |
| 7 | **Nilai Meter** | Nilai beserta satuan KM/HM/JAM. |
| 8 | **Estimasi Kebutuhan BBM** | Hasil LITER otomatis dalam Liter. |
| 9 | **Faktor Konsumsi BBM** | Isian faktor, bersatuan L/KM, L/HM, atau L/JAM; menggantikan kolom Rasio lama. |
| 10 | **Status Operasional** | OPERASI / TIDAK OPERASI / STANDBY; menggantikan label singkat Operasi pada screenshot. |
| 11 | **Operator Inti** | Nama operator yang diisi user; boleh kosong dan bukan kunci unik. |
| 12 | **Status Penginput** | Badge Progres atau Selesai pada setiap baris, agar keduanya dapat dibedakan tanpa filter status tambahan. |

**Nama baris dan konteks halaman — #136:** setiap baris mempertahankan NAMA KEBUN laporan, termasuk nama lama sebelum koreksi master. **Header/konteks Rekap User boleh memakai nama master terbaru**, diambil server berdasarkan Kode Kebun sesi, bukan mempercayai label sesi lama atau nama kiriman browser. Header terbaru tidak menjadi sumber pengganti nama pada seluruh baris. Koreksi nama tidak mengganti kode, memindahkan laporan, memaksa logout atau membuat Kebun kedua; aturan #123 tetap dan tidak ada penulisan ulang histori.

Kolom **Kode Unit** pada screenshot dihapus; FISIK tetap tidak tersedia. Setiap Record ID tetap satu baris tersendiri, termasuk semua alat yang tipe/tahunnya sama. Tabel **baca-saja**, tanpa Edit, Hapus, Input Data Baru, Import, Export, atau Print. Untuk mengedit catatan, user membuka menu Data Monitoring. Pagination/lazy loading boleh dipakai untuk banyak data, dengan urutan global tetap dipertahankan.

**Urutan pengelompokan wajib:**

1. Urutkan **TANGGAL operasional menaik**, dari tanggal paling awal ke paling akhir. Gunakan tanggal lengkap agar pada tampilan Semua Bulan, bulan lebih awal selesai terlebih dahulu; jangan hanya mengurutkan angka hari.
2. Di dalam setiap tanggal, kelompokkan menurut urutan **MESIN → ALAT BERAT → ALAT ANGKUT → ALAT LANGSIR → KENDARAAN OPERASIONAL**, lalu urutan Rincian dalam Jenis menurut master (10.5.4). Urutan relatif 23 data awal di bawah dipertahankan; Rincian baru di akhir kelompok Jenisnya, **bukan alfabet** dan bukan urutan waktu input terbaru.
3. Tampilkan seluruh entri pada satu Rincian sampai selesai, baru pindah ke Rincian berikutnya pada tanggal yang sama. Rincian yang tidak memiliki entri pada tanggal tersebut dilewati tanpa baris fiktif.
4. Setelah Rincian terakhir yang memiliki entri pada tanggal tersebut selesai, lanjutkan ke tanggal berikutnya dan ulangi urutan kelompok Jenis/Rincian. Jangan memakai AMBULANCE sebagai batas akhir tetap ketika master sudah memiliki tambahan.
5. Untuk beberapa entri dengan tanggal dan Rincian sama, urutkan **TIMESTAMP INPUT menaik**; jika sama, gunakan Record ID sebagai pembeda urutan yang stabil. Pengelompokan tidak menggabungkan atau menjumlahkan baris individual.
6. Terapkan filter dan seluruh pengurutan **sebelum pagination**, sehingga kelompok tidak tersusun ulang pada tiap halaman.

**Urutan relatif data awal:** tabel 23 Rincian berikut bukan batas maksimum atau nomor urut global yang tidak boleh bergeser ketika ada tambahan dalam kelompok sebelumnya. Sistem menghitung posisi tampilan menurut urutan Jenis dan urutan dalam Jenis; tidak menomori ulang identitas aset/laporan.

| Urutan awal | Rincian Alat |
|---|---|
| 1 | GENSET |
| 2 | MESIN LAS |
| 3 | MESIN KOMPRESOR |
| 4 | POMPA AIR |
| 5 | GERINDA |
| 6 | EXCAVATOR |
| 7 | GRADER |
| 8 | VIBRO ROLLER |
| 9 | BULLDOZER |
| 10 | BACKHOE LOADER |
| 11 | CRAWLER |
| 12 | DUMP TRUCK |
| 13 | BAK BESI |
| 14 | BAK KAYU |
| 15 | BADANG |
| 16 | TRAKTOR |
| 17 | MINI TRAKTOR |
| 18 | SINGLE CABIN |
| 19 | DOUBLE CABIN |
| 20 | SUV |
| 21 | MPV |
| 22 | MINI BUS |
| 23 | AMBULANCE |

Contoh urutan satu bulan pada data awal, sebelum penambahan Rincian:

```
Tanggal 1 → semua GENSET → semua MESIN LAS → semua MESIN KOMPRESOR
          → semua POMPA AIR → semua GERINDA → semua EXCAVATOR
          → ... → semua MINI BUS → semua AMBULANCE
Tanggal 2 → semua GENSET → semua MESIN LAS → ... → semua AMBULANCE
Tanggal 3 → ...
```

Jika Admin menambahkan **MESIN PENCACAH** ke MESIN, urutan dalam tanggal menjadi **GENSET → MESIN LAS → MESIN KOMPRESOR → POMPA AIR → GERINDA → MESIN PENCACAH → EXCAVATOR → …**. Ini contoh klasifikasi, bukan perintah membuat data master aktual. Rincian tanpa entri tetap dilewati pada Rekap User, tanpa baris fiktif.

**Perbedaan dengan Data Monitoring:** Rekap mengikuti **tanggal menaik lalu urutan Rincian**, sedangkan Data Monitoring tetap **TIMESTAMP INPUT terbaru di atas** sesuai Bagian 7.9. Membuka atau mengubah filter rekap tidak mengubah data, status, maupun urutan penyimpanan di sheet. Rekap mengelompokkan catatan operasional harian, termasuk input susulan; tidak menimpa hari sebelumnya atau menerapkan satu laporan per alat per bulan.

---

## 8. Modul 2 — Monitoring BBM Alat Berat (penajaman #109–#111, 22 Oktober 2026)

> **Status:** prinsip modul turunan/agregasi tetap #31. Filter, enam kolom/agregasi Rekap dan nama penghitung disepakati #109; bentuk grafik #110. **Persetujuan A–F #111** menetapkan default, penempatan penghitung, pemuatan, pengurutan/pagination, isi/konsistensi ekspor dan redaksi kesamaan total Liter pada 8.4–8.11. Enam poin tersebut bukan keputusan tertunda. Hak Admin/Viewer mengikuti Bagian 5 dan ketentuan BBM berikut; implementasi dan pengujian mengikuti 13.3. Status finalisasi/pelaksanaan dokumen mengacu Bagian 17, bukan pembukaan kembali aturan Admin atau alur User/master/Monitoring Alat (#165).

### 8.1 Prinsip

Modul BBM **tidak memiliki form input atau tabel/sheet operasional tersimpan sendiri.** Tabel Rekap adalah tampilan hasil pengolahan, bukan database BBM baru. Seluruh angkanya diagregasi dari kolom **`LITER` (kolom #13 setelah revisi 17 Oktober 2026)** pada tabel `DATA_MONITORING_ALAT_BERAT`. Kolom tersebut berisi **Estimasi Kebutuhan BBM = NILAI METER × FAKTOR KONSUMSI BBM** dari Modul 1. Seluruh kartu, grafik, tabel, dan laporan harus menyebut hasilnya sebagai estimasi, bukan pemakaian aktual. Penyebutan pemilik **Total Pemakaian BBM** pada Rekap wajib disertai penjelas **Estimasi Kebutuhan BBM**, satuan **Liter**; tidak berarti ada pencatatan pengeluaran fisik BBM. Konsekuensinya:

- **Tidak ada** entitas `DataBBM`, tidak ada sheet `DATA_BBM`.
- **Tidak ada** konsep Budget, Realisasi, varians anggaran, atau perbandingan Budget vs Realisasi.
- **Tidak ada** peran, hak akses, atau alur login baru.
- Input/Edit/Hapus/perubahan status laporan Modul 1 mengubah **sumber perhitungan** BBM dan menginvalidasi cache terkait. Tampilan terbuka diperbarui pada pemuatan berikutnya sesuai 8.9, bukan janji push/pembaruan layar otomatis setiap detik.

### 8.2 Perhitungan

| Metrik | Rumus |
|---|---|
| **Total Estimasi Kebutuhan BBM** | `SUM(LITER)` atas seluruh baris yang lolos konteks Global Filter aktif **dan** berstatus `Selesai` |
| **Estimasi Kebutuhan BBM per kelompok** | Rumus yang sama, dikelompokkan menurut dimensi yang diminta: CRO, Regional, Kebun, Jenis Alat, atau Rincian Alat |
| **Jumlah Laporan Berkontribusi** | `COUNT` Record ID laporan `Selesai` dengan `LITER > 0` dalam konteks filter; bukan jumlah baris agregat Rekap |

**Jumlah Laporan Berkontribusi** mengganti istilah lama Jumlah unit berkontribusi sesuai #109. Ini menghitung laporan sumber, bukan ID master/aset unik atau jumlah kelompok Rekap. Dua laporan Selesai dengan Liter positif yang digabung menjadi satu baris Rekap tetap berkontribusi **dua laporan**. Satu aset yang dilaporkan pada 30 hari dengan Liter positif dapat menghasilkan 30 laporan berkontribusi; master/relasi tidak otomatis mengubah metrik ini menjadi jumlah aset. **Penempatan disetujui #111:** informasi kecil di bawah total BBM pada Dashboard, bukan kartu besar baru atau kolom ketujuh Rekap; bentuk teks pada 8.8.

**Aturan yang mengikat:**

1. **Hanya baris berstatus `Selesai` yang dijumlahkan** — konsisten dengan Bagian 7.7. Baris `Progres` dikecualikan dari seluruh total BBM.
2. **Wajib mengikuti konteks filter BBM** pada 8.4: Tahun wajib, Bulan **atau** Kuartal secara eksklusif, Tanggal operasional opsional, CRO/Regional/Kebun, dan Jenis Alat. Tidak ada filter Rincian Alat pada kedua halaman BBM.
3. **Agregasi catatan harian sesuai tanggal operasional.** Pada tampilan Bulan, total adalah jumlah estimasi LITER dari entri Selesai bertanggal dalam bulan tersebut, termasuk input susulan. Pada Kuartal/Tahun, jumlahkan estimasi LITER dari seluruh tanggal yang termasuk periode terpilih. Data di luar periode tidak ikut dihitung. Tidak memakai snapshot bulan terakhir; jumlah entri yang berkontribusi bukan jumlah aset fisik unik.
4. **Liter nol bukan Liter kosong (#155):** laporan tanpa pemakaian memakai Nilai Meter **0,00**, dengan Faktor/Satuan wajib tetap lengkap sesuai keadaan; server menghitung **LITER = 0,00**. Liter tetap hasil otomatis/read-only, bukan isian User. Laporan Selesai dengan Liter 0,00 tetap menjadi sumber jumlah laporan/Kondisi dan kelompok Rekap BBM, tetapi tidak menambah total Liter atau Jumlah Laporan Berkontribusi positif. Meter/Faktor kosong ditolak sebelum simpan; hasil belum lengkap tidak diganti menjadi nol diam-diam. Bila Liter tersimpan kosong/tidak sah ditemukan pada database baru, hasilnya perlu diverifikasi sebagai masalah data, bukan diklaim sebagai laporan nol yang sah atau ditulis ulang otomatis. Ini menggantikan redaksi lama yang menyamakan Liter kosong dengan 0.
5. `FAKTOR KONSUMSI BBM` tetap diisi User di Modul 1 untuk menghitung Liter setiap laporan dan **tidak dijumlahkan** di Modul BBM. Tidak ada metrik faktor rata-rata tertimbang atau rasio agregat pada halaman BBM. Total meter KM, HM, dan JAM tidak digabungkan. Rumus tiap laporan tetap **LITER = NILAI METER × FAKTOR KONSUMSI BBM**; penghapusan metrik tambahan tidak menghapus field Faktor Konsumsi.

### 8.3 Dua Submenu dan Batas Fungsinya

| Submenu | Isi |
|---|---|
| **Dashboard BBM Alat Berat** | Total Estimasi Kebutuhan BBM dan informasi kecil Jumlah Laporan Berkontribusi, diikuti batang horizontal biasa per Jenis/per Rincian. Grafik garis bulanan untuk Kuartal/Tahun saat Tanggal kosong; jika Tanggal dipilih, tren disembunyikan dan total/komposisi hanya mengikuti tanggal itu (#110). Default/pemuatan/keluaran mengikuti #111/8.4/8.8–8.10. |
| **Rekap BBM Alat Berat** | Tabel enam kolom menurut 8.5, satu baris per tanggal operasional + Kebun + Rincian + Type tersimpan. LITER Selesai dikelompokkan/dijumlahkan/diurutkan sebelum pagination menurut #111/8.9; bukan 23 kolom individual atau agregat wilayah saja. |

Hak akses mengikuti matriks Bagian 5.2: Admin dan Viewer melihat skala nasional dengan seluruh filter dan boleh Export Excel (.xlsx)/PDF serta Print sebagai salinan tanpa perubahan sumber. **User Kebun tidak memiliki submenu Dashboard BBM/Rekap BBM terpisah menurut #91/Bagian 6.** Informasi meter, faktor, dan estimasi BBM bagi User tetap berada pada Input Harian, Monitoring, dan Rekap Kebun sesuai kolom/aturan yang sudah ditetapkan; tidak menambahkan kartu total atau grafik baru dan tetap tanpa Export/Print.

### 8.4 Filter dan Default Dashboard BBM/Rekap BBM — Keputusan #109 & #111

| Filter | Aturan dan default |
|---|---|
| **Tahun** | Wajib; default **tahun berjalan** menurut server Asia/Jakarta. |
| **Bulan / Kuartal** | Opsional dan saling eksklusif; default **Bulan berjalan**, **Kuartal kosong**. Jika keduanya dan Tanggal kosong, cakupan seluruh Tahun terpilih. |
| **Tanggal** | Satu tanggal kalender operasional lengkap, bukan nama hari/TIMESTAMP INPUT. Opsional; **default kosong**. Pilih tanggal hari ini untuk melihat total estimasi hari ini. Jika diisi harus termasuk Tahun serta Bulan/Kuartal aktif. |
| **CRO → Regional → Kebun** | Default masing-masing **Semua**. Pilihan bertingkat sesuai relasi wilayah; Semua memperluas cakupan dalam induk terpilih, bukan keluar dari cakupan induk. |
| **Jenis Alat** | Default **Semua**, atau salah satu dari lima Jenis resmi; menyaring laporan sebelum perhitungan, grafik, dan Rekap. |
| **Rincian Alat** | **Tidak ditampilkan sebagai filter.** Rincian tetap terdapat pada kolom Rekap dan menjadi dimensi grafik horizontal tersendiri menurut #110; pilihan Jenis membatasi Rincian grafik. |

- Semua filter digabungkan **AND** terhadap laporan Selesai. Contoh Tanggal = 22 Oktober 2026 dan Kebun = CP1 berarti hanya laporan operasional CP1 tanggal tersebut, termasuk laporan susulan yang disimpan belakangan. Bukan seluruh Oktober atau laporan tanggal lain yang kebetulan disubmit pada 22 Oktober.
- Pilihan turunan wilayah yang tidak sesuai induk direset; perubahan Tahun/Bulan/Kuartal menyelaraskan atau mengosongkan Tanggal yang keluar periode. Kombinasi tidak sah tidak dipakai diam-diam; server memvalidasi ulang konteks.
- Total Dashboard, komposisi/tren, Rekap, dan keluaran yang dibandingkan harus memakai filter, status sumber, dan hasil pemuatan yang sama. **Jika Tanggal diisi, tren bulanan tidak ditampilkan** menurut #110; total dan kedua komposisi hanya mengikuti tanggal tersebut. Jangan memakai total bulan penuh yang mengabaikan filter hari.
- **Default #111 berlaku pada pembukaan pertama masing-masing halaman BBM dalam sesi.** Kembali/refresh sesi sah memakai filter terakhir per halaman menurut 6.4. Muat Ulang mempertahankan filter pilihan, bukan kembali ke default. Default BBM bulan berjalan/Tanggal kosong tidak mengubah default hari ini Executive atau filter Monitoring Alat/User, dan tidak menambah tombol pintasan Hari Ini.
- Tidak menambahkan filter Type/Kondisi/Status Penginput atau Search melalui revisi ini. Hak sumber tetap hanya Selesai; tidak membuat pemilihan Progres untuk agregat BBM.

### 8.5 Rekap BBM — Enam Kolom dan Agregasi Harian per Type

**Kolom tampilan, urutan sesuai permintaan pemilik:**

| Urutan | Kolom | Makna |
|---|---|---|
| 1 | **Tanggal Input** | TANGGAL operasional pilihan User, bukan waktu submit. Beri penjelas Tanggal operasional agar tidak tertukar. |
| 2 | **Nama Kebun** | Nama dari laporan Selesai dengan TIMESTAMP INPUT terbaru dalam kelompok yang sama, dengan pembeda Record ID bila waktu sama; aturan 8.5.1/#137. Identitas pengelompokan tetap KODE KEBUN, bukan nama. |
| 3 | **Rincian Alat** | Rincian resmi yang tersimpan pada laporan; tetap terlihat meskipun tidak ada filter Rincian. |
| 4 | **Jenis Alat** | Jenis yang mengikuti mapping resmi Rincian pada laporan. |
| 5 | **Type Unit** | Label Type yang tersimpan pada laporan, bukan diganti otomatis dengan label master terbaru. |
| 6 | **Total Pemakaian BBM** | `SUM(LITER)` seluruh laporan Selesai dalam kelompok; wajib disertai penjelas **Estimasi Kebutuhan BBM**, satuan **Liter**, tampilan koma dua desimal. Bukan konsumsi aktual/pengeluaran gudang BBM. |

**Tingkat pengelompokan disetujui pemilik:** satu baris per **TANGGAL operasional + KODE KEBUN + RINCIAN + TYPE UNIT tersimpan**. Jenis mengikuti Rincian, bukan pembeda aset tambahan; CRO/Regional membatasi konteks wilayah tetapi bukan kolom ketujuh/kedelapan. Tidak menambahkan No/Record ID/ID master sebagai kolom tampilan pada persetujuan enam kolom ini.

- Dua laporan Selesai pada tanggal/Kebun/Rincian/Type yang sama, masing-masing 10,00 dan 4,00 Liter → **satu baris Rekap 14,00 Liter**. Tanggal berbeda, Kebun berbeda, Rincian berbeda, atau Type tersimpan berbeda → kelompok terpisah. Type sama di CP1 dan CP2 tidak dicampur meskipun filter Regional/Nasional.
- Pengelompokan hanya pada tampilan/perhitungan. Record ID, jumlah laporan operasional, penghubung aset, dan hak Edit/Hapus User tidak berubah; tidak menggabungkan atau menghapus laporan sumber di spreadsheet. Laporan baru beratribut sama tetap boleh menurut aturan User yang sudah fix.
- Seluruh laporan Selesai yang sesuai tetap menjadi sumber, termasuk LITER 0,00. Kelompok dengan total 0,00 tetap ditampilkan; angka 0 tidak dianggap kosong. Progres tidak menjadi anggota kelompok. Jumlah Laporan Berkontribusi tetap hanya menghitung laporan sumber Selesai dengan LITER > 0, bukan jumlah kelompok atau seluruh anggota bernilai 0.
- Jumlah seluruh total kelompok harus sama dengan Total Estimasi Kebutuhan BBM Dashboard pada filter dan hasil pemuatan yang sama. Tidak menghitung hanya satu halaman tabel. Koreksi/Hapus/status/input susulan User dapat mengubah hasil sumber berikutnya.
- Histori mengikuti label dan wilayah laporan tersimpan; perubahan label/keluarnya master hari ini tidak mengganti nama histori atau menyingkirkan kontribusi lama. Pengelompokan teks Type bukan klaim aset fisik unik global atau kondisi terakhir aset.
- Excel/PDF/Print Rekap memakai enam kolom serta agregasi yang sama dan seluruh hasil filter. Sertakan judul, konteks periode/wilayah/Jenis, sumber Selesai, penjelas estimasi, dan waktu pengambilan data. **Pengurutan, pagination, pemuatan dan konsistensi keluaran telah disepakati #111/8.9–8.10**; tata letak/keterbacaan dan pelaksanaan teknis diverifikasi pada implementasi, bukan keputusan bisnis tertunda atau perubahan sumber.

#### 8.5.1 Pemilihan Nama Kebun pada Kelompok Rekap BBM — #137

Koreksi Nama Kebun dapat menghasilkan dua laporan dalam kelompok yang sama dengan label nama berbeda. Persetujuan ini memilih **satu label per kelompok**, tanpa mengubah sumber historis atau tingkat agregasi enam kolom.

**Aturan pemilihan:**

1. Terapkan seluruh filter BBM dan sumber **Selesai**, lalu bentuk kelompok sesuai **TANGGAL operasional + KODE KEBUN + RINCIAN + TYPE UNIT tersimpan**. Pemilihan nama hanya dari anggota kelompok tersebut, bukan laporan Kebun yang lain, Progres, laporan di luar filter atau nama master saat ini.
2. Urutkan anggota kelompok menurut **TIMESTAMP INPUT menurun**, lalu **Record ID menaik sebagai teks** bila waktunya sama; ambil NAMA KEBUN dari anggota pertama. Record ID hanya pembeda yang stabil, bukan klaim urutan waktu baru dari UUID. Jangan memakai nomor baris spreadsheet, TIMESTAMP UPDATE atau urutan hasil pembacaan yang dapat berubah.
3. Nama **bukan kunci pengelompokan tambahan**. Nama lama/baru untuk Kode Kebun yang sama tidak memecah kelompok; SUM(LITER) tetap menjumlahkan semua anggota Selesai yang sah, bukan hanya laporan yang dipilih namanya. Label Type tetap mengikuti kunci kelompok yang sudah disepakati.
4. Laporan sumber mempertahankan NAMA KEBUN masing-masing menurut #123; tidak ada cascade update dari master, penggantian kode, pemindahan relasi, atau tambahan kolom tanggal/ID pada layar dan unduhan Rekap BBM.
5. Jika anggota terbaru dihapus, berubah menjadi Progres, atau tidak lagi masuk kelompok/filter, pemuatan berikutnya menghitung kembali kelompok dan memilih nama dari anggota yang masih memenuhi syarat. Jika tidak ada anggota, kelompok tidak ditampilkan. Edit tidak mengubah TIMESTAMP INPUT dan tidak otomatis membuat laporan tersebut menjadi anggota terbaru.
6. Label dan total layar/pagination/Excel/PDF/Print memakai **hasil pemuatan terverifikasi yang sama**. Perubahan master atau laporan setelah hasil dimuat tidak diam-diam mengganti label hanya pada keluaran. Jika hasil yang sama tidak lagi tersedia/sah, ikuti aturan Muat Ulang 8.9–8.10.

**Contoh:** dua laporan Selesai untuk tanggal operasional 20 Oktober, Kode Kebun CP1, GENSET, Type GNS-012. Laporan pertama disimpan sebelum koreksi nama dengan label **Kebun CP1 Lama** dan 10,00 Liter. Laporan susulan disimpan sesudah koreksi nama dengan label **Kebun CP1 Baru** dan 4,00 Liter. Rekap BBM menampilkan **satu baris Kebun CP1 Baru, 14,00 Liter**; kedua laporan individual tetap berlabel masing-masing. Memilih nama terbaru tidak mengubahnya menjadi satu aset/laporan sumber atau menghitung Liter laporan terakhir saja.

**Skenario verifikasi:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Dua nama tersimpan berbeda dalam satu kelompok Selesai | Satu baris; nama dari waktu input terbaru dan total seluruh anggota, bukan dua kelompok berdasarkan nama. |
| Laporan Progres lebih baru daripada anggota Selesai | Tidak menjadi sumber nama/total Rekap BBM. |
| TIMESTAMP INPUT dua anggota sama | Record ID menaik menentukan pilihan secara stabil, tanpa menambah kolom. |
| Master dikoreksi tetapi belum ada laporan baru | Nama kelompok tetap berasal dari laporan, bukan diganti master terbaru. |
| Anggota terbaru dihapus/menjadi Progres atau kelompok berubah karena Edit | Pemuatan baru memilih ulang anggota yang masih sah dan menghitung totalnya; hasil ekspor lama tidak ditulis ulang. |

### 8.6 Grafik Dashboard BBM — Disetujui #110

**Susunan isi:** Total Estimasi Kebutuhan BBM → grafik per Jenis → grafik per Rincian → tren bulanan bila konteks periode memungkinkan. Semua grafik mengukur **estimasi Liter**, bukan jumlah aset/laporan, empat Kondisi, persentase kesiapan, atau realisasi BBM.

| Grafik | Bentuk dan isi yang disetujui |
|---|---|
| **Estimasi Kebutuhan BBM per Jenis Alat** | **Diagram batang horizontal biasa**, satu batang per Jenis dalam konteks filter. Saat Jenis = Semua, tersedia Mesin, Alat Berat, Alat Angkut, Alat Langsir, Kendaraan Operasional. Panjang batang = SUM(LITER) Selesai Jenis tersebut. |
| **Estimasi Kebutuhan BBM per Rincian Alat** | **Diagram batang horizontal biasa**, satu batang per Rincian master dalam Jenis yang difilter, termasuk tambahan baru. Pada data awal, Jenis = Mesin memuat GENSET, MESIN LAS, MESIN KOMPRESOR, POMPA AIR, GERINDA; penambahan Rincian MESIN ikut tampil menurut urutan 10.5.4. Tanpa filter Rincian tambahan; tidak mengganti grafik menjadi daftar Type/aset. |
| **Tren Estimasi Kebutuhan BBM per Bulan** | **Grafik garis**, sumbu waktu bulan berurutan dan nilai SUM(LITER) Selesai tiap bulan dalam periode/wilayah/Jenis aktif. Ditampilkan untuk Kuartal atau seluruh Tahun ketika **Tanggal kosong**; bukan tren pengeluaran aktual. |

**Aturan tampilan dan konsistensi:**

1. Kedua grafik komposisi memakai batang **biasa, bukan bertumpuk, bukan 100%, dan bukan donat/pie**. Tidak menyalin empat segmen Kondisi dari Dashboard Monitoring Alat; ukuran yang dibandingkan hanya estimasi Liter per kategori.
2. Sumbu angka batang dimulai dari 0. Nama kategori, nilai dan satuan Liter terbaca; angka memakai koma dua desimal. Urutan Jenis/Rincian mengikuti urutan resmi 7.5. Kategori bernilai 0 dalam klasifikasi terpilih tetap diberi label/nilai 0,00 setelah sumber berhasil dibaca, bukan data contoh. Tidak menyembunyikan sebagian Rincian sebagai Top-N tanpa keputusan baru.
3. **Ketika satu Tanggal dipilih, grafik tren bulanan disembunyikan.** Total dan kedua grafik komposisi hanya menjumlahkan laporan operasional tanggal itu. Tidak menampilkan satu bulan penuh di bawah konteks harian atau menambahkan tren harian baru.
4. **Ketika Tanggal kosong dan Kuartal aktif**, grafik garis memuat tiga bulan kuartal tersebut secara kronologis. **Ketika Tanggal, Bulan, dan Kuartal kosong**, grafik garis memuat bulan Januari–Desember dalam Tahun terpilih. Jika hanya satu Bulan dipilih tanpa Tanggal, total/komposisi mewakili bulan itu dan tidak menambahkan tren harian atau garis satu bulan yang tidak disepakati.
5. Nilai kartu total dan seluruh grafik memakai sumber Selesai, filter dan hasil pemuatan yang sama. **Total nilai Liter per Jenis = total nilai Liter per Rincian = Total Estimasi Kebutuhan BBM** (#111 F). Kesamaan ini mengenai penjumlahan **nilai Liter**, bukan banyaknya batang/kategori; lima Jenis tidak harus sama jumlah kategorinya dengan Rincian. Pada tren yang ditampilkan, penjumlahan nilai bulan juga sama dengan total periode. Progres tidak ikut; label tidak mengklaim konsumsi aktual atau ukuran boros/hemat.
6. Nol hanya merupakan hasil baca sukses; tidak ada laporan Selesai yang sesuai dapat menghasilkan total/grafik 0,00 dan bukan bukti seluruh alat tidak digunakan. Kegagalan baca tidak ditampilkan sebagai hasil sukses bernilai nol. Label/data grafis tetap mengikuti standar UI proyek, tanpa mengubah warna semantik Kondisi pada halaman lain.

### 8.7 Skenario Verifikasi Minimum untuk #109–#111

| Skenario | Hasil yang diwajibkan |
|---|---|
| Filter satu Tanggal operasional; laporan tanggal itu disubmit belakangan | Laporan Selesai tetap masuk tanggal operasional tersebut, bukan tanggal submit. |
| Tanggal keluar dari Tahun/Bulan/Kuartal aktif | Selaraskan pilihan atau tolak kombinasi; jangan menghitung konteks campuran. |
| Jenis = Mesin, tanpa filter Rincian | Semua Rincian kategori Mesin yang sesuai konteks masuk; kategori lain tidak ikut. |
| Dua Selesai sama tanggal/Kebun/Rincian/Type: 10,00 dan 4,00 Liter | Satu baris Rekap 14,00 Liter, dua laporan berkontribusi; dua Record ID/pasangan sumber tetap. |
| Tambahan Progres 20,00 Liter pada kelompok yang sama | Tidak mengubah total 14,00 atau jumlah dua laporan berkontribusi. |
| Type sama pada Kebun berbeda atau tanggal operasional berbeda | Baris/kelompok terpisah. |
| Satu laporan Selesai 0,00 Liter | Kelompok tetap sah bernilai 0,00; tidak menambah Jumlah Laporan Berkontribusi positif. |
| Satu aset dilaporkan 30 hari dengan Liter positif | Dapat menghasilkan 30 laporan berkontribusi dan 30 kelompok tanggal; bukan 30 aset master. |
| Penjumlahan seluruh baris Rekap dibandingkan Dashboard | Sama untuk filter/status sumber/hasil pemuatan yang sama; bukan jumlah halaman terlihat saja. |
| Jenis = Semua dan sumber sukses | Dua grafik batang biasa per Jenis/per Rincian; setiap penjumlahan grafik sama dengan total estimasi Liter, bukan jumlah aset/laporan. |
| Jenis = Mesin | Pada data awal grafik memuat lima Rincian Mesin; sesudah Admin menambah Rincian Mesin, seluruh tambahan ikut menurut urutan master. Tanpa dropdown filter Rincian tambahan. |
| Tanggal = 22 Oktober 2026 | Total dan komposisi hanya untuk tanggal itu; tren bulanan tidak ditampilkan meskipun Bulan/Kuartal juga menjadi konteks filter. |
| Tanggal kosong, Kuartal II aktif | Grafik garis mengikuti April–Mei–Juni dan jumlah ketiga bulan sama dengan total periode. |
| Tanggal/Bulan/Kuartal kosong dan Tahun dipilih | Grafik garis Januari–Desember dalam Tahun itu; tidak memakai data dari luar Tahun. |
| Satu Bulan dipilih tanpa Tanggal | Total/komposisi untuk bulan tersebut; tidak menambah tren harian yang belum disetujui. |
| Kedua halaman BBM dibuka pertama kali | Tahun/Bulan berjalan server Asia/Jakarta; Tanggal/Kuartal kosong; CRO/Regional/Kebun/Jenis Semua. |
| Dua laporan Selesai positif digabung satu kelompok Rekap | Informasi bawah total menyebut dua laporan berkontribusi, bukan satu kelompok/aset. |
| Ada laporan Selesai tetapi seluruh Liter 0,00 | Total 0,00 dan kontribusi positif 0; kelompok nol tetap terlihat, bukan dianggap tidak ada laporan. |
| Dua laporan 10,00 dan 4,00 berada pada bagian sumber berbeda | Kelompokkan seluruh sumber terfilter lebih dulu: satu baris 14,00 sebelum pagination, bukan dua kelompok parsial. |
| Muat Ulang pada halaman Rekap selain pertama | Filter tetap, sumber terbaru, kembali halaman pertama setelah sukses. |
| Sumber berubah saat berpindah pagination atau ekspor | Pakai hasil terverifikasi yang sama; jika tidak tersedia, minta Muat Ulang tanpa mencampur versi/mengganti hasil diam-diam. |
| Dua permintaan selesai terbalik atau respons tiba sesudah logout | Hanya respons terbaru yang sesuai sesi/halaman/filter diterapkan; akses tidak dibuka kembali. |
| Muat gagal ketika filter berubah | Tampilkan gagal/coba lagi, bukan 0; keluaran tidak tersedia sampai hasil sesuai konteks berhasil. |
| Ekspor Dashboard ketika filter Tanggal diisi | Total/tabel komposisi/angka grafik hanya tanggal itu; tidak menambahkan tren bulanan tersembunyi. |
| Lima kategori Jenis dan seluruh Rincian terdaftar, termasuk tambahan, memiliki total Liter sama | Kesamaan total nilai Liter dianggap sah; jumlah batang tidak dipaksa sama atau dibatasi 23. |

### 8.8 Penyajian Awal, Penghitung dan Header — Persetujuan #111 A/B

- Default kedua halaman mengikuti 8.4: Tahun/Bulan berjalan, Tanggal/Kuartal kosong, seluruh pilihan wilayah/Jenis = Semua. Tanggal server memakai Asia/Jakarta; bukan tanggal perangkat browser.
- Pada **Dashboard**, tepat di bawah Total Estimasi Kebutuhan BBM, tampilkan informasi kecil **“Berdasarkan [N] laporan Selesai dengan estimasi BBM lebih dari 0 Liter.”** N memakai rumus Jumlah Laporan Berkontribusi pada 8.2 dan konteks hasil yang sama. Bukan kartu besar tambahan atau kolom ketujuh Rekap. N = 0 dapat berarti laporan Selesai semuanya bernilai 0,00; jangan mengklaim tidak ada laporan hanya dari N.
- Header Dashboard/Rekap memuat judul halaman, konteks periode/wilayah/Jenis, penjelas **Sumber: laporan Selesai**, serta **Data diperbarui pada [tanggal dan waktu Asia/Jakarta]**. Aksi: **Muat Ulang, Excel (.xlsx), PDF, Print** untuk Admin/Viewer. Tidak menambahkan Input/Edit/Hapus/Import atau Search.

### 8.9 Pemuatan, Pengurutan dan Pagination — Persetujuan #111 C/D

**Pemuatan dan kebaruan:**

1. Muat saat halaman dibuka, filter berubah, atau Muat Ulang ditekan. Perubahan sumber User menginvalidasi cache BBM terkait; pemuatan sumber berikutnya mengambil keadaan terbaru, bukan menjanjikan push otomatis pada layar terbuka. Muat Ulang mempertahankan seluruh filter; Rekap kembali ke halaman pertama setelah pemuatan berhasil.
2. Total, penghitung, grafik, kelompok Rekap/jumlah hasil yang dimuat sebagai satu hasil memakai konteks/versi terverifikasi yang sama. **Data diperbarui pada** berasal dari waktu pengambilan sukses menurut server, bukan waktu klik/unduh/perubahan terakhir suatu laporan. Hasil yang digunakan ulang mempertahankan waktu aslinya.
3. Hanya respons permintaan terbaru yang sesuai sesi, halaman dan filter aktif diterapkan; respons lama diabaikan, termasuk Muat Ulang berulang untuk filter sama. Respons setelah logout/sesi habis tidak mengembalikan akses.
4. Saat memuat, tampilkan indikator dan nonaktifkan Excel/PDF/Print. Gagal memuat menampilkan pesan dan opsi mencoba lagi; **gagal bukan 0**, tidak mengganti waktu sukses, dan tidak mencampur sebagian hasil baru dengan hasil lama. Jika hasil lama tetap ditampilkan, tandai konteks/waktu aslinya dan jangan mengekspornya dari keadaan gagal. Nol/keadaan kosong hanya setelah pembacaan sumber sukses.
5. Periksa sesi/peran Admin atau Viewer serta validitas periode/hierarki/Jenis di server pada setiap pemuatan, pagination, dan keluaran. Cache/penanda hasil bukan pengganti otorisasi; User Kebun tidak memperoleh akses BBM nasional melalui pemanggilan langsung. Gunakan pembacaan berkelompok; bukan pengiriman seluruh laporan nasional ke browser untuk disaring sendiri.

**Urutan proses Rekap yang wajib:**

**Filter seluruh laporan Selesai → kelompokkan tanggal/Kode Kebun/Rincian/Type tersimpan → jumlahkan LITER → urutkan seluruh kelompok → pagination di server.** Jangan memaginasi laporan mentah sebelum pengelompokan. Gunakan nilai LITER tersimpan, bukan perkalian total meter atau pencampuran faktor/satuan.

- Urutan hasil: **CRO numerik seluruh CRO terdaftar → Regional → Kebun → kelompok Jenis/urutan Rincian master → tanggal operasional menaik → Type Unit menaik**. Penambahan CRO mengikuti #116; Rincian mengikuti 10.5.4, tanpa batas 23. CRO/Regional menggunakan metadata wilayah tersimpan tanpa menjadi kolom tambahan; identitas kelompok tetap memakai kode Kebun, bukan kemiripan nama. Gunakan pembanding kunci kelompok yang stabil jika diperlukan. Urutan sama pada layar dan keluaran.
- Jumlah hasil Rekap berarti **jumlah kelompok**, sedangkan Jumlah Laporan Berkontribusi tetap menghitung laporan sumber positif. Total/penghitung seluruh hasil filter dihitung sebelum pagination, bukan hanya dari halaman terlihat.
- Semua halaman pagination merujuk satu hasil pemuatan terverifikasi, termasuk urutan, jumlah kelompok dan waktu data. Perubahan sumber di antara halaman tidak boleh memecah kelompok, menggandakan/melewatkan baris, atau mengganti sebagian versi. Jika hasil lama masih tersedia/sah, lanjutkan versi tersebut; jika tidak dapat dipastikan lagi, hentikan penelusuran dan minta **Muat Ulang**, dengan filter tetap dan halaman pertama setelah sukses. Jangan mengganti halaman diam-diam dengan versi terbaru atau menyebut kegagalan sebagai hasil kosong; keluaran dinonaktifkan hingga hasil sah tersedia.

### 8.10 Excel, PDF dan Print — Persetujuan #111 E

| Halaman/format | Isi keluaran |
|---|---|
| **Dashboard — Excel (.xlsx)** | Ringkasan Total Estimasi Kebutuhan BBM dan informasi jumlah laporan berkontribusi, tabel estimasi Liter per Jenis, tabel per Rincian, serta tabel tren bulanan **hanya jika tren sedang ditampilkan** pada konteks terpilih. Bukan unduhan database atau laporan operasional individual. |
| **Dashboard — PDF/Print** | Total, informasi kontribusi dan grafik yang sama dengan hasil layar terpilih: dua komposisi horizontal serta tren garis bila berlaku. Saat Tanggal dipilih, tren bulanan tidak ditambahkan. Navigasi, filter interaktif dan tombol aplikasi tidak dicetak. |
| **Rekap — Excel/PDF/Print** | Enam kolom 8.5 dan seluruh kelompok hasil filter, dengan agregasi/urutan yang sama seperti layar; bukan hanya halaman terlihat, tanpa penambahan kolom No/ID/CRO/Regional. |

- Semua keluaran menyertakan judul, filter periode/wilayah/Jenis, sumber Selesai, penjelas estimasi, satuan dan waktu data. Angka Liter tetap numerik dengan tampilan koma dua desimal; Tanggal Input tetap tanggal operasional dan Type/label tetap teks. Nilai 0,00 tidak dikosongkan, teks tidak diubah menjadi rumus, dan label histori tidak diganti dari master terbaru.
- Keluaran mengikat **filter, isi hasil dan waktu data saat aksi dimulai**, dibentuk atau diverifikasi server. Perubahan filter/Muat Ulang/source User setelahnya tidak diam-diam mengganti file dengan versi sumber baru. Jika hasil lengkap yang sama masih tersedia/sah, gunakan hasil itu; jika tidak dapat diverifikasi/tersedia, minta Muat Ulang sebelum keluaran pengganti. Mekanisme internal ditetapkan saat rancangan teknis, tanpa kolom bisnis baru atau sheet operasional BBM.
- Cakupan adalah **seluruh hasil filter**; pada Rekap, seluruh kelompok yang telah dibentuk sebelum pagination, bukan hanya halaman yang pernah dilihat. Jangan mengandalkan angka/penanda hasil dari client saja atau membuat file dari sebagian halaman yang kebetulan masih tersimpan.
- Excel/PDF/Print tidak tersedia saat memuat/gagal/hasil tidak cocok dengan filter. Kegagalan keluaran tidak mengubah sumber dan tidak dicatat sebagai keluaran berhasil. Jika hasil melampaui batas kapasitas yang dibuktikan pengujian, jelaskan batas dan minta filter dipersempit; jangan memotong diam-diam atau menjanjikan PDF nasional tanpa batas. Tata cetak menjaga seluruh kolom/nama/nilai terbaca dan tidak menghilangkan Rincian/grafik/uraian filter.
- Hak tetap Admin/Viewer, bukan User Kebun. Keluaran merupakan salinan tanpa Import/sinkronisasi balik, Google Sheets baru, akses spreadsheet database/hash password/log, atau perubahan laporan sumber. Audit keluaran mengikuti Bagian 11 tanpa membuka akses log bagi Viewer.

### 8.11 Status Persetujuan BBM dan Pekerjaan Implementasi

#109 menetapkan filter/kolom/kunci agregasi/istilah; #110 bentuk grafik/tren; **#111 menyelesaikan persetujuan A–F**, termasuk default dan penempatan penghitung, pemuatan, pengurutan/pagination, isi/konsistensi keluaran, serta redaksi **Total nilai Liter per Jenis = total nilai Liter per Rincian = Total Estimasi Kebutuhan BBM**. Poin-poin tersebut bukan lagi keputusan bisnis tertunda.

Pelaksanaan teknis, penyimpanan/verifikasi hasil pemuatan, pengamanan sesi, cache, tata letak/format cetak dan uji kapasitas/keterbacaan masih harus dikerjakan/diverifikasi ketika membuat kode menurut 13.3. Ini pekerjaan implementasi, bukan keputusan bisnis tertunda, alasan membuka kembali A–F atau bukti aplikasi bebas cacat. Hak Admin/Viewer tetap Bagian 5; tidak menambah source/input BBM, mengubah alur User/master/Monitoring Alat atau memigrasikan data. Status finalisasi/pelaksanaan dokumen mengacu Bagian 17 (#165).

---

## 9. Keluaran Laporan — Tanpa Navigasi Terpisah

### 9.1 Penghapusan Modul Laporan & Analisis — Keputusan #113

**Export Laporan dan Analisis Nasional dihapus sebagai halaman/fitur/navigasi terpisah.** Bersama empat rekap yang telah dihapus pada #112, kelompok **Laporan & Analisis tidak lagi ditampilkan** untuk peran mana pun. Nomor Bagian 9 dipertahankan sebagai ketentuan keluaran lintas halaman, bukan modul/menu atau halaman baru yang harus dibuat.

Rancangan pusat unduhan, filter khusus laporan terpusat, insight/perbandingan nasional, serta ilustrasi kedua halaman sebelumnya **bukan kebutuhan implementasi atau fitur tertunda**. Tidak memindahkan grafik/tabel/insight usulan tersebut ke halaman lain tanpa keputusan baru. Pernyataan historis bahwa kedua menu dipertahankan atau masih ditinjau digantikan #113; tidak dijalankan bersamaan dengan keputusan terbaru.

### 9.2 Keluaran Tetap pada Halaman Masing-Masing

Admin/Viewer melihat data, memilih filter, dan menggunakan **Excel (.xlsx), PDF, atau Print langsung pada halaman sumber**. Bentuk keluaran tidak berubah dan tidak disamaratakan antarhalaman:

| Halaman | Keluaran dan acuan yang tetap berlaku |
|---|---|
| **Executive Dashboard** | Ringkasan estimasi BBM, aset per Jenis posisi hari ini, dan jumlah laporan per Kondisi. Excel berupa tabel ringkasan; PDF/Print memuat angka dan dua grafik, menurut 7.6.E/G. |
| **Dashboard Monitoring Alat** | Aset per Rincian posisi hari ini serta matriks/subtotal/grafik Kondisi laporan Selesai periode terpilih, menurut 7.6.3/7.6.7. |
| **Data Monitoring Alat** | Seluruh catatan sesuai filter, termasuk Progres bila dipilih; **10 kolom informasi tanpa tombol Detail**, menurut 7.6.4/7.6.7. |
| **Rekap Monitoring Alat** | Seluruh laporan individual Selesai; **23 kolom termasuk Keterangan Rusak**, menurut 7.6.5/7.6.7. Tanggal Input tetap tanggal operasional. |
| **Dashboard BBM** | Total estimasi, informasi kontribusi, komposisi Jenis/Rincian, serta tren hanya ketika berlaku; tabel Excel atau angka/grafik PDF/Print sesuai 8.10. |
| **Rekap BBM** | **Enam kolom dan seluruh kelompok hasil filter**, satu baris per tanggal operasional + Kebun + Rincian + Type tersimpan; Liter Selesai dijumlahkan, menurut 8.5/8.9/8.10. |

**Rekap Kebun User tetap 7.10**, menampilkan kedua status dengan filter/urutan yang sudah ditetapkan dan **tanpa Export/Print**. Penghapusan navigasi nasional tidak mengubah tiga menu kerja atau hak User Kebun.

### 9.3 Hak Akses dan Konsistensi Keluaran Tetap

- Hak keluaran tetap **Admin dan Viewer** sesuai #70/5.2. Penghapusan menu Export Laporan tidak mencabut tombol/hak Excel/PDF/Print pada halaman yang menyediakannya.
- Filter, status sumber, kolom, urutan, satuan, tanggal acuan aset, periode laporan, dan waktu pengambilan mengikuti halaman masing-masing; bukan memakai filter/format nasional baru yang diseragamkan. Keluaran tabel mencakup **seluruh hasil filter**, bukan hanya halaman terlihat.
- Hasil/filter/waktu yang dipilih saat aksi dimulai tetap dibentuk atau diverifikasi server menurut 7.6.E/G, 7.6.7, dan 8.9–8.10. Jika tidak tersedia/tidak dapat diverifikasi, minta **Muat Ulang**, bukan mengganti sumber diam-diam. Keluaran tidak tersedia saat memuat/gagal/hasil tidak cocok dengan filter; batas kapasitas tetap diuji tanpa pemotongan diam-diam.
- Ekspor/cetak menghasilkan salinan, bukan Import atau sinkronisasi balik. Tidak menambahkan/mengubah/menghapus/mengganti status laporan sumber, aset, atau penghubung; perubahan file unduhan tidak memengaruhi database. Tidak ada keluaran Google Sheets atau akses unduhan spreadsheet database/password/log.
- Sesi/peran diperiksa server pada tiap permintaan; permintaan keluaran diaudit menurut Bagian 11 tanpa memberi Viewer hak melihat/mengelola log. Pengelolaan Master/Akses/Pengaturan dan larangan Admin mengubah laporan User tetap terpisah.

---

## 10. Modul 4 — Master Data

Hak akses: **Admin saja**.

| Master Data | Fungsi | Field Kunci |
|---|---|---|
| **Master CRO** *(tab CRO pada halaman terpadu #114/#116)* | Sepuluh CRO sebagai data awal; **Tambah CRO** untuk perkembangan organisasi. Bukan navigasi terpisah atau CRUD bebas; tanpa Edit/Hapus/Nonaktifkan CRO (10.1/10.4.1) | Kode CRO unik sebagai identitas; urutan numerik berlanjut ke CRO baru. Status internal bukan izin menambah pengaturan Aktif/Nonaktif CRO |
| **Master Regional & Kebun** *(tab Regional/Kebun #114–#115)* | Daftar menurut CRO/Regional; tab Kebun sekaligus mengelola akses User Kebun. Tambah identitas/password satu form; histori wilayah tetap #95/10.3 | Kode Regional, Nama Regional, **Kode CRO (FK)** → Kode Kebun, Nama Kebun Lengkap, Status Wilayah; akses akun tetap terpisah secara logis |
| **Data akses User Kebun** *(terintegrasi pada tab Kebun; tanpa menu Master Akses)* | Tepat satu akun per Kebun; pendaftaran awal bersama identitas Kebun sesuai 10.4.2. Mengelola akses bukan membuat aset/laporan | Kode Kebun, Password Hash, Password Salt, Status Akses, Waktu Ubah Password; Konfirmasi Password hanya isian form, bukan kolom simpan |
| **Data akses global Admin/Viewer** *(internal; kelola di Pengaturan #121)* | Kredensial global tetap terpisah; lindungi akses Admin aktif dan ganti password Admin tanpa reset/pemulihan menurut #96–#97/12. Super Admin ditolak (#145); tetap kredensial global terpisah dan hak password saat ini (10.4.4/12), tanpa kelola banyak akun | Role (`Admin`/`Viewer`), Password Hash, Password Salt, Status Aktif, Waktu Ubah Password; metadata revisi kredensial/sesi internal bukan kolom laporan |
| **Master Rincian Alat** | Klasifikasi bersama dengan 23 data awal; Admin hanya Tambah Rincian dan Ubah Warna. Lima Jenis tetap; urutan baru di akhir Jenisnya (7.5/10.5) | Nama Rincian unik, Jenis Alat, Warna Visual (HEX) unik antar-Rincian; urutan dalam Jenis dan versi perubahan merupakan metadata internal, bukan isian User |
| **Master Alat Kebun** *(revisi 22 Oktober 2026)* | Satu baris per aset; sumber dropdown Type/jumlah aset saat ini. Tambah Type/Berlaku Mulai; koreksi terbatas #94; Hapus/jadwal #86/#93 dengan penanda Aksi #102 dan H > Berlaku Mulai #103; tanpa Jumlah/Kode Unit | ID internal tetap, Kode Kebun, Rincian, Type pembeda, Berlaku Mulai, Tanggal Penghapusan (kosong sebelum ditetapkan atau setelah jadwal mendatang dibatalkan), versi/aktor/waktu; Jenis/Regional/CRO menurut relasi resmi |
| **Referensi dropdown internal** *(tanpa tab/navigasi Dropdown Sistem)* | Kondisi (**terkunci 4 nilai**: Baik, Rusak Ringan, Rusak Sedang, Rusak Berat — tidak dapat ditambah/dihapus Admin), Satuan meter (**KM / HM / JAM**), Status Operasional (**OPERASI / TIDAK OPERASI / STANDBY**, kolom Operasi/Tidak Operasi). Tetap digunakan untuk form/validasi, bukan halaman kelola Admin | Nama Nilai, Kategori; tidak menghapus nilai atau penyimpanannya hanya karena tab dihilangkan |

**SIO/SIM dan Uraian Pekerjaan tidak termasuk Master Dropdown.** Keduanya diisi sebagai teks bebas opsional pada catatan monitoring, tanpa daftar nilai yang harus dikelola Admin terlebih dahulu.

**Sheet internal bukan menu Master baru:** RELASI_LAPORAN_ASET pada 7.3.1 ditulis otomatis bersama aksi laporan User yang sah. Admin/Viewer tidak mendapat hak mengubah pasangan sebagai jalan tidak langsung mengedit laporan User. MASTER_ALAT_KEBUN adalah nama sheet penyimpanan aset; daftar/form Master Alat tetap 10.2, tanpa isian penghubung tambahan.

**Pengganti terbaru #80–#85:** Master Unit/Kalibrasi berbasis Kode Unit tetap dibatalkan. **Master Alat Kebun** kini ditambahkan sebagai pendataan aset dan prasyarat pilihan Type laporan baru, tanpa Kode Unit, isian Jumlah, tahun/nomor/operator/kondisi/BBM pada master. Ini menggantikan aturan lama bahwa Type selalu bebas dan tidak memerlukan master. Revisi tidak menghapus/mengonversi data historis otomatis; batas laporan lama pada 10.2.5.

**Data akses — tetap ada tanpa navigasi Master Akses (#115):**
- Setiap Kebun memiliki tepat satu akun dan satu pengguna operasional dengan satu password akses. Tidak ada beberapa pengguna operasional per Kebun. Password disimpan sebagai hash dan salt, tidak pernah sebagai teks biasa; hanya Admin dapat mereset atau menggantinya.
- Admin dan Viewer menggunakan kredensial global terpisah dengan jalur login Role + Password; keduanya tidak memiliki Kode Kebun pada sesi.
- Admin hanya dapat mengganti password Admin dengan password lama melalui Bagian 12; **tidak dapat mereset password Admin yang terlupakan**. Akses Admin aktif dilindungi dari tindakan yang meniadakannya. Hak Admin mereset password Kebun/Viewer tetap terpisah, bukan jalur tidak langsung untuk mereset Admin. Perubahan terhadap Admin tidak mencabut sesi atau mengganti kredensial Kebun/Viewer.
- Penambahan Regional/Kebun yang sah tersedia pada filter menurut #95/10.3. **Tambah Kebun baru kini sekaligus membuat satu akses/password melalui form yang sama** (10.4.2), bukan dua tahap berpindah menu. Login tetap memerlukan wilayah/akun aktif dan password valid; muncul pada filter laporan tidak otomatis berarti boleh login. Tidak ada pembuatan Kode Unit atau registrasi alat otomatis.
- Perubahan master tidak menulis ulang data monitoring historis. Kode/hubungan wilayah yang sudah dipakai dilindungi menurut 10.3; jangan memindahkan laporan lama ke wilayah baru melalui penimpaan master. Label laporan tersimpan tetap dibaca sebagai histori. Koreksi Type/Berlaku Mulai mengikuti 10.2.9; perubahan laporan hanya melalui aksi User yang berwenang, bukan cascade Admin.
- Pengelolaan identitas/akses Kebun berada pada **Master CRO, Regional & Kebun**, sedangkan aset tetap pada **Master Alat Kebun**. Membuat/reset akun tidak otomatis membuat aset/laporan; Admin dapat mendaftarkan banyak aset untuk satu akun Kebun. Penggabungan antarmuka tidak mengharuskan data wilayah dan hash/salt akses menjadi satu tabel atau mengekspos rahasia pada daftar. User/Viewer tetap tidak mengelola master.

### 10.1 Master CRO — Data Awal Resmi dan Penambahan CRO

CRO adalah level tertinggi struktur organisasi: **1 CRO menaungi beberapa Regional**. Berikut sepuluh CRO resmi yang tetap dipakai sebagai **data awal** Master CRO & Master Regional. Jumlah sepuluh bukan batas maksimum sejak keputusan #116:

**Bentuk halaman #114 diperbarui #116:** daftar tampil pada **tab CRO**, dengan konteks **Lihat Regional** dan tombol **Tambah CRO**. Admin mengisikan kode/identitas CRO baru sesuai penetapan resmi perusahaan; kode wajib unik dan bukan nomor baris. Validasi server, pemeriksaan ulang dalam penguncian tulis, audit, invalidasi cache pilihan wilayah, dan retry konsisten mengikuti 10.3/Bagian 13. **Tidak ada Edit, Hapus, atau Aktif/Nonaktif CRO**; penambahan bukan izin menimpa CRO lama atau memindahkan Regional yang sudah dipakai.

Urutan numerik #104 berlaku atas **seluruh CRO yang terdaftar**, termasuk penambahan mendatang: misalnya CRO 11 jika memang ditetapkan perusahaan, bukan pembatasan pilihan/validasi sampai CRO 10. Contoh CRO baru bukan perintah menambah data awal. Jangan mengubah kode lama atau membandingkan label sebagai teks sehingga CRO 10/11 mendahului CRO 2.

CRO baru dapat belum mempunyai Regional. Sesudah penyimpanan dan pemuatan pilihan berhasil, CRO tersebut tersedia sebagai acuan Tambah Regional/filter yang relevan; pilihan anak mengikuti relasi yang benar dan boleh kosong. Tambah CRO tidak otomatis menambahkan Regional, Kebun, akun, aset atau laporan. Regional/Kebun tetap ditambahkan pada tab masing-masing; login User tetap Regional → Kebun → Password tanpa langkah CRO.

| Kode CRO | Regional di Bawahnya |
|---|---|
| CRO 1 | Regional Sumut, Regional Aceh |
| CRO 2 | Regional Riau 1 |
| CRO 3 | Regional Riau 2, Regional Riau 3 |
| CRO 4 | Regional Riau 4 |
| CRO 5 | Regional Babel, Regional Jambi, Regional Sumbar, Regional Sumsel |
| CRO 6 | Regional Kalbar |
| CRO 7 | Regional Kalsel, Regional Kaltim, Regional Kaltara |
| CRO 8 | Regional Kalteng 1 |
| CRO 9 | Regional Kalteng 2 |
| CRO 10 | Regional Sulawesi |

> **Catatan:** "Regional Kalbar" (CRO 6) adalah Regional yang sama dengan data sumber awal proyek ini (file Excel "DASHBOARD MONITORING REG I KALBAR" yang pertama kali dianalisis) — kebun CP1, CP2, BJI berada di bawah Regional ini.
>
> Ejaan "Kalse" pada permintaan Anda dirapikan menjadi "Kalsel" (Kalimantan Selatan) — mohon dikoreksi bila yang dimaksud berbeda. Untuk baris dengan beberapa Regional dalam satu CRO (mis. CRO 1, 3, 5, 7), setiap Regional tetap didaftarkan sebagai baris terpisah di Master Regional (bukan 1 baris gabungan), agar tiap Regional tetap bisa dipilih sendiri-sendiri di filter maupun login User Kebun.

---

### 10.2 Master Alat Kebun — Satu Baris per Aset (revisi 22 Oktober 2026)

#### 10.2.1 Bentuk halaman & tambah aset oleh Admin

Penempatan: **Master Data → Master Alat Kebun**, hanya Admin. Pilih **Regional → Kebun → Rincian Alat**; **Jenis Alat otomatis** menurut 7.5, CRO mengikuti Regional. Daftar langsung menampilkan master pada pilihan tersebut; kosong tetap memiliki tombol **Tambah**.

| Kolom daftar | Sumber |
|---|---|
| **Aksi** *(paling kiri)* | **Hapus** tetap untuk penetapan/koreksi jadwal menurut 10.2.7–10.2.8; tambahkan **Edit** khusus koreksi Type/Berlaku Mulai menurut 10.2.9. Keduanya hanya Admin, bukan aksi pada laporan User |
| Regional | Konteks wilayah yang dipilih |
| Kebun | Konteks Kebun yang dipilih |
| Rincian Alat | Rincian yang dipilih |
| Jenis Alat | Otomatis dari Rincian |
| Type Unit | Nama/pembeda yang diisi Admin |
| Berlaku Mulai | Tanggal mulai aset masuk acuan master |

**Tambah** membawa empat kolom konteks tersebut sebagai informasi terkunci. **Hanya dua isian:** Type Unit wajib (maksimal 100 karakter menurut #156/7.4.8) dan Berlaku Mulai wajib. Setiap penambahan sah = **satu aset**, bukan satu model yang mewakili banyak alat. Jika ada 10 GENSET, daftarkan 10 baris dengan Type pembeda oleh Admin, bukan satu baris “Model 001” yang diam-diam dianggap 10. Tidak ada isian Jumlah, nomor mesin/rangka, tahun, meter, kondisi, operator, atau BBM pada master ini.

Daftar tetap memiliki **enam kolom data** di atas, ditambah **Aksi di paling kiri**. Footer menghitung aset berlaku hari ini menurut batas mulai/penghapusan pada 10.2.7, misalnya **3 aset GENSET di Kebun CP2 · posisi [hari ini]**; bukan jumlah halaman terlihat. Master dengan tanggal mulai mendatang boleh terlihat tetapi belum dihitung. Aset dengan penghapusan mendatang belum hilang sebelum tanggal tersebut; mulai tanggal penghapusannya tidak tampil pada daftar aktif.

**Penanda jadwal #102:** pada baris yang memiliki tanggal Hapus mendatang, tampilkan teks kecil **“Dijadwalkan Hapus: [tanggal lengkap]” di sel Aksi**, menggunakan teks bantu resmi 13.1.1. Tidak menambah kolom data/Status, tidak mengganti nama tombol Hapus, dan tidak memakai warna Kondisi untuk menyatakan pengeluaran aset. Penanda berasal dari jadwal master tersimpan pada pemuatan sukses, bukan tanggal yang baru dipilih dalam dialog. Ubah/Batalkan Jadwal yang berhasil memperbarui/menghilangkan penanda setelah muat ulang; Batal dialog tidak mengubahnya. Saat H telah tiba, pemuatan baru mengeluarkan aset dari daftar aktif menurut 10.2.7; bukan janji perubahan otomatis pada layar lama.

#### 10.2.2 Identitas, pembeda, dan penyimpanan

- Setiap baris memiliki **ID Master Alat internal yang tetap**; berbeda dari Record ID laporan harian dan tidak menjadi Kode Unit tampilan. Jangan memakai nomor baris sheet, urutan dropdown, atau Type saja sebagai identitas global.
- ID tetap berlaku untuk pendaftaran pada Kebun tersebut. **Perpindahan manual #106 tidak memindahkan ID/Kebun master lama**: Tambah di penerima menghasilkan ID baru, sedangkan ID asal tetap diperlukan oleh laporan/penghubung historis. Sistem tidak menyediakan penelusuran satu identitas fisik global lintas dua pendaftaran; nama Type sama tidak menghubungkannya otomatis.
- Admin memberi **Type pembeda dalam Kode Kebun + Rincian yang sama**, misalnya Model 001-A/Model 001-B. Kombinasi tersebut tidak boleh didaftarkan dua kali; server memeriksa setelah merapikan spasi awal/akhir dan menyamakan kapital untuk pembandingan. Nama tampilan tetap disimpan wajar. **Berlaku Mulai bukan cara melewati keunikan** dengan mendaftarkan aset yang sama lagi pada tanggal berbeda. Sistem tidak membuat sufiks/kode otomatis atau peringatan duplikat pada setiap laporan User.
- **CP1 + GENSET + Model 001** dan **CP2 + GENSET + Model 001** sah, terpisah. Mengubah konteks/filter CP1 tidak menyentuh CP2. Nama Type sama untuk Rincian berbeda juga tidak bertabrakan. Kemiripan Type tidak boleh menggabungkan aset lintas Kebun/Rincian.
- Berlaku Mulai adalah tanggal valid, bukan timestamp pengetikan. Tanggal ini menentukan kapan aset mulai dihitung/dapat dipilih, bukan membuat laporan harian otomatis. Hari ini dihitung server menurut Asia/Jakarta.
- Server memvalidasi Admin, relasi wilayah, Rincian/mapping, Type, serta tanggal. Simpan dan pemeriksaan keunikan dilakukan dalam bagian tulis terkunci; satu aksi Tambah yang dicoba ulang memakai penanda yang sama dan tidak menambah aset kedua jika respons sukses hilang. Ini berbeda dari upaya sengaja mendaftarkan aset baru dengan Type pembeda lain.
- Simpan metadata pembuat/waktu, versi internal, serta audit master, termasuk koreksi Type/Berlaku Mulai dan penetapan/perubahan/pembatalan jadwal Hapus. User/Viewer tidak boleh menulis master. Invalidasi cache terkait setelah berhasil. Hapus/jadwal tetap 10.2.7–10.2.8 dengan tanggal hanya mendatang #105; koreksi terbatas #94/10.2.9. **Tidak ada fitur mutasi**; perpindahan melalui dua aksi manual 10.2.10. Koreksi setelah H berlaku tidak disediakan #107; **Edit umum di luar Type Unit dan Berlaku Mulai tidak disediakan dalam versi ini** (#165). Pengaturan jadwal Hapus tetap melalui alurnya sendiri, bukan perluasan Edit umum. Hak kelola master bukan izin menulis ulang laporan User.

#### 10.2.3 Hubungan dengan User Kebun

1. Login Regional → Kebun → Password tetap; Kebun terkunci server. User membuka Input Monitoring dan memilih TANGGAL operasional serta Rincian.
2. **Type Unit dropdown wajib** dari master **Kebun sesi + Rincian terpilih** yang berlaku pada TANGGAL operasional: batas mulai inklusif dan Tanggal Penghapusan eksklusif (10.2.7). Berlaku bagi seluruh Rincian terdaftar, termasuk tambahan baru. Aset yang sudah keluar hari ini masih dapat menjadi pilihan untuk tanggal operasional sebelum tanggal penghapusannya; nama Type Kebun lain tidak ikut tampil.
3. Memilih Type merujuk ID master yang tepat. Jenis otomatis; Tahun Perolehan/No. Mesin/Rangka dan field laporan lain tetap diisi User sesuai validasi, **tidak otomatis diambil dari master**. Meter × Faktor tetap menghasilkan estimasi Liter.
4. Saat Rincian/tanggal berubah, perbarui pilihan; pilihan tidak sah dikosongkan tanpa menghapus isian laporan lainnya. Server memeriksa ulang referensi saat Input/Edit, bukan menerima label Type buatan client.
5. Jika belum ada aset yang berlaku, tampilkan **“Belum ada Type Unit yang berlaku untuk Rincian dan tanggal ini. Hubungi Admin untuk pendataan aset.”** Jangan menyediakan input Type bebas atau tombol User menambah master. Untuk laporan susulan, Admin perlu mendaftarkan Berlaku Mulai yang sesuai keadaan sebenarnya; jangan otomatis memundurkan tanggal hanya supaya lolos.
6. Laporan baru membuat Record ID baru, label Type pada laporan, dan satu pasangan ke ID master pada RELASI_LAPORAN_ASET; Edit memakai Record ID/pasangan yang sama sesuai 7.3.1. Banyak laporan untuk Type/aset yang sama, termasuk tanggal sama, tetap tidak otomatis dilarang. Jumlah master bukan batas jumlah laporan. Retry mengikuti 7.4.4, bukan aturan satu laporan per aset per hari.
7. User Input/Edit/Hapus laporan **tidak menambah, mengedit, atau menghapus master**. Admin menambah master tidak membuat laporan dan tidak mengubah status/isi laporan User. Kewajiban pelaporan/pemeriksaan kelengkapan harian masih manual.

**Penegasan contoh J3, bukan reaktivasi:** GNS-001 di satu Kebun berlaku mulai **1 Juni 2026**. Admin menetapkan Hapus **sebelum 10 Juni**, dengan H = **10 Juni 2026**. Type sah untuk tanggal operasional 1–9 Juni; mulai tanggal operasional 10 Juni tidak menjadi pilihan sah dan server menolak Input/Edit untuk aset tersebut, termasuk dari pilihan browser lama. Laporan 1–9 tetap tersimpan dan dibaca menurut status/filter semula. Bila hari submit sudah 10 Juni atau sesudahnya tetapi tanggal operasional dipilih 1–9 Juni, susulan/Edit yang sah tetap diperbolehkan menurut alur User yang sudah fix. Contoh ini tidak mengaktifkan aset lagi atau membuat rentang kedua; jangan menafsirkan hilangnya Type hari ini sebagai larangan melihat/melaporkan tanggal sebelum H.

#### 10.2.4 Jumlah aset pada halaman Admin/Viewer

- Dasar terbaru: **COUNT ID master yang berlaku hari ini**, yaitu Berlaku Mulai ≤ hari ini dan (Tanggal Penghapusan kosong atau hari ini < Tanggal Penghapusan), sesuai wilayah filter/klasifikasi. Status Aktif akun/wilayah tidak mengurangi aset otomatis (#98/10.3). Ini jumlah aset terdaftar yang masih berlaku, bergantung pada pendataan Admin, bukan deteksi fisik otomatis.
- Executive: jumlahkan seluruh Rincian dalam **lima Jenis**. Contoh GENSET 10 + MESIN LAS 3 + POMPA AIR 2 = **Mesin 15 aset** pada Kebun yang sama. Dashboard Monitoring: tampilkan masing-masing Rincian di atas matriks. Regional/CRO/Nasional menjumlahkan aset Kebun yang termasuk filter, tanpa deduplikasi Type lintas Kebun.
- **Selalu posisi hari ini**, meskipun filter laporan menunjuk bulan/tahun sebelumnya. Jumlah aset tidak dijumlahkan antarhari dan tidak mengikuti status Progres/Selesai. Contoh laporan Juni dapat ditampilkan bersama aset posisi 21 Oktober; dua konteks tanggal wajib terbaca pada layar/file/cetakan.
- Penambahan laporan atau Hapus laporan tidak memengaruhi aset. Aset tanpa laporan tetap terhitung. Belum ada perhitungan persentase kondisi aset/kelengkapan atau kondisi terakhir aset; matriks/Kondisi tetap hitungan laporan Selesai.

#### 10.2.5 Batas Proyek & Pekerjaan Teknis Sebelum Implementasi

1. **Batas pendataan telah ditetapkan:** H > Berlaku Mulai #103, H hanya mendatang #105, perpindahan manual tanpa mutasi #106, serta tanpa koreksi setelah H berlaku #107. **#108 menetapkan salah daftar sebelum aktif sebagai tanggung jawab Admin/keterbatasan proyek**, bukan fitur pembatalan yang menunggu keputusan. Admin memastikan aset memang perlu didaftarkan, konteks Kebun/Rincian benar, Type pembeda tepat, dan Berlaku Mulai sesuai sebelum menyimpan. Setelah Tambah berhasil, tidak ada Pembatalan Pendaftaran/Undo Tambah atau Hapus permanen master khusus, meskipun tanggal mulai belum tiba. Ini berbeda dari Batal/menutup form sebelum simpan yang tidak menulis master. Edit Type/Berlaku Mulai #94 dan pengaturan Hapus/jadwal yang sah tetap tersedia menurut seluruh validasi; jangan melonggarkan batas H > mulai atau H > hari server untuk mengakali kesalahan. Risiko kualitas data dari salah pendataan diterima; sistem bukan pemeriksaan keberadaan fisik otomatis. Contoh J3 tetap satu rentang, tanpa reaktivasi/rentang kedua; jalur #93/#94 bukan izin mengganti Kebun/Rincian atau laporan User. Perlindungan wilayah tetap #95/10.3.
2. **Database baru dan data lama hanya referensi (#152):** aplikasi berikutnya memakai database baru dengan data laporan kosong, bukan mengimpor/memigrasikan laporan atau kredensial dari kode/spreadsheet lama. Data awal master yang disahkan disiapkan sesuai PRD, lalu satu Admin awal menurut 12.8. File/data lama tidak dihapus atau ditulis ulang. Tidak ada pekerjaan kompatibilitas Edit/pemetaan laporan lama yang wajib untuk versi ini. Histori yang terbentuk pada database baru tetap dilindungi menurut aturan nama/aset/wilayah; relasi hilang/ganda pada database baru merupakan masalah integritas, bukan pengecualian yang membolehkan menebak Type atau melewati validasi.
3. **Landasan teknis kini ditetapkan #159–#162:** relasi tetap RELASI_LAPORAN_ASET dua kolom; metadata versi/hasil kiriman berada di META_LAPORAN/HASIL_KIRIMAN terpisah dalam file yang sama (13.3.1). Ringkasan sementara dan verifikasi versi daftar/keluaran mengikuti 13.3.2; penyiapan terlindungi 12.8/13.3.3; uji tiap tahap 13.3.4. Yang masih dirinci pada Desain Teknis: struktur/indeks fisik, penyimpanan versi sumber, batas hasil sementara, pelaksanaan/verifikasi batch dan kapasitas. Bukan penundaan pilihan lokasi metadata, tambahan kolom laporan/penghubung, migrasi atau fitur baru.

#### 10.2.6 Skenario verifikasi minimum Master & dropdown

| Skenario | Hasil yang diwajibkan |
|---|---|
| Tiga aset GENSET berlaku di CP2, satu belum berlaku | Daftar tetap memuat tanggalnya; footer menghitung **3 aset GENSET di Kebun CP2**, bukan empat catatan atau jumlah halaman terlihat. |
| Admin salah menambah pendaftaran aset yang tanggal mulainya belum tiba | Tidak tersedia pembatalan pendaftaran tersimpan/Undo Tambah khusus; tanggung jawab pendataan Admin menurut #108. Edit/jadwal yang sudah ada tetap mengikuti validasi; jangan menyamakan H dengan mulai, menulis tanggal H hari ini/mundur, atau menghapus laporan untuk mengakalinya. |
| Admin mendaftarkan Type sama pada CP1 dan CP2 | Sah dan terpisah. User masing-masing hanya mendapat pilihan Kebun sesinya. |
| Type sama ditambahkan lagi pada Kebun + Rincian sama, termasuk beda kapital/spasi pinggir/tanggal mulai | Ditolak sebagai duplikasi master; Admin memberi pembeda untuk aset yang benar-benar lain. Isian tidak dibuang karena validasi gagal. |
| Respons Tambah master hilang, lalu retry aksi sama | Satu aset saja, bukan dua; hasil sebelumnya dikembalikan setelah diverifikasi. |
| User mengganti Rincian/tanggal sehingga Type lama tidak sah | Pilihan direset/dimuat ulang; isian lain dipertahankan; server menolak ID master lintas Kebun/Rincian atau belum berlaku. |
| User mengirim banyak laporan pada aset yang sama, kemudian Hapus satu laporan | Jumlah laporan mengikuti Record ID/status, jumlah aset tetap. Tidak mengaktifkan larangan laporan ganda/kelengkapan otomatis. |
| Aset belum berlaku hari ini; hari server mencapai Berlaku Mulai | Masuk hitungan aset pada pemuatan baru; cache memperhitungkan tanggal server, bukan bergantung pada laporan baru. |
| User/Viewer memanggil jalur tambah master langsung | Ditolak server; dropdown/hitungan bukan izin menulis master. |
| Admin menetapkan penghapusan tanggal 10 sebelum tanggal itu | Sampai 9 aset tetap aktif/dihitung; pada pemuatan tanggal 10 aset keluar dari daftar aktif/hitungan. Tidak perlu menekan Hapus lagi. |
| Laporan tanggal 8 tersimpan, lalu penghapusan aset berlaku tanggal 10 | Laporan tanggal 8 tetap di Data Monitoring/Rekap dan tetap masuk perhitungan Selesai sesuai filter. Asetnya tidak masuk jumlah aset posisi tanggal 10. |
| User memilih tanggal operasional 8 dibanding 10 untuk aset yang keluar tanggal 10 | Tanggal 8 tetap dalam rentang berlaku untuk Input/Edit sesuai hak User semula; tanggal 10 tidak menjadi pilihan sah. Pemeriksaan memakai tanggal operasional, bukan hari submit. |
| Sudah ada laporan tanggal 12 untuk suatu aset; Admin mengajukan Hapus mulai tanggal 10 | Tolak penetapan; master/laporan/relasi tidak berubah. Berlaku untuk laporan Progres maupun Selesai. |
| Laporan aset bertanggal tepat sama dengan Tanggal Penghapusan yang diajukan | Tolak, karena tanggal penghapusan merupakan batas akhir eksklusif. |
| Hanya ada laporan tanggal 8; Admin mengajukan Hapus mulai tanggal 10 | Laporan tanggal 8 bukan benturan. Penetapan tetap memerlukan seluruh validasi Hapus; jika sah, laporan/relasi historis dipertahankan. |
| Type bernama sama ada pada aset Kebun lain | Pemeriksaan benturan berdasarkan ID master/penghubung; laporan aset Kebun lain tidak menghalangi penetapan ini. |
| Input/Edit laporan dan penetapan Hapus pada aset sama berjalan bersamaan | Periksa keadaan terbaru dalam lock bersama. Jika laporan pada/setelah H tersimpan lebih dulu, penetapan H ditolak; jika H tersimpan lebih dulu, Input/Edit pada/setelah H ditolak. Jangan menghasilkan kombinasi laporan dan rentang aset yang bertabrakan. |
| Tanggal 9 Juni, jadwal Hapus 10 Juni diubah menjadi 16 Juni | Jika versi/validasi sah, ID aset tetap; berlaku sampai 15 Juni, mulai 16 keluar. Laporan/relasi tidak berubah. |
| Tanggal 9 Juni, jadwal Hapus 10 Juni dibatalkan dengan konfirmasi | Kosongkan tanggal Hapus pada aset yang sama; tetap ikuti Berlaku Mulai, tanpa membuat aset/laporan baru. |
| Dialog Ubah/Batalkan Jadwal dibuka 9 Juni, tetapi disimpan ketika hari server sudah 10 Juni | Tolak aksi baru karena jadwal sudah berlaku. Membuka dialog sebelum tengah malam bukan izin melewati batas waktu. |
| Dua tab Admin mengubah/membatalkan jadwal aset yang sama | Aksi dari versi master lama ditolak; muat ulang dan konfirmasi kembali. Retry aksi yang sudah berhasil tidak dijalankan ulang. |
| Dialog penetapan Hapus baru terbuka, lalu tab Admin lain lebih dulu menetapkan jadwal aset yang sama | Penetapan dari konteks/versi lama ditolak; jangan menimpa jadwal atau melewati alur koreksi/batal yang berwenang. |
| Ubah Jadwal berhasil, kemudian jadwal dibatalkan; retry aksi Ubah lama datang belakangan | Kembalikan kepastian aksi lama tanpa menulis ulang; jadwal tetap batal dan tampilan membaca master terkini. |
| Hari server sudah mencapai/melewati tanggal Hapus; Admin mencoba Batalkan Jadwal | Tolak melalui jalur #93; tidak mengaktifkan kembali aset atau membuka periode historis otomatis. Mekanisme lanjutan tetap 10.2.5. |
| Berlaku Mulai 10 November; Admin menetapkan Hapus 10 November atau sebelumnya | Tolak H ≤ Berlaku Mulai di server; jangan membuat rentang kosong, menghapus master permanen, atau membuat laporan otomatis. |
| Jadwal Hapus mendatang diubah menjadi tanggal yang sama dengan Berlaku Mulai | Tolak meskipun H_baru masih > hari ini dan tidak ada benturan laporan; tetap wajib H_baru > Berlaku Mulai. |
| Berlaku Mulai dikoreksi menjadi tanggal Hapus tersimpan atau sesudahnya | Tolak koreksi; versi/master/laporan/relasi tetap. |
| Berlaku Mulai 10 November dan Hapus 11 November, seluruh validasi lain terpenuhi | Rentang memuat satu hari operasional, 10 November; mulai 11 keluar. Ini tidak mengizinkan tanggal mundur atau pemulihan setelah H yang tidak disediakan menurut #107. |
| Jadwal Hapus mendatang tersimpan; Admin melihat daftar, mengubah, atau membatalkan jadwal | Teks jadwal terlihat di Aksi tanpa kolom baru; tanggal/penanda diperbarui atau hilang sesudah mutasi berhasil dan pemuatan sukses, bukan karena dialog dibatalkan. |
| Hari server 9 Juni; penetapan awal H diajukan 8, 9, atau 10 Juni | 8/9 ditolak meskipun tidak ada laporan berbenturan; 10 baru boleh jika H > Berlaku Mulai dan seluruh validasi lain terpenuhi. |
| Dialog penetapan H 10 Juni dibuka 9 Juni, tetapi commit baru terjadi saat server sudah 10 Juni | Tolak aksi baru karena H tidak lagi mendatang; versi/konfirmasi lama tidak memberi pengecualian. |
| Penetapan H 10 Juni berhasil pada 9 Juni, respons hilang dan retry aksi sama datang 10 Juni | Pastikan hasil aksi lama lalu kembalikan kepastiannya tanpa penetapan ulang, perubahan tanggal, atau audit keberhasilan kedua. Bukan izin aksi baru H hari ini. |
| H 10 Juni sudah berlaku; Admin pada 12 Juni baru menyadari seharusnya memilih 20 Juni | Koreksi/pembatalan/pemulihan tidak tersedia melalui aplikasi; kesalahan ini keterbatasan #107. H/ID master tetap, laporan sebelum H tidak dihapus, tidak membuat laporan tanggal ≥ H otomatis. |
| Hapus asal CP1 H = 10 Juni dan Tambah penerima CP2 S = 10 Juni dijadwalkan sebelum tanggal 10 | Pada pemuatan tanggal 9 hanya asal berlaku; mulai 10 hanya penerima berlaku, sepanjang rentang lain valid. ID/laporan asal tetap CP1 dan penerima memakai ID baru; bukan fitur mutasi. |

#### 10.2.7 Hapus Aset pada Tanggal Berlaku — Keputusan #86 & #90

**Makna Hapus:** aset dikeluarkan dari daftar aktif dan hitungan mulai tanggal yang ditetapkan Admin. Nama tombol tetap **Hapus**, bukan Hapus Aset/Nonaktifkan. Bukan penghapusan permanen laporan operasional maupun penghilangan referensi historis aset. Data acuan/ID master dan batas berlakunya harus tetap dapat dibaca sistem; tidak menambah layar arsip/batal entri/pemulihan laporan.

**Alur Admin:**

1. Pilih Regional → Kebun → Rincian. Pada baris aset yang tepat, tekan **Hapus** di kolom paling kiri.
2. Muat konteks/versi master terbaru dari server. Tampilkan Kebun, Rincian, Type Unit, dan Berlaku Mulai sebagai konteks terkunci; Admin menetapkan **Tanggal Penghapusan** berupa tanggal kalender lengkap jika belum ada jadwal, **wajib setelah hari server saat commit (#105) dan setelah Berlaku Mulai (#103)**. Hari ini dan tanggal mundur tidak dapat dipilih sebagai aksi penetapan baru. Jika sudah ada jadwal mendatang, tampilkan tanggal/versi terbaru dan gunakan alur **Ubah/Batalkan Jadwal pada 10.2.8**, bukan menimpa tanggal tersimpan melalui penetapan baru. Jika jadwal sudah berlaku, jangan menawarkan pemulihan melalui jalur ini.
3. Tampilkan konfirmasi yang menyebut aset dan tanggal mulai keluar, serta menjelaskan bahwa laporan sebelumnya tetap tersimpan. Pilihan **Batal / Hapus**. Batal tidak menulis perubahan; penetapan baru disimpan sesudah konfirmasi dan validasi server.
4. Admin sudah memastikan laporan diterima sebelum menetapkan penghapusan, menurut proses kerja manual yang dijelaskan pemilik. Tidak membuat upload bukti, alur persetujuan, atau pemeriksaan kelengkapan otomatis oleh aplikasi.
5. Server memeriksa Admin dan ID master yang dituju, lalu memeriksa benturan laporan menurut #90 di bawah **sebelum** menyimpan tanggal berlaku. Pemeriksaan dan penetapan dilakukan dalam penguncian bersama seluruh mutasi laporan/aset terkait (7.3.1), bukan hanya pemeriksaan browser atau pembacaan sebelum lock. **Penetapan baru hanya boleh saat tanggal Hapus masih kosong dan versi master sesuai konteks konfirmasi**; jika berubah/sudah memiliki jadwal, tolak aksi baru dan minta muat ulang. Jangan memakai jalur penetapan baru untuk melewati batas Ubah/Batalkan Jadwal atau mengaktifkan kembali aset yang sudah keluar. Jika sah, simpan tanggal berlaku/versi/aktor/waktu, catat audit, serta invalidasi cache aset/dropdown. Retry aksi yang sama yang sudah berhasil tidak menulis ulang atau menggeser tanggal; periksa kepastian hasilnya sebelum memperlakukan permintaan sebagai aksi baru. User/Viewer ditolak pada jalur ini; izin Admin tidak meluas ke Hapus laporan User.

**Pencegahan benturan tanggal Hapus dengan laporan tersimpan (#90):**

- Untuk Tanggal Penghapusan yang diajukan **H**, cari seluruh laporan tersimpan yang merujuk **ID_MASTER_ALAT yang sama**, melalui RELASI_LAPORAN_ASET. Jika ada **TANGGAL operasional ≥ H**, **tolak penetapan H**, baik laporan berstatus **Progres maupun Selesai**. Tanggal tepat H juga bertabrakan karena mulai H aset tidak berlaku.
- Gunakan tanggal operasional, **bukan TIMESTAMP INPUT/UPDATE**, dan ID master, bukan kesamaan label Type. Laporan operasional sebelum H bukan benturan; waktu submit belakangan tidak memindahkan tanggal operasionalnya. Namun, penetapan H baru tetap wajib **H > hari server** menurut #105: setelah tanggal 10 tiba, Admin tidak boleh baru menetapkan H tanggal 10. Laporan aset lain/Kebun lain tidak ikut menjadi benturan; hak susulan untuk tanggal sebelum H yang sudah ditetapkan tetap.
- Penolakan tidak menyimpan tanggal H baru dan tidak mengubah/menghapus laporan, status, relasi, atau data master. Beri penjelasan bahwa aset memiliki laporan pada/setelah tanggal penghapusan yang diajukan. Admin meninjau tanggal sesuai keadaan sebenarnya; jangan mengarahkan Admin untuk menghapus/mengedit laporan User agar penetapan lolos.
- Baca ulang laporan/relasi/master yang menentukan keputusan di dalam lock bersama, sehingga Input/Edit bersamaan tidak lolos di antara pemeriksaan dan penetapan. Jika relasi/hasil pemeriksaan tidak dapat diverifikasi, jangan menganggapnya berarti tidak ada laporan dan melanjutkan penetapan.
- Pemeriksaan ini hanya menjaga konsistensi rentang berlaku aset dengan laporan yang sudah ada. **Bukan pemeriksaan kelengkapan pelaporan harian**, persetujuan laporan, pelarangan laporan identik, atau hak baru Admin atas laporan User. Pemeriksaan kelengkapan tetap manual.

**Aturan tanggal:** jika `D` adalah tanggal acuan dan `H` adalah Tanggal Penghapusan, aset berlaku bila **Berlaku Mulai ≤ D** dan **H kosong atau D < H**. Contoh H = tanggal 10: tanggal 8/9 masih berlaku, mulai 10 tidak berlaku. Gunakan tanggal lengkap dan hari server Asia/Jakarta, bukan sekadar angka hari atau waktu browser. Tanggal Penghapusan berbeda dari timestamp Admin menyimpan penetapan; jadwal mendatang tidak boleh langsung mengurangi stok.

**Hanya tanggal mendatang #105:** untuk setiap aksi baru penetapan H, ambil **T = hari server Asia/Jakarta di dalam lock saat commit** dan wajibkan **H > T**, di samping H > Berlaku Mulai. Paling awal **besok kalender**, bukan harus berselisih 24 jam. Server menolak H = T atau H < T walaupun browser/konfirmasi sebelumnya menganggapnya mendatang dan tidak ditemukan benturan laporan. Tampilkan **“Tanggal Hapus harus setelah hari ini.”**, tanpa mutasi master/laporan/relasi. Batas kalender dibantu UI berdasarkan tanggal server, tetapi pemeriksaan server saat commit tetap menentukan. Dialog yang melewati tengah malam divalidasi ulang; kegagalan tidak otomatis menggeser H ke hari lain. Jika penanda aksi terbukti sudah berhasil sebelumnya, kembalikan kepastian hasil tersebut tanpa menulis ulang; bukan memperlakukan retry lama sebagai aksi penetapan baru atau menghidupkan kembali master.

Batas H > T berlaku **ketika penetapan/penggantian jadwal baru disimpan**, bukan kewajiban agar tanggal H yang sudah tersimpan selalu berada di masa depan. H = 10 Juni yang sah ditetapkan pada 5 Juni tetap tersimpan ketika hari server mencapai 10/12 Juni; jadwal telah berlaku, bukan data invalid yang harus digeser ke besok atau dikosongkan. Baru menyadari salah penetapan pada 12 Juni merupakan kesalahan Admin yang diterima sebagai keterbatasan **#107**, bukan izin menetapkan H mundur atau koreksi otomatis.

**Rentang tidak kosong #103:** untuk Berlaku Mulai `S`, setiap H yang ditetapkan/diubah wajib **H > S**, bukan H ≥ S. Server memeriksa batas ini bersama versi, otorisasi, dan benturan laporan di dalam lock, termasuk pada penetapan awal; pilihan kalender/browser saja tidak cukup. Jika gagal, tidak ada mutasi master/laporan/relasi dan tampilkan **“Tanggal Hapus harus setelah Berlaku Mulai.”** Koreksi S dengan H tersimpan wajib S_baru < H menurut 10.2.9. Contoh S = 10 November, H = 11 November memuat satu hari berlaku; S = H ditolak. Aturan ini tidak mengizinkan tanggal H mundur, pemulihan/mutasi, atau Hapus permanen aset salah daftar; sisa keputusan tetap 10.2.5. Tidak menjalankan migrasi/koreksi otomatis terhadap data lama.

- **Master/Executive/Dashboard:** D = hari ini. Daftar aktif dan jumlah aset tidak memasukkan aset mulai H, termasuk rollup Regional/CRO/Nasional. Perubahan terlihat saat pemuatan/Muat Ulang berikutnya; tidak menjanjikan push otomatis pada layar yang masih terbuka. Tidak perlu benar-benar membuang baris master pada tengah malam.
- **Input/Edit User:** D = TANGGAL operasional laporan. Sebelum H, aturan laporan susulan/Edit yang sudah disepakati tetap berlaku, meskipun hari submit sudah melewati H. Mulai H, aset tidak bisa dipilih untuk laporan tanggal tersebut dan tidak lagi wajib dilaporkan sebagai aset aktif. Kewajiban pelaporan sebelum H tetap mengikuti tanggal berlakunya. Perubahan tanggal/Rincian memuat ulang pilihan; simpan server memeriksa rentang terbaru. Jika pilihan tidak lagi sah, tolak perubahan dan pertahankan isian selama form/sesi aktif, bukan membuat Type bebas atau laporan baru otomatis.
- **Laporan terdahulu:** tidak terhapus, tidak berubah Record ID/Type/status, dan tidak kehilangan kontribusi BBM/Kondisi hanya karena aset sudah keluar hari ini. Data Monitoring/Rekap membaca laporan yang tersimpan, bukan hanya laporan aset yang masih aktif. Hak Edit/Hapus laporan oleh User tetap sesuai RBAC semula; Admin tidak mendapat hak tersebut.
- **Kondisi Rusak Berat:** tidak otomatis menjalankan Hapus. Penetapan pengeluaran aset tetap tindakan Admin dengan tanggal dan konfirmasi, bukan perubahan nilai KONDISI atau STATUS PENGINPUT.

Benturan laporan pada/setelah H tetap **ditolak** menurut #90. Ubah/Batalkan Jadwal sebelum berlaku tetap #93/10.2.8; setiap H baru/pengganti wajib mendatang menurut #105. **Tanggal H hari ini/mundur dilarang, bukan lagi batas tertunda.** Koreksi setelah H berlaku (J2) tidak disediakan menurut #107/10.2.8; perpindahan manual mengikuti 10.2.10. Jangan mengubah Hapus master menjadi penghapusan laporan permanen atau membuka jalur pemulihan setelah H berlaku.

#### 10.2.8 Ubah/Batalkan Jadwal Hapus Sebelum Berlaku — Keputusan #93

**Cakupan:** hanya Admin dan hanya **jadwal Hapus yang sudah tersimpan tetapi tanggal berlakunya belum tiba**. Jika **T** adalah hari server Asia/Jakarta dan **H_lama** tanggal Hapus tersimpan, aksi baru hanya boleh dilakukan ketika **H_lama ada dan T < H_lama**. Ini bukan Batalkan Entri laporan User, tempat sampah, penambahan aset pengganti, Edit umum master, atau pengaktifan kembali aset yang sudah keluar.

**Tempat dan konfirmasi:**

1. Admin tetap memilih Regional → Kebun → Rincian pada Master Alat Kebun. Tombol baris tetap bernama **Hapus** di kolom kiri; enam kolom data/Tambah dua isian tetap. Pada aset yang memiliki jadwal mendatang, konteks Hapus memuat informasi terbaru Kebun/Rincian/Type/Berlaku Mulai, tanggal Hapus tersimpan, serta versi internal master, lalu menawarkan **Ubah Jadwal** atau **Batalkan Jadwal**. Tidak menambah menu atau hak User/Viewer.
2. **Ubah Jadwal:** Admin memilih tanggal pengganti, lalu melihat konfirmasi berisi aset, tanggal lama, dan tanggal baru. Tidak mengubah Type/Kebun/Rincian/Berlaku Mulai. Tanggal baru **H_baru > T** dan **H_baru > Berlaku Mulai** (#103/#105), dengan T dihitung saat commit. Penetapan awal maupun penggantian jadwal sama-sama melarang tanggal hari ini/mundur; tidak ada jalur yang menggeser H tanpa konfirmasi.
3. **Batalkan Jadwal:** tampilkan konfirmasi **"Batalkan jadwal Hapus aset ini?"** yang menyebut aset dan tanggal Hapus lama. Setelah konfirmasi sah, kosongkan Tanggal Penghapusan pada **ID master yang sama**, bukan membuat baris/master baru. Aset tetap mengikuti Berlaku Mulai; pembatalan tidak mempercepat tanggal masuk aset yang belum mulai berlaku.
4. **Batal/menutup dialog** hanya menutup proses tanpa menulis. **Batalkan Jadwal** merupakan perubahan tersimpan yang membutuhkan konfirmasi tersendiri; jangan menyamakan kedua tindakan. Membuka dialog, memilih tanggal, atau memilih aksi saja belum mengubah master.

**Pemeriksaan server dan konsistensi:**

- Validasi Admin, ID master, jenis aksi, versi dasar konfirmasi, serta penanda kiriman internal. Periksa kepastian hasil aksi yang sama terlebih dahulu; retry aksi berhasil mengembalikan hasilnya tanpa menulis/mengubah versi/audit lagi. Tampilan memuat keadaan master terkini, bukan menerapkan kembali tanggal dari hasil aksi lama; retry Ubah lama sesudah jadwal dibatalkan tidak boleh menghidupkan jadwal kembali. Penanda yang sama tidak boleh digunakan untuk tanggal/aksi/sasaran lain. Jangan hanya mengandalkan tombol nonaktif/cache browser.
- Untuk aksi baru, **baca ulang master/versi dan hitung T di dalam lock bersama seluruh mutasi terkait**. Jika versi sudah berubah, tolak tanpa menimpa jadwal terbaru; Admin memuat ulang dan mengonfirmasi kembali. Jika H_lama tidak ada atau **T ≥ H_lama**, tolak perubahan/pembatalan melalui jalur ini. Dialog yang dibuka sebelum tanggal berlaku tidak memberi pengecualian ketika disimpan sesudahnya. Jangan menyamakan retry aksi yang benar-benar sudah berhasil dengan aksi baru dari konfirmasi lama.
- Untuk Ubah Jadwal, validasi ulang tanggal baru dan terapkan **pemeriksaan benturan #90** terhadap seluruh laporan Progres/Selesai yang merujuk ID master yang sama: ada TANGGAL operasional ≥ H_baru → tolak. Pemeriksaan tetap wajib meskipun tanggal mendatang biasanya belum memiliki laporan; jangan menggantinya dengan asumsi atau pemeriksaan client. Batal jadwal tidak mengubah laporan/relasi dan tidak memerlukan penghapusan laporan agar lolos.
- Jika sah, perbarui hanya tanggal Hapus/metadata versi/waktu/aktor terkait pada master yang sama, dengan hasil aksi persisten yang konsisten. Catat audit **Ubah Jadwal Hapus** atau **Batalkan Jadwal Hapus**, termasuk ID master, wilayah, tanggal sebelum/sesudah (kosong untuk pembatalan), aktor, dan waktu. Histori penetapan sebelumnya tetap pada audit; tidak menambahkan status laporan dibatalkan atau fitur pemulihan laporan.
- Laporan 29 kolom dan pasangan RELASI_LAPORAN_ASET tidak diubah; tidak membuat, menghapus, memindahkan, atau mengubah status laporan User. Jika gagal/ditolak, tidak ada perubahan pada master/laporan/relasi. Respons hilang bukan bukti gagal; pastikan hasil sebelum mencoba kembali. Kegagalan muat ulang setelah commit bukan alasan mengulangi perubahan sebagai aksi baru.
- Setelah commit terverifikasi, invalidasi cache master/dropdown/hitungan terkait dan muat ulang konteks Master. Tampilan Admin/Viewer yang sudah terbuka tetap mengikuti Muat Ulang/waktu hasil yang disepakati, bukan push otomatis atau penggantian file ekspor lama. Input/Edit User memeriksa rentang master terbaru saat menyimpan; pilihan lama yang tidak lagi sah ditolak dengan isian dipertahankan sesuai 7.4.2. Pilihan yang tetap sah tidak otomatis ditolak hanya karena jadwal master berubah.

**Dampak yang diharapkan:** sebelum H_lama, mengubah H ke tanggal mendatang lain atau mengosongkannya tidak membuka kembali hari yang sudah dilewati sebagai periode aset nonaktif. ID/jumlah baris master tetap satu; jumlah aset hari ini tetap mengikuti Berlaku Mulai/rentang berlaku, bukan bertambah karena aksi koreksi. Laporan tanggal berikutnya tetap dibuat User secara harian; tidak ada laporan otomatis atau pemeriksaan kelengkapan baru. Jika jadwal sudah berlaku atau aset benar-benar keluar lalu kembali, jangan memakai #93 untuk melewati batas 10.2.5.

**Keterbatasan kesalahan penetapan Admin — #107 (J2 ditetapkan):** Admin bertanggung jawab meninjau aset/tanggal dan mengonfirmasi penetapan sebelum jadwal berlaku. Jika salah tanggal baru disadari ketika **hari server ≥ H tersimpan**, aplikasi **tidak menyediakan koreksi tanggal, pembatalan, pemulihan, atau pengaktifan kembali**; bukan fitur yang masih menunggu implementasi. Contoh H = 10 Juni sudah berlaku dan kesalahan baru diketahui 12 Juni → H tetap tersimpan, tidak digeser ke 20 Juni atau dikosongkan melalui jalur lain. Konsekuensinya, Type tetap tidak sah untuk tanggal operasional mulai H, meskipun kesalahan berasal dari Admin. Laporan sebelumnya tidak dihapus/ditulis ulang, dan hak susulan/Edit untuk tanggal sebelum H tetap mengikuti aturan User yang sudah fix. Sebelum H, Ubah/Batalkan Jadwal tetap diperbolehkan sesuai validasi/versi/konfirmasi di atas. Retry aksi yang telah berhasil sebelum H hanya mengembalikan kepastian hasil tanpa menulis ulang, bukan pengecualian bagi aksi koreksi baru sesudah H. Tidak menambah layar arsip, jalur restore, peran, atau kewenangan Admin atas laporan User.

#### 10.2.9 Koreksi Terbatas Master Alat — Keputusan #94 (Admin A)

**Tujuan dan cakupan:** memperbaiki salah ketik Type Unit atau kesalahan Berlaku Mulai, **bukan mengganti aset fisik**. Admin memakai **Edit** pada kolom Aksi Master Alat Kebun yang sama. Enam kolom data, tombol Hapus, dan form Tambah dua isian tetap. Edit ini bukan Edit laporan operasional dan tidak menambah menu/isian User. Aset yang sudah mencapai Tanggal Penghapusan tidak dikoreksi melalui jalur ini; tidak membuat layar pemulihan/aset keluar karena koreksi setelah berlaku tidak disediakan menurut #107.

| Field pada koreksi | Perlakuan |
|---|---|
| **Type Unit** | Boleh dikoreksi; wajib, maksimal 100 karakter menurut #156/7.4.8. Rapikan spasi tepi dan bandingkan tanpa membedakan kapital sesuai 10.2.2. Tidak boleh sama dengan master lain dalam Kebun + Rincian yang sama; aset sasaran sendiri tidak dianggap duplikat. |
| **Berlaku Mulai** | Boleh dikoreksi; tanggal valid, wajib, sesuai keadaan sebenarnya. Tidak boleh membuat laporan tersimpan di luar rentang berlaku aset. |
| **ID master, Kebun, Regional/CRO, Rincian, Jenis** | Informasi terkunci. ID/Kebun/Rincian tidak diubah melalui koreksi ini; Jenis/wilayah mengikuti relasi resminya. |
| **Tanggal Penghapusan** | Bukan isian Edit ini; gunakan alur Hapus/jadwal yang sudah disepakati, bukan mengosongkannya untuk mengaktifkan kembali aset. |

**Alur dan validasi:**

1. Periksa Admin dan muat master terbaru beserta versi internal berdasarkan ID master. Form memuat Type/Berlaku Mulai tersimpan, dengan konteks Kebun/Rincian terkunci. Simpan menampilkan ringkasan perubahan sebelum/sesudah untuk dikonfirmasi; Batal tidak menulis. Jangan memakai nomor baris atau label Type sebagai identitas sasaran.
2. Server memeriksa ulang Admin, field yang diizinkan, versi master, Type/keunikan, serta tanggal di dalam **lock bersama** seluruh mutasi terkait. Jika master berubah di tab lain, tolak aksi baru dan minta muat ulang/konfirmasi kembali, bukan menimpa versi terbaru. Jika hari server sudah mencapai tanggal Hapus tersimpan, jalur ini ditolak sesuai #107.
3. Untuk tanggal mulai baru **S_baru**, baca seluruh laporan tersimpan yang merujuk ID master melalui RELASI_LAPORAN_ASET. Jika ada **TANGGAL operasional < S_baru**, **tolak koreksi**, baik Progres maupun Selesai. Gunakan tanggal operasional, bukan TIMESTAMP INPUT/UPDATE; laporan tepat pada S_baru tetap sah. Jika ada tanggal Hapus H, **wajib S_baru < H**; S_baru = H atau S_baru > H ditolak meskipun belum ada laporan (#103). Ketidakpastian/missing relasi bukan bukti tidak ada laporan; jangan menebak pemetaan dari Type atau menghapus laporan agar koreksi lolos.
4. Periksa laporan/relasi/versi terbaru dalam lock yang sama sebelum menulis, sehingga Input/Edit User bersamaan tidak menghasilkan laporan di luar rentang. Jika laporan tersimpan lebih dulu, koreksi yang akan membuatnya tidak sah ditolak; jika koreksi lebih dulu, Input/Edit memvalidasi rentang terbaru. Ini bukan pemeriksaan kelengkapan atau larangan laporan ganda.
5. Jika sah, ubah hanya Type/Berlaku Mulai dan metadata versi/aktor/waktu pada **ID master yang sama**. Jangan membuat ID master pengganti, menambah baris aset, mengubah pasangan, atau memakai Hapus + Tambah untuk memperbaiki salah ketik. Retry aksi sama memakai penanda/hasil persisten; jangan mengulang koreksi lama setelah perubahan berikutnya, menggandakan audit, atau mengklaim sukses sebelum hasil dapat dipastikan.
6. Catat audit koreksi master dengan ID aset, Kebun/Rincian, Type/tanggal sebelum dan sesudah, aktor, serta waktu. Setelah commit, invalidasi cache master, pilihan Type, dan hitungan aset terkait; muat ulang daftar sesuai konteks. Gagal/ditolak mempertahankan isian koreksi selama form/sesi aktif dan tidak mengubah master/laporan/relasi. Tidak menambahkan autosave lintas sesi.

**Histori dan hubungan dengan User:**

- **Tidak ada cascade update laporan:** Admin mengoreksi GNS-021 menjadi GNS-012 pada master; laporan yang sudah tersimpan tetap menampilkan label GNS-021 miliknya. ID master/pasangan tidak berubah dan histori tidak disimpulkan dari teks Type. Data Monitoring/Rekap/ekspor lama tidak ditulis ulang oleh koreksi master.
- Dropdown pada pemuatan berikutnya menampilkan label master terbaru. Saat membuka Edit laporan, cari aset melalui ID penghubung, bukan mencocokkan label lama; form memuat pilihan master terbaru yang sah. Membuka form saja tidak mengubah histori. Hanya jika User benar-benar menyimpan Edit sesuai aturan yang sudah fix, nilai pilihan yang ditampilkan/disimpan pada **Record ID itu** dapat diperbarui; laporan hari lain tidak ikut berubah.
- Jika label Type berubah setelah pilihan dimuat tetapi sebelum kiriman Input/Edit User disimpan, server tidak diam-diam mengganti label yang sedang ditinjau/dikonfirmasi. Tolak kiriman baru tersebut dengan pemberitahuan untuk memuat ulang pilihan Type/meninjau kembali; pertahankan isian lain menurut 7.4.2. Jika yang berubah hanya jadwal/tanggal mulai tetapi Type dan rentang pilihan tetap sah, tidak perlu menolak hanya karena versi master berbeda, sesuai prinsip 10.2.8. Tidak mengubah hak/validasi/status User atau memberi Type teks bebas.
- Koreksi Type tidak mengubah jumlah aset. Koreksi Berlaku Mulai **dapat mengubah jumlah aset posisi hari ini** bila tanggalnya melewati hari berjalan; ini pembetulan tanggal aset yang sama, bukan tambahan aset/laporan. Hitungan tetap menurut rentang berlaku setelah pemuatan baru. Jangan membuat laporan otomatis ketika tanggal mulai dimundurkan; kewajiban/pemeriksaan pelaporan tetap manual.

**Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Salah ketik GNS-021 diperbaiki menjadi GNS-012 | ID/jumlah baris master tetap; label dropdown berikutnya diperbarui; laporan/pasangan lama tidak berubah otomatis. |
| Type koreksi sama dengan aset master lain dalam Kebun + Rincian yang sama | Tolak; Type sama di Kebun/Rincian berbeda tetap sah. |
| Sudah ada laporan operasional 1 Juni; Berlaku Mulai diajukan menjadi 2 Juni | Tolak untuk Progres maupun Selesai, termasuk laporan susulan yang disimpan belakangan. Tanggal mulai 1 Juni tidak bertabrakan dengan laporan tanggal 1. |
| Aset belum memiliki laporan, tanggal mulai masa depan dikoreksi menjadi hari ini | Jika valid, dapat masuk hitungan hari ini pada pemuatan baru; tetap satu ID aset dan belum ada laporan otomatis. |
| User membuka Edit laporan berlabel lama setelah koreksi Type master | Aset tetap ditemukan melalui penghubung; histori tetap sampai User menyimpan perubahan sendiri. |
| Dua tab Admin mengoreksi master yang sama; atau laporan baru bersamaan dengan koreksi tanggal mulai | Versi/keadaan terbaru diperiksa dalam lock bersama; jangan menimpa koreksi baru atau membuat laporan di luar rentang. |
| Master sudah keluar atau payload Edit mencoba mengganti Kebun/Rincian/ID/H | Tolak jalur koreksi ini; tidak mengizinkan pemulihan J2. Perpindahan nyata memakai Hapus + Tambah manual 10.2.10, bukan Edit identitas/Kebun master asal. |

#### 10.2.10 Perpindahan Melalui Dua Aksi Manual — Keputusan #106

**Tidak ada fitur mutasi/pindah aset antar-Kebun.** Jika alat fisik benar-benar dipindahkan, Admin memakai fitur yang sudah ada: **Hapus** pada Kebun asal, kemudian **Tambah** pada Kebun penerima. Ini bukan cara memperbaiki salah ketik Type atau memindahkan baris master/histori lama.

1. Pada asal, tetapkan H melalui 10.2.7: wajib H > hari server dan H > Berlaku Mulai, dengan konfirmasi, versi, pemeriksaan benturan, serta audit. Master/ID asal dipertahankan untuk laporan sebelumnya; mulai tanggal operasional H tidak dapat dipakai pada Kebun asal. Susulan tanggal sebelum H tetap menurut aturan User.
2. Pada penerima, pilih Regional/Kebun/Rincian penerima dan lakukan Tambah biasa dengan Type pembeda serta Berlaku Mulai. Server membuat **ID master baru**, bukan memindahkan/mengganti Kebun pada ID asal. Type boleh sama dengan asal karena Kebun berbeda, tetapi tetap harus unik dalam Kebun + Rincian penerima; tidak ada pembuatan kode otomatis atau pelonggaran keunikan lokal.
3. Laporan dan RELASI_LAPORAN_ASET asal tetap menunjuk ID asal/Kebun asal. Laporan yang dibuat User penerima merujuk ID penerima/Kebun penerima; tidak ada salinan otomatis, penggantian AKTOR INPUT, atau pemindahan laporan/status/relasi lama. Keduanya memakai sumber/otorisasi/kewajiban laporan yang sama seperti aset biasa pada masing-masing Kebun.
4. **Penyelarasan tanggal dilakukan Admin secara manual.** Contoh sebelum 10 Juni, H asal CP1 ditetapkan 10 Juni dan S penerima CP2 ditetapkan 10 Juni: asal berlaku sampai 9; penerima mulai 10. Dengan rentang yang selaras, jumlah master berlaku hanya memasukkan asal sebelum 10 dan penerima mulai 10. H hanya mendatang, sehingga pengeluaran harus dijadwalkan sebelum tanggal yang diinginkan; perpindahan mendadak bukan pengecualian untuk H hari ini/mundur.
5. Ini **dua aksi terpisah**, bukan transaksi perpindahan bersama atau proses otomatis saling membatalkan. Kegagalan salah satu aksi tidak membatalkan aksi lain yang sudah berhasil; Admin memeriksa hasil dan menuntaskan masing-masing melalui mekanisme retry yang sah. Mengubah/membatalkan jadwal asal tidak otomatis mengubah master penerima. Tidak ada kolom penghubung transfer, alur persetujuan, atau deteksi bahwa dua Type lintas Kebun adalah alat fisik yang sama.
6. Karena sistem menghitung pendaftaran master yang berlaku, tanggal yang tumpang tindih dapat menghitung kedua pendaftaran, sedangkan jeda dapat menghitung tidak satu pun; penyesuaian fisik/tanggal tetap tanggung jawab pendataan Admin. Jangan menjanjikan deduplikasi/pelacakan fisik global hanya dari label Type. Aturan ini tidak mengizinkan reaktivasi master asal, pemakaian kembali Type yang melanggar keunikan penerima, atau koreksi setelah H berlaku yang tidak disediakan menurut #107.

### 10.3 Perlindungan Histori Master Wilayah — Keputusan #95 (Admin B)

**Cakupan:** menjaga identitas CRO/Regional/Kebun, hubungan filter, dan histori laporan. Penambahan CRO baru diizinkan menurut #116/10.1; Regional/Kebun baru tetap menurut struktur resmi. Perlindungan identitas dan induk tidak dilonggarkan oleh penambahan tersebut. Tidak menambah role, login baru, kontrol filter baru, atau mekanisme mutasi wilayah.

**Identitas dan hubungan yang sudah dipakai:**

1. **Kode CRO/Regional/Kebun adalah identitas tetap**, bukan nomor urut/nama tampilan. Hubungan **Regional → CRO** dan **Kebun → Regional** yang sudah dipakai tidak boleh diubah langsung melalui pengelolaan biasa. Jangan mengganti kode, memindahkan induk, menghapus baris acuan terpakai, atau memakai kembali kode wilayah lama untuk wilayah lain. Nonaktif bukan izin mendaur ulang kode.
2. Pemeriksaan pemakaian mencakup referensi pada anak wilayah, Master Akses, Master Alat, laporan/relasi terkait, dan riwayat yang masih tersimpan; tidak hanya laporan Selesai atau baris berstatus aktif. Menghapus satu laporan atau menonaktifkan akun tidak otomatis menjadikan identitas wilayah bebas diganti. Server memeriksa referensi secara berkelompok dan menolak bila konsistensinya tidak dapat dipastikan.
3. Perpindahan Kebun/Regional ke induk lain **tidak disediakan dalam versi ini** (#165); jangan menyediakan penimpaan master atau cascade pengubahan kode pada laporan sebagai penggantinya. Koreksi label/nama melalui kewenangan yang sudah ada tetap tidak boleh mengganti kode/hubungan atau menulis ulang label historis laporan. Batas ini bukan izin Edit bebas pada master yang belum dipakai, fitur migrasi otomatis atau pekerjaan pemindahan induk yang menunggu keputusan sebelum implementasi versi sekarang.
4. Penambahan baru memeriksa Admin, keunikan kode termasuk wilayah nonaktif, serta hubungan induk yang sah. Pemeriksaan penggunaan/keunikan dan keputusan tulis dilakukan dalam penguncian bersama mutasi terkait; perubahan serentak tidak boleh melewati perlindungan karena pemeriksaan hanya di browser atau sebelum lock. Audit perubahan, invalidasi cache wilayah/login/filter, serta hasil retry konsisten mengikuti standar mutasi master yang sudah ditetapkan.

**Nonaktif akses/wilayah bukan penghapusan histori:**

- Bedakan **kelayakan login** dari **cakupan pelaporan**. Login User tetap memerlukan akun dan wilayah aktif serta password valid; nama wilayah yang tersedia untuk laporan historis tidak memberikan akses login atau membuka Kebun lain.
- Regional/Kebun yang nonaktif tetapi memiliki histori **tetap tersedia pada pilihan filter laporan Admin/Viewer**, termasuk pilihan induk yang diperlukan untuk mencapai Kebun tersebut. Boleh diberi penanda Nonaktif pada label Regional/Kebun, tanpa menambah kontrol filter baru. CRO tetap tersedia sebagai induk filter, tanpa fitur Aktif/Nonaktif CRO. Cascade tetap mengikuti hubungan tetap yang sah, bukan menyembunyikan seluruh cabang karena status nonaktif.
- Pembacaan laporan memakai kode wilayah tersimpan, tanggal operasional, status, dan filter yang disepakati. Jangan membuang laporan dari daftar/rekap/agregat hanya karena akun atau wilayah kini nonaktif. Hak Admin/Viewer atas laporan historis tetap; sumber Selesai/Progres per halaman dan aturan keluaran tidak berubah.
- Penonaktifan akun/wilayah tidak menghapus aset atau mengosongkan penghubung. **Jumlah aset tetap berdasarkan Berlaku Mulai/Tanggal Penghapusan master**, bukan Status Aktif akun. Jika aset perlu dikeluarkan, gunakan alur Hapus master yang sudah disepakati; jangan otomatis menghapus semua aset ketika akses Kebun dinonaktifkan.
- Membuat/reset akun yang diperbolehkan tetap tidak membuat aset/laporan; status akses tidak memindahkan histori ke akun/wilayah pengganti. **C kini ditetapkan pada #96–#97/12**: akses Admin aktif dilindungi dan ganti password memerlukan password lama, tanpa reset/pemulihan password Admin. Aturan histori ini tidak menjadi pengecualian atas pembatasan tersebut; batas kesalahan tanggal Hapus setelah berlaku kini ditetapkan #107.

**Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Regional yang sudah dipakai di CRO 1 diajukan pindah ke CRO 2 lewat Edit biasa | Tolak; laporan lama tidak pindah/lenyap dan cascade filter tetap sesuai hubungan tersimpan. |
| Kebun sudah memiliki akun/aset/laporan, lalu kodenya ingin diganti | Tolak penggantian identitas melalui jalur biasa; bukan membuat Kebun pengganti atau menghubungkan laporan berdasarkan kemiripan nama. |
| Akses Kebun dinonaktifkan setelah memiliki laporan | Login/akses mengikuti Status Aktif, tetapi histori tetap dapat difilter/dibaca Admin/Viewer; tidak menghapus laporan/aset. |
| Regional/Kebun nonaktif memiliki laporan tahun lalu | Pilihan induk/Kebun tetap tersedia untuk filter laporan historis; hasil mengikuti kode/periode/status, bukan status login. |
| Menambahkan Kebun baru yang sah | Tersedia sesuai cakupan filter; login baru hanya setelah syarat akses aktif/password terpenuhi. Tidak membuat aset/laporan otomatis. |
| Kode wilayah nonaktif dicoba didaftarkan sebagai wilayah lain | Tolak duplikasi/penggunaan ulang; status nonaktif tidak menghapus identitas historis. |

### 10.4 Master Wilayah dan Akses User Kebun Terpadu

#### 10.4.1 Bentuk Halaman Disetujui — Keputusan #114

Penempatan tetap **Master Data → Master CRO, Regional & Kebun**, hanya Admin. Gunakan **satu halaman dengan tiga tab internal berurutan CRO → Regional → Kebun**, mengikuti bentuk ilustrasi yang disetujui. Tab bukan navigasi tambahan. Tampilan mengikuti Poppins, token, tabel, form dan responsivitas resmi Bagian 13; tidak menyalin nilai kode/status contoh sebagai data resmi.

| Tab | Isi dan konteks daftar |
|---|---|
| **CRO** | Data awal sepuluh CRO beserta penambahan resmi berikutnya menurut 10.1, urutan numerik. Konteks **Lihat Regional** dan **Tambah CRO** (#116); tidak ada Edit/Hapus/Aktif-Nonaktif CRO. |
| **Regional** | Pilihan CRO menyaring daftar. Informasi: Kode Regional, Nama Regional, CRO induk, Status Wilayah, dan konteks tindakan/Lihat Kebun. Tambah Regional memilih CRO induk; daftar/tindakan tidak mengizinkan penggantian induk terpakai menurut #95. |
| **Kebun** | Pilihan CRO → Regional menyaring daftar. Informasi: Kode Kebun, Nama Kebun, Regional/CRO induk, Status Wilayah, serta ringkasan akses yang aman. Tab ini mencakup pengelolaan identitas dan akses User Kebun, tanpa navigasi Master Akses. Password/hash/salt tidak menjadi kolom daftar. |

**Bentuk tindakan sesuai ilustrasi, diperbarui #116–#120:** Regional/Kebun memakai daftar, Tambah, koreksi nama dan Aktif/Nonaktif; konteks Lihat Regional/Lihat Kebun membawa pilihan induk yang sesuai. Tambah CRO adalah tambahan terbatas pada tab CRO, bukan Edit/Hapus/Nonaktifkan CRO. Perlindungan #95 dan aturan kode/tindakan/status/Reset Password yang telah disepakati mengikuti 10.4.5–10.4.7; batas yang benar-benar belum diputuskan tetap 10.4.4. Tidak menambahkan Search, ekspor master, laporan atau metrik baru.

#### 10.4.2 Tambah Kebun dan Password dalam Satu Form — Keputusan #115

Alur Admin: **tab Kebun → Tambah Kebun → isi identitas dan akses → Simpan**. Tidak harus berpindah ke halaman Master Akses. Form terdiri dari dua bagian:

| Bagian | Isian/perlakuan |
|---|---|
| **Identitas Kebun** | **Regional induk, Kode Kebun, dan Nama Kebun wajib.** CRO otomatis mengikuti Regional dan tidak dapat dipilih hingga bertentangan. Kode adalah identitas unik menurut #95/#117/10.4.5; gunakan kode resmi bila tersedia, bukan nama/nomor baris. Format rinci tidak diambil dari kode contoh ilustrasi. |
| **Akses User Kebun** | **Password dan Konfirmasi Password wajib** pada pendaftaran awal, ditampilkan tersamarkan; keduanya harus sama persis dan mengikuti 12.6. Ini membuat **tepat satu akun untuk Kebun tersebut**, bukan akun tambahan per operator. Konfirmasi hanya untuk validasi form, tidak disimpan sebagai kolom data. |

Identitas Kebun dan aksesnya merupakan **satu proses simpan yang konsisten**: validasi seluruh bagian terlebih dahulu dan pastikan pencatatan wilayah beserta satu akun akses diterapkan bersama, bukan melaporkan berhasil ketika hanya salah satunya tersimpan. Rancangan commit/verifikasi mengikuti standar tulis aplikasi; lock saja bukan transaksi. Respons hilang/timeout tidak langsung dianggap gagal atau dicoba ulang sebagai Kebun/akun baru; pastikan hasil aksi yang sama dan cegah duplikasi. Batal sebelum simpan tidak membuat Kebun/akun. Ini kebutuhan implementasi, bukan pembuatan sheet/kode atau klaim pengujian sudah selesai.

**Status Wilayah dan Status Akses tetap dua makna berbeda.** Sesuai persetujuan C (#119), Kebun baru memiliki default **Wilayah Aktif dan Akses Aktif**, dengan status terlihat sebelum Simpan. Login tetap Regional → Kebun → Password; kelayakan akses memerlukan Regional aktif, Kebun aktif, akses akun aktif, dan kredensial/sesi valid. CRO bukan langkah login. Pengaruh Nonaktif/aktifkan induk dan pencabutan sesi diatur pada 10.4.6, bukan lagi seluruhnya usulan.

Untuk Kebun yang **sudah terdaftar**, pengelolaan akses memakai identitas Kebun tersebut pada tab yang sama, bukan menambah Kebun kedua. Jika akses sudah ada, jangan membuat akun lain. Data Kebun/akses yang mungkin sudah ada tidak dihapus, digandakan, digabungkan atau dimigrasikan otomatis oleh perubahan PRD ini.

Pengelolaan/reset password User Kebun menjadi konteks akses pada tab Kebun, **terpisah dari Edit identitas**. Mengoreksi nama tidak mengganti password; password lama tidak dimuat kembali sebagai isi form atau daftar. Detail Reset Password kini mengikuti persetujuan D (#120/10.4.7), bukan lagi tertunda karena form awal hanya menetapkan pendaftaran. Penambahan Kebun/akun atau reset password **tidak membuat aset/laporan**. Aset tetap didaftarkan terpisah pada Master Alat Kebun (10.2).

#### 10.4.3 Pemisahan Data, Keamanan dan Batas Penggabungan

- **Navigasi Master Akses dihapus**, tetapi data kredensial/akses internal tetap diperlukan. Wilayah dan akses boleh tetap berupa data/tabel terpisah secara logis dalam database; penggabungan halaman bukan perintah menyatukan seluruh kolom atau mengubah skema laporan.
- Password hanya digunakan sementara untuk validasi/penetapan melalui server dan disimpan sebagai **hash dengan salt**, bukan teks biasa. Password, konfirmasi, hash/salt atau token tidak menjadi kolom daftar, hasil baca master umum, URL, cache/browser persisten, log atau pesan kesalahan. Server tetap memeriksa Admin dan sasaran akses pada setiap tindakan. Pencabutan sesi setelah perubahan password/akses tetap Bagian 13; tidak mengakhiri sesi Kebun lain secara global.
- Master CRO/Regional/Kebun dan akses terintegrasi tidak memberi Admin hak Input/Edit/Hapus/status laporan User. User/Viewer tidak mendapat akses mengelola halaman ini; tiga menu kerja dan batas Kebun User tetap.
- **Akses global Admin dan Viewer tidak dihapus atau dialihkan menjadi akun Kebun.** Kelola akses global ditempatkan di **Pengaturan yang sudah ada** (#121), tanpa menghidupkan Master Akses atau membuat menu pengganti. Login Role + Password, hak nasional, perlindungan akses Admin aktif, ganti password Admin dengan password lama, larangan reset/pemulihan Admin dan kewenangan reset Viewer yang berlaku tetap #96–#97/12. Super Admin tidak digunakan menurut #145/10.4.4. Tidak menambahkan form kelola banyak Admin/Viewer atau reset Admin.
- Penggabungan mengurangi perpindahan kerja Admin, **bukan jaminan performa**. Muat data master yang diperlukan secara berkelompok/seperlunya; tidak perlu memuat seluruh laporan operasional untuk membuka form Kebun/password. Batas kapasitas dan waktu respons tetap harus diuji menurut Bagian 13.

#### 10.4.4 Batas Keputusan dan Pembahasan Berikutnya

**Telah disetujui:** Tambah CRO (#116), prinsip kode/identitas (#117), batas tindakan wilayah (#118), dua status beserta default Kebun/dampak induk (#119), Reset Password Kebun (#120), dan lokasi kelola akses global di Pengaturan (#121). Review berikutnya menetapkan tanggung jawab penulisan kode tanpa normalisasi baru (#122), sumber nama laporan baru dari master terbaru (#123), urutan commit Nonaktif/simpan User (#124), serta penjelasan login terblokir tanpa status baru dan penegasan histori tetap (#125). Rincian 10.1/10.4.5–10.4.8; jangan tetap menandainya sebagai seluruhnya usulan.

**Keputusan #145 — tanpa Super Admin:** usulan satu Super Admin ditutup/ditolak, bukan fitur yang ditunda atau prasyarat implementasi. Tetap tepat tiga role: Admin, User Kebun dan Viewer; Admin/Viewer memakai kredensial global masing-masing, bukan akun individu baru. Admin tetap mengganti password sendiri dengan Password Lama, membuat satu Viewer pertama bila belum ada/mereset Viewer di Pengaturan (#153), dan mendaftarkan/mereset Kebun di Master Wilayah. Satu Admin awal disiapkan menurut #152/12.8, bukan role baru. Tidak ada pemulihan Admin, pengelolaan akun global tambahan, email/username baru atau perubahan hak atas laporan.

**Penjelasan/pekerjaan yang masih tersisa:**

1. **Penyiapan data resmi dan aplikasi awal sudah dipilih (#152):** kode wilayah disiapkan konsisten; kode ilustrasi bukan format resmi dan #122 tidak menambahkan normalisasi/generator. Gunakan database baru, tanpa impor laporan/kredensial lama; satu Admin awal diinisialisasi nanti menurut 12.8. Admin lalu mendaftarkan Kebun/password dan satu akses Viewer pertama menurut 12.5. Mekanisme teknis dan pengujian tetap perlu dibuat, bukan keputusan sumber data yang masih terbuka.
2. **Salah daftar wilayah belum digunakan**, bila kelak diinginkan: belum ada fitur Hapus khusus yang disetujui. Larangan Hapus wilayah terpakai/batas Edit tetap; ini bukan kewajiban menambahkan fitur baru sebelum versi sekarang berjalan.

**Batas yang sudah diterima tetap:** tidak menambah pemindahan induk terpakai, Edit/Hapus/Nonaktifkan CRO, Hapus wilayah atau pemulihan baru. Batas pendataan aset #107–#108 tidak dibuka kembali. Pengujian isolasi sesi dan keutuhan laporan/master/relasi masih diperlukan.

Rincian fisik dan pembuktian landasan teknis mengikuti 13.3. Status dokumen serta pelaksanaan aktual mengacu Bagian 17.

#### 10.4.5 Kode dan Tindakan Wilayah — Persetujuan A/B (#117–#118)

**Identitas:** kode menjadi primary key secara logis pada masing-masing entitas. **Kode Kebun unik pada seluruh Kebun**, termasuk lintas Regional/CRO dan baris nonaktif; bukan kunci gabungan yang mengizinkan dua Kebun berbeda berkode sama di dua Regional. Kode Regional juga unik dalam master Regional; kode CRO baru unik dalam master CRO. Nama, urutan baris dan status bukan pengganti identitas. Di spreadsheet, keunikan dan hubungan acuan harus ditegakkan server sesuai 2.1/10.3, bukan mengandalkan constraint database otomatis.

Gunakan kode resmi perusahaan jika tersedia; kode tidak dihasilkan dari nama yang dapat dikoreksi. Jangan menebak format resmi dari contoh ilustrasi. Kode yang sudah digunakan tidak diganti/didaur ulang; pemeriksaan mencakup wilayah nonaktif dan semua referensi yang dijelaskan 10.3. Penambahan serentak/retry tidak boleh menghasilkan duplikasi identitas atau akun Kebun.

**Penegasan review A/#122:** konsistensi penulisan kode menjadi tanggung jawab Admin, yang menyatakan kode akan berbeda dan umumnya memakai huruf kapital. Tidak menambahkan aturan/fitur normalisasi trim atau kapitalisasi otomatis; huruf kapital juga tidak dijadikan kewajiban baru hanya dari pernyataan kebiasaan tersebut. Validasi keunikan server dan perlindungan identitas yang sudah disepakati tetap wajib; rincian 10.4.8 A.

**Tindakan pada Regional/Kebun:**

- **Tambah:** isi identitas serta induk yang sah; Kebun sekaligus satu akses/password menurut 10.4.2. Membuat wilayah/akun tidak membuat aset/laporan.
- **Edit biasa:** koreksi nama, bukan mengganti kode atau memindahkan induk. Form nama tidak mengganti/reset password, tidak mengubah pemilik aset/laporan atau label historis laporan yang sudah tersimpan. Perubahan nama tampilan master tidak menjadikan wilayah tersebut identitas baru.
- **Aktif/Nonaktif:** mengelola kelayakan akses menurut 10.4.6. Bukan Hapus wilayah, bukan jadwal Hapus aset, dan tidak menulis ulang laporan.
- **Hapus permanen wilayah terpakai:** tidak disediakan. Pemakaian mencakup anak wilayah, akun, aset, laporan/relasi dan histori, bukan hanya laporan Selesai/aktif. Kasus salah daftar yang benar-benar belum digunakan belum mempunyai mekanisme Hapus yang disetujui (10.4.4).

Kode/induk dan perubahan terkait diperiksa server menurut keadaan terbaru dalam penguncian tulis bersama, dengan versi/retry/audit/invalidasi cache yang sesuai. Permintaan yang ditolak tidak mengubah identitas, laporan, relasi atau kredensial. Aksi CRO berbeda: **Tambah saja**, tanpa Edit/Nonaktif/Hapus menurut #116/10.1.

#### 10.4.6 Status Wilayah, Status Akses dan Dampak Induk — Persetujuan C (#119)

**Dua makna terpisah dan terlihat pada pengelolaan Kebun:**

- **Status Wilayah:** keadaan Regional/Kebun pada pengelolaan wilayah.
- **Status Akses:** izin akun User Kebun menggunakan sistem; bukan keadaan inventaris.

Pada pendaftaran Kebun baru, default **Wilayah Aktif dan Akses Aktif** harus terlihat sebelum Simpan. Penyimpanan wilayah/akses tetap konsisten menurut 10.4.2; jangan menyatukan dua status menjadi satu field atau menganggap reset password sebagai pengaktifan.

**Kelayakan akses efektif User:** Regional aktif **dan** Kebun aktif **dan** akun akses aktif **dan** kredensial/sesi valid. Sesi tetap terikat satu Kebun; hak tersebut diverifikasi pada server setiap aksi, bukan hanya saat menampilkan pilihan login. CRO bukan langkah/syarat login baru; penambahan CRO tidak membuka fitur penonaktifan CRO.

**Penjelasan login terblokir — #125 (23 Oktober 2026):** bila akun Kebun aktif tetapi Regional induknya nonaktif, User tetap tidak memperoleh akses. Pada percobaan login dengan sasaran/kredensial yang telah diverifikasi server, tampilkan penyebab dan langkah berikutnya secara jelas, misalnya: **"Login tidak dapat dilanjutkan karena Regional Kebun ini sedang nonaktif. Hubungi Admin."** Penyebab tidak ditebak dari keadaan form/cache lama. Permintaan dengan kredensial salah atau sasaran tidak terverifikasi tetap memakai pesan kegagalan login umum, bukan mengungkap status akun/wilayah lain. Penjelasan ini **bukan status baru** yang harus diedit/disimpan, tidak menambah kolom master/laporan atau kontrol pengaktifan, tidak membuka akses, dan tidak mengaktifkan Regional/Kebun/akun. Syarat login, pencabutan sesi serta kewenangan Admin tetap.

**Histori nama tetap — penegasan pemilik #125:** nama pada laporan lama boleh berbeda dari nama master sekarang karena mempertahankan label saat laporan disimpan; perbedaan tersebut tidak membuat identitas Kebun kedua. Hubungan tetap melalui kode yang sama dan mengikuti #123/10.4.8 B tanpa mengubah laporan lama, rumus pengelompokan atau hak Edit laporan.

**Nonaktif/aktifkan kembali:**

1. Nonaktif Regional memblokir akses efektif User Kebun di bawahnya, **tanpa menimpa status masing-masing Kebun/akun**. Nonaktif Kebun atau aksesnya sendiri tetap memiliki makna terpisah.
2. Aktifkan Regional kembali tidak otomatis mengaktifkan Kebun/akun yang sebelumnya dinonaktifkan secara tersendiri. Kelayakan dihitung kembali dari seluruh syarat; sesi lama yang sudah dicabut tidak hidup kembali dan User login ulang.
3. Perubahan berlaku **sejak commit server berhasil**, bukan sejak browser Admin menerima pemberitahuan berhasil (#124/10.4.8 C), tanpa penjadwalan tanggal berlaku seperti Hapus aset. Respons browser terputus tidak membatalkan status yang telah tersimpan. Sebelum Nonaktif Regional, tampilkan konfirmasi dengan identitas Regional dan penjelasan bahwa akses User Kebun di bawahnya akan terdampak.
4. Cabut sesi akun sasaran, termasuk sesi Kebun yang kehilangan kelayakan karena induknya nonaktif. Jangan mencabut sesi Kebun lain di luar sasaran, Admin atau Viewer. Form User yang belum tersimpan dibuang bila sesi dicabut, sesuai batas 7.4.2/13; laporan yang sudah tersimpan tidak hilang.
5. Selama akses terblokir, User tidak dapat mengirim laporan harian. Penonaktifan harus merupakan keputusan Admin yang disengaja, bukan otomatis karena alat rusak atau tidak beroperasi.

**Tidak mengubah inventaris atau histori:** penonaktifan Regional/Kebun/akun tidak menghapus master aset, laporan atau penghubung, tidak mengubah status laporan/operasional, dan tidak mengurangi jumlah aset. Jumlah aset tetap menurut rentang master dan tanggal hari ini; filter laporan Admin/Viewer tetap dapat menelusuri histori wilayah nonaktif beserta induknya menurut 10.3. Mengaktifkan wilayah kembali juga tidak membuat aset/laporan baru. Kegagalan/hasil simpan belum pasti wajib diverifikasi, bukan dilaporkan seolah berhasil.

#### 10.4.7 Reset Password User Kebun — Persetujuan D (#120)

Penempatan: **tab Kebun → pilih Kebun sasaran → Reset Password**, terpisah dari Edit identitas dan bukan melalui Pengaturan global.

1. Tampilkan Kode/Nama Kebun sasaran beserta konteks Regional agar tidak salah sasaran. Form berisi **Password Baru dan Konfirmasi Password Baru**, tersamarkan dan wajib sama. Admin tidak perlu mengetahui/meminta password lama User. Password/hash/salt tersimpan tidak dimuat atau diperlihatkan pada form/daftar.
2. Setelah validasi, minta konfirmasi bahwa password akses Kebun tersebut akan berubah dan sesi lamanya akan diakhiri. Batal tidak mengubah apa pun; jangan menampilkan isi password pada konfirmasi/log.
3. Server memeriksa Admin, sasaran, keadaan akses terbaru dan validasi password menurut 12.6 dalam alur tulis yang konsisten. Simpan hash/salt serta revisi kredensial/sesi sasaran; penguncian bukan pengganti commit konsisten. Dua tab atau retry tidak boleh mengulang aksi yang sama atau menimpa perubahan baru secara diam-diam. Hasil respons terputus belum dianggap pasti gagal/berhasil.
4. Setelah commit berhasil, **semua sesi lama akun Kebun sasaran dicabut**, termasuk tab lain/Remember Login; User login ulang dengan password baru dan tetap harus memenuhi syarat status pada 10.4.6. Sesi Kebun lain, Admin dan Viewer tidak dicabut oleh reset ini.
5. Reset tidak mengganti identitas/induk/status wilayah/status akses, tidak mengaktifkan akun nonaktif, tidak membuat akun kedua/aset/laporan, dan tidak mengubah laporan yang sudah tersimpan. Isian User yang belum tersimpan mengikuti batas sesi yang sudah disepakati; Admin sebaiknya berkoordinasi dengan User sebelum reset.
6. Audit hanya mencatat aktor, sasaran, waktu, jenis tindakan dan hasil yang dapat dipastikan, tanpa password/konfirmasi/hash/salt/token. Isian sensitif tidak menjadi autosave atau data persisten browser. Ketentuan ini bukan jalur reset Admin; #96–#97 tetap sampai keputusan pengganti yang sah.

**Skenario verifikasi minimum Master Wilayah terbaru:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Tambah CRO baru resmi setelah data awal CRO 1–10 | Diterima bila kode unik; tersedia setelah pemuatan pilihan berhasil, berurutan numerik; tidak membuat anak/akun/laporan otomatis. |
| Kode Kebun yang sama diajukan pada Regional lain atau berbeda dari baris nonaktif hanya karena statusnya | Tolak duplikasi/penggunaan ulang identitas; tidak membuat Kebun/akses baru. |
| Koreksi Nama Kebun | Identitas/induk/password dan histori laporan tetap; bukan pemindahan laporan atau akun baru. |
| Nonaktif Regional dengan beberapa Kebun yang memiliki status akses berbeda | Akses efektif seluruh cabang terblokir dan sesi sasaran dicabut; nilai status anak tetap, sesi di luar cabang serta aset/laporan tidak berubah. |
| Aktifkan kembali Regional yang memiliki akun Kebun nonaktif tersendiri | Akun itu tetap nonaktif; akun yang memenuhi semua syarat harus login ulang, bukan memakai sesi lama yang sudah dicabut. |
| Reset Password Kebun yang aksesnya nonaktif | Password berubah bila aksi sah; akses tetap nonaktif dan tidak dapat login sebelum semua syarat dipenuhi. |
| Reset Password CP1 sementara CP2/Admin/Viewer sedang memakai sistem | Hanya semua sesi lama CP1 dicabut; sesi pihak lain dan laporan/master/relasi tidak diubah. |
| Akses CP1 dinonaktifkan saat memiliki 10 aset yang masih berlaku | Aset tetap dihitung 10 dalam konteks wilayah yang sesuai; histori tetap tersedia, bukan pengeluaran inventaris. |
| Akun Kebun aktif tetapi Regional nonaktif; sasaran dan kredensial login terverifikasi | Login ditolak dengan penjelasan Regional nonaktif dan arahan menghubungi Admin; tanpa status baru atau pengaktifan akses (#125). |
| Kredensial login salah atau sasaran tidak terverifikasi | Tetap gagal dengan pesan umum; tidak mengungkap status akun/wilayah lain melalui pesan alasan blokir (#125). |
| Usulan Super Admin pada riwayat dibaca sebagai fitur tertunda/izin akun baru | Tolak menurut #145; tetap tiga role/kredensial global, tanpa banyak akun global atau reset Admin; penyiapan satu Admin awal dan satu Viewer pertama mengikuti #152–#153. |

#### 10.4.8 Penegasan Review Kode, Nama dan Urutan Penyimpanan — #122–#124

**A. Penulisan kode (#122):** Admin bertanggung jawab memakai kode resmi yang konsisten dan berbeda untuk setiap identitas. Pemilik tidak meminta tambahan normalisasi otomatis atas kapital/spasi; usulan tersebut tidak menjadi fitur atau pertanyaan wajib yang terus dibuka kembali. Validasi keunikan pada server, larangan penggunaan ulang kode, penyimpanan kode sebagai teks dan perlindungan hubungan wilayah tetap berlaku. Ini bukan jaminan manusia tidak mungkin salah dan bukan izin menghapus pemeriksaan duplikasi yang sudah ditetapkan.

**B. Nama Kebun setelah koreksi master (#123):**

1. Sesi User tetap menentukan **Kode Kebun** sebagai identitas/batas akses. Koreksi nama tidak mengganti kode atau memindahkan kepemilikan laporan/aset.
2. Saat menyimpan **entri laporan baru**, server mengambil nama Kebun dari **master terbaru berdasarkan kode sesi**. Jangan menyalin label nama yang mungkin masih lama dalam sesi, form atau cache yang belum diperbarui. Gunakan keadaan master terbaru yang diverifikasi saat penyimpanan, sesuai penguncian/invalidasi cache terkait.
3. Laporan yang telah tersimpan tetap menyimpan label historisnya; membaca dashboard/rekap/ekspor tidak menggantinya otomatis dari master terbaru. Tidak melakukan penulisan ulang massal laporan lama ketika nama master dikoreksi.
4. Koreksi nama saja tidak memaksa User logout. Identitas/otorisasi tetap diperiksa server; tampilan nama dapat mengikuti pemuatan data terbaru tanpa mengubah tiga menu kerja atau menambah isian User.
5. Ketentuan ini menegaskan sumber nama untuk **laporan baru**, bukan memberi Admin hak Edit laporan atau menambah sinkronisasi historis melalui Edit User. Skema tetap 29 kolom dan relasi tetap dua kolom.

Contoh: User sudah login ketika nama CP1 masih salah ketik. Admin mengoreksi nama, kemudian User menyimpan entri baru tanpa login ulang. Entri baru memakai nama master terbaru; laporan terdahulu tetap berlabel yang tersimpan, semuanya tetap milik Kode Kebun CP1.

**C. Nonaktif bersamaan dengan simpan User (#124):**

1. Penonaktifan wilayah/akun berlaku sejak **commit di server berhasil**, bukan waktu tombol ditekan, respons sukses diterima browser, atau tanggal operasional laporan.
2. Pada aksi tulis User, baca ulang kelayakan Regional/Kebun/akses akun dan validitas sesi terbaru **di dalam penguncian bersama sebelum commit**. Jalur perubahan akses yang terkait memakai penguncian bersama tersebut. Pemeriksaan yang hanya dilakukan sebelum proses menunggu lock tidak cukup.
3. Jika mutasi laporan yang sah lebih dahulu commit, laporan/relasi tetap tersimpan dan penonaktifan sesudahnya tidak membatalkan atau menghapusnya. Aksi User berikutnya mengikuti akses yang sudah nonaktif.
4. Jika Nonaktif lebih dahulu commit, aksi User yang belum commit ditolak berdasarkan akses terbaru, sekalipun form sudah terbuka atau tombol Simpan ditekan sebelumnya. Tidak meninggalkan laporan/penghubung parsial; sesi/isian belum tersimpan mengikuti batas 7.4.2/13.
5. Jika respons ke Admin hilang setelah commit Nonaktif, status yang sudah tersimpan tetap berlaku. Tampilan Admin menyatakan hasil belum dapat dipastikan dan memverifikasi hasil aksi yang sama sebelum retry; jangan otomatis mengaktifkan kembali atau menyatakan pasti gagal.
6. Retry tidak menjalankan ulang mutasi yang telah berhasil atau mencabut sesi pihak lain; pemeriksaan otorisasi tetap tidak boleh dilewati. Cache lama/halaman yang masih terbuka tidak memberi pengecualian untuk mengirim laporan setelah kehilangan akses.

**Skenario verifikasi tambahan:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Admin mengoreksi nama CP1 ketika User masih login, kemudian User membuat laporan baru | Nama entri baru dari master terbaru di server; kode sesi tetap, tidak memaksa logout atau mengubah laporan lama. |
| Laporan/relasi User commit sah terlebih dahulu, kemudian Nonaktif CP1 commit | Laporan tetap tersimpan dan sah; akses berikutnya terblokir. |
| Nonaktif CP1 commit terlebih dahulu ketika permintaan User masih menunggu penyimpanan | Baca ulang akses dalam lock lalu tolak; tidak menyimpan laporan/relasi parsial. |
| Respons Admin terputus setelah penonaktifan berhasil di server | Status tetap nonaktif; UI menyatakan hasil belum pasti dan memverifikasi, bukan melakukan rollback/penulisan ulang buta. |

### 10.5 Master Rincian Alat — Tambah Rincian dan Ubah Warna

**Keputusan #126–#130, 23 Oktober 2026.** Halaman ini mengelola **klasifikasi bersama**, bukan kepemilikan aset atau laporan harian. Hak kelola **Admin saja**; User Kebun/Viewer hanya menggunakan referensi yang diperlukan pada halaman sesuai haknya, bukan mengakses tindakan pengelolaan master.

#### 10.5.1 Navigasi dan Isi Halaman

- Nama navigasi: **Master Data → Master Rincian Alat**. Menggantikan Master Rincian Alat & Dropdown, bukan menambahkan menu keempat.
- Daftar menampilkan **Rincian Alat, Jenis Alat, Warna Visual, Aksi**. Warna berupa contoh warna beserta nilai HEX/nama Rincian yang tetap terbaca, tidak hanya kotak warna tanpa label.
- Tombol **Tambah Rincian Alat** membuka form penambahan; setiap baris memiliki **Ubah Warna**. Tidak ada tombol Edit umum, Hapus, Nonaktifkan, ubah Jenis atau urutan manual.
- Daftar mengikuti urutan Jenis/Rincian pada 10.5.4. Sebanyak **23 Rincian pada 7.5 adalah data awal**, bukan batas jumlah baris, pilihan atau grafik.
- **Tab Dropdown Sistem dihapus dari halaman Admin.** Tidak perlu halaman/tab pengganti untuk sekadar menampilkan nilai sistem yang dikunci. Penghilangan tab tidak menghapus dropdown form atau referensi internal (10.5.5).

#### 10.5.2 Tambah Rincian Alat dan Hubungannya dengan Aset

Form hanya memuat:

| Isian | Cara pengisian dan validasi |
|---|---|
| **Nama Rincian Alat** | Diketik Admin, wajib, maksimal 100 karakter (#156/7.4.8), dan unik pada seluruh Master Rincian Alat, bukan hanya dalam satu Jenis. Admin memastikan nama tidak sama; server tetap menolak duplikasi saat menyimpan. Tidak menetapkan generator kode atau kewajiban kapitalisasi baru. |
| **Jenis Alat** | Wajib memilih salah satu **MESIN, ALAT BERAT, ALAT ANGKUT, ALAT LANGSIR, KENDARAAN OPERASIONAL**. Tidak tersedia tambah Jenis atau teks bebas. |
| **Warna Visual** | Wajib dipilih melalui pemilih warna, disertai pratinjau dan nilai HEX. Nilai warna harus valid dan berbeda dari Rincian lain menurut 10.5.3. |

Konteks Kebun, Type Unit, jumlah aset, Tahun Perolehan, nomor mesin/rangka dan tanggal berlaku **bukan isian master klasifikasi ini**. Tanggal berlaku tetap milik aset pada Master Alat Kebun. Sistem menentukan urutan dalam Jenis dan mencatat aktor/waktu penambahan; bukan isian tambahan Admin/User atau kolom laporan baru.

**Alur yang ditetapkan:**

1. Admin menambah contoh **MESIN PENCACAH → MESIN**, memilih warna, lalu Simpan. Ini contoh penggunaan, bukan pembuatan data master aktual pada revisi dokumen.
2. Setelah simpan berhasil, klasifikasi baru tersedia pada pemuatan referensi berikutnya di halaman yang memang menggunakan daftar Rincian. **Belum ada aset Kebun atau laporan baru**; angka aset tidak bertambah hanya karena klasifikasi ditambah.
3. Admin membuka **Master Alat Kebun**, memilih Regional/Kebun dan Rincian MESIN PENCACAH; **Jenis MESIN otomatis** dari master.
4. Admin menambahkan **Type Unit pembeda dan Berlaku Mulai** menurut seluruh aturan 10.2, satu baris per aset. Kepemilikan, ID internal tetap dan rentang berlaku tetap berada pada master aset, bukan klasifikasi bersama.
5. Pada Input Harian/Edit, User Kebun memilih Rincian lalu **Type dari aset Kebun sesinya yang berlaku pada tanggal operasional**. Rincian baru yang belum memiliki aset sah pada konteks tersebut tidak menyediakan Type dan tidak dapat disimpan sebagai laporan tanpa aset; tidak membuat Type otomatis atau membuka teks bebas.
6. Laporan baru tetap mendapat Record ID dan pasangan ke ID master aset menurut 7.3.1. Laporan harian berikutnya pada Type yang sama tetap sah; penambahan Rincian tidak mengubah aturan kiriman ganda, versi, atau hak Edit/Hapus laporan User.

Validasi otorisasi, nama, lima Jenis dan keunikan warna dilakukan kembali **di server pada saat commit**. Gunakan penguncian bersama untuk pemeriksaan/penulisan referensi yang bersaing, termasuk dua tab Admin; dua aksi serentak tidak boleh lolos dengan nama/warna yang sama atau urutan dalam Jenis yang bertabrakan. Simpan gagal/hasil belum pasti mengikuti perlindungan isian dan verifikasi retry yang sudah berlaku, bukan membuat baris tambahan secara buta. Catat keberhasilan aksi yang sama hanya satu kali pada audit.

#### 10.5.3 Ubah Warna, Pratinjau dan Konsistensi Tampilan

1. Admin menekan **Ubah Warna** pada Rincian tertentu. Dialog menampilkan Nama/Jenis sebagai konteks baca-saja, warna saat ini, pemilih warna, pratinjau dan **Simpan/Batal**. Pratinjau memakai contoh label/badge kategori pada latar tampilan agar keterbacaan dapat diperiksa sebelum Simpan.
2. Warna disimpan sebagai nilai **HEX** yang valid. **Warna tidak boleh sama persis dengan Rincian lain**, pada seluruh Jenis; pembandingan menggunakan nilai warna yang setara, bukan membedakan huruf besar/kecil pada penulisan HEX. Warna milik Rincian yang sedang diubah bukan duplikat terhadap dirinya sendiri.
3. Nama Rincian dan angka tetap tersedia; warna bukan satu-satunya pembeda. Warna berbeda secara HEX belum menjamin mudah dibedakan secara visual, sehingga pratinjau dan pengujian keterbacaan tetap diperlukan sesuai 13.1. Tidak memaksa seluruh Rincian memakai hijau yang sama.
4. Server memeriksa Admin, sasaran, versi terbaru dan keunikan warna dalam penguncian sebelum menyimpan. Perubahan dari tab lama tidak menimpa koreksi terbaru diam-diam: tolak versi usang, muat keadaan terbaru lalu Admin menentukan kembali pilihannya. Batal dialog tidak menyimpan perubahan.
5. Audit mencatat **Ubah Warna Rincian**, sasaran, warna sebelum/sesudah, aktor dan waktu; penambahan mencatat Nama/Jenis/Warna awal. Mutasi dan jejak keberhasilannya harus konsisten; retry aksi yang telah berhasil tidak membuat perubahan/audit keberhasilan kedua. Metadata versi bukan tambahan kolom bisnis laporan.
6. Setelah berhasil, invalidasi referensi/cache terkait. Daftar, dropdown, badge/label, matriks dan grafik yang menggunakan **warna Rincian** mengikuti palet terbaru setelah dimuat ulang. Tidak menjanjikan push otomatis ke semua tab yang sedang terbuka; respons lama tidak boleh menggantikan hasil pemuatan terbaru. Kegagalan memuat referensi bukan hasil sukses nol atau alasan menghilangkan kategori.
7. **Tidak mengubah** Nama/Jenis, ID aset, Type, rentang aset, laporan/Record ID/penghubung, jumlah aset, status, Kondisi, meter, faktor atau Liter. Laporan lama tetap tersimpan; saat dibaca kembali, dekorasi warna Rincian dapat mengikuti palet terbaru tanpa menulis ulang laporan.
8. **Warna semantik Kondisi dan Progres/Selesai tetap menurut 13.1.1.** Contoh grafik Kondisi bertumpuk tetap memakai empat warna Kondisi, walaupun warna GENSET diubah. Warna kategori tidak mengambil alih makna rusak, baik, progres atau selesai.
9. Keluaran yang menggunakan warna kategori memakai **palet dari hasil tampilan terverifikasi yang sama**, selain filter, nilai, urutan dan waktu data yang sudah diwajibkan. Jika palet diubah dari tab lain setelah hasil dimuat, jangan menggantinya diam-diam hanya pada ekspor; gunakan konteks hasil yang masih sah atau minta Muat Ulang. Tidak mewajibkan tambahan grafik/kolom pada format yang sebelumnya hanya tabel. **File Excel/PDF yang telah diunduh dan hasil cetak terdahulu tetap tidak berubah.**

#### 10.5.4 Urutan Rincian Dinamis pada Seluruh Pemakai Referensi

**Urutan kelompok tetap:** **MESIN → ALAT BERAT → ALAT ANGKUT → ALAT LANGSIR → KENDARAAN OPERASIONAL**. Di dalam kelompok, pertahankan urutan relatif Rincian data awal pada 7.10. Setiap penambahan sah mendapat urutan **setelah Rincian terakhir dalam Jenis yang dipilih**; beberapa tambahan mengikuti urutan keberhasilan penyimpanannya dalam kelompok tersebut. Urutan dalam Jenis merupakan metadata master yang ditentukan sistem, bukan ID aset, nomor laporan atau input urutan manual.

Contoh: MESIN PENCACAH yang ditambahkan ke MESIN ditempatkan **setelah GERINDA dan sebelum EXCAVATOR**. Bila kemudian ditambahkan Rincian MESIN lain, Rincian itu berada setelah MESIN PENCACAH dan tetap sebelum EXCAVATOR. Rincian KENDARAAN OPERASIONAL yang baru dapat berada setelah AMBULANCE. Tidak mengurutkan seluruh klasifikasi secara alfabet atau selalu menaruh tambahan sesudah seluruh lima kelompok.

**Dampak pada halaman yang sudah ada:**

| Pemakai referensi | Perilaku yang diwajibkan |
|---|---|
| **Master Alat Kebun** | Pilihan Rincian mencakup tambahan; Jenis otomatis mengikuti hubungan master, bukan cabang kode hanya untuk 23 data awal. Tambah klasifikasi belum menambah baris aset. |
| **Input Harian/Edit User** | Pilihan Rincian mengikuti master; Type tetap dibatasi Kebun/Rincian/tanggal dan divalidasi server. Tidak menambah menu, Search atau filter pada Monitoring/Rekap User. |
| **Rekap Kebun User** | Tanggal operasional menaik → kelompok Jenis/urutan Rincian master → waktu input menaik → Record ID. Tampilkan semua laporan Progres/Selesai yang sesuai; lewati Rincian tanpa entri sebagaimana 7.10. |
| **Executive Dashboard** | Klasifikasi tambahan masuk ke **salah satu lima Jenis yang sama**. Aset bertambah hanya setelah aset didaftarkan dan berlaku; BBM/Kondisi tetap menurut laporan Selesai yang sesuai filter, bukan dari klasifikasi baru semata. |
| **Dashboard Monitoring Alat** | Blok aset, baris matriks dan label grafik memuat seluruh Rincian dalam filter dengan urutan master, termasuk tambahan dan nilai 0 setelah baca sukses. Empat segmen/warna Kondisi dan basis jumlah laporan Selesai tetap. |
| **Data/Rekap Monitoring Admin/Viewer** | Pilihan filter Rincian yang memang tersedia membaca master. Data tetap urutan input terbaru; Rekap mempertahankan prioritas wilayah, lalu kelompok Jenis/urutan Rincian, tanggal dan pembeda stabil menurut 7.6.5. Tidak menambah filter Rincian pada halaman yang tidak memilikinya. |
| **Dashboard/Rekap BBM** | Grafik Rincian dan urutan kelompok mengikuti master termasuk tambahan; nilai tetap SUM(LITER) Selesai. Lima Jenis, enam kolom Rekap, agregasi dan aturan tren tetap; **tidak menambah filter Rincian**. |
| **Excel/PDF/Print yang sudah disetujui** | Seluruh hasil filter tetap tercakup, termasuk Rincian tambahan, dengan urutan dan konteks/palet yang konsisten. Tata letak/halaman menyesuaikan jumlah kategori, bukan memotong ke 23 atau ke halaman layar yang terlihat. |

Pembacaan referensi dilakukan berkelompok dan tidak mengharuskan memuat semua laporan nasional untuk membuka master. Nama/Jenis/warna/urutan yang digunakan dalam satu hasil berasal dari konteks referensi yang konsisten; cache lama tidak menjadi dasar menolak Rincian baru yang sudah sah atau menghapus laporan dari hasil. Jangan membuang kategori tambahan diam-diam sehingga total per Rincian berbeda dari total per Jenis. Prioritas pengurutan lain, status sumber, filter, pagination dan batas ekspor masing-masing halaman tetap; ukuran daftar dinamis bukan jaminan kapasitas tanpa pengujian.

#### 10.5.5 Batas Tindakan dan Referensi Dropdown Internal

- **Hanya Tambah Rincian dan Ubah Warna yang disetujui.** Tidak membuka Edit nama, Hapus, Nonaktifkan, pemindahan Jenis atau pengurutan manual, termasuk melalui permintaan langsung ke server. Tidak menyediakan jalan belakang untuk mengubah klasifikasi aset/laporan historis.
- Lima Jenis tetap; kondisi terkunci **Baik, Rusak Ringan, Rusak Sedang, Rusak Berat**; Satuan tetap **KM, HM, JAM**; Status Operasional tetap **OPERASI, TIDAK OPERASI, STANDBY**; Status Penginput tetap **Progres/Selesai**. Menghilangkan tab Dropdown Sistem tidak menghapus nilai tersebut, validasi server, pilihan form atau warna semantiknya.
- **SIO/SIM dan Uraian Pekerjaan tetap teks opsional**, bukan dropdown yang perlu dikelola. Type tetap dropdown dari Master Alat Kebun, bukan dari tab Dropdown Sistem atau penambahan klasifikasi saja.
- Tidak ada kolom bisnis laporan baru, Kode Unit, kolom penghubung ketiga, migrasi otomatis, hak Admin mengubah laporan, atau hak User/Viewer mengelola master. Skema 29 kolom laporan dan dua kolom penghubung tetap.
- Nama dipersiapkan unik oleh Admin dan validasi server tetap wajib. Revisi tidak menambahkan kebijakan normalisasi/penamaan umum yang belum disetujui. Tata cara koreksi kesalahan Nama/Jenis setelah Tambah di luar dua tindakan yang disetujui ini tidak otomatis menjadi fitur baru; Admin memeriksa isian sebelum Simpan.
- Ilustrasi Master Rincian lama yang hanya baca-saja dan memuat tab Dropdown Sistem bukan spesifikasi terkini; gunakan 10.5.

#### 10.5.6 Skenario Verifikasi Minimum

| Skenario | Hasil yang diwajibkan |
|---|---|
| Admin menambah MESIN PENCACAH ke MESIN | Satu klasifikasi baru di akhir kelompok MESIN; urutan relatif data awal tetap. Tidak ada aset, Type atau laporan yang otomatis dibuat. |
| Dua tab mencoba Nama yang sama atau warna sama untuk Rincian berbeda | Validasi dalam penguncian mencegah duplikasi; penolakan tidak meninggalkan perubahan parsial atau audit keberhasilan palsu. |
| Rincian baru sudah ada, tetapi Kebun belum mempunyai aset dengan Rincian itu | Tidak ada Type sah untuk dipilih/disimpan pada konteks tersebut; tidak membuka Type bebas atau membuat aset otomatis. |
| Admin mendaftarkan aset Rincian baru untuk CP1 dengan tanggal mulai yang sah | User CP1 memperoleh Type sesuai tanggal; CP2 tidak memperoleh aset CP1. Laporan harian berikutnya tetap boleh memakai Type yang sama. |
| Admin mengubah warna GENSET | Warna kategori mengikuti setelah Muat Ulang; jumlah aset, laporan dan Liter tetap, empat warna Kondisi/dua Status Penginput tidak berubah. |
| Tab lama hendak menyimpan warna setelah diubah tab lain | Tolak versi lama dan tampilkan keadaan terbaru; tidak menimpa diam-diam. |
| Palet berubah setelah dashboard dimuat, kemudian pengguna mengekspor | Hasil yang masih sah memakai palet/konteks tampilannya atau meminta Muat Ulang, bukan mencampur palet baru hanya pada keluaran. File terdahulu tetap. |
| Jumlah Rincian lebih dari 23 dan ada laporan pada Rincian tambahan | Semua halaman/keluaran terkait mencakupnya; total per Rincian = total per Jenis menurut ukuran yang sama, urutan/pagination stabil dan tidak terpotong. |
| Permintaan langsung User/Viewer mengelola master atau Admin menghapus/mengubah Jenis Rincian | Ditolak server; tidak ada perubahan referensi, aset, laporan atau hubungan historis. |
| Tab Dropdown Sistem tidak ditampilkan | Dropdown dan validasi Kondisi/Satuan/Status/Type tetap berfungsi; SIO/SIM dan Uraian Pekerjaan tetap teks opsional. |

## 11. Modul 5 — Log Aktivitas

Sistem menyimpan Log Aktivitas secara otomatis untuk: **Login berhasil, Login gagal, Logout, Tambah Data, Edit Data, Hapus Data, Export/Unduh, Print, Ubah Master Data, dan Ubah Akses**. Hak lihat: **Admin saja**. Tambah/Edit/Hapus laporan operasional merupakan aksi User Kebun sesuai batas Kebunnya. Permintaan Export/Print **Admin maupun Viewer** dicatat dengan peran aktornya; pengelolaan sistem hanya oleh Admin sesuai kewenangan. Audit otomatis bukan izin Viewer menulis/mengubah atau melihat log. Tidak ada aksi Import laporan operasional pada alur terbaru. Log historis tidak dihapus oleh revisi PRD.

**Pengamanan #92–#93:** Hapus Permanen berhasil mencatat versi/identitas laporan yang benar-benar dihapus; retry hasil yang sama tidak menjadi aksi Hapus kedua. **Ubah Jadwal Hapus** dan **Batalkan Jadwal Hapus** dicatat sebagai perubahan Master Data dengan tanggal lama/baru, ID master, aktor, dan waktu. Membatalkan dialog tidak dicatat sebagai keberhasilan perubahan jadwal; pembatalan jadwal yang dikonfirmasi bukan pembatalan entri laporan dan tidak membuka fitur pemulihan.

**Koreksi master/histori wilayah #94–#95:** catat koreksi Type/Berlaku Mulai sebagai perubahan Master Alat, bukan Edit laporan User, dengan ID aset tetap serta nilai sebelum/sesudah. Pengelolaan wilayah yang diizinkan diaudit tanpa menulis ulang laporan; jejak penggunaan identitas tidak dibuang hanya karena akses nonaktif. Retry aksi yang sama tidak membuat koreksi/audit keberhasilan kedua. Log tetap bukan menu pemulihan atau izin mengganti hubungan wilayah historis.

**Akses/password Admin #96–#97:** catat aktor/peran, waktu, jenis tindakan, sasaran akses, serta hasil berhasil/ditolak/gagal yang dapat dipastikan. Jangan mencatat password lama/baru/konfirmasi, hash, salt, token sesi, atau payload mentah pada log maupun pesan kesalahan. Untuk perubahan password, detail cukup menyatakan bahwa kredensial Admin berubah dan sesi Admin lama dicabut, **bukan nilai sebelum/sesudah password**. Hasil aksi yang sama tidak menghasilkan perubahan kredensial/audit keberhasilan kedua. Ini tidak menambah fitur reset/pemulihan.

Setiap log minimal menyimpan Tanggal, Jam, Aktor, Role, Kode Kebun bila relevan, Aktivitas, modul/data terkait, Record ID bila relevan, dan detail perubahan. Aktor akun Kebun dicatat sebagai `User Kebun – [Kode Kebun]`; Admin dan Viewer dicatat sebagai perannya. Untuk Edit/Hapus, detail harus menyimpan nilai sebelum dan sesudah perubahan atau ringkasan perubahan yang dapat ditelusuri. Waktu menggunakan zona waktu aplikasi yang ditetapkan organisasi.

**Master Rincian #127–#128:** catat Tambah Rincian beserta Nama/Jenis/Warna awal dan Ubah Warna beserta warna sebelum/sesudah, sasaran Rincian, aktor dan waktu. Retry tidak menjadi keberhasilan kedua. Audit ini bukan Edit laporan User, tidak mengubah histori laporan dan tidak membuka Hapus/Nonaktifkan/pemindahan Jenis Rincian (10.5).

### 11.1 Halaman, Filter dan Pemuatan Log

**Keputusan #131.** Halaman **Log Aktivitas** khusus Admin, **baca-saja**. Server memeriksa sesi/peran pada setiap daftar, filter, pagination dan Detail; User Kebun/Viewer tidak mendapat akses meskipun aktivitasnya dicatat. Tidak menyediakan Edit/Hapus log melalui antarmuka atau permintaan langsung aplikasi.

**Penyajian awal:** kejadian **hari ini menurut Asia/Jakarta**, urutan **waktu kejadian terbaru di atas**, bukan TANGGAL operasional laporan. Gunakan identitas internal kejadian sebagai pembeda stabil bila waktu sama; ini metadata log, bukan Record ID laporan atau kolom ke-30 laporan. Contoh laporan operasional 20 Oktober diedit 23 Oktober → kejadian Edit masuk 23 Oktober.

| Informasi daftar | Makna |
|---|---|
| **Waktu Kejadian** | Tanggal dan jam dari server, Asia/Jakarta; tidak diketik oleh pengguna. |
| **Aktor / Role** | Identitas akses yang diverifikasi server, misalnya User Kebun – CP1, Admin atau Viewer; bukan identitas orang yang tidak dapat dibuktikan (11.2). |
| **Kebun Sasaran** | Kode/nama konteks Kebun yang terkait bila dapat dipastikan; kejadian global tanpa Kebun memakai penanda netral. |
| **Aktivitas** | Login, Logout, Tambah/Edit/Hapus laporan, Export/Print, perubahan Master/Akses atau rincian tindakan yang memang diizinkan. |
| **Modul** | Bagian sistem yang menjadi sasaran tindakan. |
| **Hasil** | Berhasil, Ditolak atau Gagal sesuai hasil yang dapat dipastikan; bukan status Progres/Selesai atau Kondisi alat. |
| **Detail** | Membuka rincian baca-saja: sasaran/Record ID/ID master bila relevan, ringkasan, nilai sebelum/sesudah yang diizinkan, dan hasil tindakan tanpa rahasia. |

**Filter yang ditetapkan:** **rentang tanggal kejadian, Role, jenis aktivitas dan Kebun sasaran**. Default tanggal awal/akhir = hari ini dan tiga filter lainnya = Semua. Validasi tanggal/rentang dan nilai filter dilakukan server. Tidak menambahkan Global Filter Tahun/Bulan/Kuartal laporan, Search, filter Rincian/Kondisi atau isian baru pada form User melalui persetujuan ini.

- Kebun sasaran tidak sama dengan Kebun aktor. **Admin mereset CP1** tercakup pada filter Kebun CP1 walaupun aktornya Admin, jika sasaran tersebut terverifikasi. Jangan menentukan Kebun sasaran hanya dari Role atau parameter browser yang belum diperiksa.
- Role yang diklaim pada percobaan login gagal tidak menjadi Role pelaku terautentikasi. Kejadian tersebut tetap dapat ditampilkan pada Semua dengan identitas **belum terverifikasi** dan konteks percobaan yang ditandai; bukan role keempat atau bukti bahwa pemilik akses melakukan tindakan (11.2).
- Daftar memakai tabel/Detail/pemuatan sesuai UI resmi proyek (13.1), dengan label hasil yang tetap terbaca. Hasil log tidak diberi makna warna Kondisi/Rincian atau Status Penginput alat.
- Muat saat halaman dibuka, filter berubah atau **Muat Ulang**. Muat Ulang mempertahankan filter; filter baru/pemuatan sukses kembali ke halaman pertama. Hanya respons terbaru yang sesuai sesi/filter diterapkan; respons setelah Logout tidak membuka kembali log.
- Filter dan pengurutan seluruh hasil dilakukan **sebelum pagination di server**. Muat seperlunya, bukan seluruh riwayat ke browser. Jumlah hasil/urutan/waktu pemuatan dan seluruh halaman merujuk hasil yang konsisten; jika tidak dapat dipertahankan, minta Muat Ulang dengan filter tetap.
- Tampilkan indikator pemuatan dan waktu pengambilan sukses. Gagal memuat bukan 0/riwayat kosong; jangan mencampur sebagian hasil baru dengan hasil lama atau mengganti waktu sukses pada kegagalan.

### 11.2 Makna Aktor, Hasil dan Jejak Penghapusan

**Keputusan #132.** Pencatatan dilakukan otomatis dari hasil server, bukan form input log manual atau pernyataan keberhasilan dari browser.

1. **Berhasil** hanya ketika tindakan memang telah berhasil menurut sumber yang berwenang. **Ditolak** untuk pelanggaran validasi/otorisasi yang dapat dipastikan; **Gagal** untuk kegagalan yang dapat dipastikan. Hasil belum pasti akibat timeout/koneksi putus tidak dipaksakan menjadi berhasil atau gagal; verifikasi hasil tindakan yang sama terlebih dahulu. Jangan memberi log keberhasilan palsu atau membuat keberhasilan kedua saat retry.
2. Catat kejadian bisnis/akses yang sudah ditetapkan di awal Bagian 11. Pencatatan otomatis bukan izin mencatat setiap karakter password/isian, isi clipboard, seluruh payload atau aktivitas di luar aplikasi. Teks detail diperlakukan sebagai data dan dirender aman; tidak mengeksekusi teks masukan.
3. **Login gagal tidak membuktikan identitas pelaku.** Teks akun/Role/Kebun yang dicoba harus ditandai sebagai sasaran percobaan yang belum terverifikasi, bukan dicatat seolah-olah pemilik akses telah login. Label belum terverifikasi bukan status/role aplikasi baru. Jangan memperluas pengungkapan sasaran login melalui halaman publik.
4. Dalam desain **satu kredensial Admin global**, aktor Admin menunjukkan akses yang dipakai, **bukan identitas individu**. Hal yang sama berlaku pada akses global Viewer. Tidak mengarang nama orang atau menambah akun/username untuk mengatasi batas ini tanpa persetujuan berikutnya.
5. Hapus Permanen laporan menghapus data operasional/pasangan sesuai aturan User, tetapi **jejak kejadian Hapus tetap** dengan identitas/ringkasan yang diperlukan. Log bukan daftar entri dibatalkan, salinan laporan aktif, fitur Undo atau jalur pemulihan. Hilangnya laporan sumber tidak menghapus jejak aktivitas sebelumnya.
6. **Export/Print:** catat permintaan serta hasil pembuatan keluaran yang dapat dipastikan, konteks halaman/filter/waktu sumber bila relevan. Berhasil membuat Excel/PDF tidak diklaim sebagai bukti file sudah tersimpan di perangkat; permintaan Print tidak diklaim sebagai bukti kertas sudah tercetak. Hak keluaran Admin/Viewer di halaman monitoring tetap, bukan hak mengelola log.
7. Jangan mencatat password lama/baru/konfirmasi, hash, salt, token sesi/Remember Login atau payload rahasia pada log, Detail, URL maupun pesan kesalahan. Untuk perubahan password, catat akses sasaran dan tindakan/sesi yang dicabut, bukan nilai rahasianya.
8. Mutasi yang disyaratkan konsisten dengan audit tetap harus menyimpan jejak keberhasilan secara konsisten, tanpa log sukses untuk perubahan yang tidak terjadi. Penguncian, hasil kiriman dan identitas kejadian dirancang agar verifikasi/retry dapat menelusuri aksi yang sama. Penyimpanan log tidak menambah kolom laporan/penghubung atau hak Admin atas laporan User.

### 11.3 Batas Keluaran, Penyimpanan dan Implementasi

- **Keluaran log ditetapkan untuk versi ini (#154):** tidak ada Export Excel/PDF/Print Log Aktivitas atau navigasi arsip log. Hak keluaran pada Executive/Monitoring Alat/BBM tetap, tidak otomatis berlaku untuk Log. Log cukup baca, filter, Detail, Muat Ulang dan pagination.
- **Log tetap disimpan (#154), tanpa batas umur penghapusan otomatis.** Tidak ada Hapus manual, pembersihan berkala berbasis umur atau pengarsipan pada versi proyek magang ini. Filter tanggal/default hari ini dan pagination hanya membatasi hasil yang terlihat, bukan menghapus kejadian lama. Hapus Permanen laporan tidak menghapus jejak audit dan log tidak dapat memulihkan laporan.
- Volume log perlu diuji tersendiri karena satu laporan dapat menimbulkan beberapa kejadian. Pembacaan berkelompok, pagination dan pembatasan percobaan login yang sudah disyaratkan tetap berlaku; jangan menyebut target volume laporan sebagai jaminan kapasitas log tanpa pengujian. Bila kapasitas kelak memerlukan perubahan kebijakan arsip/retensi, bahas dan minta persetujuan terpisah; jangan menjalankan penghapusan/arsip diam-diam.
- Bukan fitur penyuntingan/rekonstruksi laporan, persetujuan Admin atau akun pribadi. Tidak mengubah tiga menu User, hak Viewer, skema laporan 29 kolom/penghubung dua kolom maupun alur Master Alat.

### 11.4 Skenario Verifikasi Minimum Log

| Skenario | Hasil yang diwajibkan |
|---|---|
| Laporan tanggal 20 Oktober diedit pada 23 Oktober | Log berada pada kejadian 23 Oktober, bukan dipindahkan ke tanggal operasional laporan. |
| Admin mereset password CP1, lalu filter Kebun CP1 | Kejadian muncul dengan aktor Admin dan sasaran CP1, tanpa isi password. |
| Login gagal dengan mengaku Admin/CP1 | Tetap kejadian gagal yang dapat ditelusuri, bukan bukti identitas terautentikasi atau role baru. |
| User Hapus Permanen laporan | Laporan/pasangan hilang sesuai aturan; jejak Hapus tetap tanpa aksi pemulihan. |
| Retry setelah respons sukses mutasi terputus | Tidak mengulang mutasi atau menggandakan log keberhasilan aksi yang sama. |
| Permintaan Print atau file berhasil dibuat | Log menyatakan kejadian yang dapat dipastikan, bukan bukti kertas tercetak/unduhan selesai. |
| Sumber bertambah saat pagination/Muat Ulang gagal | Tidak mencampur versi/urutan; kegagalan bukan riwayat kosong, minta pemuatan ulang bila diperlukan. |
| User/Viewer meminta daftar/Detail log atau Admin mencoba Edit/Hapus log | Ditolak server, tidak mengubah jejak. |

---

## 12. Modul 6 — Pengaturan

**Penempatan E/#121 dan fokus #133/#153:** Pengaturan berisi dua bagian: **Ganti Password Admin** dan **Akses Viewer**. Bagian Viewer menyediakan **Buat Akses Viewer** hanya bila satu akses global tersebut belum ada; setelah ada, tindakannya **Reset Password Viewer**, bukan Tambah akun berikutnya. Reset User Kebun tetap pada tab Kebun di Master CRO, Regional & Kebun. Tidak menambah navigasi atau memindahkan pengelolaan wilayah/Rincian/aset.

**Kewenangan saat ini:** Admin mengganti password sendiri dengan Password Lama (12.2), membuat satu Viewer pertama/reset Viewer (12.5), dan mendaftarkan/reset Kebun di Master Wilayah. #153 memperbarui larangan pembuatan akun global hanya untuk penyiapan **satu Viewer yang belum ada**, bukan membuka banyak akun/username, Edit Role, Nonaktif/Hapus akun global atau Super Admin. Reset/pemulihan Admin ketika lupa tidak tersedia. User/Viewer tidak memiliki profil pribadi atau Pengaturan.

**Keputusan #145 — Super Admin tidak diperlukan:** tetap tiga role, satu kredensial global Admin dan satu Viewer, bukan akun per orang. Satu Admin awal untuk database baru ditetapkan #152/12.8; Admin menyiapkan Viewer menurut #153/12.5. Ini bukan role keempat, penambahan email/username, jalur pemulihan Admin atau perubahan hak atas laporan.

### 12.1 Perlindungan Akses Admin Aktif — Keputusan #96 (Admin C)

1. Dalam desain satu kredensial Admin global, **Admin tidak boleh menonaktifkan atau menghapus akses Admin sendiri, maupun mengubah Role-nya menjadi Viewer/User Kebun**. Tidak boleh ada aksi kelola akses yang menyisakan nol akses Admin aktif. Tindakan terhadap akun Kebun/Viewer tetap mengikuti kewenangan yang sudah ada; bukan alasan melonggarkan perlindungan Admin.
2. Server memeriksa sesi/peran dan keadaan akses terbaru dalam penguncian tulis bersama sebelum mutasi, termasuk pada permintaan langsung atau dua tab. Pembatasan berlaku pada semua jalur pengelolaan akses; tombol dinonaktifkan/disembunyikan saja tidak cukup. Permintaan yang ditolak tidak mengubah kredensial/status akses atau mencabut sesi pihak lain.
3. Tampilkan alasan yang jelas, misalnya **"Akses Admin aktif tidak dapat dinonaktifkan, dihapus, atau diubah Role-nya."** Logout, sesi habis, menutup browser, dan ganti password yang sah tetap diperbolehkan; guard ini bukan jaminan bahwa password tidak akan terlupakan.

### 12.2 Ganti Password Admin — Keputusan #97

**Form di Pengaturan:** Password Lama, Password Baru, dan Konfirmasi Password Baru; ketiganya wajib dan ditampilkan sebagai isian password tersamarkan. Tidak ada pilihan akun sasaran untuk mengalihkan aksi ini menjadi reset Admin. Tombol Batal tidak mengubah kredensial. Setelah validasi awal, tampilkan konfirmasi bahwa perubahan akan mengakhiri sesi Admin lama dan meminta login ulang, tanpa menampilkan isi password.

**Alur simpan dan keamanan:**

1. Hanya sesi Admin aktif yang sah boleh mengajukan perubahan. Server memvalidasi isian wajib, kesamaan Password Baru/Konfirmasi, perbedaan password baru dari password lama, serta ketentuan password pada 12.6. Password Lama harus cocok dengan kredensial Admin **terbaru di server**, bukan hasil pemeriksaan browser atau data hash yang dikirim client. Kesalahan ditunjukkan pada field/pesan terkait tanpa mengungkap password atau hash.
2. Pemeriksaan keadaan kredensial/sesi terbaru dan perubahan dilakukan dalam penguncian tulis. Simpan hash/salt baru, waktu perubahan, dan revisi kredensial yang digunakan untuk memverifikasi sesi **secara konsisten dalam satu commit**. Lock mencegah benturan, tetapi tidak dianggap sebagai transaksi yang membenarkan penulisan sebagian. Rancangan metadata internal ditetapkan saat implementasi; bukan kolom bisnis ke-30 atau kolom ketiga penghubung laporan.
3. Setelah commit berhasil, **semua sesi Admin yang dibuat dengan kredensial lama tidak berlaku**, termasuk tab lain dan Remember Login Admin. Setiap endpoint Admin memeriksa pencabutan/revisi tersebut, bukan menunggu logout di browser. Admin diarahkan ke login Role Admin + Password Baru. Dua tab tidak dapat saling menimpa perubahan: permintaan berikutnya dengan sesi/kredensial lama ditolak, bukan mengulang ganti password atau membuka jalur reset.
4. Pencabutan hanya menyasar **Admin**. Jangan menghapus seluruh penyimpanan sesi/cache autentikasi, mengganti password/status akses Kebun/Viewer, atau memaksa User/Viewer keluar. Reset password Kebun/Viewer, bila dilakukan sebagai aksi terpisah yang sah, tetap menyasar akses masing-masing menurut aturan sesi yang berlaku.
5. Password hanya dipakai sementara untuk validasi/penggantian; tidak disimpan dalam teks biasa di sheet, log, cache, URL, penyimpanan browser, atau respons server. Hash/salt/token tidak dikirim sebagai isi form atau detail pesan. Audit mengikuti Bagian 11, tanpa nilai rahasia sebelum/sesudah. Isian password tidak menjadi fitur autosave/pemulihan.

**Kegagalan dan hasil belum pasti:** kesalahan validasi atau kegagalan yang **dipastikan belum mengubah kredensial** tidak mencabut sesi/mengganti password; password lama tetap berlaku. Bila respons terputus/timeout dan commit belum dapat dipastikan, jangan menyatakan password lama pasti masih berlaku atau perubahan pasti berhasil. Perubahan mungkin sudah tersimpan dan sesi Admin lama mungkin sudah dicabut. Beri pemberitahuan hasil belum dapat dipastikan dan arahkan pemeriksaan melalui **login normal dengan kredensial yang diketahui**, tanpa reset otomatis, pengulangan tulis buta, endpoint pengecekan publik, atau pengecualian bagi token lama. Setelah perubahan terkonfirmasi, kosongkan isian sensitif. Penanganan hasil aksi/retry tidak boleh mengulang perubahan, mencabut sesi User/Viewer, atau melewati pemeriksaan otorisasi.

### 12.3 Tanpa Pemulihan Password Admin & Dampaknya — Keputusan #97

- **Keputusan pemilik:** password Admin dijaga agar tidak hilang/terlupakan. Proyek tidak menyediakan Lupa Password, reset Admin oleh siapa pun, pemulihan melalui teknisi/email, password cadangan bawaan, endpoint reset tersembunyi, atau role SuperAdmin. Kewenangan reset Kebun/Viewer tidak dapat dipakai untuk mereset Admin.
- **Risiko yang diterima:** jika password Admin yang sedang berlaku benar-benar terlupakan dan tidak ada lagi sesi Admin yang sah, tidak ada jalur pemulihan yang disediakan proyek untuk masuk kembali. Bahkan sesi yang masih sah tidak dapat mengganti password tanpa Password Lama. Pengelolaan Master/Akses/Pengaturan tidak dapat dilanjutkan setelah akses tersebut hilang; guard 12.1 tidak mengatasi risiko lupa password. Jangan menjanjikan pemulihan tanpa mekanisme yang disetujui.
- **Laporan dan akses User tidak terganggu oleh aksi terhadap Admin:** tidak ada penghapusan, penulisan ulang, pengosongan, atau perubahan status laporan/master/relasi karena Admin mengganti password atau kehilangan aksesnya. User Kebun/Viewer dengan akses dan sesi yang masih valid tetap memakai sistem menurut haknya; tidak ada penguncian operasional global akibat tindakan tersebut. Jika kemudian diperlukan tindakan yang khusus Admin, misalnya menambah aset atau mereset password Kebun, tindakan itu tetap tidak dapat dikerjakan tanpa akses Admin. Ini bukan jaminan terhadap gangguan layanan/koneksi atau kapasitas di luar batas proyek.
- C sudah ditetapkan; **Kesalahan tanggal Hapus setelah berlaku menjadi keterbatasan #107**, bukan fitur pemulihan tertunda; sisa batas tetap 10.2.5. Tidak mengubah alur User, hak laporan Admin, atau tahap kerja PRD sebelum implementasi.

### 12.4 Skenario Verifikasi Minimum Akses/Password Admin

| Skenario | Hasil yang diwajibkan |
|---|---|
| Admin menonaktifkan/menghapus akses Admin sendiri atau mengganti Role melalui permintaan langsung | Tolak di server; akses Admin aktif tetap, tidak ada perubahan laporan atau sesi User/Viewer. |
| Password Lama salah, isian kosong, konfirmasi baru tidak sama, atau password baru sama dengan yang lama | Tolak dengan pesan terkait; kredensial tidak berubah dan sesi tidak dicabut akibat validasi gagal. |
| Admin membatalkan form/konfirmasi | Tidak ada perubahan kredensial atau sesi. |
| Ganti password berhasil | Password baru berlaku; password/sesi Admin lama tidak dapat digunakan lagi; login ulang diperlukan. User/Viewer dan datanya tetap. |
| Dua tab Admin mencoba mengganti password menggunakan sesi lama yang sama | Setelah perubahan pertama berhasil, permintaan tab lain ditolak; tidak menimpa password yang baru atau membuka reset. |
| Respons simpan terputus setelah kemungkinan commit | Status belum pasti diberitahukan; periksa melalui login normal, tanpa janji password lama tetap berlaku atau pengulangan tulis tanpa otorisasi. |
| Admin lupa password dan sesi sudah habis | Tidak tersedia reset/pemulihan; pengelolaan Admin tidak dapat diakses, tetapi laporan tersimpan dan akses User/Viewer yang valid tidak dihapus/dicabut. |
| Reset password Kebun/Viewer sebagai aksi Admin terpisah | Tetap diperbolehkan sesuai hak; tidak mengganti kredensial Admin dan tidak menyediakan reset Admin. |
| Audit/peringatan/hasil aksi dibaca | Tidak mengandung password, hash, salt, token sesi, atau payload rahasia. |

### 12.5 Buat Akses dan Reset Password Viewer di Pengaturan

**Keputusan #153 memperjelas penyiapan akses #133.** Admin membuka bagian **Akses Viewer** pada Pengaturan. Hanya ada **satu kredensial global Viewer**: jika belum ada, tampilkan Buat Akses Viewer; jika sudah ada, tampilkan Reset Password Viewer. Tidak ada daftar banyak akun, username/email, pilihan Role lain atau navigasi baru. Viewer tetap tidak mengelola password sendiri.

**Form bersama:** sasaran Role Viewer baca-saja, Password Baru dan Konfirmasi Password Baru wajib/tersamarkan, Simpan/Batal. Password tidak ditampilkan kembali dari penyimpanan. Kedua tindakan mengikuti kebijakan 12.6 dan otorisasi Admin di server, tanpa mengganti data laporan/master atau hak ekspor Viewer.

**A. Buat satu akses Viewer pertama:**

1. Hanya sesi Admin sah boleh meminta pembuatan; server memeriksa sasaran Viewer dan seluruh isian. Setelah validasi, konfirmasi menjelaskan pembuatan satu akses Viewer, tanpa mencantumkan isi password. Batal tidak membuat akses.
2. Di dalam penguncian bersama, periksa ulang sesi dan bahwa akses Viewer **belum ada**. Simpan akses tunggal, hash/salt dan metadata kredensial/audit/hasil kiriman secara konsisten; bukan penulisan parsial atau kolom laporan/penghubung baru. Retry aksi yang sama mengembalikan hasil terverifikasi tanpa akun/audit kedua.
3. Jika dua tab mencoba membuat Viewer, hanya satu aksi boleh membuat akses. Aksi baru berikutnya ditolak karena akses sudah ada dan diminta memuat data terbaru; jangan mengubahnya menjadi reset otomatis atau menimpa password pertama. Reset berikutnya harus tindakan terpisah dengan konfirmasi/versi terbaru.
4. Setelah berhasil, Viewer dapat login normal melalui Role Viewer + Password yang ditetapkan. Tidak login otomatis dan tidak mencabut sesi Admin/User Kebun. Sebelum Viewer disiapkan, login Viewer ditolak dengan pesan umum tanpa membocorkan keberadaan kredensial.
5. Audit mencatat Buat Akses Viewer, aktor Admin, waktu, sasaran dan hasil yang dapat dipastikan, tanpa password/hash/salt/token. Jika hasil belum pasti, verifikasi aksi yang sama melalui sesi Admin berwenang; jangan mengulang sebagai akses baru atau menyediakan endpoint pemeriksaan publik.

**B. Reset password Viewer yang sudah ada:**

1. Ambil keadaan/versi akses terbaru, validasi password baru/konfirmasi dan tampilkan konfirmasi bahwa seluruh sesi Viewer lama akan berakhir. Password lama Viewer tidak diminta/dibaca kembali. Batal tidak mengganti kredensial atau mencabut sesi.
2. Server memeriksa sesi Admin, sasaran Viewer serta versi terbaru di dalam penguncian bersama. Simpan hash/salt, revisi/waktu perubahan dan audit/hasil aksi secara konsisten; versi usang ditolak, tidak menimpa reset dari tab lain. Akses yang belum ada tidak dibuat melalui permintaan Reset.
3. Setelah reset berhasil, seluruh sesi lama Viewer termasuk Remember Login tidak berlaku pada setiap endpoint. Viewer login ulang normal; sesi/kredensial Admin dan seluruh User Kebun tetap. Reset tidak mengaktifkan akun nonaktif, mengubah Role/hak laporan atau menjadi pembuatan akun kedua.
4. Audit Reset Password Viewer berbeda dari Buat Akses Viewer, tetap tanpa rahasia. Validasi gagal/kegagalan yang dipastikan belum commit tidak mengubah password/sesi. Respons hilang diverifikasi sebagai aksi yang sama melalui sesi Admin sah, bukan reset buta atau klaim password lama pasti berlaku.

**Batas:** hanya pembuatan satu Viewer pertama dan reset akses tersebut oleh Admin. Tidak ada reset Admin, Super Admin, pengelolaan banyak akun atau profil/ganti password mandiri Viewer. Inisialisasi 12.8 bukan jalur pemulihan. Sesi mengikuti 6.3 dan pembatasan login 12.7; User Kebun tetap didaftarkan/reset di Master Wilayah.

**Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Viewer belum ada, Admin membuat satu akses yang sah | Satu Viewer tersimpan konsisten; dapat login normal, sesi pengguna lain tetap. |
| Dua tab membuat Viewer secara bersamaan | Satu berhasil; aksi baru lainnya ditolak, bukan menimpa password atau membuat Viewer kedua. |
| Akses sudah ada lalu permintaan Buat dikirim langsung | Tolak; gunakan tindakan Reset terpisah dengan keadaan/konfirmasi terbaru. |
| Admin reset Viewer berhasil | Seluruh sesi Viewer lama dicabut; Admin/User dan laporan tetap. |
| User/Viewer memanggil Buat/Reset atau sasaran diganti menjadi Admin | Tolak server tanpa perubahan kredensial/hak. |
| Konfirmasi tidak sama, versi reset usang, atau Batal | Tidak ada perubahan akses/password/sesi. |
| Respons hilang setelah kemungkinan commit | Verifikasi hasil aksi; retry tidak membuat akses/reset/audit kedua. |
| Admin mencari reset User Kebun | Tetap di Master Wilayah, tanpa form duplikat pada Pengaturan. |

### 12.6 Ketentuan Password

**Keputusan #140, minimum direvisi oleh #142.** Kebijakan berlaku untuk password **Admin, Viewer dan User Kebun**, pada penetapan awal/pendaftaran, ganti password Admin, serta reset password Viewer/Kebun. Penyiapan satu Admin awal/satu Viewer pertama mengikuti #152–#153. Tidak membuat halaman ganti password User/Viewer, reset Admin, pemulihan, banyak akun global atau role Super Admin.

**A. Aturan isian dan pemeriksaan:**

1. Panjang password baru **minimal 8 dan maksimal 64 karakter**. Ini batas minimum, **bukan kewajiban memakai tepat delapan karakter**; password lebih panjang tetap diperbolehkan sampai maksimum. Revisi #142 dipilih untuk kemudahan pengguna, bukan pernyataan delapan karakter menjamin keamanan. Client memberi petunjuk/validasi, tetapi server tetap menjadi penentu. Penghitungan panjang harus konsisten, termasuk karakter Unicode; hitung karakter (Unicode code point), bukan ukuran byte penyimpanan.
2. Password **peka huruf besar/kecil**. Huruf, angka, simbol dan spasi diperbolehkan; tidak wajib mengandung campuran huruf besar, huruf kecil, angka dan simbol sekaligus. Frasa panjang diperbolehkan selama memenuhi panjang dan tidak termasuk password umum/mudah ditebak.
3. **Spasi merupakan bagian password**, termasuk pada awal/akhir. Jangan melakukan trim, mengubah kapitalisasi, normalisasi diam-diam atau pemotongan pada batas panjang. Password terlalu panjang ditolak, bukan dipotong menjadi kredensial yang berbeda. Login/verifikasi password lama harus membandingkan nilai lengkap sesuai kredensial yang ditetapkan.
4. Konfirmasi Password Baru harus **sama persis**. Pada ganti password Admin, password baru juga wajib berbeda dari password lama sesuai 12.2. Validasi yang gagal tidak menyimpan hash baru atau mencabut sesi.
5. Server menolak password yang terdapat dalam acuan password umum/mudah ditebak, termasuk pola yang jelas mudah ditebak terkait nama sistem/akses. Acuan dan cara pemeriksaannya merupakan bagian rancangan teknis yang harus konsisten dan diuji; pemeriksaan bukan hanya peringatan client. Tidak mengirim password teks biasa ke layanan luar untuk pemeriksaan atau menuliskannya dalam log/pesan.
6. Tidak ada kewajiban ganti password setiap bulan/periode tertentu. Perubahan dilakukan melalui tindakan sah yang tersedia ketika diperlukan atau diduga diketahui pihak lain. Aturan ini tidak menghapus hak Admin mereset Kebun/Viewer atau keharusan Password Lama pada ganti password Admin.

**B. Penyimpanan dan penerapan:**

- Simpan hash satu arah dengan salt menurut standar teknis proyek, bukan password/konfirmasi dalam teks biasa. Isi rahasia tidak menjadi kolom daftar, log, URL, cache, penyimpanan browser, contoh keluaran atau respons server. Remember Login hanya mengenali sesi menurut 6.3.
- Lokasi dan dampak aksi tetap: **Tambah/Reset Kebun pada Master Wilayah**, **Ganti Password Admin/Buat satu akses Viewer pertama atau Reset Viewer pada Pengaturan**. Keberhasilan ganti/reset mencabut seluruh sesi lama akses sasaran, bukan sesi pihak lain; tidak mengaktifkan akun nonaktif atau mengubah data laporan/master.
- Penetapan kredensial awal pada database baru mengikuti #152/12.8 dan kebijakan yang sama; nilai awal ditentukan pemilik secara privat, tidak ditanam sebagai password bawaan dalam PRD/kode. Revisi tidak membuat/mengubah kredensial aktual. Data akses lama tidak dipakai ulang atau direset otomatis; inisialisasi tidak dapat menimpa Admin yang sudah ada, termasuk saat redeploy.
- Tanpa pemulihan Admin tetap risiko yang diterima pada 12.3. Panjang password tidak dianggap jaminan bahwa password tidak dapat hilang/terlupakan atau aplikasi sudah aman tanpa pengujian.

**Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Password baru 7 atau 65 karakter | Tolak pada field; tidak dipotong atau mengubah kredensial/sesi. |
| Password baru 8 atau 64 karakter | Dapat diterima bila lolos seluruh syarat lain, bukan otomatis lolos pemeriksaan password umum. |
| Frasa panjang tanpa kombinasi empat jenis karakter | Tidak ditolak hanya karena tidak memakai kombinasi; tetap periksa panjang dan kemudahan ditebak. |
| Huruf besar/kecil atau spasi berbeda pada konfirmasi/login | Nilai berbeda, bukan disamakan dengan trim/perubahan kapitalisasi. |
| Password umum/mudah ditebak walaupun cukup panjang | Tolak tanpa membocorkan password atau menyimpannya dalam audit. |
| Validasi server dipanggil tanpa melewati form | Ketentuan yang sama tetap berlaku. |
| Inisialisasi database baru / redeploy saat Admin sudah ada | Penyiapan awal mengikuti kebijakan; redeploy/retry tidak mereset atau menimpa kredensial. Data akses lama tidak diimpor. |

### 12.7 Pembatasan Percobaan Login

**Keputusan #141.** Berlaku pada login **User Kebun, Admin dan Viewer**. Tujuannya membatasi tebakan password berulang, bukan mengubah status akun/wilayah atau menambah mekanisme reset.

**A. Penghitung dan jeda:**

1. Server menghitung **kegagalan verifikasi kredensial berturut-turut** untuk akses sasaran: akun Kebun yang ditentukan server dari pilihan Regional/Kebun yang sah, atau kredensial global Role Admin/Viewer. Jangan memakai satu penghitung untuk semua pengguna, mempercayai kunci sasaran bebas dari client, atau hanya membatasi satu browser sehingga tab/perangkat lain melewati aturan.
2. Setelah kegagalan ke-**5**, login akses tersebut diberi **jeda 5 menit**, dimulai dari waktu kegagalan kelima menurut server. Selama jeda, percobaan login baru ditolak tanpa membuat sesi baru. Percobaan tambahan selama jeda **tidak menggeser waktu akhir jeda**.
3. Mulai waktu akhir jeda, login dapat dicoba lagi dan penghitung kegagalan dimulai ulang. Login yang berhasil sebelum mencapai lima kegagalan mereset penghitung. Lima kegagalan baru setelah jeda dapat menimbulkan jeda sementara berikutnya; tidak ada Nonaktif atau penguncian permanen otomatis.
4. Isian kosong/tidak sah yang berhenti pada validasi form bukan kegagalan verifikasi password. Penolakan karena wilayah/akses nonaktif walaupun kredensial benar bukan tebakan password salah; tetap tolak akses menurut 10.4.6. Login normal yang sukses tidak dapat melewati jeda yang masih berlaku dengan sekadar mengirim permintaan baru.
5. Jeda CP1 tidak menahan login CP2, Admin atau Viewer. Jeda Admin tidak mencabut sesi Admin yang masih sah atau sesi User/Viewer. Penghitung/jeda bukan Status Akses/Status Wilayah baru, tidak mengubah password/Role, dan tidak menyentuh laporan/aset/relasi. Reset password tetap melalui aksi berwenang yang sudah ada, bukan tombol membuka blokir/mereset Admin.

**B. Konsistensi server dan pesan:**

- Penghitung, waktu akhir jeda dan pembaruan hasil login diperiksa/disimpan konsisten di server melalui penguncian bersama. Dua tab dengan kegagalan bersamaan tidak boleh kehilangan hitungan atau masing-masing mendapat kuota lima percobaan. Waktu client tidak menentukan awal/akhir jeda.
- Penyimpanan penghitung/jeda harus cukup andal untuk memenuhi batas yang ditetapkan; **cache yang bisa hilang bukan satu-satunya acuan pembatasan**. Rancangan metadata autentikasi dipilih/diuji pada implementasi, bukan kolom tambahan laporan atau penghubung aset. Tidak mencatat password percobaan, hash/salt atau token dalam penghitung/audit.
- Beri pesan kegagalan login yang tidak mengungkap rahasia/keberadaan akses sasaran. Saat pembatasan terverifikasi berlaku, jelaskan login sementara dibatasi dan dapat dicoba setelah jeda, tanpa menyatakan akun telah Nonaktif atau identitas pelaku pasti diketahui. Alasan spesifik Regional nonaktif menurut #125 hanya diberikan pada pemeriksaan kredensial yang terverifikasi, bukan bocoran status saat password salah.
- Audit mengikuti Bagian 11: Role/Kebun yang dicoba adalah **sasaran percobaan**, bukan identitas aktor yang telah terbukti. Jeda tidak menjadi keberhasilan Nonaktif/reset atau alasan menghapus log. Batas sementara ini tetap perlu diuji terhadap beban dan gangguan percobaan berulang; tidak menjanjikan tidak mungkin ada gangguan login.

**Skenario verifikasi minimum:**

| Skenario | Hasil yang diwajibkan |
|---|---|
| Empat password salah lalu login valid | Login dapat berhasil; penghitung kembali nol. |
| Lima password salah berturut-turut | Login sasaran ditahan selama lima menit sejak kegagalan kelima. |
| Mencoba lagi saat jeda, termasuk melalui tab/perangkat lain | Tetap ditahan; waktu akhir jeda tidak mundur. |
| Jeda tepat berakhir | Percobaan baru diperbolehkan dengan penghitung awal; validasi akses/password tetap. |
| CP1 sedang jeda, CP2/Admin/Viewer login | Akses lain tidak ikut dibatasi oleh penghitung CP1. |
| Ada sesi sah yang telah login sebelum jeda | Sesi tidak dicabut hanya karena percobaan login gagal; batas waktu/pencabutan lainnya tetap berlaku. |
| Akun aktif tetapi Regional nonaktif, password benar | Tolak sesuai status dan jelaskan sebab menurut #125; bukan dicatat sebagai password salah. |
| Dua kegagalan bersamaan atau cache hilang | Hitungan/waktu otoritatif tetap konsisten; tidak membuka jalan melewati jeda. |

---

### 12.8 Penyiapan Awal Database Baru dan Admin Pertama

**Keputusan #152:** tahap implementasi berikutnya memakai database baru. Laporan/kredensial/kode lama hanya referensi; tidak diimpor, dimigrasikan, dihapus atau dijadikan syarat kompatibilitas versi baru. Data awal master yang disahkan PRD disiapkan dahulu; data laporan dimulai kosong. Setelah laporan baru terbentuk, seluruh perlindungan histori/label/identitas/relasi tetap berlaku.

**Satu Admin awal:** sebelum aplikasi digunakan, pemilik/pengelola teknis yang berwenang menginisialisasi tepat satu akses **Role Admin yang sudah ada dalam RBAC**, memakai password awal yang telah ditentukan pemilik secara privat. Nilai rahasianya tidak dicantumkan di PRD, contoh kode, sheet teks biasa, log, URL, respons atau browser; masukkan secara aman saat penyiapan nanti dan simpan hanya hash/salt menurut 12.6.

**Pengamanan inisialisasi:**

1. Hanya untuk database baru yang secara tegas dituju/disahkan pemilik dan ketika Admin belum ada. Periksa kondisi/sasaran di server dalam penguncian; penyiapan akses/metadata/hasil dicatat konsisten, tanpa duplikasi pada retry atau dua proses.
2. Jika Admin sudah ada, tolak inisialisasi baru. Redeploy, refresh, retry atau kesalahan penyiapan bukan izin mengembalikan password awal, menimpa Admin, membuka reset, membuat Admin kedua atau memakai kredensial dari kode/database lama.
3. Bukan tombol publik tanpa autentikasi, endpoint pendaftaran Admin terbuka, password cadangan atau Role Super Admin. Mekanisme pelaksanaan berwenang merupakan rancangan teknis tahap implementasi; tidak menambahkan navigasi/akun aplikasi baru.
4. Password awal tetap diperiksa menurut kebijakan 8–64 karakter dan pemeriksaan password umum/mudah ditebak pada 12.6. Tidak ada pengecualian/daftar putih bagi password awal. Jika nilai yang dipilih ditolak, minta pemilik menentukan nilai yang memenuhi kebijakan, bukan melewati pemeriksaan atau menggantinya diam-diam. Tidak menetapkan paksa ganti password saat login pertama tanpa persetujuan baru.
5. Audit hanya mencatat penyiapan/hasil yang dapat dipastikan tanpa isi rahasia. Setelah berhasil, Admin login normal melalui Role Admin + Password, lalu mengelola wilayah/Kebun/password dan aset. Admin menyiapkan satu Viewer pertama melalui Pengaturan 12.5; bukan mengisi laporan operasional.
6. Inisialisasi yang sudah selesai tidak memberi jalur pemulihan saat Admin lupa password. Kebijakan 12.3 tetap. Jangan mengklaim kode, akun atau database sudah dibuat hanya karena kebutuhan ini disetujui.

**Uji minimum:** satu proses awal menghasilkan tepat satu Admin; proses kedua/redeploy tidak mengganti hash/kredensial yang sudah ada; kegagalan tanpa commit tidak menghasilkan akses parsial; rahasia tidak muncul dalam dokumen/kode/log/keluaran; pembuatan Viewer setelah login Admin tidak menambah hak User/Viewer atau mengubah laporan.
 
**Penegasan #161:** urutan penyiapan yang disetujui adalah struktur database baru → master awal resmi → satu Admin awal melalui proses berwenang → login Admin untuk mendaftarkan Kebun/password, satu Viewer dan aset. Tidak melaporkan aplikasi siap bila struktur/data awal/kredensial yang diperlukan belum tersimpan konsisten. Redeploy bukan izin menjalankan penyiapan sebagai reset. Rincian batas dan verifikasi mengikuti 13.3.3.

---

## 13. Kebutuhan Non-Fungsional, UI/UX & Standar Teknis

| Kategori | Kebutuhan |
|---|---|
| **Keamanan** | Login menggunakan kredensial internal tanpa email. Validasi Role, password, dan otorisasi dilakukan **server-side pada setiap endpoint/aksi**, bukan hanya dengan menyembunyikan tombol. Semua input divalidasi server-side dan seluruh teks yang dirender kembali ke HTML harus di-*escape*. |
| **Session & Remember Login** | Setelah kredensial valid, sistem membuat sesi dengan Role dan Kode Kebun bila Role = User Kebun. #138–#139/6.3: sesi biasa maksimal **8 jam/30 menit tidak aktif**, Remember Login maksimal **7 hari/24 jam tidak aktif**, mana yang lebih dahulu. Default Remember Login tidak dicentang; hanya menyimpan pengenal sesi bertanda tangan, bukan password/isian. Aktivitas nyata tidak menggeser batas absolut atau menghidupkan sesi habis. **Logout biasa hanya mencabut sesi yang digunakan** termasuk tab dengan sesi sama, bukan sesi berbeda/pengguna lain (6.2). Ganti/reset password mencabut seluruh sesi lama akses sasaran (12.2/12.5/10.4.7); status akses tetap menurut Nonaktif. Server memeriksa setiap endpoint dan sebelum commit tulis. |
| **Perlindungan Password & Login** | #140/#142/12.6: password baru **8–64 karakter**, peka kapital, spasi bermakna, tanpa kewajiban campuran/rotasi berkala; tolak password umum/mudah ditebak, tanpa trim/pemotongan diam-diam. Password disimpan sebagai hash satu arah dengan salt, bukan teks biasa di sheet, log, cache, URL atau penyimpanan browser. #141/12.7: **5 kegagalan berturut-turut → jeda 5 menit per akses** menurut server, bukan Nonaktif/pencabutan sesi sah/pembatasan pengguna lain; penghitung bukan cache/client saja. **Reset oleh Admin hanya untuk Kebun/Viewer; Admin hanya ganti dengan password lama, tanpa pemulihan ketika lupa** (#96–#97/12). |
| **Isolasi Data** | User Kebun difilter ketat berdasarkan **Kode Kebun** yang ditetapkan pada sesi login. Pilihan Regional pada layar login hanya menyaring daftar Kebun dan tidak pernah memberi akses lintas-Kebun. Viewer tidak boleh mengubah laporan operasional, Master, atau Akses/Pengaturan; Excel/PDF/Print berupa salinan diizinkan. Audit otomatis aksi Viewer bukan hak mengubah/melihat Log Aktivitas. |
| **Audit Trail** | Kejadian bisnis/akses yang ditetapkan tercatat otomatis sesuai Bagian 11, bukan setiap ketikan/payload rahasia. Log khusus Admin, baca-saja, filter waktu kejadian/Role/aktivitas/Kebun sasaran, Detail/Muat Ulang/pagination. Audit keberhasilan konsisten dengan hasil server dan tidak ganda saat retry; login gagal bukan bukti identitas. Akses fisik spreadsheet dibatasi. Log tetap disimpan tanpa penghapusan otomatis/Hapus manual; arsip/ekspor/Print log tidak termasuk versi ini (#154). Log bukan pemulihan laporan. |
| **Metadata dan Konsistensi Teknis** | #159–#160/13.3: versi dan hasil kiriman pada META_LAPORAN/HASIL_KIRIMAN terpisah, dengan laporan/penghubung/versi/bukti keberhasilan/audit ditulis dalam satu batch konsisten. Ringkasan kecil boleh memakai paket hasil sementara; daftar besar memakai verifikasi versi seluruh hasil. Cache bukan satu-satunya bukti kiriman dan hasil yang tidak dapat diverifikasi meminta Muat Ulang, bukan angka 0 atau keluaran parsial. |
| **Kinerja** | Kapasitas dan performa Google Apps Script + Google Sheets merupakan **batasan proyek**, bukan jaminan layanan tanpa hambatan pada volume/pengguna tak terbatas. **Penegasan #158:** seluruh pernyataan kapasitas adalah target yang perlu diuji, bukan jaminan kelayakan untuk sejumlah pengguna simultan tertentu. Target data **100.000 baris** perlu dibuktikan melalui uji beban; batas volume, pengguna simultan, dan waktu respons dicatat berdasarkan hasil pengujian. Implementasi wajib menggunakan `CacheService`, `PropertiesService`, `LockService` untuk operasi tulis kritis, batch read/write, optimasi `SpreadsheetApp`, pagination/lazy loading. Tidak ada kewajiban debounce Global Search karena Search tidak masuk lingkup saat ini (7.6.2). Cache harus di-*invalidate* setelah perubahan data/master yang relevan. |
| **Cetak (Print)** | Layout ramah cetak/PDF, dengan judul dan konteks laporan. Hak Excel (.xlsx)/PDF/Print: **Admin dan Viewer**. Pada Executive, keluaran memakai hasil ringkasan serta waktu pengambilan data yang sama dengan tampilan terpilih sesuai 7.6.E/G; tidak tersedia ketika pemuatan belum berhasil. |
| **Konsistensi Executive** | Muat saat halaman dibuka/filter berubah/Muat Ulang; filter dipertahankan saat Muat Ulang. Hanya respons terbaru yang diterapkan; angka dan kedua grafik diperbarui sebagai satu hasil. Gagal memuat bukan 0. Waktu data berasal dari pengambilan sukses di server Asia/Jakarta. Invalidasi cache tidak dianggap push otomatis ke layar terbuka; perilaku rinci dan pengujian pada 7.6.G/H. |
| **Monitoring Alat Admin/Viewer** | 7.6.3–7.6.8: aset saat ini per Rincian terpisah dari matriks/grafik horizontal bertumpuk laporan Selesai, Data/Detail kedua status baca-saja dengan unduhan 10 kolom informasi tanpa Detail, Rekap lengkap 23 kolom Selesai termasuk Keterangan Rusak. Default bulan berjalan/Tanggal kosong; tanpa Search. Pemuatan/versi/pagination/keluaran seluruh hasil konsisten. Beban dan tata cetak tabel lebar diuji, bukan jaminan volume tak terbatas. |
| **Periode Catatan Harian** | Tahun wajib; Bulan atau Kuartal bersifat eksklusif pada Global Filter dashboard/laporan nasional. Data Monitoring User Kebun mengikuti Bagian 7.9; Rekap memakai Tanggal/Bulan/Tahun sesuai 7.10. Filter berdasarkan TANGGAL operasional, termasuk input susulan. TIMESTAMP INPUT tetap waktu simpan sebenarnya. Tidak ada aturan satu laporan per alat per bulan. |
| **Skalabilitas** | Tambah Regional/Kebun baru via Master Data otomatis tersedia di seluruh filter/dropdown tanpa perubahan kode. |
| **Kompatibilitas Perangkat** | Seluruh form, tabel, filter, dan dashboard harus responsif untuk desktop, tablet, dan mobile. |
| **Pengujian Bertahap** | #162/13.3.4: uji fungsi, validasi, RBAC, kegagalan/retry/versi dan audit pada setiap tahap sebelum dinyatakan selesai/diintegrasikan ke tahap bergantung berikutnya. Uji volume/pengguna/ukuran ekspor dilakukan setelah fungsi dasar lulus, bukan seluruh pengujian ditunda ke akhir. Hasil aktual/bukti dan batas kapasitas dicatat; persetujuan PRD bukan hasil uji aplikasi. |

### 13.1 UI / UX dan Aturan Warna

Desain wajib mencerminkan gaya **corporate premium, modern, elegan, profesional, bersih, dan minimalis**. Komponen minimum: Sidebar, Topbar, Bottom Navigation (mobile, Bagian 6.1), Dashboard, Card, Table, Modal, Toast Notification, Loading Screen, Progress Bar, Sticky Header, Sticky Sidebar, Hover Effect, Material Symbols, dan Google Font **Poppins**.

> **Penegasan v2.7 (keputusan #30, diperjelas #164).** Tipografi wajib **Poppins** untuk seluruh teks, termasuk angka. Font `Plus Jakarta Sans` yang dipakai pada mockup **tidak dipakai**. Palet di bawah merupakan acuan resmi **warna dasar antarmuka**; warna semantik Kondisi/Status mengikuti 13.1.1, sedangkan warna kategori Rincian berasal dari Master Rincian Alat sesuai 10.5.3. Berkas `DESIGN.md` pada paket mockup (yang menetapkan `primary: #00450d`, `background: #f9f9ff`, dan turunan Material tone lainnya) **dibatalkan dan tidak boleh diimpor ke konfigurasi Tailwind maupun CSS**.

Palet dasar antarmuka:

| Peran | Warna |
|---|---|
| Primary | `#1B5E20` |
| Secondary | `#2E7D32` |
| Accent | `#66BB6A` |
| Background | `#F4F8F4` |
| White | `#FFFFFF` |

#### 13.1.1 Token Turunan Wajib (baru v2.7)

Agar mockup dapat dikonversi tanpa ambiguitas, token **antarmuka dan semantik** berikut ditetapkan resmi dan wajib diikuti implementasi Tailwind/CSS. **Warna kategori Rincian Alat tidak dibatasi pada daftar token ini**: gunakan nilai HEX sah dari Master Rincian Alat yang dikelola Admin menurut 10.5.3. Warna kategori tidak menggantikan warna semantik Kondisi atau Status Penginput (#164).

| Token | HEX | Penggunaan |
|---|---|---|
| `primary` | `#1B5E20` | Aksi utama, state navigasi aktif, penekanan KPI, tab bottom-nav aktif |
| `primary-hover` | `#2E7D32` | Hover tombol primary |
| `primary-active` | `#144617` | State ditekan |
| `secondary` | `#2E7D32` | Aksi sekunder, filter interaktif, aksen header tabel |
| `accent` | `#66BB6A` | Indikator positif, badge tren, penanda ringan |
| `background` | `#F4F8F4` | Kanvas halaman |
| `surface` | `#FFFFFF` | Kartu, tabel, modal |
| `text-primary` | `#1E293B` | Nilai data, judul, teks tabel |
| `text-muted` | `#475569` | Label parameter, header kolom, teks bantu, tab bottom-nav non-aktif |
| `border` | `#E2E8F0` | Garis pemisah, batas kontainer |
| `border-strong` | `#CBD5E1` | Batas input, batas kartu terangkat |
| `placeholder` | `#94A3B8` | Teks placeholder |
| `danger` | `#DC2626` | Aksi destruktif sesuai RBAC; Hapus Permanen laporan operasional hanya oleh User Kebun untuk catatan Kebunnya di Data Monitoring, bukan Admin |

**Warna semantik status KONDISI** (4 nilai final, keputusan #28) — wajib seragam di seluruh badge, tabel, chart, dan ringkasan:

| Kondisi | Latar | Teks | Batas |
|---|---|---|---|
| Baik | `#E8F5E9` | `#1B5E20` | `#C8E6C9` |
| Rusak Ringan | `#FEF3C7` | `#92400E` | `#FDE68A` |
| Rusak Sedang | `#FFEDD5` | `#C2410C` | `#FED7AA` |
| Rusak Berat | `#FEE2E2` | `#B91C1C` | `#FECACA` |

**Warna semantik STATUS PENGINPUT:**

| Status | Latar | Teks |
|---|---|---|
| Selesai | `#E8F5E9` | `#1B5E20` |
| Progres | `#FEF3C7` | `#92400E` |

Elevasi: kartu memakai `0 1px 3px rgba(30,41,59,0.04), 0 1px 2px rgba(30,41,59,0.02)`; popover/hover `0 4px 12px rgba(30,41,59,0.08)`; modal `0 12px 28px rgba(30,41,59,0.12)` di atas backdrop `rgba(30,41,59,0.4)`. Radius: kartu & tabel `0.5rem`, tombol & input `0.375rem`, badge/pill `9999px`.

Warna semantik di atas **tidak boleh** digantikan oleh warna kategori/Rincian Alat, dan sebaliknya (lihat paragraf berikut).

Setiap Rincian Alat wajib memiliki **Warna Visual (HEX) yang unik antar-Rincian dan konsisten** pada Master Rincian Alat. **Admin boleh Ubah Warna** melalui pemilih warna/pratinjau/Simpan menurut #128/10.5.3; warna bukan palet yang selamanya tidak dapat diubah. Warna kategori digunakan secara seragam pada elemen Rincian di dashboard, tabel, filter, badge, chart dan ringkasan **yang memang telah disetujui**, bukan izin membuat ranking/analisis atau navigasi baru. Tampilan mengikuti setelah dimuat ulang; hasil ekspor menggunakan konteks/palet tampilan terverifikasi yang sama dan file terdahulu tidak berubah. Sistem tidak boleh memakai satu warna hijau yang sama untuk seluruh item. Palet per Rincian harus tetap terlihat corporate dan memiliki kontras yang cukup; contoh warna disertai nama/angka agar tidak menjadi satu-satunya pembeda. **Warna semantik Kondisi dan Status Penginput pada 13.1.1 tetap**, tidak diganti oleh warna Rincian.

#### 13.1.2 Logo Perusahaan — Keputusan #167

Pemilik menetapkan **logo_agrinas_palma_nusantara.jpeg** sebagai aset logo resmi untuk Sistem Dashboard Monitoring Operasional Kendaraan & Alat Berat PT Agrinas Palma Nusantara. Berkas sumber berada di root workspace v2.8; salinan untuk prototipe tersedia pada **ui/assets/logo_agrinas_palma_nusantara.jpeg**.

- Gunakan aset yang sama pada identitas halaman Login serta navigasi aplikasi sesuai layout desktop/mobile. Halaman Admin/Viewer yang dibuat kemudian mengikuti acuan logo yang sama.
- Pertahankan proporsi, warna, tulisan dan gambar utuh; jangan meregangkan, memotong, mewarnai ulang atau mengganti dengan ikon/logo generik. Ukuran tampilan boleh menyesuaikan ruang secara proporsional, misalnya memakai object-fit: contain.
- JPEG ini memiliki latar putih. Gunakan bidang putih agar logo tetap terbaca, termasuk ketika diletakkan pada latar hijau. Tidak menganggap berkas ini transparan atau menghapus latarnya secara otomatis.
- Berikan teks alternatif **Logo PT Agrinas Palma Nusantara**. Salinan aset untuk UI harus sama dengan sumber; berkas sumber tetap dipertahankan. Pengemasan aset untuk HtmlService ditentukan pada tahap implementasi terkait, dengan resource eksternal tetap mengikuti aturan persetujuan proyek.
- Warna di dalam logo tidak mengganti token antarmuka, warna semantik Kondisi/Status, atau warna Rincian master yang telah ditetapkan pada 13.1–13.1.1.

### 13.2 Standar Clean Code

Seluruh kode Apps Script dan front-end harus modular, reusable, mudah dibaca, mudah dipelihara, dan mudah dikembangkan. Pisahkan tanggung jawab autentikasi/RBAC, akses data, validasi, business rule, UI, dan utilitas. Fungsi penting—terutama pengaturan akses, kalkulasi KPI, transaksi tulis, dan audit log—wajib memiliki komentar yang menjelaskan tujuan, parameter, keluaran, dan risiko bisnisnya.

---

### 13.3 Landasan Teknis Implementasi dan Pengujian Bertahap

**Persetujuan #159–#162:** empat saran teknis telah disetujui, bukan seluruhnya usulan yang menunggu keputusan lagi. Bagian ini menjadi landasan **Dokumen Desain Teknis** dan **Checklist Pengujian** pendamping PRD yang disusun pada tahap implementasi. Dokumen pendamping menjelaskan cara memenuhi aturan, bukan mengganti role, alur bisnis, kolom/filter atau batas proyek.

**Penegasan disetujui #163:** pemilik menyetujui perapihan redaksi hak Admin dan penjelasan lebih rinci tentang metadata, konsistensi hasil, penyiapan awal serta pengujian. Ketentuan berikut memperjelas #159–#162, bukan lima fitur baru atau pembukaan kembali alur bisnis. Rujukan aktif hak Admin ada pada 5/10–12; riwayat keputusan lama tetap dipertahankan di Lampiran B.

| Dokumen | Tanggung jawab |
|---|---|
| **PRD ini** | Menetapkan apa yang harus dilakukan sistem, hak akses, perilaku, keluaran dan batas proyek. |
| **Dokumen Desain Teknis pendamping** | Merinci cara memenuhi PRD: struktur/indeks metadata, identitas isi kiriman, penanganan hasil belum pasti, verifikasi sepanjang pembacaan sumber, penyimpanan paket/versi, batas sementara dan pelaksanaan penyiapan. |
| **Checklist Pengujian pendamping** | Mencatat skenario/prasyarat/langkah, hasil harapan, hasil aktual, lulus/gagal, bukti tanpa rahasia dan batas kapasitas yang dibuktikan. |

Detail fisik dirinci pada dokumen pendamping tanpa membuka kembali lokasi metadata, hak akses atau perilaku yang sudah disetujui. Status penyusunan/pelaksanaan mengacu Bagian 17.

#### 13.3.1 Metadata Terpisah dan Commit Konsisten

**Keputusan #159.** META_LAPORAN dan HASIL_KIRIMAN menjadi nama acuan sheet teknis dalam **file spreadsheet database yang sama** dengan laporan/penghubung. Data internal ini tidak menjadi menu/form/ekspor baru, tidak diisi atau diedit manual melalui aplikasi, dan tidak menambah kolom laporan ke-30 atau kolom ketiga penghubung. Istilah metadata aktif berarti metadata bagi laporan yang masih tersimpan, baik Progres maupun Selesai; bukan status bisnis baru.

| Penyimpanan | Isi logis dan ketentuan |
|---|---|
| **META_LAPORAN** | Satu metadata aktif per Record ID laporan tersimpan; memuat Record ID dan nomor versi internal. Nomor versi berubah pada setiap Edit berhasil dan diverifikasi untuk Edit/Hapus baru, bukan hanya jam tampilan berpresisi detik. |
| **HASIL_KIRIMAN** | Penanda kiriman unik, jenis tindakan, identitas akses/aktor dan cakupan yang diverifikasi server, sasaran/Record ID bila relevan, identitas isi kiriman laporan, serta hasil/status/waktu yang dapat dipastikan. Bukti cukup untuk membedakan retry aksi yang sama dari aksi baru tanpa menyimpan seluruh laporan untuk pemulihan. |

**Perilaku yang diwajibkan:**

1. Pada Input laporan baru yang sah, buat satu Record ID, satu pasangan aset dan metadata versi awal. Pada Edit, Record ID/TIMESTAMP INPUT tetap; nomor versi bertambah sehingga perubahan yang berdekatan tetap dapat dibedakan. Periksa versi dasar form terhadap META_LAPORAN terbaru dalam lock bersama sesuai 7.4.5.
2. Pada Hapus Permanen, hapus laporan, pasangan dan metadata aktifnya secara bersama. **Bukti hasil kiriman dan audit tidak ikut hilang**; retry Tambah/Edit/Hapus yang sudah berhasil hanya mengembalikan kepastian hasil, bukan membuat laporan/pasangan/metadata kembali. Bukan soft delete, tempat sampah atau pemulihan.
3. Ikat penanda pada jenis aksi, akses/cakupan, sasaran, versi dasar bila relevan dan isi kiriman yang sama. Penanda yang dipakai dengan konteks/isi berbeda ditolak, bukan dipakai untuk menimpa. Laporan baru yang sengaja berisi identik tetap memakai penanda/Record ID baru dan sah menurut 7.4.4.
4. Pada jalur tulis laporan, validasi ulang sesi, hak Kebun, versi, master/rentang dan keadaan kiriman di dalam penguncian bersama. Simpan **laporan + pasangan + perubahan metadata versi + bukti keberhasilan kiriman + audit keberhasilan terkait** sebagai satu batch spreadsheets.batchUpdate pada file yang sama (7.3.1). Lock bukan pengganti commit bersama; kegagalan satu bagian tidak boleh meninggalkan keberhasilan parsial yang diklaim sukses.
5. Bukti hasil kiriman bukan hanya tombol nonaktif, state browser atau CacheService. Jika hasil belum dapat dipastikan, verifikasi/nyatakan belum pasti; jangan membuat penanda/laporan pengganti atau menyimpulkan tidak tersimpan hanya karena cache/response hilang. Perilaku form tetap 7.4.2; tidak ada autosave lintas halaman/sesi.
6. Semua baca/ubah metadata melalui server yang memeriksa sesi/peran/cakupan; tidak menyediakan CRUD metadata manual kepada Admin/User/Viewer atau hak Admin mengubah laporan lewat jalur ini. Akses fisik database dibatasi; menyembunyikan tab bukan pengamanan.
7. Jangan menyimpan password, konfirmasi, hash/salt kredensial, token sesi/Remember Login atau payload rahasia pada kedua sheet ini, audit, hasil ekspor maupun pesan. Hash/salt tetap hanya pada penyimpanan akses yang berwenang. Identitas isi kiriman laporan bukan izin menyimpan identitas rahasia dari form password. Penerapan retry pada master/akses tetap mengikuti aturan masing-masing tanpa membuka reset Admin.

Contoh penerimaan: tab A/B membuka versi 3; tab A berhasil menjadi versi 4; aksi Edit baru tab B dengan dasar versi 3 ditolak. Jika respons sukses tab A hilang, retry penanda yang sama mengenali hasil terdahulu tanpa Edit kedua. Jika laporannya kemudian dihapus, retry tersebut tetap tidak menghidupkannya kembali.

**Penjelasan retry #163:** bukti bahwa kiriman pernah berhasil tidak berarti laporan masih ada atau belum berubah sekarang. Setelah Hapus, bukti lama hanya memastikan hasil aksi terdahulu; tampilan tetap membaca keadaan laporan terkini. Identitas isi kiriman/versi dasar dirancang untuk membedakan retry dari aksi perubahan baru, tanpa menyalin seluruh laporan untuk pemulihan. Hasil belum pasti tetap diverifikasi dan dinyatakan belum pasti, bukan diperlakukan sebagai gagal agar dapat membuat laporan pengganti.

Nama/isi logis serta commit bersama sudah ditetapkan; urutan kolom fisik, tipe/indeks, format identitas kiriman dan penanganan hasil yang masih diproses dirinci pada Desain Teknis dan diuji. Tidak menambah aturan satu laporan per aset/tanggal atau mengganti penghubung dua kolom.

#### 13.3.2 Paket Hasil dan Verifikasi Layar, Pagination dan Ekspor

**Keputusan #160.** Gunakan pendekatan sesuai ukuran hasil, bukan menyimpan salinan permanen seluruh laporan nasional untuk setiap pembukaan halaman.

- **Ringkasan dashboard:** simpan sementara paket hasil yang memuat angka/kelompok ringkasan yang disetujui, filter, waktu pengambilan, tanggal acuan aset, konteks referensi/palet dan identitas hasil yang dibentuk atau diverifikasi server. Paket bukan database operasional baru atau perubahan model harian menjadi snapshot aset bulanan.
- **Daftar besar:** gunakan acuan versi sumber/hasil yang dapat diverifikasi untuk memastikan seluruh halaman, urutan, jumlah hasil dan isi keluaran merujuk hasil yang sama. Verifikasi mencakup seluruh hasil filter, bukan hanya halaman yang pernah terlihat; tidak mewajibkan semua laporan nasional dikirim/disimpan di browser.
- Jika hasil terpilih masih tersedia dan sah, pakai hasil tersebut dengan waktu aslinya. Jika hasil tidak tersedia, versi berubah sehingga isi lama tidak dapat dipastikan, atau konsistensi gagal, hentikan penelusuran/keluaran dan minta **Muat Ulang**, dengan filter tetap dan halaman pertama setelah sukses. Jangan mengganti halaman/file diam-diam dengan sumber baru, mencampur versi, menganggap gagal sebagai 0 atau mengekspor halaman pertama saja.
- Konsekuensi yang diterima: daftar besar dapat meminta Muat Ulang setelah sumber berubah bila hasil lama tidak dapat dipertahankan. Ini memenuhi fallback PRD, bukan fitur push otomatis atau perubahan hak User. Data sumber tetap dapat diperbarui oleh User menurut aturan yang sudah fix.
- Cache hanya membantu performa/paket sementara, **bukan satu-satunya bukti hasil kiriman**. Kehilangan cache hasil tampilan boleh memicu Muat Ulang; kehilangan informasi verifikasi kiriman bukan izin menulis laporan ulang. Cache tidak boleh melewati otorisasi atau menyebabkan sebagian halaman mengambil versi berbeda.
- Deteksi perubahan memperhitungkan laporan, master/referensi/palet yang memengaruhi hasil dan **pergantian hari/rentang aset**. Jangan menganggap sumber tetap sama hanya karena tidak ada Edit laporan, sementara tanggal acuan aset atau referensi yang digunakan sudah berubah.
- Ikat konteks keluaran saat aksi dimulai. Perubahan filter/Muat Ulang sesudahnya tidak mengganti file yang sedang dibuat. Verifikasi sesi/peran Admin/Viewer dan konteks server tetap berlaku; jangan mempercayai angka, label/versi atau penanda bebas dari client. Hak User tetap tanpa Export/Print.

**Verifikasi sepanjang pembacaan #163:** acuan versi sumber/hasil daftar bukan nomor versi satu laporan pada META_LAPORAN. Desain Teknis wajib menjelaskan cara memastikan seluruh data yang dibaca untuk membentuk ringkasan, halaman atau keluaran berasal dari hasil yang konsisten, termasuk perubahan yang terjadi selama pengambilan data. Pemeriksaan sekali sebelum membaca lalu menerima bagian dari sumber yang sudah berubah tidak cukup. Jika pembacaan konsisten tidak dapat dipastikan, jangan terapkan hasil campuran; ikuti penanganan pemuatan/Muat Ulang yang sudah ditetapkan. Format/lokasi acuan versi fisik masih dirinci dalam dokumen pendamping, bukan tambahan kolom bisnis.

Contoh: Admin memuat 100 laporan pukul 14.00, lalu satu laporan dihapus pukul 14.05. Hasil lama dapat digunakan dengan waktu 14.00 bila seluruh isi yang diperlukan masih tersedia dan terverifikasi; bila tidak, halaman/ekspor pengganti dihentikan dan diminta Muat Ulang, yang dapat menghasilkan 99. Jangan memakai hitungan 100 dengan sebagian baris dari sumber 99. Paket tampilan yang hilang boleh memicu Muat Ulang, sedangkan bukti kiriman yang belum pasti tidak boleh memicu penulisan ulang laporan. Masa simpan paket tampilan tidak mengubah batas sesi/Remember Login pada 6.3.

Lokasi/format acuan versi sumber, mekanisme penyimpanan/verifikasi paket, ukuran/masa berlaku dan ambang ekspor dirinci serta diuji pada Desain Teknis. Tidak menetapkan durasi/kuota baru secara sepihak atau menambah sheet operasional BBM. Tampilan/kolom/grafik/urutan keluaran per halaman tetap 7.6/8/9.

#### 13.3.3 Penyiapan Database dan Admin Awal Satu Kali

**Keputusan #161 mempertegas #152/12.8**, bukan menggantikannya dengan jalur reset/pemulihan baru.

1. Pengelola teknis yang berwenang menetapkan sasaran **database baru**, lalu menyiapkan struktur sheet/metadata dan master awal resmi: CRO/Regional, Rincian beserta hubungan ke lima Jenis, serta nilai Kondisi/Satuan/Status yang dikunci. Laporan dimulai kosong; kode/data/kredensial lama hanya referensi, tanpa impor/migrasi.
2. Setelah prasyarat struktur/data awal siap, siapkan **tepat satu Admin awal** memakai rahasia dari pemilik secara aman; simpan hash/salt pada data akses dan ikuti kebijakan password 12.6. Jangan menanam password awal dalam dokumen/kode/log atau melaporkan aplikasi siap saat struktur/data awal/kredensial yang diperlukan belum tersimpan konsisten.
3. Pemeriksaan bahwa Admin belum ada dan keputusan penyiapan diperiksa kembali dalam penguncian berwenang. Retry/kegagalan respons tidak membuat Admin kedua, menimpa data yang sudah berhasil, atau mereset password. Jika Admin sudah ada, tolak inisialisasi baru; redeploy bukan izin kembali ke password awal. Desain pelaksanaan/verifikasi menghindari status siap palsu/penulisan parsial.
4. Admin login normal, kemudian mendaftarkan Kebun beserta password melalui Master Wilayah, satu Viewer pertama melalui Pengaturan, serta aset melalui Master Alat Kebun. Menambah wilayah/akses bukan otomatis membuat aset/laporan.
5. Inisialisasi bukan tombol/endpoint publik tanpa otorisasi, Super Admin atau jalur pemulihan ketika Admin lupa password. Seluruh perlindungan 12.1–12.8 tetap, termasuk tidak mencabut akses pengguna lain karena aksi terhadap Admin.

**Penyiapan terputus #163:** verifikasi hasil/prasyarat sebelum menyatakan aplikasi siap. Bila proses terputus, pengelola teknis berwenang memeriksa keadaan yang benar-benar tersimpan; jangan menyatakan siap dari sebagian struktur/data awal atau menimpa kredensial Admin yang sudah terbentuk untuk mengatasi kegagalan bagian lain. Pemeriksaan/verifikasi teknis ini bukan izin menjalankan inisialisasi baru saat Admin sudah ada, endpoint perbaikan publik atau reset password. Mekanisme pelaksanaan rinci dan bukti uji dicatat dalam dokumen pendamping.

Pelaksanaan dan hasil verifikasi penyiapan dicatat pada Dokumen Desain Teknis/Checklist Pengujian; status pelaksanaan mengacu Bagian 17.

#### 13.3.4 Checklist Pengujian per Tahap

**Keputusan #162.** Setiap tahap/modul diuji sebelum dinyatakan selesai dan menjadi dasar tahap bergantung berikutnya. Jangan menunda seluruh pengujian sampai semua halaman selesai. Pencatatan audit dan pengamanan ikut diuji sejak aksi terkait tersedia; uji volume/pengguna/ukuran ekspor dilanjutkan setelah fungsi dasarnya lulus.

| Skenario minimum | Hasil yang harus dibuktikan |
|---|---|
| Meter 5,00 × Faktor 2,00; Meter 0,00 dengan Faktor/Satuan sah | Liter 10,00 / 0,00 otomatis, tersimpan sebagai angka; kosong tetap ditolak. |
| Input operasional tanggal 25 disimpan tanggal 26 | Laporan/filter/keluaran mengikuti 25; timestamp/kartu Submit/log mengikuti kejadian 26. |
| Klik Simpan berulang atau respons hilang setelah kemungkinan commit | Satu kiriman tidak membuat dua laporan/pasangan/metadata/audit keberhasilan; hasil diperiksa sebelum retry. |
| Dua tab Edit/Hapus atas versi yang sama | Aksi baru dari versi usang ditolak tanpa menimpa/menghapus versi terbaru; konfirmasi ulang mengikuti PRD. |
| Hapus laporan lalu retry kiriman Tambah/Edit/Hapus terdahulu | Laporan/pasangan/metadata aktif tidak hidup kembali; bukti hasil/audit tetap tanpa pemulihan. |
| Subrequest salah pada batch laporan/relasi/versi/hasil/audit | Tidak ada penulisan parsial atau keberhasilan palsu. |
| Aset Hapus berlaku tanggal 10 | Tanggal sebelum 10 tetap dapat ditelusuri/susulan sesuai rentang; tanggal operasional mulai 10 ditolak, stok baru mengecualikan aset. |
| Progres berubah Selesai atau sebaliknya | Record ID tetap; kontribusi laporan Admin/Viewer mengikuti status setelah pemuatan baru, bukan jumlah aset. |
| User/Viewer memanipulasi cakupan atau memanggil tindakan terlarang | Tolak server; metadata/penanda hasil tidak membuka akses nasional User atau hak ubah/pengelolaan Viewer. |
| Sesi habis, Nonaktif atau password berubah saat permintaan berjalan | Terapkan urutan commit, pemeriksaan akses dan cakupan pencabutan yang sudah disepakati; tidak menghapus data sah terdahulu. |
| Pagination/ekspor ketika sumber/palet/hari acuan berubah atau hasil sementara hilang | Tetap satu hasil terverifikasi atau minta Muat Ulang; tidak mencampur versi, memotong hasil atau mengganti kegagalan menjadi 0. |
| Cakupan ekspor lebih dari satu halaman | Seluruh hasil filter yang sah tercakup dalam kolom/urutan format halaman, bukan hanya halaman pertama. |
| Inisialisasi diulang/redeploy sesudah Admin ada | Tidak membuat Admin kedua, menimpa/reset kredensial, membuka endpoint publik atau mengimpor data lama. |

Checklist mencatat identitas skenario, prasyarat/data uji, langkah, hasil harapan, hasil aktual, status lulus/gagal dan bukti tanpa rahasia. Gunakan lingkungan/data uji terpisah dari penggunaan operasional agar uji Hapus/akses/beban tidak mengubah laporan nyata. Catat batas volume/pengguna/waktu respons/ukuran keluaran berdasarkan pengujian, bukan menganggap target 100.000 baris sudah terbukti.

**Pembuktian #163:** Checklist menautkan tiap skenario ke ketentuan PRD dan tahap/fitur yang diuji. Cakupan meliputi penyiapan ulang tanpa reset, isolasi Kebun/RBAC, angka nol/kosong/desimal, tanggal susulan/rentang master, versi/retry setelah Hapus, konsistensi seluruh hasil keluaran, audit tanpa rahasia, serta volume/pengguna/ukuran ekspor. Persetujuan perilaku tidak dicatat sebagai hasil uji lulus; hasil aktual baru diisi setelah pengujian dijalankan.

Skenario rinci yang telah ada pada bagian User/Master/akses/BBM/keluaran tetap berlaku, bukan digantikan tabel ringkas ini. Urutan kerja: finalisasi PRD → Desain Teknis/Checklist → database/login/master → alur User beserta audit → dashboard/rekap/ekspor; lakukan uji terkait pada setiap tahap. Tidak membuat navigasi Pengujian atau mengklaim pengujian aplikasi telah dijalankan oleh revisi dokumen.

---

## 14. Model Data (Ringkasan Entitas)

```
AccessKebun (satu akun dan satu pengguna operasional per Kebun)
  └─ kebun_id (FK → Kebun; tepat 1 Kebun)
  └─ password_hash, password_salt, status_aktif (Status Akses akun; terpisah dari Status Wilayah)
  └─ pendaftaran bersama identitas Kebun; Reset Password sasaran tidak mengaktifkan akun/wilayah (#115/#119–#120)

AccessGlobal (Admin/Viewer)
  └─ role (Admin/Viewer)
  └─ password_hash, password_salt, status_aktif
  └─ akses Admin aktif dilindungi; ganti password dengan password lama, tanpa reset/pemulihan (#96–#97/12)
  └─ revisi kredensial/sesi internal membatasi pencabutan pada akses sasaran; bukan kolom laporan/penghubung

Session (metadata internal autentikasi; rancangan fisik saat implementasi)
  └─ pengenal sesi terlindungi, referensi akses/Role dan Kode Kebun untuk User Kebun
  └─ mode, waktu login, aktivitas terakhir sah, batas absolut/tidak aktif, pencabutan/revisi kredensial
  └─ sesi biasa 8 jam/30 menit; Remember Login 7 hari/24 jam, mana lebih dahulu (#138–#139/6.3)
  └─ tidak menghidupkan sesi habis/dicabut atau menyimpan password/isian form

LoginLimit (metadata internal per akses sasaran; bukan status akun atau data laporan)
  └─ penghitung kegagalan berturut-turut, waktu akhir jeda menurut server
  └─ 5 kegagalan → jeda 5 menit; konsisten lintas tab/perangkat, bukan cache saja (#141/12.7)
  └─ tanpa password percobaan; tidak mencabut sesi sah/membatasi akses lain

Regional
  └─ kode_regional, nama_regional   (mis. "Regional Kalbar") — pengelompokan/filter dan penyaring pilihan Kebun pada login User Kebun
  └─ cro_id (FK → CRO)
  └─ status_wilayah; nonaktif induk memblokir akses efektif tanpa menimpa status Kebun/akun anak (#119)
  └─ kode/hubungan induk terpakai dilindungi; nonaktif tidak menghilangkan histori filter (#95/10.3)

CRO
  └─ kode_cro unik (sepuluh data awal dan penambahan resmi #116/10.1) — struktur/filter, tidak dipakai pada login
  └─ Tambah saja; tanpa Edit/Hapus/Nonaktifkan CRO, urutan numerik tidak berhenti di 10

Kebun
  └─ kode_kebun unik lintas Regional/CRO, nama_kebun, regional_id (FK → Regional), status_wilayah
  └─ kode sebagai primary key logis; keunikan/relasi ditegakkan server, bukan constraint otomatis spreadsheet (#117)
  └─ akses login aktif berbeda dari keterlacakan laporan historis; kode/induk terpakai tidak ditimpa (#95)

DataMonitoringAlatBerat   (Modul 1 — 7.3, 29 kolom)
  └─ record_id (UUID unik per entri; acuan Edit/Hapus/audit)
  └─ tanggal (tanggal operasional harian, boleh tanggal terlewat)
  └─ kebun_id (FK → Kebun)             ← sumber akses/isolasi data User Kebun
  └─ regional_id (turunan dari Kebun, disimpan flat)   ← murni untuk filter Admin/Viewer
  └─ cro_id (turunan dari Regional, disimpan flat)     ← murni untuk filter CRO Admin/Viewer, lihat 10.1
  └─ rincian (pilihan user dari Master Rincian Alat), jenis_alat (turunan otomatis)
  └─ type_unit (label dari pilihan Master Alat Kebun saat disimpan), tahun_perolehan (opsional, diisi user)
  └─ referensi aset melalui RelasiLaporanAset memakai record_id; ID master bukan kolom laporan ke-30
  └─ no_mesin, no_rangka (opsional; bukan kunci unik)
  └─ sio_sim, uraian_pekerjaan (teks bebas isian user; opsional)
  └─ uraian_kegiatan_unit (teks bebas; opsional pada Input/Edit Progres/Selesai, termasuk alat rusak)
  └─ nilai_meter, faktor_konsumsi_bbm, satuan (isian user)
  └─ liter (estimasi otomatis = nilai_meter × faktor_konsumsi_bbm)
  └─ periode (YYYY-MM) adalah nilai turunan dari TANGGAL saat penyaringan/perhitungan, bukan kolom fisik tambahan pada DATA_MONITORING_ALAT_BERAT; skema tetap 29 kolom (#157)
  └─ status_penginput (Selesai/Progres)
  └─ aktor_input, timestamp_input, timestamp_update

MasterRincianAlat
  └─ nama_rincian (unik, wajib, maksimal 100 karakter saat Admin menambah; #156), jenis_alat (salah satu lima Jenis tetap), warna_visual_hex (unik antar-Rincian)
  └─ 23 Rincian data awal, tambahan Admin diperbolehkan; bukan data aset atau laporan
  └─ urutan_dalam_jenis ditentukan sistem saat Tambah; urutan relatif lama tetap (#129/10.5.4)
  └─ versi internal, aktor/waktu; hanya Tambah Rincian dan Ubah Warna, tanpa Edit nama/Jenis/Hapus/Nonaktifkan

MasterAlatKebun (sheet MASTER_ALAT_KEBUN; satu baris = satu aset terdaftar)
  └─ id_master_alat (internal, tetap), kode_kebun, rincian, type_unit (wajib, maksimal 100 karakter pada Tambah/koreksi Admin; #156), berlaku_mulai
  └─ Type pembeda dalam kode_kebun + rincian; Type sama lintas Kebun/Rincian diperbolehkan
  └─ jenis_alat / Regional / CRO mengikuti relasi master resmi; aktor dan waktu pencatatan
  └─ sumber dropdown User dan aset posisi hari ini; bukan laporan harian
  └─ tanggal_penghapusan (opsional sampai Admin menetapkan Hapus; batas akhir eksklusif)
  └─ versi internal, aktor/waktu penetapan/perubahan/pembatalan jadwal; data acuan historis tetap (#86/#93)
  └─ Ubah/Batalkan Jadwal hanya sebelum H berlaku; ID aset/laporan/relasi tidak diganti (10.2.8)
  └─ koreksi Type/Berlaku Mulai terbatas, ID tetap, tanpa cascade laporan; rentang laporan dijaga (#94/10.2.9)

RelasiLaporanAset (sheet RELASI_LAPORAN_ASET; tepat 2 kolom, #89/7.3.1)
  └─ RECORD_ID (unik, wajib; FK → DATA_MONITORING_ALAT_BERAT.RECORD ID)
  └─ ID_MASTER_ALAT (wajib; FK → MASTER_ALAT_KEBUN.ID_MASTER_ALAT)
  └─ satu pasangan per laporan baru; banyak laporan per aset; semua sheet dalam file spreadsheet yang sama
  └─ Input/Edit/Hapus laporan memutasi laporan/pasangan bersama; Hapus master bertanggal berlaku menjaga histori
  └─ internal, bukan field/menu/ekspor User, bukan duplikasi 29 kolom laporan

MetadataLaporan (sheet META_LAPORAN; teknis, #159/13.3.1)
  └─ record_id unik mengacu laporan aktif tersimpan; nomor versi internal berubah pada setiap Edit berhasil
  └─ terpisah dari laporan 29 kolom/penghubung dua kolom; metadata aktif ikut hilang saat Hapus Permanen
  └─ bukan form/CRUD manual, salinan laporan, Kode Unit atau pemulihan

HasilKiriman (sheet HASIL_KIRIMAN; teknis, #159/13.3.1)
  └─ penanda kiriman, jenis aksi, akses/aktor/cakupan dan sasaran/record_id bila relevan
  └─ identitas isi kiriman laporan, hasil/status/waktu yang dapat dipastikan; tanpa payload rahasia/salinan laporan untuk restore
  └─ bukti keberhasilan disimpan bersama laporan/relasi/versi/audit; tidak hanya cache/browser
  └─ dipertahankan untuk verifikasi retry meskipun laporan dihapus, tanpa menghidupkan laporan kembali

MasterDropdown (referensi internal, tanpa tab Dropdown Sistem)
  └─ Kondisi [4 nilai terkunci], Satuan [KM / HM / JAM], Status Operasional [OPERASI / TIDAK OPERASI / STANDBY]
  └─ dropdown form/validasi tetap; penghilangan tab tidak menghapus data atau membuka kelola nilai sistem

MasterUnit / MasterKalibrasiUnit berbasis Kode Unit
  └─ tidak dipakai dalam alur revisi 17 Oktober 2026 (keputusan #33–#37)

⛔ DataBBM — DIHAPUS pada v2.7 (keputusan #31).
   Modul BBM adalah agregasi estimasi SUM(LITER) dari DataMonitoringAlatBerat.
   Tidak ada entitas, sheet, maupun form input BBM tersendiri.

ActivityLog
  └─ identitas kejadian internal, tanggal/jam kejadian server (Asia/Jakarta), aktor/role terverifikasi
  └─ kode_kebun sebagai konteks sasaran bila relevan, aksi, modul, record_id / sasaran master bila relevan
  └─ hasil yang dapat dipastikan, detail/ringkasan sebelum-sesudah tanpa password/hash/salt/token
  └─ login gagal tidak dianggap identitas terautentikasi; kredensial global bukan identitas individu
  └─ baca-saja khusus Admin, filter/pagination/Detail; bukan laporan aktif, pembatalan entri atau pemulihan
```

---

## 15. Aturan Bisnis Kunci (Rangkuman)

**Konsolidasi #164:** bagian ini hanya merangkum aturan inti beserta rujukan. Detail pada Bagian 5–14 tetap menjadi acuan field, filter, urutan dan perilaku; Bagian 3 memetakan topik. Nomor butir rangkuman bukan nomor keputusan. Seluruh jejak keputusan tetap pada Lampiran B.

1. **Peran dan cakupan:** hanya Admin, User Kebun dan Viewer. User mengelola laporan Kebun sesinya; Admin/Viewer membaca nasional dan memperoleh keluaran yang diizinkan. Hak Admin mengelola sistem bukan hak membuat, mengedit, menghapus atau mengubah status laporan User. Acuan: 5.
2. **Navigasi dan pencarian:** User memakai Input Harian → Monitoring → Rekap Kebun, ditambah aksi Logout. Navigasi Admin/Viewer sesuai haknya; tanpa kelompok Laporan & Analisis atau Master Akses terpisah. Seluruh halaman dalam lingkup saat ini tanpa Search. Acuan: 6, 7.6.2, 9.
3. **Laporan harian dan tanggal:** setiap input baru mendapat Record ID baru, termasuk atribut identik dan input susulan. Seluruh aset wajib dilaporkan setiap hari, dengan kelengkapan diperiksa manual. Tanggal operasional tidak boleh masa depan; timestamp tetap waktu simpan sebenarnya. Acuan: 7.2, 7.4, 7.10.
4. **Identitas dan skema:** laporan tepat 29 kolom, penghubung tepat dua kolom dalam file yang sama. Record ID membedakan laporan, ID master membedakan pendaftaran aset. Periode diturunkan dari TANGGAL. Kode Unit, FISIK, Meter Awal/Akhir dan RFU tidak digunakan. Acuan: 7.3–7.3.1, 14.
5. **Form dan referensi:** Rincian/Type dipilih dari master sesuai Kebun/tanggal; Jenis otomatis. Tahun, nomor mesin/rangka, kedua operator, SIO/SIM dan Uraian Pekerjaan/Kegiatan opsional. Keterangan Rusak wajib jika Kondisi bukan Baik. Batas Tahun/teks mengikuti validasi rinci. Acuan: 7.3–7.5.1.
6. **Angka dan BBM:** Meter/Faktor/Satuan wajib untuk kedua status; koma dua desimal, nol sah dan berbeda dari kosong. Liter = Meter × Faktor, dihitung server dan dibulatkan saat disimpan; operand/produk wajib sah. Faktor tidak dijumlahkan, meter KM/HM/JAM tidak digabung. Acuan: 7.4.1, 7.4.8, 7.5.1, 8.2.
7. **Status:** empat Kondisi, tiga Status Operasional dan Progres/Selesai independen. Agregat laporan serta Rekap Admin/Viewer hanya Selesai; Data Monitoring dapat menampilkan keduanya. Setiap simpan target Selesai wajib konfirmasi; Progres tidak. Acuan: 7.4, 7.4.3, 7.7.
8. **Simpan dan Edit:** entri baru melalui Input Harian; Edit lengkap di Monitoring memperbarui Record ID yang sama. Retry memakai penanda aksi yang sama; perubahan baru memeriksa versi. Input sukses mempertahankan Kebun/tanggal dan mengosongkan isian alat; gagal mempertahankan form hanya selama form/sesi aktif, tanpa autosave lintas halaman. Acuan: 7.4.2–7.4.7, 7.9.
9. **Hapus laporan:** User dapat Hapus Permanen kedua status dari Monitoring setelah konfirmasi versi terbaru. Laporan/pasangan/metadata aktif dihapus bersama; master tetap. Bukti kiriman/audit dipertahankan tanpa pemulihan atau menghidupkan laporan kembali. Acuan: 7.3.1, 7.9, 13.3.1.
10. **Pendaftaran aset:** satu baris Master Alat Kebun adalah satu aset, tanpa input Jumlah. Type menjadi pembeda dalam Kebun + Rincian; sama lintas Kebun/Rincian sah. Tambah aset tidak membuat laporan; laporan berulang tidak menambah aset. Acuan: 10.2.1–10.2.4.
11. **Siklus aset:** berlaku pada S ≤ tanggal operasional < H, atau tanpa batas akhir jika H kosong. H wajib mendatang dan setelah S. Koreksi Type/S serta Ubah/Batalkan Jadwal terbatas dengan versi/validasi histori; setelah H tidak ada pemulihan. Perpindahan memakai Hapus asal + Tambah penerima manual. Acuan: 10.2.5–10.2.10.
12. **Aset berbeda dari laporan:** stok aset selalu posisi hari ini menurut wilayah/klasifikasi, bukan periode laporan atau status akses. Kondisi menghitung laporan Selesai dan BBM menjumlahkan Liter periode. Tidak menyimpulkan kondisi terakhir, kesiapan atau kelengkapan otomatis dari kesamaan hitungan. Acuan: 7.6, 7.6.3, 7.6.7, 10.2.4.
13. **Halaman monitoring:** Executive ringkas; Dashboard Alat memisahkan aset dari matriks/grafik Kondisi laporan. Data Admin/Viewer 11 kolom termasuk Detail, unduhan 10 kolom informasi; Rekap 23 kolom Selesai. Monitoring User lima kolom; Rekap User 12 kolom kedua status dengan dua kartu submit, tanpa ekspor. Acuan: 7.6–7.6.8, 7.9–7.10.
14. **Monitoring BBM:** hanya agregasi Liter Selesai, bukan input aktual/Budget/Realisasi atau sheet BBM baru. Rekap enam kolom mengelompokkan tanggal operasional + Kode Kebun + Rincian + Type tersimpan; nama kelompok mengikuti 8.5.1. Kontribusi menghitung laporan positif, kelompok nol tetap sah. Tanpa metrik faktor rata-rata/rasio agregat. Acuan: 8.
15. **Wilayah dan histori:** kode/induk terpakai tetap; koreksi nama tidak menulis ulang label laporan lama. CRO hanya Tambah; Aktif/Nonaktif berlaku pada Regional/Kebun/akses, bukan inventaris. Histori tetap dapat difilter. Kebun/password didaftarkan terpadu; akses efektif diverifikasi server. Acuan: 10.1, 10.3–10.4.
16. **Klasifikasi dan warna:** 23 Rincian merupakan data awal, lima Jenis tetap. Admin hanya Tambah Rincian/Ubah Warna; tambahan di akhir Jenisnya dan seluruh pemakai membaca master dinamis. Warna kategori mengikuti master, terpisah dari token antarmuka serta warna semantik Kondisi/Status. Acuan: 7.5, 10.5, 13.1.
17. **Filter dan keluaran:** default/filter/urut mengikuti halaman dan diingat selama sesi menurut 6.4. Hanya respons terbaru diterapkan; gagal bukan nol. Pagination dan Excel/PDF/Print Admin/Viewer mencakup seluruh hasil filter terverifikasi, bukan halaman terlihat; jika tidak dapat dipastikan, minta Muat Ulang dengan filter tetap. Acuan: 6.4, 7.6.7, 8.9–8.10, 9, 13.3.2.
18. **Akses dan password:** batas sesi biasa/Remember Login diperiksa server. Logout biasa per sesi; ganti/reset password mencabut seluruh sesi lama sasaran saja. Password 8–64 dan jeda login mengikuti kebijakan rinci. Admin tanpa pemulihan; satu Viewer pertama/reset di Pengaturan, reset Kebun di Master Wilayah. Acuan: 6.2–6.3, 10.4.7, 12.
19. **Audit:** otomatis dari hasil server, tanpa rahasia atau keberhasilan ganda saat retry. Log baca-saja khusus Admin, disimpan tanpa Hapus/arsip/ekspor/Print pada versi ini. Aktor global bukan identitas individu; login gagal bukan bukti identitas. Acuan: 11.
20. **Penyiapan awal:** database baru/master resmi dan tepat satu Admin disiapkan berwenang. Kode/data lama hanya referensi, tanpa impor/migrasi. Penyiapan terputus diverifikasi; inisialisasi/redeploy tidak menimpa/reset Admin atau menjadi jalur publik/Super Admin. Acuan: 12.8, 13.3.3.
21. **Konsistensi teknis:** metadata versi/hasil kiriman terpisah dari kolom bisnis. Mutasi laporan/relasi/versi/bukti keberhasilan/audit menjadi satu batch dengan penguncian/validasi bersama. Verifikasi mencakup seluruh pembacaan dan perubahan referensi/palet/hari acuan; cache bukan satu-satunya bukti kiriman. Acuan: 7.3.1, 13.3.1–13.3.2.
22. **Pembuktian dan batas:** uji fungsi, kegagalan, RBAC, histori, audit dan keluaran setiap tahap dengan data uji terpisah. Kapasitas/ukuran ekspor adalah target yang harus dibuktikan; batas fitur yang diterima tetap berlaku. PRD menetapkan perilaku, Desain Teknis cara memenuhi, Checklist bukti uji; status pelaksanaan pada Bagian 17. Acuan: 2.1, 10.2.5, 13.3.

---

## 16. Usulan Fase Pengembangan

| Fase | Cakupan | Prasyarat |
|---|---|---|
| **Fase 1** | Login/RBAC/proteksi akses Admin, sesi biasa/Remember Login/password/pembatasan login (#138–#142), Logout per sesi dan pencatatan audit inti sejak aksi tersedia; Master Wilayah tiga tab, Tambah CRO, kode/status/Reset Password Kebun dan pendaftaran Kebun/password terpadu tanpa Master Akses (#114–#120); database baru dan satu Admin awal (#152/12.8), Pengaturan satu Viewer pertama/reset password (#133/#153); Master Rincian Alat dengan Tambah/Ubah Warna dan urutan dinamis (#126–#130); histori wilayah terpakai, MASTER_ALAT_KEBUN, laporan 29 kolom/penghubung dua kolom serta struktur META_LAPORAN/HASIL_KIRIMAN (#159); Hapus mendatang, koreksi/jadwal terbatas, perpindahan manual | PRD final dan Desain Teknis/Checklist Pengujian disiapkan menurut #159–#162; penyiapan terlindungi mengikuti 13.3.3, uji terkait tiap tahap harus lulus; log tanpa penghapusan/arsip/ekspor sudah ditetapkan #154. Tanpa Super Admin/banyak akun global; inisialisasi tidak menjadi reset Admin. Parameter akses/keadaan awal/filter per halaman kini tetap (#143–#144); uji batas waktu server, aktivitas/per sesi, kedaluwarsa, pencabutan, aturan password dan jeda lintas tab/perangkat. Batas pendataan #107–#108; database baru tanpa migrasi data/kredensial lama; uji guard inisialisasi berulang; verifikasi reset sasaran, audit, keunikan dan konsistensi wilayah/akses/kredensial |
| **Fase 2** | META_LAPORAN/HASIL_KIRIMAN dan commit audit bersama (#159), hasil terverifikasi (#160), Monitoring User lima kolom, validasi Tahun/teks/produk Liter (#147–#151), Dropdown Type, CRUD User dengan mutasi atomik/lock/retry/versi termasuk Hapus Permanen, meter × faktor, Executive aset saat ini/BBM/Kondisi periode, Dashboard matriks/grafik bertumpuk, Data/Detail/keluaran 10 kolom, Rekap lengkap 23 kolom Selesai, pagination/keluaran konsisten, penanda jadwal dan rentang aset tidak kosong; uji Rincian lebih dari 23, perubahan palet, pemisahan warna semantik serta nama historis Rekap User #136 | Fase 1 |
| **Fase 3** | Halaman Modul 5 — Log Aktivitas dengan filter/Detail/Muat Ulang/pagination (#131–#132); pencatatan otomatis sudah menyertai aksi Fase 1–2, bukan baru diaktifkan setelah halaman log dibuat. Modul Laporan & Analisis terpisah ditiadakan; keluaran tetap bagian halaman sumber | Fase 2; skenario audit tanpa rahasia, retry dan konsistensi hasil diverifikasi |
| **Fase 4** | Modul 2 — Dashboard & Rekap Estimasi Kebutuhan BBM (agregasi `SUM(LITER)`, Bagian 8), termasuk pemilihan nama kelompok #137 dan konsistensi layar/keluaran | Fase 2 *(tidak lagi menunggu input apa pun)* |
| **Fase 5** | Penyempurnaan (Executive Dashboard polish, Pengaturan, optimasi performa, uji beban 100.000 baris); tanpa Analisis Nasional menurut #113 | Fase 2–4 |

> **Catatan v2.7:** Fase 4 kini jauh lebih ringan karena BBM hanya berupa agregasi dari data Modul 1. Fase ini dapat digabung ke akhir Fase 2 bila tim memilih demikian.
 
> **Pengujian per tahap #162:** setiap fase menjalankan skenario terkait sebelum dinyatakan selesai/menjadi dasar fase bergantung berikutnya. Uji beban besar pada Fase 5 bukan berarti uji fungsi, keamanan, retry, audit dan keluaran baru dimulai di akhir. Rincian 13.3.4.

---

## 17. Status Akhir Dokumen

**Acuan terbaru: PRD v2.8 final, pembaruan 27 Oktober 2026, keputusan sampai #167.** #164 menetapkan konsolidasi tujuh temuan: token antarmuka/semantik terpisah dari warna Rincian master; tidak ada Nonaktif CRO; rujukan Admin/Search diseragamkan; metrik faktor rata-rata/rasio agregat tidak digunakan; cakupan BBM dibersihkan; pengulangan dipadatkan. #165 mengganti sisa redaksi pembahasan lama pada Executive/BBM/Admin/Master dengan rujukan detail dan batas versi yang tegas. #166 menetapkan hasil tersebut sebagai PRD v2.8 final. Bagian 15 tetap 22 aturan inti; landasan teknis #159–#163 dan ketentuan detail yang tidak diubah tetap berlaku. #167 menetapkan logo perusahaan pada 13.1.2; ketentuan bisnis sebelumnya tetap.

**Batas hak dan konsistensi tetap:** Admin tidak membuat/mengedit/menghapus laporan User; pengelolaan Master terpisah. Viewer tidak mengelola sistem. Admin/Viewer boleh Excel (.xlsx)/PDF/Print seluruh hasil terverifikasi pada halaman masing-masing, bukan Import/sinkronisasi balik atau Google Sheets. Muat Ulang, respons terbaru, gagal bukan 0, dan pagination satu versi tetap; versi tidak tersedia meminta Muat Ulang ke halaman pertama dengan filter tetap. Executive default laporan hari ini, Monitoring bulan berjalan/Tanggal kosong; tanpa Search. Ringkasan Nasional tetap dihapus; Export Laporan dan Analisis Nasional bukan lagi halaman/menu atau pembahasan tertunda (#113).

**Status dokumen:** **PRD v2.8 final, disetujui pemilik**, dengan **167 poin keputusan** dan seluruh jejak sebelumnya dipertahankan di Lampiran B. Dokumen ini menjadi landasan pembuatan prototipe, UI dan implementasi bertahap. Tiga role, formula Liter, skema laporan 29 kolom/penghubung dua kolom, kolom tiap halaman, hak laporan/keluaran, sesi dan batas proyek tidak berubah oleh finalisasi. Batas fitur yang dinyatakan tidak disediakan bukan keputusan wajib yang harus dibuka kembali sebelum implementasi; rincian teknis dan pembuktiannya tetap 13.3. Perubahan kebutuhan setelah penetapan ini dicatat sebagai revisi baru, bukan ditambahkan diam-diam saat membuat kode.

**Pelaksanaan aktual:** PRD v2.8 final dan kerangka folder **Fix Version 2.8** disiapkan terpisah dari versi lama, berisi dokumen ini, README, folder **ui** dan **uji-coba**. Belum membuat halaman UI/kode aplikasi, Dokumen Desain Teknis/Checklist pendamping, akun, database atau sheet aktual; tidak menyalin atau mengubah kode referensi, kredensial/data aktual maupun melakukan migrasi. Pengujian aplikasi belum dijalankan dan finalisasi PRD bukan bukti aplikasi aman/bebas cacat. PRD v2.7 dan berkas lama dipertahankan sebagai arsip/referensi.

**Tahap berikutnya:** gunakan folder baru untuk percobaan terisolasi dan pengembangan UI berdasarkan PRD ini. Susun detail fisik/verifikasi/batas sementara pada Desain Teknis dan skenario/bukti pada Checklist sebelum implementasi fungsional terkait; prototipe memakai data dummy yang jelas dibedakan dari laporan nyata. Bangun bertahap menurut Bagian 16 dengan database baru ketika implementasi backend dimulai. Kode/data lama hanya referensi, tanpa impor/migrasi. Uji tiap tahap mengikuti 13.3.4; kapasitas, keamanan dan keterbacaan keluaran dibuktikan melalui hasil aktual, bukan dianggap lulus karena UI prototipe sudah tampil.

---

## Lampiran A — Peta Koreksi Mockup UI (baru v2.7)

Paket mockup **"Apex Fleet Engine"** (`stitch_fleet_heavy_machinery_dashboard`) dipakai sebagai referensi **tata letak, hierarki visual, dan struktur komponen**. Elemen berikut **bertentangan dengan PRD dan tidak boleh diimplementasikan**.

| # | Berkas mockup | Elemen bermasalah | Tindakan wajib |
|---|---|---|---|
| A1 | `input_monitoring_alat_berat_.../code.html` | Field **"Meter Awal"** dan **"Meter Akhir"** beserta label total selisih (mis. "Total: +144.6 HM") | Ganti dengan **satu field `NILAI METER`**. Hapus perhitungan selisih. |
| A2 | `input_monitoring_alat_berat_.../code.html` | Pilihan kondisi **"Standby"** dan **"Breakdown"** (6 tombol) | Sisakan **4 pilihan KONDISI**: Baik, Rusak Ringan, Rusak Sedang, Rusak Berat. Field Status Operasional `OPERASI/TIDAK OPERASI` menyediakan **OPERASI / TIDAK OPERASI / STANDBY**. |
| A3 | `executive_dashboard_.../code.html` | Kartu KPI **"KONDISI FISIK PRIMA (RFU)"**, badge **"89.2% RFU Siap Operasi"**, kolom tabel **"KESIAPAN (RFU)"**, label **"Kondisi Prima"** | **Hapus seluruhnya.** Executive Dashboard mengikuti angka empat Kondisi pada 7.6, dihitung dari laporan Selesai, bukan jumlah aset unik. Kolom KESIAPAN dihapus. |
| A4 | Seluruh berkas | Font **Plus Jakarta Sans** (link Google Fonts + `fontFamily` di konfigurasi Tailwind) | Ganti ke **Poppins** (Bagian 13.1). |
| A5 | `apex_fleet_engine/DESIGN.md` + konfigurasi Tailwind di tiap berkas | Token Material tone: `primary: #00450d`, `background/surface: #f9f9ff`, `surface-container-*`, `on-*`, `*-fixed`, dsb. | **Jangan diimpor.** Antarmuka/semantik memakai token resmi 13.1.1; warna kategori Rincian dibaca dari Master sesuai 10.5.3, bukan dibatasi token antarmuka (#164). |
| A6 | `monitoring_bbm_status_unit_edit_lengkap_form_lapangan/code.html` | Layar ini adalah **form input/validasi BBM per unit** | BBM bukan modul input (keputusan #31). Tata letak kartu unitnya **boleh dipakai ulang** untuk halaman *Data Monitoring Alat Berat* versi mobile, tetapi **bukan** sebagai modul BBM. Dashboard BBM mengikuti total/kontribusi/grafik yang ditetapkan pada 8.3/8.6/8.10. |
| A7 | `monitoring_bbm_...`, `rekap_kebun_...` | Badge **"PRD v2.5"** / **"PRD v2.5 Operasional"** | Perbarui ke **v2.7** atau hapus badge versi dari UI produksi. |
| A8 | Seluruh berkas | `<img src="https://lh3.googleusercontent.com/aida-public/...">` (placeholder Stitch) | Gunakan logo_agrinas_palma_nusantara.jpeg yang ditetapkan pemilik pada 13.1.2/#167, dari aset proyek yang dikemas sesuai platform. |
| A9 | `login_portal_.../code.html` | Label **"Server Online (Cloud Gas Bridge)"** | Istilah tidak dikenal di PRD. Hapus, atau ganti dengan indikator status koneksi yang netral. |
| A10 | `executive_dashboard_.../code.html` | Istilah **"Solar B35"** pada kartu BBM | Gunakan istilah netral **BBM**, satuan **Liter**, dan penjelas estimasi sesuai 8.1. Tidak menambah nilai/kelola jenis BBM pada referensi dropdown sistem yang dibatasi 10.5.5. |
| A11 | Form input dan edit monitoring | Kode Unit/generator lama atau Type Unit teks bebas | Hapus Kode Unit; pilih Rincian lalu Type dari Master Alat Kebun sesuai sesi/tanggal operasional. Tahun/No. Mesin/Rangka tetap opsional, bukan otomatis dari master. Jenis/LITER otomatis. Edit tetap Record ID yang sama; relasi master bukan teks Type global. |
| A12 | Form monitoring dan menu Master Data | Kalibrasi/badge Normal/Boros yang bergantung pada Kode Unit serta menu Master Unit & Kalibrasi | Terapkan satuan meter dan faktor konsumsi yang diisi user; hitung `LITER = NILAI METER × FAKTOR KONSUMSI BBM`. Ketergantungan pada Master Unit/Kalibrasi dan evaluasi normal/peringatan per Kode Unit dibatalkan sesuai keputusan #35 dan #37. Menu master mengikuti Bagian 6 dan 10. |
| A13 | Form monitoring, tabel, dan rekap | Field **FISIK**, liter yang diinput manual, serta rasio pembagian otomatis | Hapus FISIK. Ganti rasio dengan input Faktor Konsumsi dan jadikan LITER hasil perkalian otomatis. Label hasil **Estimasi Kebutuhan BBM** bersatuan Liter. Teks **KM/HM/JAM** di bawah Nilai Meter dan **LTR/KM atau Ltr/HM** di bawah Faktor Konsumsi. Label total/grafik/laporan mengikuti istilah estimasi. |
| A14 | Form input dan edit monitoring | Dropdown **SIO/SIM** dan **Uraian Pekerjaan** | Ganti keduanya dengan input teks bebas opsional. Tanpa pilihan wajib atau nilai default terpilih; kosong tetap diterima, termasuk pada status Selesai. |
| A15 | Data Monitoring User Kebun (referensi screenshot 18 Oktober 2026) | Search **Cari Kode Unit / Operator / Rincian**, filter **Jenis Alat**, dan filter **Kondisi** | Hapus ketiga kontrol tersebut. Tampilkan hanya **Status Penginput, Tanggal, dan Bulan** sesuai urutan dan aturan Bagian 7.9. Informasi Jenis Alat, Rincian, dan Kondisi tetap tersedia dalam data. |
| A16 | Data Monitoring User Kebun | Tombol **Input Data Baru** dan form Edit yang hanya memuat sebagian isian | Hapus tombol Input Data Baru dari halaman ini. Edit membuka form lengkap setara Input Monitoring di halaman Data Monitoring, memperbarui Record ID yang sama tanpa menambah baris. Tambah entri hanya melalui Input Monitoring; urutan daftar mengikuti TIMESTAMP INPUT terbaru. |
| A17 | Rekap Monitoring/Rekap Kebun User (referensi dua screenshot 18 Oktober 2026) | Rekap lama dengan kartu kondisi/aksi tambahan, kolom Kode Unit/Rasio lama, dan urutan yang belum ditetapkan | Sisakan dua kartu submit, tambahkan hanya filter Tanggal/Bulan/Tahun, lalu tabel baca-saja sesuai 7.10. Hapus Kode Unit; gunakan Faktor Konsumsi dan estimasi LITER. Urutkan seluruh tanggal menaik, kemudian kelompok Jenis/urutan Rincian master untuk setiap tanggal, termasuk tambahan menurut #129/10.5.4; 23 Rincian bukan batas maksimum. |
| A18 | Monitoring dan Rekap User | Daftar Monitoring dipenuhi kolom lengkap/Operator, atau Type dianggap kunci unik laporan | Monitoring tepat lima kolom Tanggal/Rincian/Type/Status Penginput/Aksi; form Edit tetap lengkap dan Operator tetap pada Rekap sesuai spesifikasinya. Badge kedua status tetap; Record ID membedakan laporan (#147/7.9–7.10). |
| A19 | Data Monitoring User Kebun | Tidak tersedia aksi Hapus karena aturan RBAC lama, atau adanya gagasan Batalkan/Pulihkan | Tampilkan **Hapus Permanen** untuk catatan Kebun sesi, termasuk Progres/Selesai, dengan konfirmasi dan alur 7.9. Tidak ada Batalkan Entri, daftar entri dibatalkan, atau pemulihan pada magang. Rekap tetap baca-saja. |
| A20 | Form Input/Edit dan akses Admin | Type Unit/Status Operasional boleh kosong, tahun/kedua operator diwajibkan, atau Admin dapat mengedit input User Kebun | Wajibkan Type Unit dan Status Operasional; Tahun Perolehan serta kedua operator opsional secara independen. Tolak tanggal masa depan. Admin tidak boleh memperbarui laporan buatan User Kebun sesuai 5.2. |
| A21 | Siklus form Input/Edit | Form dipulihkan setelah pindah menu/sesi habis atau ada dialog tambahan perubahan belum disimpan | Pertahankan isian saat validasi/simpan gagal hanya selama form/sesi aktif. Buang isian belum tersimpan ketika meninggalkan form atau sesi berakhir sesuai 7.4.2; jangan menghapus laporan server. Konfirmasi Selesai/Hapus/Logout tetap berlaku. |
| A22 | Penyimpanan Input/Edit | Retry membuat baris baru, mengulang Edit lama, atau kesamaan atribut dipakai untuk menolak alat kedua | Terapkan penanda satu aksi pengiriman dan verifikasi hasil sesuai 7.4.4. Retry kiriman yang sama tidak menggandakan perubahan; laporan baru dengan isi identik tetap sah. Tidak ada field Kode Unit atau fitur pemulihan form tambahan. |
| A23 | Edit di Data Monitoring | Form lama dari tab kedua menimpa laporan yang telah diubah | Verifikasi versi catatan pada simpan server-side sesuai 7.4.5. Tolak versi lama tanpa menimpa data terbaru; beri pesan dan pertahankan isian selama form/sesi aktif. Bukan larangan membuka dua tab. |
| A24 | Setelah Input berhasil dan akses Pengaturan | User dialihkan ke Monitoring, isian alat sebelumnya terbawa, atau ada tautan profil pribadi | Setelah Input berhasil tetap di halaman Input, pertahankan Kebun/tanggal pilihan, kosongkan isian alat sesuai 7.4.6. User Kebun/Viewer tidak memiliki profil pribadi atau akses Pengaturan; jangan menambahkan fitur profil. |
| A25 | Menu dan aksi laporan Admin | Admin memiliki Input Monitoring, Edit/Hapus laporan User, atau tombol Import untuk menulis data monitoring | Input Monitoring hanya untuk User Kebun. Laporan pada sisi Admin baca-saja tanpa Input/Edit/Hapus; sediakan Export/Unduh dan Print sesuai halaman tanpa mengubah sumber, bukan Import. Hak Master/Akses/Pengaturan tetap mengikuti RBAC. |
| A26 | Executive Dashboard | Search/detail/status, jumlah laporan disebut aset, atau semua angka dipaksa mengikuti periode yang sama | Terapkan 7.6/#82: aset master per lima Jenis posisi hari ini; BBM dan empat Kondisi dari laporan Selesai periode terpilih. Dua diagram batang horizontal dengan satuan/tanggal acuan masing-masing. Tanpa Search/detail/Google Sheets; Excel/PDF/Print sesuai hasil layar terverifikasi. |
| A27 | Pemuatan dan keluaran Executive / akses Viewer | Tidak ada Muat Ulang; respons lama menimpa filter baru; gagal menjadi 0; hasil ekspor berbeda dari tampilan; Viewer dilarang Export/Print | Ikuti 7.6.E/G/H: Muat Ulang mempertahankan filter dan menampilkan waktu pengambilan data; hanya respons terbaru diterapkan; angka/grafik diperbarui bersama. Saat memuat/gagal keluaran tidak tersedia. Admin dan Viewer boleh Excel (.xlsx)/PDF/Print dari hasil/filter/waktu tampilan terpilih tanpa mengubah sumber. |
| A28 | Menu Dashboard Utama | Ringkasan Nasional tampil sebagai halaman/menu terpisah | Hapus menu/halaman Ringkasan Nasional sesuai #71; Dashboard Utama menggunakan Executive Dashboard. Jangan menghapus data nasional. Analisis Nasional yang sebelumnya dipertahankan kini juga dihapus menurut #113; Monitoring tetap mengikuti keputusan yang berlaku pada 7.6.3–7.6.8. |
| A29 | Monitoring Alat Admin/Viewer | Aset disamakan dengan laporan Kondisi, Rekap masih agregat, ada aksi ubah/Search atau ekspor halaman saja | Dashboard menambah aset per Rincian posisi hari ini di atas matriks/grafik laporan Selesai. Data/Detail kedua status baca-saja. Rekap 23 kolom individual Selesai termasuk Keterangan Rusak, Tanggal Input = tanggal operasional, tanpa mengubah Rekap User. Filter/default dan konsistensi seluruh hasil tetap 7.6.3–7.6.8. |
| A30 | Master Alat Kebun | Jumlah/Kode Unit, footer catatan, atau Type sama dalam Kebun + Rincian sama | Enam kolom data; Tambah hanya Type pembeda/Berlaku Mulai. Satu baris = satu aset, footer menghitung aset berlaku hari ini. Kolom Aksi paling kiri memakai Hapus bertanggal berlaku sesuai A31 dan Edit terbatas sesuai A38. |
| A31 | Hapus master / dropdown / histori | Aset langsung hilang meski tanggal Hapus belum tiba, laporan lama ikut dihapus, atau pilihan tanggal lama ikut hilang | Ikuti 10.2.7: Hapus → tetapkan tanggal → konfirmasi Batal/Hapus. Mulai H aset keluar daftar aktif/stok. Dropdown memakai tanggal operasional; laporan sebelum H dan referensinya dipertahankan. Tidak memberi Admin hak menghapus laporan User atau membuat alur persetujuan otomatis. |
| A32 | Input/Edit dan laporan harian | Type bisa diketik bebas, Type hari kedua dianggap duplikat aset, atau Uraian Kegiatan diwajibkan | Terapkan dropdown master #87; satu aset dapat muncul pada banyak laporan harian dengan Record ID masing-masing. Uraian Kegiatan opsional #88, bukan pengganti Keterangan Rusak wajib saat rusak. Tidak ada isian ID internal baru untuk User. |
| A33 | Penyimpanan penghubung / form / keluaran | ID master ditambahkan sebagai isian User/kolom laporan ke-30, pasangan bisa berubah melalui CRUD Admin, atau histori hilang saat master keluar | Gunakan RELASI_LAPORAN_ASET dua kolom sesuai #89/7.3.1 dalam file yang sama. Tulis/update/hapus otomatis bersama laporan yang berwenang; Hapus master mempertahankan pasangan historis. Tidak menambah menu/isian/kolom keluaran User. |
| A34 | Penetapan tanggal Hapus master | Hapus menerima tanggal yang membuat laporan Progres/Selesai tersimpan berada di luar rentang berlaku aset | Tolak jika ada laporan pada ID master yang sama bertanggal operasional ≥ tanggal penghapusan, menurut #90/10.2.7. Jangan menghapus/mengubah status laporan untuk meloloskannya; periksa dalam lock bersama. |
| A35 | Navigasi User desktop/mobile | Dashboard User dengan Edit terpisah, nama menu berbeda antarperangkat, atau submenu BBM/laporan tambahan untuk User | Tampilkan tiga menu kerja berurutan Input Harian → Monitoring → Rekap Kebun sesuai #91/Bagian 6. Logout tetap aksi keluar dengan konfirmasi, bukan halaman keempat. Isi/validasi/filter tiap halaman tetap. |
| A36 | Hapus Permanen User | Konfirmasi memakai daftar lama atau Hapus hanya memeriksa Record ID tanpa versi | Muat laporan terbaru untuk konfirmasi, lalu periksa versi lagi dalam lock sebelum Hapus. Versi berubah → tolak dan minta muat ulang/konfirmasi baru; retry berhasil tidak menghapus ulang (#92/7.9). |
| A37 | Jadwal Hapus master | Jadwal mendatang tidak dapat dikoreksi atau tombol Batal dialog langsung membatalkan jadwal tersimpan; aset yang sudah keluar otomatis aktif kembali | Pertahankan tombol baris Hapus; konteks jadwal mendatang menyediakan Ubah/Batalkan Jadwal dengan konfirmasi berbeda dari Batal dialog. Cek versi/hari server/benturan/retry; jangan izinkan lewat jalur ini jika tanggal Hapus sudah tiba (#93/10.2.8). |
| A38 | Koreksi Master Alat | Salah ketik diperbaiki dengan Hapus + Tambah, Edit bebas Kebun/Rincian/ID, atau label laporan lama diganti massal | Gunakan Edit terbatas Type/Berlaku Mulai menurut #94/10.2.9, ID tetap, keunikan/versi/rentang laporan dijaga. Tidak mengubah laporan/penghubung otomatis atau mengaktifkan kembali aset keluar. |
| A39 | Master Wilayah / filter histori | Kode/induk wilayah terpakai ditimpa, kode nonaktif dipakai ulang, atau wilayah nonaktif hilang dari laporan | Lindungi identitas/hubungan menurut #95/10.3. Wilayah nonaktif tetap dapat difilter untuk laporan Admin/Viewer; login aktif berbeda dari histori. Tidak menghapus aset/laporan atau menambah fitur mutasi. |
| A40 | Pengaturan / akses dan password Admin | Admin bisa menonaktifkan akses sendiri, reset Admin tanpa password lama, atau ganti password mencabut semua sesi pengguna | Lindungi akses Admin aktif (#96/12.1). Form ganti password memakai Lama/Baru/Konfirmasi, lalu login ulang setelah sukses; hanya sesi Admin lama dicabut. Tidak ada fitur Lupa Password/reset/pemulihan Admin; sampaikan risiko akses kelola hilang bila lupa, tanpa mengubah sesi/data User/Viewer (#97/12.2–12.4). |
| A41 | Aset / grafik Dashboard | Inventaris hilang karena akun nonaktif atau bentuk grafik Kondisi belum tegas | Gunakan wilayah filter/rentang aset, bukan Status Aktif. Dashboard memakai batang horizontal bertumpuk empat Kondisi dalam jumlah laporan Selesai absolut; bukan grafik 100% atau perubahan grafik Executive (#98–#99). |
| A42 | Keluaran Data Monitoring / Rekap | Tombol Detail menjadi kolom unduhan, Keterangan Rusak hanya di Detail, atau teks/angka/kosong berubah makna | Unduhan Data Monitoring 10 kolom informasi tanpa Detail. Rekap layar/Excel/PDF/Print 23 kolom termasuk Keterangan Rusak setelah Kondisi; pertahankan tipe data dan seluruh hasil terverifikasi (#100–#101). |
| A43 | Jadwal / rentang Master Alat | Jadwal Hapus tersembunyi di dialog atau tanggal Hapus sama/sebelum mulai diterima | Teks jadwal tersimpan pada sel Aksi tanpa kolom tambahan. Wajib H > Berlaku Mulai pada penetapan/Ubah Jadwal dan S_baru < H pada koreksi mulai; tolak di server tanpa menulis ulang laporan (#102–#103). |
| A44 | CRO / batas hari penetapan Hapus | CRO 10 disisipkan sebelum CRO 2, CRO baru tidak tersedia, atau tanggal Hapus hari ini/mundur diterima | Urutkan seluruh CRO terdaftar berdasarkan angka, termasuk penambahan setelah sepuluh data awal (#104/#116). Setiap aksi baru penetapan/Ubah Jadwal wajib H > hari server Asia/Jakarta saat commit dan H > Berlaku Mulai; dialog lewat tengah malam diperiksa ulang (#105). |
| A45 | Perpindahan antar-Kebun | Menu mutasi otomatis, Kebun/ID master asal ditimpa, atau laporan lama dipindah ke penerima | Gunakan Hapus asal + Tambah penerima sebagai dua aksi manual. ID penerima baru; histori/relasi asal tetap. Admin menyelaraskan tanggal; tidak ada pelacakan fisik/deduplikasi/rollback otomatis atau reaktivasi (#106/10.2.10). |
| A46 | Batas koreksi tanggal Hapus | Kesalahan Admin sesudah H dianggap alasan menyediakan restore atau mengosongkan H lewat Edit | Jangan sediakan koreksi/pembatalan/pemulihan sesudah H; kesalahan tersebut keterbatasan proyek yang diterima. Ubah/Batalkan Jadwal hanya sebelum berlaku; histori laporan tetap (#107/10.2.8). |
| A47 | Penambahan Master Alat sebelum aktif | Menambah Undo Tambah/pembatalan pendaftaran atau melonggarkan tanggal Hapus karena aset salah didaftarkan | Ketelitian pendataan menjadi tanggung jawab Admin dan batas proyek. Tidak ada pembatalan pendaftaran tersimpan khusus; Batal form sebelum simpan tetap tanpa tulis. Koreksi/jadwal dan validasi yang sudah disepakati tidak berubah (#108/10.2.5). |
| A48 | Dashboard/Rekap BBM | Filter hanya bulanan/tanpa Jenis, menambahkan filter Rincian, atau menyebut jumlah kelompok sebagai jumlah unit berkontribusi | Gunakan filter Tanggal operasional dan Jenis tanpa filter Rincian. Rekap enam kolom agregat per tanggal/Kebun/Rincian/Type tersimpan, Liter Selesai dijumlahkan. Gunakan Jumlah Laporan Berkontribusi untuk hitungan laporan positif; tampilkan penjelas estimasi, bukan realisasi. Bentuk grafik mengikuti persetujuan #110, bukan disalin dari mockup lama (#109–#110/Bagian 8). |
| A49 | Grafik Dashboard BBM | Diagram komposisi bertumpuk/100%/donat, grafik Kondisi dijadikan BBM, atau tren bulanan tetap tampil saat satu Tanggal dipilih | Dua batang horizontal biasa per Jenis/per Rincian, ukuran estimasi Liter Selesai. Grafik Rincian mengikuti Jenis tanpa filter tambahan. Tren garis bulanan untuk Kuartal/Tahun hanya saat Tanggal kosong; jika Tanggal diisi, sembunyikan tren dan gunakan total/komposisi harian yang sama konteksnya (#110/8.6). |
| A50 | Pemuatan, Rekap dan keluaran BBM | Default harian otomatis, kontribusi dianggap jumlah kelompok, agregasi setelah pagination, sumber ekspor berbeda atau jumlah batang dipaksa sama | Default bulan berjalan/Tanggal kosong; kontribusi positif berupa teks kecil; pemuatan/respons/waktu hasil konsisten. Kelompokkan dan jumlahkan seluruh Selesai sebelum pengurutan nasional/pagination. Excel Dashboard tabel ringkasan/komposisi/tren aktif, PDF/Print grafik yang sama, Rekap enam kolom seluruh kelompok; ekspor mengikat filter/hasil/waktu. Kesamaan adalah total nilai Liter per Jenis/Rincian, bukan jumlah batang (#111/8.4–8.11). |
| A51 | Navigasi Laporan & Analisis | Rekap CRO, Rekap Regional, Rekap Bulanan, atau Rekap Tahunan masih dibuat sebagai fitur/halaman/navigasi terpisah | Hapus empat menu/halaman tersebut sesuai #112/Bagian 6/9. Pertahankan filter wilayah/periode, rekap dan keluaran yang sudah disepakati; jangan menghapus laporan sumber. Export Laporan/Analisis Nasional dan kelompok navigasinya kemudian juga dihapus menurut #113/A52. |
| A52 | Pusat unduhan / Analisis Nasional | Export Laporan, Analisis Nasional atau kelompok Laporan & Analisis masih tampil; contoh grafik analisis dipindahkan ke halaman lain sebagai fitur baru | Hapus kedua halaman/navigasi beserta kelompok yang kosong sesuai #113. Tombol Excel/PDF/Print pada Executive, Monitoring Alat dan BBM tetap untuk Admin/Viewer dengan konteks/hasil/waktu yang sama. Rancangan/ilustrasi kedua halaman bukan acuan implementasi atau fitur tertunda; tidak menambah grafik/format baru atau menghapus data. |
| A53 | Master Wilayah / navigasi | CRO, Regional dan Kebun dibuat sebagai menu terpisah; Master Akses tetap tampil; Tambah CRO terkunci karena ilustrasi lama | Gunakan satu navigasi Master CRO, Regional & Kebun dengan tiga tab (#114) tanpa Master Akses (#115). Tab CRO menyediakan Tambah saja (#116), tanpa Edit/Hapus/Nonaktifkan. Aturan kode/tindakan/status kini #117–#120/10.4.5–10.4.7; sisa 10.4.4. Akses global berada di Pengaturan (#121), bukan menu baru. |
| A54 | Form Tambah Kebun dan akses | Form contoh hanya berisi identitas lalu memaksa pindah menu untuk password; password ditampilkan pada daftar; akses global dianggap dihapus | Tambah Kebun memuat identitas serta Password/Konfirmasi dalam satu form/proses simpan konsisten (#115/10.4.2). Simpan hash/salt, bukan password/konfirmasi sebagai kolom daftar. Dua status/default/dampak induk dan Reset Password Kebun mengikuti #119–#120. Edit identitas tidak mengganti password atau membuat aset/laporan. Kelola global di Pengaturan; Super Admin ditolak (#145), bukan fitur tertunda. |
| A55 | Kode dan tindakan wilayah | Kode Kebun sama dibolehkan pada Regional berbeda; Edit nama memindahkan induk/password/histori; Nonaktif menghapus inventaris | Kode Kebun adalah kunci unik lintas Regional/CRO, termasuk nonaktif (#117). Edit nama tidak mengganti identitas/induk/password/histori; Hapus permanen wilayah terpakai tidak disediakan (#118). Inventaris tetap memakai rentang aset, bukan status akses/wilayah. |
| A56 | Status dan Reset Password Kebun | Status wilayah/akun disatukan; aktifkan induk menyalakan semua anak/sesi lama; reset satu Kebun mencabut sesi seluruh pengguna | Dua status berbeda; Kebun baru default keduanya Aktif. Nonaktif induk memblokir akses efektif tanpa menimpa status anak, konfirmasi dan cabut sesi sasaran; aktifkan induk tidak mengaktifkan akun nonaktif sendiri/sesi lama (#119). Reset terpisah memakai sasaran/Password Baru/Konfirmasi, tidak mengaktifkan akun, dan mencabut hanya semua sesi lama akun sasaran (#120). |
| A57 | Pengaturan / riwayat usulan Super Admin | Riwayat #121 dianggap perintah membuat Super Admin, akun/username atau reset Admin | #145 menolak usulan; gunakan tiga role dan kredensial global yang berlaku. Lokasi Pengaturan, ganti password Admin dengan password lama, reset Viewer/Kebun dan tanpa pemulihan Admin tetap. |
| A58 | Nama Kebun pada laporan baru | Label lama dari sesi terus disalin setelah koreksi master, atau semua histori ikut diganti | Kode/batas akses tetap dari sesi; server membaca nama master terbaru untuk entri baru. Laporan tersimpan mempertahankan label historis dan koreksi nama tidak memaksa logout, tanpa tambahan isian/kolom/hak Admin (#123/10.4.8 B). |
| A59 | Nonaktif bersamaan dengan simpan User | Mengikuti urutan tombol/respons browser, melewatkan pemeriksaan akses setelah menunggu lock, atau membatalkan laporan yang sudah sah tersimpan | Ikuti urutan commit server; baca ulang akses/sesi dalam penguncian bersama sebelum mutasi User. Laporan yang commit sah lebih dahulu tetap ada; Nonaktif yang commit lebih dahulu menolak aksi belum commit. Respons hilang berarti hasil perlu diverifikasi, bukan rollback otomatis (#124/10.4.8 C). |
| A60 | Usulan normalisasi kode | Otomatis menambahkan trim/kapitalisasi atau menganggap Admin bertanggung jawab berarti validasi unik dihapus | Tidak menambahkan normalisasi baru; penulisan konsisten tanggung jawab Admin dan kapital merupakan kebiasaan. Keunikan server, perlindungan identitas dan kode sebagai teks tetap (#122/10.4.8 A). |
| A61 | Penjelasan login terblokir | Akun Kebun Aktif dianggap cukup untuk login meskipun Regional Nonaktif, alasan tidak dijelaskan, atau dibuat status baru yang harus diedit | Tetap tolak akses menurut syarat yang sama; jelaskan Regional nonaktif dan langkah menghubungi Admin berdasarkan pemeriksaan server yang terverifikasi. Tanpa status/kolom/pengaktifan baru atau pengungkapan status melalui permintaan tidak terverifikasi. Nama laporan lama tetap histori, bukan Kebun kedua (#125/10.4.6; #123 tetap). |
| A62 | Navigasi/tab Master Rincian | Nama Master Rincian Alat & Dropdown dan tab Dropdown Sistem tetap dipakai | Ganti menjadi Master Rincian Alat; hilangkan tab Dropdown Sistem tanpa menghapus nilai, dropdown form atau validasi internal. SIO/SIM dan Uraian Pekerjaan tetap teks opsional (#126/10.5.1/10.5.5). |
| A63 | Daftar/form Master Rincian baca-saja | Tidak ada Tambah, 23 Rincian dianggap batas, atau Tambah Rincian langsung menambah jumlah aset | Tambah Rincian berisi Nama unik, pilihan salah satu lima Jenis tetap dan Warna. Aset/Type/Berlaku Mulai tetap didaftarkan terpisah pada Master Alat Kebun sebelum dipilih User menurut Kebun/tanggal (#127/10.5.2). |
| A64 | Palet kategori dikunci atau dicampur warna Kondisi | Admin tidak bisa Ubah Warna, HEX sama antar-Rincian, atau warna Rincian mengganti empat segmen Kondisi | Sediakan Ubah Warna/pratinjau/Simpan, validasi unik/versi dan audit. Muat Ulang mengikuti palet terbaru; ekspor memakai konteks/palet hasil yang sama dan file terdahulu tetap. Warna semantik tetap (#128/10.5.3/13.1). |
| A65 | Urutan/aksi Rincian | Tambahan selalu sesudah AMBULANCE, dipotong pada 23, diurut alfabet, atau tersedia CRUD klasifikasi bebas | Tambahan di akhir kelompok Jenisnya, urutan relatif lama tetap dan seluruh pemakai membaca master. Hanya Tambah dan Ubah Warna; tidak membuka Edit nama, Hapus, Nonaktifkan, pemindahan Jenis atau urutan manual (#129–#130/10.5.4–10.5.5). |
| A66 | Halaman Log Aktivitas | Semua riwayat dimuat sekaligus, tanggal operasional dianggap waktu kejadian, atau tersedia Edit/Hapus log | Baca-saja khusus Admin; default kejadian hari ini Asia/Jakarta, filter rentang tanggal/Role/aktivitas/Kebun sasaran, terbaru di atas, Detail/Muat Ulang/pagination konsisten. Tidak menambah Search/ekspor log (#131/11.1). |
| A67 | Makna dan isi audit | Login gagal dianggap identitas pasti, log menyimpan rahasia, jejak Hapus menjadi pemulihan atau hasil Print dianggap kertas tercetak | Catat aktor/hasil yang dapat dipastikan, tanpa password/hash/salt/token; retry tidak menggandakan keberhasilan. Jejak Hapus bukan laporan aktif/Undo. Keluaran hanya dicatat sesuai kejadian terverifikasi; log tetap disimpan tanpa Hapus manual/otomatis; ekspor/Print/arsip log tidak termasuk versi ini (#132/#154/11.2–11.4). |
| A68 | Fokus Pengaturan | “User” ditafsirkan memindahkan reset Kebun ke Pengaturan, menambah akun/Super Admin atau membuka reset Admin | Klarifikasi pemilik: Admin dan Viewer. Ganti password Admin dengan password lama; reset Viewer oleh Admin, cabut semua sesi lama akses sasaran saja. Reset Kebun tetap di Master Wilayah; tanpa akun/role/pemulihan baru (#133/12/12.5). |
| A69 | Logout dan cakupan sesi | Logout mencabut semua perangkat/pengguna, hanya membersihkan browser tetapi diklaim berhasil di server, atau membatalkan data yang sudah commit | Konfirmasi; cabut sesi yang digunakan termasuk tab dengan sesi sama, bukan sesi berbeda/pihak lain. Mutasi sah tersimpan tetap, pencabutan lebih dahulu menolak mutasi belum commit. Respons lama tidak membuka akses; hasil server belum pasti dijelaskan (#134–#135/6.2). Batas waktu kini mengikuti #138–#139/6.3. |
| A70 | Nama pada Rekap User | Nama Kebun sesi/master terbaru mengganti nama pada semua baris historis | Setiap baris mengambil NAMA KEBUN tersimpan; header/konteks boleh memakai nama master terbaru berdasarkan kode sesi. Kode tetap identitas/batas akses, tanpa penulisan ulang histori (#136/7.10). |
| A71 | Nama kelompok Rekap BBM | Nama lama/baru memecah satu kelompok atau seluruh nama diganti master; pilihan label bergantung urutan baris | Tetap kelompok tanggal/Kode Kebun/Rincian/Type dan enam kolom. Ambil nama dari anggota Selesai dengan TIMESTAMP INPUT terbaru, Record ID menaik bila sama; total semua anggota tetap dan label layar/keluaran konsisten. Laporan sumber tidak diubah (#137/8.5.1). |
| A72 | Sesi biasa | Sesi tanpa batas, 30 menit dihitung sejak login tanpa melihat aktivitas, atau aktivitas memperpanjang delapan jam | Maksimal 8 jam sejak login atau 30 menit tidak aktif, mana lebih dahulu. Waktu/aktivitas diverifikasi server sebelum memperpanjang aktivitas dan sebelum commit; polling tidak mempertahankan sesi, sesi habis tidak dipulihkan. Isian belum tersimpan dibuang, data tersimpan tetap (#138/6.3). |
| A73 | Remember Login | Dicentang otomatis, menyimpan password/form, atau membangkitkan sesi setelah habis/Logout/password berubah | Default tidak dicentang, maksimal 7 hari sejak login atau 24 jam tidak aktif. Simpan hanya pengenal sesi yang tetap divalidasi server; batas absolut tidak bergeser. Cakupan Logout/password/Nonaktif tetap, tanpa larangan Remember Login khusus Admin yang belum disetujui (#139/6.3). |
| A74 | Password | Password pendek diterima, spasi/kapital diubah, pemotongan diam-diam, kombinasi/rotasi dipaksakan atau kebijakan baru mereset kredensial lama | Password baru 8–64 karakter, peka kapital/spasi, konfirmasi tepat; tolak password umum/mudah ditebak tanpa kewajiban campuran/rotasi berkala. Validasi server dan hash/salt, lokasi reset tetap. Data akses aktual tidak diubah otomatis; database baru/akses awal mengikuti #152/12.8 tanpa impor kredensial, bypass password atau pemulihan Admin tersembunyi (#140/#142/12.6). |
| A75 | Percobaan login | Batas hanya pada browser, seluruh pengguna terblokir, jeda terus diperpanjang, atau kegagalan login mencabut sesi sah | Lima kegagalan berturut-turut → jeda lima menit per akses menurut server, konsisten lintas tab/perangkat dan bukan cache saja. Percobaan selama jeda tidak menggeser akhirnya; berakhir/sukses mereset hitungan sesuai 12.7. Bukan Nonaktif permanen/pencabutan sesi atau identitas pelaku terverifikasi (#141/12.7). |
| A76 | Minimum password direvisi | Form/validasi/ringkasan masih mensyaratkan 15 karakter atau membatasi password harus tepat delapan | Minimum terkini 8, maksimum 64 untuk seluruh role; syarat lain dan jeda login tetap. Uji 7 ditolak, 8 dapat diterima bila syarat lain lolos, 64 dapat diterima, 65 ditolak. Minimum 15 pada #140 hanya riwayat yang digantikan #142/12.6, bukan aturan tambahan yang dijalankan bersamaan. |
| A77 | Keadaan awal Input Harian | Tanggal/isian laporan lama dipulihkan sesudah form dibuang atau Baik/OPERASI/Progres terpilih otomatis | Kebun sesi, tanggal hari ini dan isian alat kosong; hasil otomatis belum final. Setelah simpan berhasil tetap pertahankan tanggal pilihan, bukan diperlakukan sebagai pembukaan ulang (#143/7.4.7). |
| A78 | Filter saat kembali ke halaman | Semua menu dipaksa satu filter, kembali mereset pilihan, atau preferensi filter menjadi autosave form | Ingat filter per halaman selama sesi aktif; Lihat Data mendahului preferensi, kembali/refresh memuat sumber terbaru dan halaman pertama. Isian form tetap dibuang; sesi baru tidak memakai preferensi lama (#144/6.4). |
| A79 | Super Admin | Usulan lama tetap disebut pembahasan tertunda atau dianggap syarat proyek | Tidak digunakan menurut #145, tetap tiga role/kredensial global dan hak/password yang berlaku, tanpa pemulihan Admin/banyak akun global; satu Admin awal/Viewer pertama mengikuti #152–#153. |
| A80 | Redaksi/acuan | Push real-time, batas lima Mesin, kewajiban Global Search atau keputusan lama dipakai bersamaan | Muat saat dibuka/filter berubah/Muat Ulang; kategori dinamis mengikuti master; tanpa Search. Gunakan bagian utama untuk aturan aktif dan Lampiran B untuk riwayat yang dipertahankan (#146). |
| A81 | Monitoring User | Kolom lengkap/Operator pada daftar utama | Gunakan lima kolom pada 7.9; Edit tetap lengkap, tidak menghapus informasi dari penyimpanan/Rekap (#147). |
| A82 | Tanggal laporan | Backfill dimasukkan ke tanggal submit pada tampilan/unduhan | Gunakan tanggal operasional; timestamp/kartu Submit/log tetap waktu kejadian. Hak User tanpa ekspor tetap (#148). |
| A83 | Tahun Perolehan | Tahun wajib/otomatis, 0, desimal atau tahun setelah tahun laporan diterima | Opsional, positif empat digit/bilangan bulat ≤ tahun operasional; tanpa perkiraan (#149/7.4.8). |
| A84 | Teks/dropdown | Batas teks diterapkan pada Type/Rincian sebagai isian bebas User atau teks dipotong diam-diam | Type/Rincian dropdown; batas teks laporan sesuai 7.4.8 dan form aktif dipertahankan saat gagal. Batas Nama Rincian/Type saat diketik Admin di master kini 100 karakter, tanpa mengubah dropdown atau membuka Edit nama Rincian (#150/#156). |
| A85 | Estimasi Liter | Hanya operand divalidasi, produk/pembulatan overflow disimpan | Periksa juga hasil terbatas ≥ 0 dan dapat disimpan, 0,00 sah, tanpa penulisan parsial (#151). |
| A86 | Penyiapan awal | Impor database lama, password awal ditanam sebagai teks biasa, redeploy mereset Admin | Database baru/satu Admin awal berwenang, rahasia privat/hash-salt, guard Admin sudah ada; bukan reset/pemulihan (#152/12.8). |
| A87 | Akses Viewer | Admin tidak bisa menyiapkan Viewer atau dapat menambah banyak Viewer/menimpa saat dua tab membuat | Buat satu Viewer pertama bila belum ada; setelah ada Reset terpisah, guard server/lock/retry/versi (#153/12.5). |
| A88 | Penyimpanan log | Filter/pagination menghapus log lama atau arsip/ekspor log otomatis ditambahkan | Log tetap disimpan, tanpa Hapus manual/otomatis, arsip/ekspor/Print pada versi ini; perubahan kapasitas memerlukan persetujuan terpisah (#154/11.3). |
| A89 | Liter nol/kosong | Liter diketik manual, operand kosong otomatis menjadi nol, atau Liter tersimpan kosong dianggap laporan nol yang sah | Untuk tanpa pemakaian, isi Meter 0,00; Faktor/Satuan tetap wajib, Liter otomatis 0,00. Kosong/tidak sah perlu verifikasi, bukan disamakan dengan angka nol atau diperbaiki otomatis (#155). |
| A90 | Nama Rincian/Type master | Tidak ada batas teks atau batasnya mengubah dropdown User menjadi isian bebas | Isian Admin wajib maksimal 100 karakter Unicode pada Tambah Nama Rincian/Tambah-koreksi Type; tolak kelebihan tanpa potong. User tetap dropdown dan hak tindakan master tetap (#156). |
| A91 | Ringkasan model data | Periode ditambahkan sebagai kolom ke-30 | Periode YYYY-MM diturunkan dari TANGGAL untuk pengolahan/filter; tabel laporan tetap 29 kolom, penghubung tetap dua kolom (#157). |
| A92 | Kapasitas | LockService dianggap jaminan memadai untuk sejumlah pengguna simultan | Nyatakan sebagai target yang wajib diuji; dokumentasikan batas pengguna/data/waktu respons berdasarkan hasil, bukan janji kapasitas (#158). |
| A93 | Metadata laporan/kiriman | Versi/bukti hanya di cache, ditaruh pada kolom laporan/penghubung tambahan atau ditulis terpisah setelah sukses | Gunakan META_LAPORAN/HASIL_KIRIMAN; laporan/relasi/versi/bukti keberhasilan/audit dalam satu batch. Hapus metadata aktif tidak menghapus bukti retry/audit; bukan restore atau CRUD manual (#159). |
| A94 | Hasil layar/ekspor | Halaman berbeda versi, paket sementara dianggap bukti kiriman, atau ekspor diam-diam diganti sumber terbaru | Ringkasan sementara/versi daftar harus terverifikasi untuk seluruh hasil; bila tidak tersedia/sah minta Muat Ulang, bukan 0/parsial. Periksa master/palet/hari acuan dan otorisasi (#160). |
| A95 | Penyiapan awal | Redeploy mereset Admin, master gagal tetapi aplikasi diklaim siap, atau bootstrap membuka akses publik | Struktur/database baru/master resmi dan satu Admin disiapkan berwenang/konsisten; Admin yang sudah ada tidak ditimpa/reset. Kebun/Viewer/aset dikelola Admin sesudah login; tanpa impor/pemulihan baru (#161). |
| A96 | Pengujian | Seluruh uji ditunda sampai akhir atau persetujuan PRD dianggap hasil uji | Uji terkait tiap tahap, catat harapan/aktual/status/bukti tanpa rahasia pada data uji terpisah; uji kapasitas setelah fungsi dasar lulus. Acuan 13.3.4; status pelaksanaan pada 17. |
| A97 | Pesan hasil dan status kesiapan | Retry lama menyatakan laporan masih ada, pembacaan campuran dianggap sah, atau penyiapan parsial diberi pesan siap | Bedakan bukti aksi terdahulu dari keadaan laporan kini; verifikasi seluruh pembacaan/paket sebelum pagination/ekspor, minta Muat Ulang bila tidak pasti. Verifikasi penyiapan sebelum menyatakan siap tanpa reset Admin; masa paket bukan durasi sesi (#163/13.3). |
| A98 | Palet, status wilayah dan cakupan BBM | Warna Rincian dibatasi token UI, Nonaktif CRO dibuat, Search disisakan, atau metrik/kelola BBM yang tidak disepakati ditambahkan | Ikuti ketentuan detail yang dikonsolidasikan #164: warna kategori dari master, tanpa Nonaktif CRO/Search, tanpa metrik faktor rata-rata/rasio agregat atau input aktual/Budget/Realisasi BBM. Tidak menambah dropdown jenis BBM dari saran mockup lama. |

**Elemen mockup yang disetujui dan wajib dipertahankan:** struktur sidebar & pengelompokan menu sesuai peran/Bagian 6, filter bar bertingkat CRO → Regional → Kebun, susunan kartu KPI, tabel densitas tinggi dengan sticky header & pagination, form input bertahap 3 bagian, alur login 2 jalur (User Kebun / Global), bottom-nav tiga tab kerja + aksi Logout untuk User Kebun mobile (Bagian 6.1/#91), serta seluruh aturan elevasi, radius, dan spasi.

---

## Lampiran B — Riwayat Revisi dan Jejak Keputusan

**Arsip dokumentasi, bukan spesifikasi yang dijalankan bersamaan.** Seluruh riwayat dan keputusan berikut dipertahankan agar perubahan dapat ditelusuri. Keputusan yang lebih baru mengesampingkan bagian lama yang secara tegas digantikannya; aturan aktif berada pada Bagian 3 dan rincian Bagian 5–14. Minimum password 15 dan usulan Super Admin pada riwayat telah digantikan #142/#145. Penetapan terbaru #147–#154 menutup keputusan A/C/E/F sesuai lingkupnya; redaksi lama bahwa semuanya masih terbuka hanya riwayat. Pemindahan dokumentasi ini tidak mengarsipkan/memindahkan data aplikasi atau Log Aktivitas.

### B.1 Riwayat Revisi

| Versi | Perubahan Utama |
|---|---|
| 1.0 | Konsep awal: Google Sheets + Apps Script, single-role, 1 tabel data per wilayah |
| 2.0 | Menambahkan multi-role (Admin, User Regional, Viewer), sidebar enterprise, Modul 1 detail, 26 kolom data |
| 2.1 | 10 pertanyaan terbuka dijawab; arsitektur final Google Sheets; **usulan** struktur 2 level Regional→Kebun untuk akses login (ternyata keliru, lihat v2.2) |
| 2.2 | **Koreksi penting**: login User tetap terikat ke **1 Kebun** (bukan Regional); "Regional" hanya dipakai sebagai **dimensi filter tampilan** di Dashboard Admin/Viewer. Filter bar & header Executive Dashboard dispesifikasikan berdasarkan referensi screenshot pengguna (tanpa Semester, tanpa CRO). |
| **2.3** | **Final.** Dikonfirmasi: data berstatus **Progres dikecualikan** dari KPI agregat (Total BBM, Jumlah Unit Rusak) — hanya data **Selesai** yang dihitung. Tidak ada lagi pertanyaan terbuka. |
| **2.4** | Menambahkan spesifikasi global filter dan global search, dashboard per kategori alat, laporan terpusat, detail Log Aktivitas, standar UI/UX dan warna, target performa Google Apps Script, keamanan, serta standar clean code. |
| **2.5** | Mengganti peran User Regional menjadi **User Kebun**, menetapkan login berbasis Regional/Kebun/Password tanpa email, kode unit otomatis, kalibrasi konsumsi BBM per unit, serta perilaku grafik dan audit untuk akun Kebun bersama. |
| **2.7** | **Resolusi konflik PRD vs mockup UI.** Ditetapkan: (a) PRD adalah sumber kebenaran tunggal — mockup yang bertentangan dinyatakan tidak berlaku; (b) **NILAI METER tetap satu kolom tunggal** (Meter Awal/Akhir pada mockup dibatalkan); (c) **KONDISI final 4 nilai** (Standby & Breakdown dibatalkan sebagai nilai KONDISI); (d) tipografi wajib **Poppins**; (e) palet wajib mengikuti Bagian 13.1, bukan `DESIGN.md`; (f) metrik **RFU / "Kondisi Prima" dihapus** seluruhnya; (g) **Modul 2 BBM diredefinisi** sebagai agregasi total liter dari Modul 1 — bukan modul input terpisah, tanpa Budget vs Realisasi; (h) **navigasi bottom-nav 4 tab** ditetapkan resmi sebagai navigasi User Kebun pada viewport mobile. |
| **2.6** | Menambahkan **CRO** sebagai level hierarki & filter tertinggi (CRO → Regional → Kebun), dengan 10 CRO definitif beserta cakupan Regional-nya. CRO ditambahkan ke Global Filter, Global Search, dan Laporan Terpusat. **Menu "Rekap CRO" dipulihkan** (sebelumnya dihapus di v2.1 karena istilahnya belum jelas — kini didefinisikan penuh). |
| **2.7 — revisi 17 Oktober 2026** | **Status Operasional**: `OPERASI`, `TIDAK OPERASI`, dan `STANDBY`; KONDISI tetap 4 nilai. **Kode Unit dan FISIK dihapus** sehingga skema Modul 1 menjadi **29 kolom**. Identitas alat diisi langsung; No. Mesin/No. Rangka opsional; setiap entri dibedakan melalui Record ID. Banyak alat beratribut sama tetap diterima. Jenis Alat tetap otomatis. **Faktor Konsumsi BBM diisi user**, menggantikan rasio hasil pembagian; **LITER dihitung otomatis = NILAI METER × FAKTOR KONSUMSI BBM**. Label tampilan **Estimasi Kebutuhan BBM**, dengan teks **LTR/KM atau Ltr/HM** tepat di bawahnya; hasil volumenya dalam Liter. Ketergantungan pada Master Unit dan kalibrasi per Kode Unit dibatalkan. |
| **2.7 — revisi 18 Oktober 2026** | Aturan entri terpisah per Record ID berlaku bagi **seluruh 23 Rincian Alat** dalam kelima Jenis Alat. Pada **Data Monitoring User Kebun**, filter hanya **Status Penginput, Tanggal, dan Bulan**; Search, filter Kondisi, dan filter Jenis/Rincian Alat dihapus. **Tidak ada tombol Input Data Baru**; Edit membuka form lengkap di halaman Data Monitoring dan memperbarui Record ID yang sama tanpa menambah baris. Input baru dilakukan dari Input Monitoring; daftar diurutkan dari waktu input terbaru. Global Search dan Global Filter pada dashboard Admin/Viewer tetap mengikuti lingkupnya. |
| **2.7 — rekap, 18 Oktober 2026** | User Kebun masuk ke Input Monitoring setelah login. **Rekap Monitoring/Rekap Kebun** hanya menampilkan kartu **Submit Hari Ini** dan **Submit Bulan Ini**, filter **Tanggal, Bulan, Tahun**, lalu tabel seluruh entri yang sesuai periode. Urutan utama **tanggal operasional menaik**, lalu urutan resmi Rincian **GENSET sampai AMBULANCE** untuk setiap tanggal. Rekap bersifat baca-saja; Data Monitoring tetap menyediakan Edit dan urutan waktu input terbaru. |
| **2.7 — penegasan harian, 18 Oktober 2026** | Catatan operasional **harian** menggantikan snapshot bulanan: laporan hari berikutnya mendapat Record ID baru, input bebas berurutan apa pun, dan atribut/tanggal sama tetap boleh. Input susulan hari terlewat diterima dengan waktu submit sebenarnya. Satu pengguna operasional per Kebun. Tambahkan Type Unit, Operator, dan badge Progres/Selesai pada tampilan daftar/rekap. Teks KM/HM/JAM berada di bawah Nilai Meter; LTR/KM atau Ltr/HM di bawah Faktor Konsumsi. |
| **2.7 — Hapus User, 18 Oktober 2026** | User Kebun boleh **Hapus Permanen** catatan Progres/Selesai milik Kebun sesinya melalui Data Monitoring, setelah konfirmasi. RBAC lama Hapus hanya Admin digantikan keputusan #47. Rekap/penghitung/agregat diperbarui dan aktivitas dicatat. Pembatalan entri, daftar entri dibatalkan, dan pemulihan tidak masuk lingkup magang; gagasannya dicadangkan untuk skripsi. |
| **2.7 — angka wajib, 18 Oktober 2026** | Meter, Faktor Konsumsi, dan Satuan wajib pada Input/Edit untuk Progres maupun Selesai. Alat rusak/tidak digunakan dapat memakai nilai 0,00. Format desimal Indonesia dengan koma dan dua angka desimal, misalnya 5,00 × 2,00 = 10,00; angka disimpan sebagai nilai numerik. |
| **2.7 — penyimpanan form, 18 Oktober 2026** | Isian Input/Edit tetap ada saat validasi atau simpan gagal selama form terbuka; tidak ada autosave lintas refresh/tab. Kesalahan ditampilkan per field dan koneksi terputus memicu pemeriksaan status kiriman sebelum retry. Simpan Selesai wajib konfirmasi setelah validasi, termasuk saat Edit; Progres langsung disimpan tanpa konfirmasi. |
| **2.7 — penegasan field & akses, 18 Oktober 2026** | Type Unit dan Status Operasional wajib pada Input/Edit untuk Progres maupun Selesai. Tahun Perolehan, Operator Inti, dan Pembantu Operator opsional secara independen. Tanggal operasional tidak boleh melewati hari berjalan Asia/Jakarta; input susulan tetap diterima. Admin tidak boleh mengedit laporan yang dibuat User Kebun. Isian belum tersimpan dibuang saat pindah menu, menutup form Edit, refresh/tab ditutup, logout, atau sesi berakhir; laporan tersimpan tidak dihapus. |
| **2.7 — kiriman ganda, 18 Oktober 2026** | **Poin F disetujui:** satu aksi penyimpanan menggunakan penanda internal yang sama saat retry, termasuk ketika respons sukses tidak sampai. Retry tidak menambah laporan atau menjalankan ulang Edit yang sudah berhasil. Penanda bukan Kode Unit dan bukan isian user. Laporan baru dengan tanggal/atribut identik tetap diterima. Perilaku rinci, contoh pengujian, dan batas setelah form ditinggalkan diatur pada 7.4.4; skema bisnis tetap 29 kolom. |
| **2.7 — benturan Edit & setelah simpan, 18 Oktober 2026** | Form Edit lama tidak boleh menimpa perubahan dari tab lain; versi catatan diverifikasi server sebelum pembaruan. Setelah Input Progres/Selesai dipastikan berhasil, user tetap di Input Monitoring, Kebun dan tanggal pilihan dipertahankan, seluruh isian alat dikosongkan. Edit tetap diselesaikan di Data Monitoring. Frasa hak akses "profil pribadi saja" dihapus karena User Kebun/Viewer tidak memiliki profil pribadi. |
| **2.7 — batas Admin, 19 Oktober 2026** | Admin tidak menginput laporan operasional dan tidak boleh mengedit/menghapus laporan User Kebun, termasuk status Progres/Selesai. Menu Input Monitoring hanya untuk User Kebun; laporan operasional pada sisi Admin bersifat baca-saja. Mendapatkan laporan dalam file disebut **Export/Unduh Laporan**, bukan Import; file merupakan salinan dan tidak mengubah data monitoring sumber. Kewenangan pengelolaan Master/Akses tetap terpisah. KPI jumlah laporan/aset dan usulan Admin lain belum diputuskan pada revisi ini. |
| **2.7 — Executive Dashboard, 19 Oktober 2026** | Halaman utama berisi angka ringkas BBM, laporan per lima Jenis Alat, dan laporan per empat Kondisi, tanpa Search atau detail laporan/status. Filter Tanggal ditambahkan; default hari ini menurut Asia/Jakarta; CRO → Regional → Kebun membatasi pilihan turunannya. Pemilik memilih **jumlah laporan seluruh periode**, bukan aset unik: 12 aset × 30 hari pelaporan = 360 laporan sebelum pembatasan status/filter. Jenis visualisasi dan opsi salinan Google Sheets belum diputuskan; Excel/PDF/Print tetap acuan unduh. |
| **2.7 — persetujuan Executive Dashboard, 19 Oktober 2026** | Pemilik menyetujui label **Total Estimasi Kebutuhan BBM**, basis jumlah laporan seluruh periode, default hari ini dan seluruh perilaku filter. Label hitungan diperjelas sebagai **Jumlah Laporan Alat**, bukan aset unik. Visualisasi ditetapkan **dua diagram batang horizontal**, masing-masing per Jenis Alat dan per Kondisi. Keluaran ditetapkan **Excel (.xlsx), PDF, dan Print**; salinan Google Sheets tidak dimasukkan dalam lingkup yang disepakati. Keputusan ini menggantikan status usulan pada revisi Executive sebelumnya; rincian halaman Admin lain tetap dibahas terpisah. |
| **2.7 — pemuatan Executive & hak Viewer, 19 Oktober 2026** | Pemilik menyetujui **Muat Ulang**, waktu terakhir pengambilan data, pemuatan saat halaman dibuka/filter berubah, pengabaian respons lama, pembaruan angka/grafik bersama, serta pembedaan gagal memuat dari hasil 0. Ekspor memakai hasil ringkasan, filter, dan waktu data yang sama dengan tampilan yang dipilih. **Viewer juga boleh Excel (.xlsx), PDF, dan Print**; larangan ekspor Viewer sebelumnya digantikan tanpa memberikan hak Input/Edit/Hapus, Master, Akses, Pengaturan, atau melihat Log Aktivitas. |
| **2.7 — navigasi nasional, 19 Oktober 2026** | Pemilik menghapus menu/halaman **Ringkasan Nasional** karena ringkasan tersebut telah tercakup dalam Executive Dashboard. **Analisis Nasional tidak dihapus**, karena merupakan menu berbeda yang rinciannya masih ditinjau. Fokus pembahasan berlanjut ke Monitoring Alat; penjelasan atau usulan berikutnya tidak otomatis menjadi spesifikasi final halaman-halaman tersebut. Tidak mengubah data, kode, hak akses, atau ketentuan Executive/User Kebun. |
| **2.7 — Monitoring Alat Admin/Viewer, 19 Oktober 2026** | Pemilik menyetujui seluruh saran analisis nomor **1–7**. Tiga halaman ditetapkan: **Dashboard** dengan matriks Rincian × Kondisi dan grafik pendamping, **Data Monitoring** individual dengan Progres/Selesai dan Detail baca-saja, serta **Rekap** agregat wilayah/Rincian khusus Selesai. Filter dan default bulan berjalan/Tanggal kosong, tanpa Search, Lihat Data membawa konteks/Selesai, batas makna data, serta pemuatan/pagination/ekspor seluruh hasil filter ditetapkan pada 7.6.3–7.6.8. Ketentuan Executive dan User Kebun tidak berubah; persetujuan kebutuhan bukan jaminan keamanan/performa implementasi. |
| **2.7 — pagination Data Monitoring, 21 Oktober 2026** | Pemilik menyetujui penegasan konsistensi antarhalaman Data Monitoring Alat Admin/Viewer (#79). Jumlah hasil dan baris pada seluruh halaman merujuk satu hasil pemuatan yang konsisten. Jika hasil tersebut tidak tersedia atau konsistensinya tidak dapat dipastikan lagi, beri pemberitahuan dan minta **Muat Ulang**; setelah pemuatan berhasil kembali ke halaman pertama dengan filter tetap. Jangan mencampur halaman dari versi hasil berbeda. Mekanisme internal ditentukan pada tahap teknis tanpa kolom bisnis baru atau perubahan alur User Kebun. |
| **2.7 — Master Alat & Rekap lengkap, 21 Oktober 2026** | #80–#84 menggantikan ketentuan lama yang bertentangan: satu baris Master Alat Kebun mewakili satu aset, ditambahkan lewat Type Unit dan Berlaku Mulai tanpa Jumlah/Kode Unit. Footer menyebut jumlah aset Rincian pada Kebun. User memilih Type dari master Kebun/Rincian. Executive menampilkan aset per lima Jenis; Dashboard Monitoring menampilkan aset per Rincian di atas matriks laporan. Jumlah aset selalu posisi hari ini, bukan mengikuti periode laporan atau dijumlahkan antarhari. BBM/Kondisi tetap dari laporan Selesai periode aktif. Rekap khusus Admin/Viewer berubah dari agregat menjadi daftar individual Selesai dengan 22 kolom; Tanggal Input berarti tanggal operasional. Rekap User tetap kedua status. Batas keputusan yang belum selesai dicatat pada 10.2.5. |
| **2.7 — pembeda Type & batas Nonaktifkan, 21 Oktober 2026** | #85: Admin memberi Type pembeda untuk setiap aset dalam Kebun + Rincian yang sama; nama Type sama lintas Kebun/Rincian tetap boleh. Nonaktifkan dengan tanggal berlaku dibahas berikutnya, belum menetapkan mekanisme/pengurangan stok. Ini bukan pengembalian Kode Unit atau larangan beberapa laporan harian pada aset yang sama. |
| **2.7 — Hapus master bertanggal berlaku, 21 Oktober 2026** | #86 menggantikan status tertunda tentang dasar pengeluaran aset. Tombol **Hapus** di kiri baris membuka penetapan tanggal berlaku dan konfirmasi. Tanggal 10 berarti mulai 10 tidak lagi aktif/dihitung; sampai 9 tetap berlaku. Laporan tanggal sebelumnya tidak dihapus/dikeluarkan dari perhitungan Selesai. Admin memastikan laporan sudah diterima secara manual; tidak menambah sistem persetujuan atau pengecekan kelengkapan otomatis. Aturan Edit/susulan User sebelum tanggal penghapusan dipertahankan. Koreksi/pembatalan jadwal, penghapusan mundur yang bertabrakan dengan laporan, dan rincian teknis belum ditetapkan. |
| **2.7 — penegasan review User B/C, 21 Oktober 2026** | #87–#88: Type hanya dipilih dari Master Alat Kebun yang disimpan Admin di spreadsheet, tidak diisi langsung oleh User. Aset/Type sama dilaporkan lagi setiap hari dengan Record ID laporan baru, bukan membuat aset baru/menimpa hari sebelumnya. Uraian Kegiatan Unit opsional pada Input/Edit, Progres/Selesai, seluruh kondisi/status operasional; Keterangan Rusak tetap wajib jika kondisi rusak. Redaksi lama pada 7.2/7.4/7.5.1/rekap diperjelas. Hubungan satu aset–banyak laporan dijelaskan konseptual, bukan penetapan lokasi penyimpanan relasi teknis. |
| **2.7 — sheet penghubung disetujui, 21 Oktober 2026** | #89 menetapkan solusi RELASI_LAPORAN_ASET dengan dua kolom RECORD_ID dan ID_MASTER_ALAT, terpisah dari 29 kolom laporan tetapi dalam file spreadsheet yang sama dengan master/laporan. Input membuat pasangan; Edit mempertahankan Record ID dan memperbarui pasangan bila aset diganti; Hapus laporan menghapus pasangan, bukan aset. Hapus master bertanggal berlaku mempertahankan laporan/relasi historis. Validasi server, penguncian akses tulis, batch atomik, retry, audit, pembacaan berkelompok, dan skenario uji ditetapkan pada 7.3.1. Ini menggantikan status lokasi relasi yang sebelumnya belum ditentukan, tanpa membuat sheet aktual/kode/migrasi atau menambah field User. |
| **2.7 — benturan tanggal Hapus & menu User, 21 Oktober 2026** | #90: tolak penetapan Tanggal Penghapusan H jika aset memiliki laporan tersimpan dengan tanggal operasional ≥ H, baik Progres maupun Selesai. Pemeriksaan menurut ID master/penghubung, dalam penguncian bersama dengan mutasi laporan; penolakan tidak mengubah master/laporan/relasi. Bukan pemeriksaan kelengkapan harian. #91: tiga menu kerja User berurutan **Input Harian, Monitoring, Rekap Kebun** pada desktop/mobile; tidak ada Dashboard User atau menu BBM terpisah. Logout tetap aksi keluar dengan konfirmasi, bukan halaman laporan keempat. Isi/validasi/filter tiap halaman tetap. Koreksi/pembatalan jadwal Hapus dan batas tanggal mundur yang tidak bertabrakan belum ditetapkan. |
| **2.7 — Hapus berbasis versi & koreksi jadwal mendatang, 21 Oktober 2026** | #92: saat Hapus Permanen, muat laporan terbaru beserta versi untuk konfirmasi; server memeriksa ulang versi dalam lock sebelum menghapus laporan/relasi bersama. Versi berubah → tolak, muat ulang, konfirmasi kembali; retry tidak menghapus laporan lain atau menghidupkan kembali data. #93: Admin boleh mengubah/membatalkan jadwal Hapus **sebelum berlaku** melalui konteks master yang sama, dengan konfirmasi berbeda dari Batal dialog. Periksa tanggal server saat commit, versi master, dan benturan laporan; catat perubahan/audit dan invalidasi cache. ID aset, laporan, serta relasi tetap. Tidak menetapkan pemulihan aset setelah H berlaku, mutasi, atau izin tanggal mundur; sisa batas tetap 10.2.5. |
| **2.7 — persetujuan review Admin A/B, 21 Oktober 2026** | #94: koreksi master terbatas pada Type Unit/Berlaku Mulai, mempertahankan ID aset, memeriksa keunikan dan seluruh laporan Progres/Selesai, tanpa mengganti histori otomatis. #95: kode/hubungan wilayah yang sudah dipakai tidak diubah/dihapus sebagai jalan pintas; penambahan baru tetap diperbolehkan dan histori wilayah nonaktif tetap tersedia pada filter laporan Admin/Viewer. Pengamanan versi/lock/retry/audit/cache tetap. Pemilik menunda pembahasan C (Admin mengunci aksesnya sendiri) dan D (siklus aset setelah H berlaku); tidak menetapkan guard atau mekanisme pemulihan/mutasi baru untuk keduanya. |
| **2.7 — persetujuan review Admin C, 22 Oktober 2026** | #96: cegah penonaktifan/penghapusan/perubahan Role yang menghilangkan satu-satunya akses Admin aktif, melalui validasi server. #97: ganti password Admin memerlukan password lama, baru, dan konfirmasi; commit konsisten mencabut hanya sesi Admin lama dan meminta login ulang. Tidak tersedia reset/pemulihan password Admin, termasuk melalui teknisi atau role baru; risiko kehilangan akses kelola bila lupa diterima. Hak reset password User Kebun/Viewer tetap. Kredensial/sesi User/Viewer, laporan, aset, dan penghubung tidak diubah oleh aksi terhadap Admin. D tetap ditunda. |
| **2.7 — penajaman Monitoring Admin dan Master Alat, 22 Oktober 2026** | #98–#103: wilayah filter bukan Status Aktif; grafik Dashboard batang horizontal bertumpuk empat Kondisi dalam jumlah laporan; unduhan Data Monitoring 10 kolom tanpa Detail; Rekap Admin/Viewer 23 kolom dengan Keterangan Rusak setelah Kondisi dan format keluaran mempertahankan makna data; penanda jadwal Hapus pada sel Aksi tanpa kolom tambahan; tanggal Hapus harus setelah Berlaku Mulai, termasuk koreksi tanggal mulai. Perbedaan aset/laporan ditegaskan benar. Penjelasan urutan CRO dan siklus aset lanjutan diminta untuk dibahas, bukan persetujuan aturan baru. User, penyimpanan 29 kolom, penghubung dua kolom, akses Admin, serta modul Monitoring BBM tidak diubah. |
| **2.7 — persetujuan urutan CRO dan batas Hapus/perpindahan, 22 Oktober 2026** | #104: CRO 1 → 2 → … → 10 secara numerik, bukan urutan teks CRO 1 → 10 → 2; identitas/hierarki tidak berubah. #105: setiap aksi baru menetapkan/mengubah H wajib H > hari server Asia/Jakarta saat commit dan H > Berlaku Mulai; tidak menerima hari ini atau mundur, termasuk dialog melewati tengah malam. #106: tidak ada fitur mutasi; pengeluaran dari asal dan pendaftaran pada penerima memakai dua aksi manual, ID master penerima baru, tanpa pemindahan laporan/hubungan lama. Contoh J3 menegaskan laporan 1–9 Juni tetap ada dan Type tidak sah untuk tanggal operasional mulai 10; tidak meminta/mengizinkan reaktivasi. Koreksi setelah H berlaku (J2) masih memerlukan penjelasan/keputusan. |
| **2.7 — J2 menjadi keterbatasan proyek, 22 Oktober 2026** | #107: pemilik menegaskan penghapusan sesuai tanggal berjalan benar; kesalahan tanggal yang dilakukan Admin dan baru disadari sesudah jadwal berlaku menjadi keterbatasan proyek, bukan fitur koreksi/pemulihan tertunda. Ubah/Batalkan Jadwal hanya sebelum H, diperiksa pada waktu commit. Sesudah H tidak ada koreksi atau pengaktifan kembali melalui aplikasi. Histori laporan sebelum H dan alur User tetap; tidak menyimpulkan seluruh Admin/implementasi bebas cacat atau mengubah batas lain. |
| **2.7 — tanggung jawab pendataan sebelum aktif, 22 Oktober 2026** | #108: pemilik menetapkan salah daftar aset sebelum aktif sebagai tanggung jawab manusia/Admin dan keterbatasan proyek. Tidak menyediakan pembatalan pendaftaran tersimpan, Undo Tambah, atau Hapus permanen master khusus. Edit Type/Berlaku Mulai serta jadwal Hapus tetap sesuai aturan, bukan dihapus kewenangannya atau dilonggarkan validasinya. Batal form sebelum commit tetap tidak membuat master. Poin ini selesai sebagai batas cakupan, bukan fitur tertunda atau jaminan bebas kesalahan data. |
| **2.7 — penajaman Monitoring BBM, 22 Oktober 2026** | #109: Dashboard BBM dan Rekap BBM memakai tambahan filter Tanggal operasional serta Jenis Alat, tanpa filter Rincian. Rekap memuat Tanggal Input, Nama Kebun, Rincian Alat, Jenis Alat, Type Unit, dan Total Pemakaian BBM dengan penjelas Estimasi Kebutuhan BBM/Liter. Pemilik memilih satu baris per tanggal + Kebun + Rincian + Type tersimpan, dengan Liter laporan Selesai dijumlahkan; bukan satu baris per laporan. Istilah Jumlah unit berkontribusi diganti Jumlah Laporan Berkontribusi tanpa mengganti rumus hitungan laporan positif. Bentuk grafik masih akan dibahas; tidak menetapkan grafik baru atau mengubah input, master, skema, maupun hak akses. |
| **2.7 — persetujuan grafik BBM, 22 Oktober 2026** | #110: pemilik menyetujui diagram batang horizontal biasa per Jenis Alat dan per Rincian Alat, serta grafik garis tren bulanan saat Kuartal/Tahun dipilih dan Tanggal kosong. Jika satu Tanggal dipilih, tren bulanan tidak ditampilkan; total dan komposisi mengikuti tanggal tersebut. Batang mengukur estimasi Liter Selesai, bukan empat Kondisi/jumlah aset/persentase. Grafik per Rincian mengikuti filter Jenis tanpa filter Rincian tambahan. Default dan detail penyajian/keluaran BBM tetap perlu ditinjau; bukan final seluruh modul/aplikasi atau perubahan alur User/master. |
| **2.7 — persetujuan review BBM A–F, 22 Oktober 2026** | #111: default Tahun/Bulan berjalan, Tanggal/Kuartal kosong dan wilayah/Jenis Semua pada kedua halaman; Jumlah Laporan Berkontribusi menjadi teks kecil di bawah total Dashboard; Muat Ulang/waktu pengambilan sukses/respons terbaru/gagal bukan 0; filter → kelompokkan → jumlahkan → urutkan → pagination. Urutan CRO numerik/Regional/Kebun/Jenis-Rincian/tanggal/Type; keluaran Dashboard berisi ringkasan/tabel Excel atau grafik PDF/Print yang sama, Rekap enam kolom seluruh kelompok. Ekspor mengikat filter/hasil/waktu tanpa penggantian sumber diam-diam. Redaksi kesamaan total diperbaiki menjadi jumlah nilai Liter, bukan jumlah batang. A–F diselesaikan sebagai kebutuhan; implementasi/tata cetak/uji beban tetap harus diverifikasi, tanpa perubahan User/master/skema. |
| **2.7 — penghapusan empat menu Rekap terpisah, 22 Oktober 2026** | #112: pemilik menghapus Rekap CRO, Rekap Regional, Rekap Bulanan, dan Rekap Tahunan sebagai fitur/halaman/navigasi terpisah. Menggantikan pemulihan Rekap CRO pada #25 tanpa menghapus riwayatnya. Filter CRO/Regional/Bulan/Tahun pada halaman yang telah disepakati tetap; kebutuhan melihat/mengekspor laporan berdasarkan wilayah/periode memakai halaman tersebut sesuai aturannya. Export Laporan dan Analisis Nasional tetap ada dan tidak otomatis difinalkan. Tidak menambah format/perbandingan baru atau mengubah sumber, User, master, BBM, skema dan hak keluaran. |
| **2.7 — hapus Export Laporan dan Analisis Nasional, 22 Oktober 2026** | #113: pemilik menghapus kedua halaman/navigasi karena tidak membutuhkan area terpisah dari dashboard/monitoring/rekap yang sudah memiliki filter dan unduhan. Kelompok Laporan & Analisis ikut dihapus setelah tidak ada submenu. Menggantikan bagian keputusan/riwayat sebelumnya yang masih mempertahankan kedua menu. Keluaran tetap Excel/PDF/Print pada tiap halaman yang sudah disepakati, bukan pusat unduhan baru. Rancangan analisis/perbandingan dan ilustrasi sebelumnya tidak menjadi cakupan implementasi atau fitur tertunda; tidak dipindahkan diam-diam ke halaman lain. Alur User, master, BBM, laporan, skema dan hak akses tetap. |
| **2.7 — Master Wilayah dan akses Kebun terpadu, 22 Oktober 2026** | #114: satu halaman Master CRO, Regional & Kebun dengan tiga tab CRO → Regional → Kebun sesuai ilustrasi; CRO memakai sepuluh acuan resmi baca-saja, Regional/Kebun memiliki daftar/filter bertingkat. #115: Tambah Kebun sekaligus menetapkan Password/Konfirmasi Password User Kebun dalam satu form/proses simpan; navigasi Master Akses dihapus. Penggabungan tampilan bukan penghapusan data akses internal, penggabungan status wilayah/akun, atau penambahan aset/laporan otomatis. Identitas dan satu akun Kebun dibuat konsisten; password tidak ditampilkan/disimpan sebagai teks biasa dan Edit identitas tidak menggantinya. Penempatan kelola akses Admin/Viewer dan penjelasan wilayah/status lanjutan masih akan dibahas; pengamanan yang telah disepakati tetap. Hanya PRD berubah. |
| **2.7 — persetujuan Master Wilayah A–E dan Tambah CRO, 22 Oktober 2026** | #116 menambahkan Tambah CRO pada tab CRO; sepuluh CRO tetap data awal resmi, bukan batas maksimum. Tidak membuka Edit/Hapus/Nonaktifkan CRO. #117–#120 menetapkan kode unik sebagai identitas, koreksi nama dan batas Hapus wilayah terpakai, dua status yang berbeda beserta default Kebun/dampak induk, dan alur Reset Password Kebun. #121 menempatkan pengelolaan akses global di Pengaturan, tanpa menghidupkan navigasi Master Akses. Gagasan satu Super Admin yang mengelola akun Admin/Viewer masih tentatif; jumlah akun, login, kewenangan dan perubahan terhadap #96–#97 belum diputuskan. Hak/pengamanan yang berlaku tidak dicabut. Tidak mengubah kode, ilustrasi, sheet aktual atau data. |
| **2.7 — penegasan review Master Wilayah, 22 Oktober 2026** | #122: pemilik menjaga konsistensi kode, umumnya huruf kapital; usulan trim/kapitalisasi otomatis tidak ditambahkan, tanpa mencabut validasi unik yang sudah tetap. #123: laporan baru mengambil nama master terbaru di server berdasarkan kode sesi; laporan lama tidak ditulis ulang dan koreksi nama tidak memaksa logout. #124: Nonaktif vs simpan User mengikuti urutan commit server, dengan pemeriksaan akses terbaru dalam penguncian bersama; respons hilang bukan bukti perubahan gagal. Batas Tambah CRO/induk terpakai/Hapus wilayah tetap, tidak membuka fitur baru. Super Admin tetap ditunda dan tidak difinalkan pada revisi ini. Hanya PRD berubah. |
| **2.7 — penjelasan blokir login dan penegasan histori, 23 Oktober 2026** | #125: pemilik menyetujui penjelasan alasan User tidak dapat login ketika akun Kebun aktif tetapi Regional nonaktif. Pesan menyatakan sebab dan langkah menghubungi Admin; bukan status baru, pengaktifan akses atau perubahan hak. Penyebab berasal dari pemeriksaan server dan tidak menjadi pengungkapan status sasaran lain pada permintaan tidak terverifikasi. Pemilik menegaskan nama laporan lama tidak perlu diubah karena mempertahankan histori; #123 dan identitas berdasarkan kode tetap, tanpa perubahan data. Super Admin masih ditunda. |
| **2.7 — Master Rincian Alat dinamis, 23 Oktober 2026** | #126–#130: nama navigasi menjadi Master Rincian Alat tanpa tab Dropdown Sistem; referensi internal dan dropdown form tetap. Admin menambah Nama/Jenis/Warna dalam lima Jenis yang tetap dan mengubah warna melalui pratinjau. Sebanyak 23 Rincian menjadi data awal, bukan batas maksimum. Nama dan warna antar-Rincian unik; Rincian baru ditempatkan di akhir kelompok Jenisnya, tanpa mengubah urutan relatif data awal. Penambahan klasifikasi tidak menambah aset; User tetap memilih Type aset yang didaftarkan Admin. Warna semantik, histori laporan dan unduhan terdahulu tidak berubah. Tidak membuka Hapus, Nonaktifkan, Edit nama, pemindahan Jenis atau pengurutan manual. |
| **2.7 — Log, password dan Logout disetujui, 23 Oktober 2026** | #131–#135: pemilik menyetujui saran Log Aktivitas serta cakupan Logout. Log khusus Admin, baca-saja, default hari ini, filter rentang tanggal/Role/aktivitas/Kebun sasaran, Detail/Muat Ulang/pagination; waktu kejadian dan hasil terverifikasi, tanpa rahasia/pemulihan laporan atau penghapusan otomatis. Klarifikasi pemilik: Pengaturan difokuskan pada ganti password Admin dan reset Viewer, bukan pemindahan reset User Kebun dari Master Wilayah. Logout biasa per sesi termasuk tab yang memakai sesi sama, tidak mencabut sesi berbeda atau akses pengguna lain. Aksi tersimpan tetap; hasil Logout server belum pasti tidak dinyatakan berhasil. Super Admin, durasi sesi/Remember Login dan kebijakan arsip log belum diputuskan. |
| **2.7 — nama historis dan label kelompok disetujui, 23 Oktober 2026** | #136: baris Rekap User menggunakan NAMA KEBUN tersimpan, header/konteks boleh memakai master terbaru berdasarkan kode sesi. #137: nama pada satu kelompok Rekap BBM dipilih dari laporan Selesai dengan TIMESTAMP INPUT terbaru di kelompok/hasil filter yang sama; waktu sama memakai Record ID sebagai pembeda stabil. Tetap satu baris per tanggal operasional + Kode Kebun + Rincian + Type tersimpan; nama tidak ditambah ke kunci. Tidak menulis ulang histori, mengubah total Liter, menambah kolom atau mengesahkan saran parameter akses. |
| **2.7 — parameter akses disetujui, 25 Oktober 2026** | #138: sesi biasa maksimal 8 jam sejak login dan 30 menit tidak aktif. #139: Remember Login default tidak dicentang; maksimal 7 hari sejak login dan 24 jam tidak aktif, hanya menyimpan pengenal sesi. Batas yang lebih dahulu tercapai mengakhiri sesi; aktivitas tidak menggeser batas absolut atau memulihkan sesi habis. #140: password 15–64 karakter, peka huruf besar/kecil, spasi bermakna, tanpa kewajiban kombinasi/rotasi berkala, menolak password umum/mudah ditebak. #141: lima kegagalan login berturut-turut memberi jeda 5 menit per akses, bukan Nonaktif/pencabutan sesi. Aturan server dan pengujian pada 6.3/12.6/12.7; tidak mengubah tiga role, lokasi reset, risiko tanpa pemulihan Admin atau data operasional. |
| **2.7 — revisi minimum password, 25 Oktober 2026** | #142: pemilik merevisi minimum password dari 15 menjadi 8 karakter agar lebih mudah diingat. Rentang yang berlaku kini 8–64 karakter untuk Admin, Viewer dan User Kebun; bukan harus tepat delapan. Hanya batas minimum #140 yang digantikan. Aturan kapital/spasi, konfirmasi, penolakan password umum/mudah ditebak, tanpa kombinasi/rotasi wajib, penyimpanan hash/salt, lokasi ganti/reset, durasi sesi dan jeda login tetap. Angka 15 pada riwayat/keputusan awal bukan validasi yang dijalankan bersamaan. Tidak mengubah kredensial aktual/kode atau membuka pemulihan Admin. |
| **2.7 — persetujuan B/D dan redaksi, 26 Oktober 2026** | #143 keadaan awal Input, #144 filter per halaman selama sesi tanpa autosave form, #145 menolak Super Admin, #146 redaksi/pemisahan riwayat. A/C/E/F masih penjelasan, bukan persetujuan baru. Tidak mengubah kode, data atau kredensial; belum final v2.8. |
| **2.7 — penegasan lanjutan 26 Oktober 2026** | #147–#154: Monitoring User lima kolom, tanggal operasional tetap untuk laporan, validasi Tahun/teks/hasil Liter; database baru dan satu Admin awal tanpa rahasia dalam dokumen, pembuatan satu Viewer pertama oleh Admin, log disimpan tanpa penghapusan/arsip/ekspor. Type/Rincian dropdown User; batas panjang master keduanya belum disetujui. Hanya PRD berubah, bukan akun/kode/sheet aktual atau migrasi. |
| **2.7 — hasil review menyeluruh, 26 Oktober 2026** | #155–#158: tidak ada pemakaian memakai Meter 0,00 agar Liter otomatis 0,00; Nama Rincian/Type master maksimal 100 karakter; Periode turunan bukan kolom ke-30; kapasitas merupakan target yang perlu diuji. Dropdown User, skema, formula, hak akses dan batas proyek tetap. Hanya PRD berubah, tanpa kode/akun/data aktual. |
| **2.7 — landasan teknis disetujui, 26 Oktober 2026** | #159–#162: META_LAPORAN/HASIL_KIRIMAN terpisah dan batch laporan/relasi/versi/hasil/audit; paket ringkasan sementara/verifikasi versi daftar dan keluaran; penyiapan database baru/master/satu Admin terlindungi; uji pada setiap tahap. Landasan Desain Teknis/Checklist di 13.3, tanpa perubahan alur bisnis/skema/role atau pembuatan kode/akun/data aktual. |
| **2.7 — perapihan rujukan dan penjelasan pelaksanaan disetujui, 26 Oktober 2026** | #163: pemilik menyetujui lima penjelasan/solusi berupa perapihan rujukan Admin, metadata/versi/retry, konsistensi layar/pagination/ekspor, penyiapan database/Admin dan pengujian. Memperjelas #159–#162 pada 13.3, termasuk makna bukti aksi terdahulu, verifikasi sepanjang pembacaan, penyiapan terputus tanpa reset dan pembagian PRD/Desain Teknis/Checklist. Bukan fitur/role baru, finalisasi v2.8 atau pelaksanaan pembuatan berkas pendamping/kode/akun/database/pengujian. |
| **2.7 — tujuh perapihan dan pemadatan rangkuman disetujui, 26 Oktober 2026** | #164: pemilik menyetujui pemisahan token UI/semantik dan warna Rincian, perbaikan penyebutan CRO nonaktif, pembersihan frasa Admin masih ditinjau/Search tersisa, penghapusan metrik faktor rata-rata yang tidak dipakai, pembersihan catatan out-of-scope BBM lama, serta peringkasan pengulangan. Bagian 15 dari 131 menjadi 22 aturan inti dengan rujukan; catatan status dipusatkan pada 17 dan acuan mockup diselaraskan. Detail fitur/validasi/hak tetap, seluruh keputusan terdahulu dipertahankan; bukan perubahan kode/database atau finalisasi v2.8. |
| **2.8 — Final, 26 Oktober 2026** | #166: pemilik menyatakan PRD sudah fix dan meminta penetapan v2.8 serta folder baru untuk uji coba/pembuatan UI. Seluruh ketentuan sampai #165 menjadi dasar versi final tanpa perubahan bisnis, hak, rumus atau skema. Dokumen final ditempatkan pada Fix Version 2.8 dengan kerangka ui/uji-coba; versi 2.7 tetap arsip. Finalisasi dan penyiapan folder bukan pembuatan aplikasi/backend/database atau hasil uji lulus. |
| **2.8 — Penetapan logo, 27 Oktober 2026** | #167: pemilik memberikan logo_agrinas_palma_nusantara.jpeg dan menetapkannya untuk sistem. Aset sumber dipertahankan; UI memakai salinan identik dengan proporsi/warna/gambar utuh pada Login dan navigasi sesuai layout. Palet UI dan aturan bisnis tetap; versi tetap v2.8 Final. |

### B.2 Jejak Keputusan #1–#167

#### Dari revisi v2.1 (final, tidak berubah)

| # | Topik | Keputusan Final |
|---|---|---|
| 1 | Hak Hapus User | Ketentuan awal tanpa Hapus User **digantikan oleh keputusan #47 (18 Oktober 2026)**: User Kebun boleh Hapus Permanen catatan Kebun sesinya melalui Data Monitoring. Hak Hapus nasional Admin kemudian **dicabut untuk laporan operasional User Kebun oleh keputusan #61 (19 Oktober 2026)**. Viewer tidak memiliki hak Hapus. |
| 2 | Istilah "BADANG" | Nama alat berat yang sah (bukan salah ketik). |
| 3 | Status Penginput Alat Berat | Hanya 2 nilai: **Selesai** dan **Progres**. |
| 4 | Menu "Rekap CRO" | **Dihapus** dari sidebar. |
| 5 | Hak Export/Print/Import untuk User | **Ditiadakan** — tidak ada sama sekali. |
| 6 | Cakupan peran Viewer | **Selalu nasional** (tidak ada varian per-kebun/regional). |
| 7 | Platform/Database | **Tetap Google Sheets + Apps Script.** |
| 8 | Modul "BBM" | Dikonfirmasi memang **Monitoring BBM Alat Berat**. *(Disupersedes oleh keputusan #31 pada v2.7: diredefinisi sebagai agregasi total liter, bukan modul input.)* |
| 9 | Kolom "Keterangan Rusak" | **Wajib** jika Kondisi = Rusak (Ringan/Sedang/Berat); **opsional** jika Baik. *(Dikonfirmasi ulang pada v2.2, lihat poin 12.)* |
| 10 | Multi-kebun per akun User | **Tidak diperbolehkan** — 1 akun User hanya mengelola 1 Kebun. |

#### Baru pada v2.2

| # | Topik | Keputusan Final |
|---|---|---|
| 11 | **Struktur akses Regional vs Kebun** *(koreksi atas usulan v2.1 Bagian 5.3)* | Login peran **User tetap terikat ke 1 KEBUN** (langsung masuk ke kebunnya sendiri, persis seperti v1.0) — **bukan** ke Regional (kelompok kebun). **"Regional" hanya berfungsi sebagai dimensi/opsi filter tampilan di Dashboard Admin dan Viewer** — untuk melihat data secara nasional, per-Regional (gabungan beberapa kebun), atau per-Kebun spesifik. |
| 12 | Kolom "Keterangan Rusak" *(re-konfirmasi)* | Sama seperti poin 9 — wajib jika Kondisi Rusak (Ringan/Sedang/Berat), opsional jika Baik. Tidak ada perubahan; sudah benar di v2.1. |
| 13 | Filter Dashboard Admin (referensi screenshot) | Filter bar terdiri dari: **Bulan, Kuartal, Tahun, Regional, Kebun** — **TIDAK ada "Semester"** (ada di screenshot referensi tapi eksplisit tidak dipakai). "CRO" yang muncul di screenshot referensi **diganti menjadi "Kebun"**, konsisten dengan keputusan poin 4 (CRO dihapus). Detail di Bagian 7.6. |

#### Baru pada v2.3 (Final)

| # | Topik | Keputusan Final |
|---|---|---|
| 14 | Status "Progres" vs KPI agregat | **Dikecualikan.** Hanya data berstatus **Selesai** yang dihitung ke total estimasi BBM dan jumlah laporan per Kondisi di Dashboard Admin. Pada Executive Dashboard, hitungan merupakan jumlah laporan dalam periode sesuai #65, bukan aset fisik unik. Data Progres tetap tersimpan & tampil sebagai baris individual di tabel data, tapi tidak ikut dijumlahkan ke kartu KPI agregat. |

#### Baru pada v2.4 (Final)

| # | Topik | Keputusan Final |
|---|---|---|
| 15 | Global Filter periode | **Tahun wajib**. Pengguna memilih **Bulan atau Kuartal** secara eksklusif; keduanya tidak dapat aktif bersamaan. |
| 16 | Cakupan Global Filter | Semua dashboard dan laporan yang tersedia mengikuti konteks Tahun/periode/Regional/Kebun aktif; **disempurnakan di v2.5:** User Kebun selalu terkunci ke satu Kebun pada sesi login-nya. |
| 17 | Snapshot lintas bulan | Ketentuan snapshot bulanan terdahulu **digantikan oleh keputusan #42**: data berupa catatan harian. Jumlah entri lintas hari/bulan tidak boleh dianggap sebagai jumlah aset fisik unik. |

#### Baru pada v2.5 (Final)

| # | Topik | Keputusan Final |
|---|---|---|
| 18 | Peran pengguna | Peran final adalah **Admin**, **User Kebun**, dan **Viewer**. Tidak ada peran User Regional; Regional hanya struktur organisasi dan filter tampilan. |
| 19 | Jalur login | User Kebun memilih Regional → Kebun → Password. Admin memilih Role Admin → Password; Viewer memilih Role Viewer → Password. Regional dan Kebun tidak ditampilkan atau diwajibkan untuk Admin/Viewer. |
| 20 | Pengguna Kebun | **Diperjelas keputusan #45:** setiap Kebun memiliki satu akun dan satu pengguna operasional. Login tetap Regional → Kebun → Password. Audit mengidentifikasi aktor sebagai User Kebun beserta Kebunnya; user dapat mengedit seluruh data Kebunnya sendiri. |
| 21 | Kode Unit & record ID | Ketentuan awal v2.5: Kode Unit dibuat otomatis saat registrasi unit fisik. **Digantikan oleh keputusan #33–#34 (17 Oktober 2026): Kode Unit dihapus; hanya Record ID internal yang dibuat otomatis untuk setiap entri monitoring.** |
| 22 | Grafik periode | Ketentuan kartu jumlah unit dari snapshot bulan terakhir **digantikan oleh keputusan #42**. Grafik periode membaca catatan harian dalam periode aktif; hitungan entri tidak mengidentifikasi jumlah aset fisik unik. Definisi KPI aset fisik Admin/Viewer perlu ditetapkan tersendiri pada pembahasan dashboard. |
| 23 | Kalibrasi BBM | Ketentuan awal v2.5: evaluasi konsumsi melalui Master Kalibrasi Unit. **Digantikan oleh keputusan #35 dan #37 (17 Oktober 2026): user mengisi nilai meter dan faktor konsumsi untuk menghasilkan estimasi liter otomatis; ketergantungan pada kalibrasi per Kode Unit dibatalkan.** |

**Catatan penting:** Regional adalah kelompok Kebun untuk struktur organisasi, login User Kebun, dan filter tampilan. Regional bukan peran pengguna dan tidak memberikan hak akses lintas-Kebun.

#### Baru pada v2.6 (Final)

| # | Topik | Keputusan Final |
|---|---|---|
| 24 | **CRO — level hierarki baru** | Ditambahkan level **CRO** di atas Regional: **1 CRO menaungi beberapa Regional** (lihat daftar 10 CRO di Bagian 4 & 10.1). CRO bersifat **murni struktur organisasi & dimensi filter tampilan** — sama seperti Regional — **bukan** level akses/login baru. Login User Kebun **tidak berubah** (tetap Regional → Kebun → Password, tanpa CRO). |
| 25 | Menu **"Rekap CRO"** | **Dipulihkan.** Keputusan #4 (v2.0: "Rekap CRO dihapus dari sidebar") **disupersedes** — saat itu istilah CRO belum didefinisikan dan dianggap salah ketik. Kini CRO memiliki definisi & daftar resmi, sehingga "Rekap CRO" kembali relevan dan ditambahkan ke sidebar Laporan & Analisis, sejajar dengan "Rekap Regional". |

#### Baru pada v2.7 (Final — resolusi konflik PRD vs mockup UI)

| # | Topik | Keputusan Final |
|---|---|---|
| 26 | **Hirarki dokumen** | **PRD adalah sumber kebenaran tunggal.** Mockup UI (paket "Apex Fleet Engine") berstatus **referensi visual/tata letak saja**. Bila mockup menampilkan field, metrik, nilai dropdown, warna, atau font yang bertentangan dengan PRD, **PRD yang berlaku dan elemen mockup tersebut tidak boleh diimplementasikan**. Lihat Lampiran A untuk daftar koreksi mockup. |
| 27 | **Struktur meter** | **Tetap satu kolom tunggal `NILAI METER`** (kolom #12 setelah revisi 17 Oktober 2026, Bagian 7.3). Konsep "Meter Awal" dan "Meter Akhir" pada mockup dibatalkan. Rumus lama `RASIO KONSUMSI = LITER ÷ NILAI METER` **digantikan oleh keputusan #37**: faktor konsumsi diisi user dan `LITER = NILAI METER × FAKTOR KONSUMSI BBM`. Tidak ada perhitungan selisih meter. |
| 28 | **Nilai KONDISI** | **Final 4 nilai:** `Baik`, `Rusak Ringan`, `Rusak Sedang`, `Rusak Berat`. Nilai `Standby` dan `Breakdown` pada mockup **dibatalkan sebagai nilai KONDISI**. Status operasional unit diwakili kolom terpisah **OPERASI/TIDAK OPERASI** (kolom #16 setelah revisi 17 Oktober 2026), dengan 3 nilai: `OPERASI`, `TIDAK OPERASI`, dan `STANDBY`. |
| 29 | **Metrik RFU / "Kondisi Prima"** | **Dihapus seluruhnya.** Tidak ada metrik RFU, persentase kesiapan, atau label "Kondisi Prima" di dashboard, kartu KPI, tabel, maupun laporan. Ringkasan kondisi membaca laporan Selesai per nilai KONDISI; setelah revisi harian #42, jumlah laporan tidak boleh dinyatakan sebagai jumlah aset fisik unik. |
| 30 | **Tipografi & palet** | **Poppins wajib** (Bagian 13.1) — `Plus Jakarta Sans` pada mockup dibatalkan. **Palet Bagian 13.1 wajib** — token warna pada berkas `DESIGN.md` mockup (mis. `primary: #00450d`) dibatalkan dan tidak boleh dipakai. Pemetaan token resmi ada di Bagian 13.1.1. |
| 31 | **Lingkup Modul 2 (BBM)** | **Diredefinisi & difinalkan.** Modul BBM **bukan modul input terpisah** dan **tidak memiliki Budget vs Realisasi**. Modul BBM menampilkan agregasi kolom `LITER` dari Modul 1, mengikuti Global Filter aktif. **Sesuai keputusan #37, LITER kini merupakan estimasi kebutuhan dan seluruh label agregat menyebut Estimasi Kebutuhan BBM.** Tidak ada tabel `DATA_BBM`, entri anggaran, atau sheet baru. Detail di Bagian 8. |
| 32 | **Navigasi mobile User Kebun** | **Ditetapkan resmi, diperjelas #91.** Pada viewport mobile (< 768px), User memakai bottom navigation **tiga tab kerja**: `Input Harian`, `Monitoring`, `Rekap Kebun`, ditambah **aksi `Logout`**, menggantikan sidebar. Empat kontrol bukan empat halaman laporan. Nama/urutan tiga menu kerja sama pada desktop. Admin dan Viewer tetap memakai sidebar (off-canvas drawer di mobile). Detail di Bagian 6.1. |

#### Revisi 17 Oktober 2026 — Input Identitas Alat Langsung

| # | Topik | Keputusan Final |
|---|---|---|
| 33 | **Penghapusan Kode Unit** | Kode Unit/Kode Unit Traksi tetap dihapus dari form/skema. Ketentuan lama Type diisi langsung tanpa master **digantikan #81/#87**: User memilih Rincian lalu Type dari Master Alat Kebun. Tahun Perolehan dan No. Mesin/Rangka tetap isian opsional User; Jenis otomatis. Ketentuan lama Admin turut menginput laporan digantikan #60. |
| 34 | **Identitas entri & alat yang serupa** | Satu laporan pada tanggal operasional mendapat Record ID unik, berlaku bagi seluruh 23 Rincian. Type/tahun/nomor bukan kunci unik **laporan**; banyak laporan beratribut sama tetap terpisah. ID master mengidentifikasi aset yang dipilih, sedangkan Edit/Hapus laporan mengacu Record ID. Laporan tanggal berikutnya mendapat Record ID baru. Type pembeda antar-aset dalam master mengikuti #85; tidak berarti Type harus berbeda setiap hari. |
| 35 | **Perhitungan tanpa Master Unit** | User memilih satuan meter `KM`, `HM`, atau `JAM`. Sesuai keputusan #37, user mengisi faktor konsumsi dalam `L/KM`, `L/HM`, atau `L/JAM`, lalu sistem menghitung estimasi liter. Master Unit dan Master Kalibrasi Unit berbasis Kode Unit tidak dipakai; kewajiban evaluasi normal/peringatan per Kode Unit dibatalkan. |
| 36 | **Penghapusan FISIK** | Field/kolom FISIK dihapus dari form input, edit, tabel, dan skema Modul 1. FISIK pada sumber spreadsheet berada di kelompok Prestasi, bukan catatan pemeriksaan fisik alat. Kondisi unit dan Keterangan Rusak tetap tersedia sesuai aturan masing-masing. Skema akhir menjadi 29 kolom. |
| 37 | **Estimasi Kebutuhan BBM** | User mengisi **Nilai Meter** dan **Faktor Konsumsi BBM**. Sistem menghitung **LITER = NILAI METER × FAKTOR KONSUMSI BBM**. Sesuai keputusan #44, teks **KM/HM/JAM** berada di bawah Nilai Meter dan **LTR/KM atau Ltr/HM** di bawah Faktor Konsumsi. Hasil berlabel **Estimasi Kebutuhan BBM** dan bersatuan Liter. Untuk meter JAM, satuan faktor L/JAM. Hasil merupakan estimasi, bukan pemakaian aktual. |
| 38 | **SIO/SIM & Uraian Pekerjaan** | Keduanya berupa **input teks bebas oleh user dan bersifat opsional** pada form input maupun edit. Boleh kosong; tidak memakai dropdown, pilihan wajib, nilai default terpilih, atau validasi ke Master Dropdown. |

#### Revisi 18 Oktober 2026 — Data Monitoring User Kebun

| # | Topik | Keputusan Final |
|---|---|---|
| 39 | **Filter final Data Monitoring User Kebun** | Hanya **Status Penginput, Tanggal, dan Bulan**, dengan urutan tersebut. Tidak ada Search/pencarian teks, filter Kondisi, filter Jenis Alat, atau filter Rincian Alat pada halaman ini. Seluruh hasil tetap dibatasi ke Kebun sesi. Perilaku dan konteks tahun diatur pada Bagian 7.9; aturan dashboard Admin/Viewer tidak diubah. |
| 40 | **Edit lengkap tanpa input baru di Data Monitoring** | Halaman Data Monitoring User Kebun **tidak memiliki tombol Input Data Baru**. Tambah entri hanya melalui halaman Input Monitoring. Edit membuka form dengan field dan validasi yang sama seperti Input Monitoring, terisi data catatan yang dipilih, dengan user tetap berada di Data Monitoring. Simpan Progres/Selesai memperbarui Record ID yang sama, tidak membuat entri atau baris baru. Daftar diurutkan berdasarkan TIMESTAMP INPUT terbaru; Edit tidak dianggap sebagai input baru. |
| 41 | **Rekap Monitoring User Kebun** | Setelah login User Kebun diarahkan ke Input Monitoring. Menu Rekap Monitoring/Rekap Kebun hanya memuat dua kartu **Submit Hari Ini** dan **Submit Bulan Ini**, filter **Tanggal, Bulan, Tahun**, serta tabel seluruh entri Progres/Selesai yang sesuai filter dari Kebun sesi. Urutan rekap: **TANGGAL menaik → urutan resmi 23 Rincian Alat (GENSET sampai AMBULANCE) → waktu input menaik**. Semua entri setiap rincian ditampilkan sebelum rincian berikutnya; seluruh rincian pada satu tanggal selesai sebelum tanggal selanjutnya. Rincian perilaku di Bagian 7.10. |
| 42 | **Laporan harian, urutan input bebas** | Aset yang sama dilaporkan tanggal 1/2 dengan Type dropdown yang sama dan Record ID laporan berbeda; hari kedua tidak menimpa hari pertama (#87). Input GENSET/MESIN LAS/GENSET lagi tetap bebas urutan. Kesamaan tanggal/atribut laporan tidak menjadi deduplikasi otomatis; Type bukan pengganti Record ID. Tidak ada kuota laporan berdasarkan contoh jumlah aset; pengelompokan hanya saat membaca Rekap. |
| 43 | **Input susulan tanggal terlewat** | Pada tanggal 2 atau setelahnya, user boleh membuat entri baru dengan TANGGAL operasional tanggal 1 untuk melengkapi laporan. TIMESTAMP INPUT mencatat waktu simpan sebenarnya. Rekap tanggal 1 mencakup laporan susulan itu; kartu Submit Hari Ini menghitungnya pada hari penyimpanan. Edit tetap hanya untuk memperbarui laporan yang dipilih. |
| 44 | **Teks satuan & pembeda catatan** | Nilai Meter menampilkan teks **KM/HM/JAM** di bawahnya; Faktor Konsumsi menampilkan **LTR/KM atau Ltr/HM** di bawahnya. Estimasi Kebutuhan BBM tetap hasil otomatis dalam Liter. Data Monitoring dan Rekap menampilkan **Type Unit** dan **Operator Inti**. Setiap baris Rekap diberi badge **Progres/Selesai**, tanpa menambah filter Status Penginput pada Rekap. |
| 45 | **Satu pengguna operasional per Kebun** | Setiap Kebun memiliki **satu akun User Kebun dan satu pengguna operasional**, bukan beberapa pengguna operasional yang mengisi bersamaan. Struktur login, isolasi Kebun, hak Admin/Viewer, validasi server-side, dan LockService tetap berlaku. Tidak ada penambahan peran atau sistem akun per operator lapangan. |
| 46 | **Kewajiban laporan seluruh aset & pemeriksaan manual** | Setiap aset yang berlaku pada tanggal operasional wajib dilaporkan setiap hari, termasuk OPERASI/STANDBY/TIDAK OPERASI. User memeriksa kelengkapan manual melalui Rekap dan boleh input susulan. Tidak ada pemeriksaan kelengkapan otomatis/kuota input. Validasi pilihan master dan Type pembeda #81/#85 bukan larangan Type berulang pada laporan harian. |
| 47 | **Hapus Permanen User Kebun — lingkup magang** | User Kebun boleh menghapus permanen entri **Progres maupun Selesai** milik Kebun sesinya, hanya melalui **Data Monitoring**. Penghapusan mengacu pada Record ID dan wajib dikonfirmasi. Catatan dihapus dari tabel monitoring; rekap, penghitung, dan agregat diperbarui. Aktivitas Hapus dicatat pada Log Aktivitas. **Tidak ada Batalkan Entri, daftar entri dibatalkan, soft delete, atau pemulihan** pada proyek magang. Ketentuan lama Admin boleh menghapus nasional **digantikan keputusan #61**: Admin tidak boleh menghapus laporan User Kebun. Viewer juga tidak boleh menghapus. |
| 48 | **Meter, Faktor, dan Satuan wajib** | NILAI METER, FAKTOR KONSUMSI BBM, dan SATUAN wajib diisi pada Tambah/Edit ketika menyimpan **Progres maupun Selesai**, untuk seluruh status operasional. Nilai 0 sah, termasuk alat rusak/tidak digunakan; kosong berbeda dari 0 dan ditolak. Estimasi LITER tetap otomatis. |
| 49 | **Format angka desimal Indonesia** | Input dan tampilan Nilai Meter, Faktor Konsumsi, dan estimasi LITER memakai **koma desimal** dan dua angka desimal, misalnya **5,00 × 2,00 = 10,00**. Tidak memakai titik desimal pada isian user. Sistem menormalisasi format secara ketat untuk menghitung dan menyimpan nilai numerik, bukan teks berformat. Tahun Perolehan dan penghitung tetap bilangan bulat. |
| 50 | **Isian tetap saat penyimpanan gagal** | Berlaku pada Input dan Edit: validasi menandai field yang salah, isian lain tetap ada, dan kegagalan tidak mereset/menutup form. Isian yang belum tersimpan hanya dipertahankan dalam halaman aktif; refresh atau menutup tab menghilangkannya. Koneksi terputus/timeout harus diberi pesan dan status pengiriman diperiksa karena data mungkin sudah tersimpan. Retry pengiriman yang sama tidak boleh menggandakan catatan; input baru berisi sama tetap diperbolehkan. |
| 51 | **Konfirmasi khusus Simpan Selesai** | Setelah validasi lolos, simpan dengan target **Selesai** wajib menampilkan ringkasan dan konfirmasi bahwa laporan masuk perhitungan Admin/Viewer sesuai filter. Berlaku untuk Input maupun Edit, termasuk Selesai → Selesai. Target **Progres** langsung disimpan setelah validasi tanpa konfirmasi. Membatalkan dialog Selesai mempertahankan seluruh isian dan tidak mengirim perubahan. Selesai tetap dapat diedit. |
| 52 | **Field wajib dan operator opsional** | Type Unit dan Status Operasional wajib pada Input/Edit kedua status. Ketentuan Type teks bebas digantikan **dropdown master #81/#87**. Status Operasional dipilih dari tiga nilai resmi. Tahun Perolehan dan kedua operator tetap opsional; tidak ada syarat minimal satu operator wajib. Uraian Kegiatan juga opsional menurut #88. |
| 53 | **Tanggal masa depan ditolak** | TANGGAL operasional wajib valid dan tidak boleh lebih besar dari hari berjalan menurut waktu server Asia/Jakarta, baik pada Input maupun Edit, untuk Progres maupun Selesai. Tanggal hari ini dan tanggal sebelumnya tetap diterima; input susulan tidak dibatasi harus sama dengan tanggal submit. |
| 54 | **Admin tidak mengedit input User Kebun** | Admin tidak boleh memperbarui laporan yang dibuat User Kebun, termasuk identitas alat, isi operasional, tanggal, dan status Progres/Selesai. Batasan ditegakkan di server berdasarkan asal pencatatan yang tersimpan, bukan parameter client. User Kebun tetap mengedit laporan Kebun sesinya melalui Data Monitoring. Keputusan #60–#61 kemudian menegaskan Admin tidak menginput laporan operasional dan tidak boleh menghapus laporan User Kebun. Rincian Admin lainnya tetap dibahas tersendiri. |
| 55 | **Isian dibuang saat form ditinggalkan atau sesi berakhir** | Isian belum tersimpan dipertahankan saat validasi/simpan gagal hanya selama form dan sesi tetap aktif. Pindah menu, menutup form Edit, refresh, menutup tab/browser, logout, atau sesi berakhir membuang isian/perubahan belum tersimpan, tanpa pemulihan atau dialog khusus perubahan belum disimpan. Laporan yang sudah tersimpan, termasuk nilai asli sebelum Edit, tidak dihapus. Membatalkan dialog konfirmasi Selesai bukan menutup form Edit dan tetap mempertahankan isian. |
| 56 | **Pencegahan kiriman ganda — poin F** | Berlaku pada Input/Edit, untuk Progres maupun Selesai: satu aksi simpan memiliki penanda pengiriman internal, dan retry aksi yang sama memakai penanda serta isi kiriman yang sama. Server memastikan hasil kiriman sebelum menulis ulang; keberhasilan yang responsnya hilang tidak menjadi laporan/aksi Edit baru. Riwayat hasil kiriman harus dapat diverifikasi, bukan hanya diingat pada tombol/browser atau cache sementara. Laporan baru mendapat penanda baru dan tetap boleh berisi identik. Ketentuan serta batasnya mengikuti 7.4.4; bukan Kode Unit, bukan isian user, dan tidak menambah kolom bisnis. |
| 57 | **Perlindungan Edit dari dua tab** | Saat form Edit dibuka, sistem mengenali versi catatan yang dimuat. Pada simpan Progres/Selesai, server memeriksa versi terbaru dalam bagian tulis yang dikunci. Jika catatan sudah berubah sejak form dibuka, tolak pembaruan dari form lama tanpa menimpa data terbaru; pertahankan isian selama form/sesi aktif dan beri pemberitahuan. User memuat ulang catatan sebelum mengedit kembali. Dua tab tidak dilarang; perlindungan berlaku pada benturan catatan yang sama sesuai 7.4.5. |
| 58 | **Setelah Input berhasil, siap mengisi alat berikutnya** | Setelah simpan Input Progres/Selesai dipastikan berhasil, user **tetap di Input Monitoring**. Kebun sesi dan tanggal pilihan dipertahankan; seluruh isian laporan alat serta nilai turunannya dikosongkan sesuai 7.4.6. Laporan berikutnya merupakan aksi baru dengan penanda baru, bukan pengulangan kiriman sebelumnya. Gagal/hasil belum pasti tidak memicu reset. Setelah Edit berhasil user tetap di Data Monitoring, bukan diarahkan ke Input. |
| 59 | **Tanpa profil pribadi** | User Kebun dan Viewer tidak memiliki profil pribadi atau akses Pengaturan sistem. Frasa lama "profil pribadi saja" pada matriks hak akses dihapus agar konsisten dengan Bagian 12; tidak ada fitur profil baru. |

#### Revisi 19 Oktober 2026 — Batas Admin & Export Laporan

| # | Topik | Keputusan Final |
|---|---|---|
| 60 | **Admin tidak menginput laporan operasional** | Pelaporan operasional dilakukan User Kebun untuk Kebun sesinya. Admin tidak memiliki menu/form Input Monitoring atau hak menambah laporan operasional, termasuk input bantuan. Admin tetap dapat membaca data nasional dan mengelola Master/Akses sesuai kewenangannya; pengelolaan Master bukan input laporan operasional. |
| 61 | **Admin tidak menghapus laporan User Kebun** | Selain dilarang Edit, Admin tidak boleh menghapus laporan operasional User Kebun, baik Progres maupun Selesai. Hak Hapus nasional Admin pada ketentuan lama tidak berlaku untuk laporan tersebut. Hak Hapus Permanen User Kebun pada Data Monitoring Kebun sesinya tetap berlaku; Viewer tetap baca-saja. Penolakan wajib ditegakkan server-side pada seluruh jalur aksi. |
| 62 | **Export/Unduh Laporan, bukan Import data** | Fitur yang dimaksud pemilik produk adalah memperoleh laporan dalam bentuk file: **Export/Unduh** (Excel/PDF) dan Print; hak awal Admin diperluas kepada Viewer oleh #70. Proses membaca data dan menghasilkan salinan, bukan mengunggah/menambahkan/mengubah/menghapus data monitoring sumber. Tidak ada fitur Import file untuk menulis laporan operasional. Perubahan file unduhan tidak disinkronkan kembali ke aplikasi; pencatatan audit Export/Print tidak mengubah laporan sumber. Isi/basis hitungan Executive Dashboard diperjelas #63–#65; keluaran Excel (.xlsx)/PDF/Print ditetapkan #66 tanpa tambahan salinan Google Sheets. |
| 63 | **Executive Dashboard berupa ringkasan, tanpa Search** | Halaman menampilkan tiga kelompok angka: total BBM dalam Liter, jumlah laporan per lima Jenis Alat, dan jumlah laporan per empat Kondisi. Tidak menampilkan tabel/detail laporan, kartu Progres/Selesai, penjelasan proses data, atau Search/pencarian global. Detail tersebut berada pada halaman monitoring/laporan lain yang penempatannya dibahas tersendiri. Penghapusan Search pada revisi ini dibatasi ke Executive Dashboard; aturan halaman lain tidak otomatis diubah. Visualisasi setelah angka ditetapkan pada #66. |
| 64 | **Filter Tanggal, default hari ini, dan wilayah bertingkat** | Tambahkan Tanggal operasional pada Executive Dashboard bersama Tahun, Bulan atau Kuartal, CRO, Regional, dan Kebun. Default halaman adalah hari ini menurut Asia/Jakarta; Tahun/Bulan mengikuti tanggal tersebut, Kuartal kosong, wilayah Semua. Tanggal dapat dikosongkan untuk melihat seluruh periode aktif. CRO 1 hanya menampilkan Regional Sumut/Aceh; memilih Aceh hanya menampilkan Kebun dalam Regional Aceh. Seluruh filter diterapkan bersama; pilihan turunan yang tidak sesuai direset. |
| 65 | **Hitungan laporan seluruh periode, bukan aset unik** | Pemilik memilih jumlah laporan dalam periode: 12 aset yang dilaporkan selama 30 hari menghasilkan 360 catatan, bukan 12 aset unik. Executive Dashboard menghitung laporan per JENIS ALAT/KONDISI sesuai filter; label tidak boleh mengklaim inventaris/aset unik. Aturan lama hanya laporan Selesai untuk agregat tetap berlaku, sehingga hanya catatan Selesai yang sesuai filter ikut angka ringkas. BBM dijumlahkan sebagai Liter estimasi dari LITER, bukan COUNT baris dan bukan realisasi terukur. Default hari ini sesuai #64. |
| 66 | **Persetujuan label, filter, grafik, dan keluaran Executive Dashboard** | Pemilik menyetujui **Total Estimasi Kebutuhan BBM**, basis jumlah laporan periode dan contoh 360 laporan, serta perilaku filter pada 7.6. Label kelompok hitungan adalah **Jumlah Laporan Alat**, bukan Total Unit Alat/aset unik. Setelah angka tampil **dua diagram batang horizontal**: jumlah laporan per lima Jenis Alat dan per empat Kondisi, memakai sumber Selesai/filter yang sama dan standar UI resmi. Keluaran hanya **Excel (.xlsx), PDF, dan Print**, dengan hak Admin dan Viewer mengikuti #70; tidak ada tambahan keluaran Google Sheets. Persetujuan ini tidak memfinalkan seluruh halaman Role Admin/Viewer. |
| 67 | **Muat Ulang dan kebaruan tampilan Executive** | Data dimuat ketika halaman dibuka, filter berubah, atau **Muat Ulang** ditekan. Muat Ulang mempertahankan filter dan mengambil data terbaru; default hari ini hanya saat pembukaan awal, bukan reset setiap pemuatan. Tampilkan **Data diperbarui pada [tanggal, waktu Asia/Jakarta]** berdasarkan waktu pengambilan data yang berhasil. Invalidasi cache setelah perubahan laporan tidak dianggap otomatis menyegarkan layar yang masih terbuka. Tidak ada kewajiban push/polling otomatis setiap detik. |
| 68 | **Respons filter terbaru dan gagal memuat bukan 0** | Hanya respons permintaan terbaru pada sesi/halaman aktif yang boleh mengganti tampilan. Semua angka dan dua grafik berasal dari satu hasil agregat yang sama dan diperbarui bersama. Saat memuat, gagal, atau hasil tidak sesuai filter aktif, Export/Print tidak tersedia. Gagal memuat menampilkan kesalahan dan opsi Muat Ulang, bukan angka 0; 0 hanya untuk pembacaan sukses tanpa laporan Selesai yang sesuai. |
| 69 | **Ekspor hasil yang sama dengan tampilan** | Excel/PDF/Print memakai salinan hasil ringkasan yang telah dibentuk/diverifikasi server, dengan filter dan waktu pengambilan data yang sama dengan tampilan saat aksi dimulai. Perubahan laporan setelah hasil dimuat tidak diam-diam mengubah keluaran menjadi angka terbaru yang berbeda; lakukan Muat Ulang dahulu jika ingin hasil terbaru. Jika hasil tidak dapat diverifikasi/tersedia lagi, minta Muat Ulang, bukan ekspor dengan konteks atau data pengganti. Tidak menambah kolom bisnis atau memulihkan laporan yang telah dihapus. |
| 70 | **Viewer boleh Excel, PDF, dan Print** | Viewer skala nasional juga boleh **Excel (.xlsx), PDF, dan Print**, termasuk Executive Dashboard dan halaman laporan yang menyediakan keluaran sesuai RBAC. Larangan Export/Print Viewer terdahulu digantikan. Viewer tetap tidak boleh Input/Edit/Hapus/Import laporan, mengelola Master/Akses/Pengaturan, atau melihat Log Aktivitas. Semua permintaan baca/keluaran memverifikasi sesi dan peran di server; hasil berupa salinan tanpa mengubah database. Audit otomatis boleh mencatat aktivitas Viewer tanpa memberi hak mengubah log. User Kebun tetap tanpa Export/Print. |
| 71 | **Ringkasan Nasional dihapus; lanjut Monitoring Alat** | Menu dan halaman terpisah **Ringkasan Nasional** dihapus bagi Admin/Viewer karena cakupan ringkasannya telah ada di Executive Dashboard. Tidak menambahkan blok baru atau mengubah ketentuan Executive yang sudah disepakati. **Analisis Nasional tetap ada**, bukan nama lain halaman yang dihapus. Rincian Monitoring Alat yang sebelumnya masih ditinjau kemudian disetujui melalui #72–#78. Tidak menghapus laporan/data historis atau mengubah kode referensi. |
| 72 | **Pemisahan tiga halaman Monitoring Alat Admin/Viewer — saran 1** | Dashboard menjawab kondisi laporan per Rincian, Data Monitoring memeriksa catatan individual, Rekap menyusun agregat wilayah/Rincian per periode. Ketiganya membaca sumber Modul 1 yang sama, bukan membuat laporan/entitas baru, bukan salinan halaman User Kebun, dan bukan pengulangan seluruh isi Executive. Tidak ada Input/Edit/Hapus/Import/persetujuan laporan operasional oleh Admin/Viewer. |
| 73 | **Dashboard matriks dan Lihat Data — saran 2** | Matriks Rincian × empat Kondisi dikelompokkan per lima Jenis Alat, menghitung Record ID **Selesai** sesuai filter; grafik kondisi per Rincian menjadi pendamping. Aksi **Lihat Data** membawa periode, wilayah, Jenis/Rincian, Kondisi bila dipilih, dan **Status Penginput = Selesai** ke Data Monitoring. Tidak menampilkan grafik Progres atau mengklaim hitungan sebagai aset unik. |
| 74 | **Data Monitoring individual dan Detail baca-saja — saran 3** | Daftar lintas Kebun memuat Progres/Selesai, default **Semua** saat dibuka tanpa konteks, diurutkan TIMESTAMP INPUT menurun dengan Record ID sebagai pembanding stabil. Kolom utama dan Detail mengikuti 7.6.4. Detail tidak memiliki Simpan/Edit/Hapus/ubah status/Setujui/Tolak. Penghitung administratif seluruh hasil filter bukan KPI aset/BBM; sifat opsional isian User tidak diubah. |
| 75 | **Rekap Admin/Viewer agregat Selesai — saran 4** | Rekap Monitoring berbentuk agregat **CRO → Regional → Kebun → Jenis/Rincian**, berisi jumlah laporan dan pembagian empat Kondisi, hanya dari **Selesai**. Periode ada pada judul/konteks; bukan tabel catatan individual dan tanpa filter Status Penginput. Rekap User Kebun tetap menampilkan kedua status sesuai 7.10. Rekap Modul 1 pada menu laporan memakai sumber/rumus yang sama, bukan mesin hitung duplikat; rincian menu laporan lain tetap ditinjau. |
| 76 | **Filter lebih luas dan default bulan berjalan — saran 5** | Filter dasar: Tahun, Bulan atau Kuartal eksklusif, Tanggal opsional, CRO → Regional → Kebun. Dashboard/Rekap menambah Jenis/Rincian; Data Monitoring juga Kondisi, Status Operasional, Status Penginput. Default Tahun/Bulan berjalan, Tanggal kosong, Kuartal kosong, wilayah/alat Semua; Data Monitoring Status Semua kecuali konteks Lihat Data. **Tidak ada Search** pada tiga halaman ini. Executive tetap default hari ini dan filter User tidak berubah. |
| 77 | **Batas kesimpulan dan makna data — saran 6** | Hitungan adalah laporan, bukan aset unik/riwayat satu alat/durasi rusak/kelengkapan aset otomatis. Kondisi, Status Operasional, dan Status Penginput terpisah. Isian opsional kosong dan nilai 0 yang sah tidak ditandai sebagai kesalahan atau menggugurkan laporan. KM/HM/JAM tidak dijumlahkan bersama dan faktor tidak dirata-ratakan langsung; Liter tetap estimasi. Laporan lama dapat berubah akibat Edit/Hapus/input susulan User; ekspor tidak mengunci atau memulihkan sumber. |
| 78 | **Konsistensi, keluaran, dan performa Monitoring — saran 7** | Tiga halaman memakai Muat Ulang/waktu data, hanya respons terbaru, gagal bukan 0, dan pembaruan hasil yang konsisten. Filter/pengurutan sebelum pagination; penghitung/agregat dari seluruh hasil filter. Excel/PDF/Print Admin/Viewer mengekspor **seluruh hasil filter**, bukan hanya halaman terlihat, sesuai hasil/konteks/waktu yang diverifikasi server; ketidakpastian meminta Muat Ulang, bukan keluaran pengganti. Sesi/peran diperiksa server; baca berkelompok dan batas beban/ekspor diuji tanpa janji volume tak terbatas. |

#### Revisi 21 Oktober 2026 — Konsistensi Pagination Data Monitoring

| # | Topik | Keputusan Final |
|---|---|---|
| 79 | **Pagination Data Monitoring dari hasil yang konsisten** | Saat Admin/Viewer berpindah halaman Data Monitoring Alat, jumlah hasil dan baris merujuk satu hasil pemuatan yang sama. Urutan stabil tidak cukup jika sumber berubah di antara permintaan halaman. Jika hasil terpilih masih tersedia dan dapat diverifikasi, penelusuran boleh dilanjutkan dengan versi tersebut; jika tidak tersedia atau konsistensinya tidak dapat dipastikan, jangan menyajikan halaman dari versi lain. Beri pemberitahuan dan minta **Muat Ulang**; setelah berhasil, ambil hasil terbaru dan kembali ke halaman pertama dengan seluruh filter tetap. Rincian pada 7.6.4/7.6.7 dan skenario pada 7.6.8. Mekanisme internal ditentukan pada tahap teknis; tidak menambah kolom bisnis atau mengubah alur User Kebun. |
| 80 | **Master Alat Kebun: satu baris = satu aset** | Admin memilih Regional, Kebun, dan Rincian; Jenis otomatis. Daftar enam kolom menampilkan Regional, Kebun, Rincian, Jenis, Type Unit, Berlaku Mulai. Tambah hanya mengisi Type Unit dan Berlaku Mulai. Tidak ada input Jumlah; jumlah dihitung dari baris aset yang sudah berlaku. Footer menyebut jumlah aset Rincian pada Kebun, bukan jumlah catatan. Rincian pada 10.2; bukan pengembalian Kode Unit atau Master Kalibrasi. |
| 81 | **Type Unit User dari master** | Menggantikan teks bebas: setelah memilih Rincian, User memilih Type Unit dari Master Alat Kebun milik Kebun sesinya, berlaku untuk seluruh Rincian. Tahun/nomor/operator tetap opsional sesuai aturan semula. Server memeriksa referensi, Kebun, Rincian, dan Berlaku Mulai terhadap tanggal operasional. Nama Type tidak menjadi kunci global; pilihan mengacu pada ID master internal, bukan Kode Unit. Pembeda Type diputuskan #85; pemetaan laporan lama pada 10.2.5 tidak boleh ditebak. |
| 82 | **Executive: jumlah aset per Jenis, selalu posisi hari ini** | Kelompok jumlah per lima Jenis dan grafiknya memakai Master Alat Kebun, bukan COUNT laporan. Pada filter CP1 jumlah berasal dari aset CP1; Regional/CRO/Nasional menjumlahkan aset Kebun dalam wilayah. Tanggal acuan aset selalu hari ini Asia/Jakarta, terlepas filter tanggal/bulan/kuartal/tahun laporan. BBM dan Kondisi tetap dari laporan Selesai periode aktif. Label/satuan/tanggal acuan dibedakan; total aset tidak wajib sama dengan total laporan Kondisi. |
| 83 | **Dashboard Monitoring: aset per Rincian di atas matriks** | Tampilkan jumlah aset saat ini per Rincian sesuai wilayah dan filter Jenis/Rincian, dari master yang sama dengan Executive. Regional menjumlahkan Kebun di bawahnya. Matriks dan grafik Kondisi tetap menghitung laporan Selesai sesuai periode; bukan kondisi terakhir setiap aset dan bukan persentase kelengkapan pelaporan. |
| 84 | **Rekap Admin/Viewer: daftar lengkap Selesai** | Menggantikan rekap agregat #75, awalnya 22 kolom individual; **diperluas menjadi 23 kolom oleh #101**, termasuk Keterangan Rusak, pada 7.6.5. Khusus Admin/Viewer, hanya Selesai; Tanggal Input = TANGGAL operasional pilihan User, bukan TIMESTAMP INPUT. Excel/PDF/Print meliputi seluruh hasil filter dengan kolom/hasil/waktu yang konsisten. Rekap User kedua status tetap 7.10. |
| 85 | **Type pembeda oleh Admin; Nonaktifkan dibahas berikutnya** | Dalam **Kebun + Rincian yang sama**, Admin memberi Type pembeda bagi tiap aset, misalnya Model 001-A dan Model 001-B. Type boleh sama pada Kebun atau Rincian berbeda; bukan kunci global. Sistem tidak membuat kode/sufiks otomatis. Pemilik memilih membahas **Nonaktifkan dengan tanggal berlaku** berikutnya; belum ada mekanisme, tanggal akhir, pengurangan stok, penghapusan master, atau mutasi yang ditetapkan pada revisi ini. |
| 86 | **Hapus master mulai tanggal penetapan, riwayat laporan tetap** | Nama tombol **Hapus**, di kiri setiap baris aset, khusus Admin. Admin menetapkan tanggal mulai penghapusan lalu mengonfirmasi; pemeriksaan bahwa laporan sudah diterima dilakukan manual sebelum tindakan. Aset berlaku pada rentang **Berlaku Mulai ≤ tanggal acuan < Tanggal Penghapusan**; jika belum ada tanggal penghapusan, hanya batas mulai yang berlaku. Contoh tanggal penghapusan 10: sampai 9 masih aktif, mulai 10 hilang dari daftar aktif dan jumlah aset. Laporan lama tidak ikut dihapus, termasuk kontribusi Selesai sesuai filter. Pilihan Type Input/Edit mengikuti tanggal operasional, sehingga hak laporan susulan/Edit sebelum tanggal penghapusan tetap berlaku; mulai tanggal tersebut tidak dapat dipilih untuk pelaporan. Rincian pada 10.2.7. |
| 87 | **Type dropdown saja; aset sama dilaporkan setiap hari** | Mempertegas #81: User memilih Rincian lalu Type dari Master Alat Kebun milik Kebun sesi dan rentang tanggal operasional; tidak mengetik Type bebas pada Input/Edit. Contoh GENSET Type GNS-012 tanggal 1 Juni dan 2 Juni adalah dua laporan dengan Record ID berbeda, keduanya merujuk aset master yang sama. Type berulang antarlaporan sah dan tidak menambah stok aset. GNS-012 adalah contoh nama Type yang dibuat Admin, bukan generator Kode Unit/format kode baru. Aturan pengiriman ulang dan kesamaan tanggal yang sudah disepakati tidak diubah. |
| 88 | **Uraian Kegiatan Unit opsional** | Field URAIAN KEGIATAN UNIT (Uraian Kegiatan/Uraian Harian) adalah teks opsional pada Input/Edit untuk Progres/Selesai, seluruh Kondisi dan Status Operasional. Alat rusak/tidak berkegiatan boleh menyimpan field ini kosong. Tidak memaksa teks “Tidak ada kegiatan” atau menyalin Keterangan Rusak otomatis. KETERANGAN RUSAK tetap wajib jika KONDISI ≠ Baik; kedua field tidak saling menggantikan. |
| 89 | **Sheet penghubung laporan–aset disetujui** | Gunakan MASTER_ALAT_KEBUN, DATA_MONITORING_ALAT_BERAT (tetap 29 kolom), dan RELASI_LAPORAN_ASET dalam **satu file spreadsheet**. Penghubung memiliki dua kolom: RECORD_ID unik (FK ke RECORD ID laporan) dan ID_MASTER_ALAT (FK ke aset master). Satu laporan punya satu pasangan; satu aset punya banyak laporan. Input/Edit/Hapus laporan memutasi laporan/relasi bersama, dengan validasi server/lock/batch atomik/retry sesuai 7.3.1. Hapus master bertanggal berlaku tidak menghapus pasangan historis. Tidak menambah isian/menu User, kolom ke-30, hak operasional Admin, atau membuat sheet aktual/kode pada revisi PRD ini. |
| 90 | **Tolak tanggal Hapus master yang bertabrakan dengan laporan** | Jika ada laporan tersimpan untuk ID master yang sama dengan TANGGAL operasional **pada atau setelah** Tanggal Penghapusan yang diajukan, tolak penetapan tersebut untuk **Progres maupun Selesai**. Periksa melalui RELASI_LAPORAN_ASET, bukan kesamaan Type atau TIMESTAMP INPUT. Pemeriksaan dan penetapan dalam penguncian bersama mutasi laporan agar tidak lolos akibat kiriman bersamaan. Penolakan tidak mengubah master/laporan/relasi; jangan menghapus/memindahkan/mengubah status laporan otomatis. Laporan sebelum tanggal Hapus tetap sah. Rincian 10.2.7; koreksi/batal jadwal sebelum berlaku #93; tanggal H baru wajib mendatang menurut #105, sedangkan koreksi setelah H berlaku tetap 10.2.5. |
| 91 | **Tiga menu kerja User Kebun** | Nama dan urutan pada desktop/mobile: **1. Input Harian**, **2. Monitoring**, **3. Rekap Kebun**. Masing-masing merujuk form Input Monitoring (halaman awal), Data Monitoring (Edit/Hapus Permanen), dan Rekap Monitoring baca-saja sesuai 7.10. Tidak ada Dashboard User, Dashboard Monitoring User, atau submenu BBM terpisah. Informasi estimasi BBM tetap pada isian/kolom tiga halaman yang sudah ditetapkan; tidak menambah kartu/grafik/total baru. Logout tetap aksi keluar dengan konfirmasi, bukan menu kerja/halaman laporan keempat. Tidak mengubah navigasi/kewenangan Admin/Viewer atau validasi/filter halaman. |
| 92 | **Hapus Permanen User memverifikasi versi yang dikonfirmasi** | Saat Hapus Permanen di Monitoring, ambil laporan terbaru/penanda versi internal untuk konfirmasi. Saat commit, periksa sesi/Kebun/Record ID serta kesamaan versi dalam lock bersama. Versi berubah → tolak tanpa menghapus, minta muat ulang dan konfirmasi baru; laporan sudah tidak ada → beri pemberitahuan tanpa menyasar baris lain. Hapus laporan/relasi tetap satu batch, master tidak berubah. Retry aksi yang sudah berhasil mengembalikan hasilnya tanpa mengulang penghapusan. Tidak menambah field/kolom bisnis/menu atau pemulihan laporan. Rincian 7.9. |
| 93 | **Ubah/Batalkan Jadwal Hapus master sebelum berlaku** | Admin boleh memperbaiki atau membatalkan jadwal yang masih mendatang pada ID master yang sama, melalui konteks Hapus yang sudah ada. Konfirmasi wajib dan berbeda dari Batal dialog. Server memeriksa ulang versi master dan **hari server < tanggal Hapus tersimpan** di dalam lock; jika sudah berlaku atau berubah di tab lain, tolak aksi baru. Tanggal pengganti tetap mendatang, valid, **setelah Berlaku Mulai menurut penajaman #103**, dan diperiksa terhadap laporan Progres/Selesai menurut #90. Pembatalan mengosongkan tanggal Hapus, bukan membuat aset baru/menghapus histori. Retry/audit/cache dijaga. Tidak mengizinkan pemulihan setelah H berlaku, penghapusan mundur, mutasi, atau Edit umum master. Rincian 10.2.8. |
| 94 | **Koreksi terbatas Master Alat disetujui — Admin A** | Admin dapat mengoreksi **Type Unit dan Berlaku Mulai** pada aset yang belum keluar melalui Edit master terbatas (10.2.9). ID master tetap; periksa keunikan Type dalam Kebun + Rincian, versi, serta seluruh laporan Progres/Selesai. Tanggal mulai baru tidak boleh melewati tanggal operasional laporan yang sudah ada dan **harus sebelum tanggal Hapus tersimpan menurut #103**. Kebun/Rincian/ID/tanggal Hapus bukan isian koreksi ini; tidak memakai Hapus + Tambah untuk salah ketik. Laporan/penghubung tidak diubah otomatis. Koreksi setelah aset keluar tidak disediakan sesuai #107; perpindahan nyata memakai dua aksi manual #106, bukan Edit Kebun pada master asal. |
| 95 | **Perlindungan histori Master Wilayah disetujui — Admin B** | Kode CRO/Regional/Kebun serta hubungan induk yang sudah dipakai tidak boleh diubah/dihapus atau didaur ulang lewat pengelolaan biasa. Penambahan wilayah baru tetap diperbolehkan menurut struktur resmi; perpindahan wilayah memerlukan aturan khusus, bukan penimpaan histori. Nonaktif akses/wilayah tidak menghapus laporan, aset, atau pilihan wilayah historis pada filter laporan Admin/Viewer. Login tetap memerlukan akses aktif dan tidak menerima wilayah nonaktif hanya karena tersedia pada filter laporan. Rincian 10.3; tidak mengubah tiga menu User atau menambah peran. |
| 96 | **Perlindungan akses Admin aktif — Admin C** | Dalam desain satu kredensial Admin global, Admin tidak boleh menonaktifkan/menghapus akses Admin sendiri atau mengubah Role sehingga tidak tersisa akses Admin aktif. Tolak di server pada semua jalur kelola akses, dengan pemeriksaan keadaan terbaru dalam lock; bukan sekadar tombol tersembunyi. Logout, sesi habis, dan ganti password yang sah tetap diperbolehkan. Tidak menambah akun/peran pengelola baru; rincian 12.1. |
| 97 | **Ganti password Admin, tanpa reset/pemulihan — Admin C** | Form berisi Password Lama, Password Baru, dan Konfirmasi Password Baru. Verifikasi sesi Admin/password lama serta kesamaan isian baru di server, lalu simpan hash/salt dan revisi kredensial secara konsisten; hanya sesi Admin lama dicabut setelah berhasil dan Admin login ulang. Tidak ada reset/pemulihan jika password Admin terlupakan, termasuk oleh teknisi, email, atau role baru. Risiko kehilangan akses kelola diterima; akses/sesi User/Viewer yang masih valid dan seluruh laporan/master/relasi tidak diubah. Reset password User Kebun/Viewer oleh Admin tetap. Kegagalan/hasil simpan belum pasti tidak dianggap otomatis berhasil atau gagal; rincian 12.2–12.4. |
| 98 | **Wilayah hitungan aset bukan Status Aktif** | Executive/Dashboard/master menghitung aset menurut wilayah filter dan rentang Berlaku Mulai/Tanggal Penghapusan, bukan status akses/wilayah. Nonaktif akun/wilayah tidak otomatis mengurangi inventaris; tanggal acuan aset tetap hari ini, terpisah dari periode laporan. Memperjelas redaksi sesuai #95, bukan fitur atau rumus stok baru. |
| 99 | **Grafik Dashboard Monitoring: batang horizontal bertumpuk** | Satu batang per Rincian resmi dengan empat segmen Baik/Rusak Ringan/Rusak Sedang/Rusak Berat; panjang/angka adalah jumlah laporan Selesai absolut, bukan grafik 100% atau kondisi terakhir aset. Sumber/filter/urutan sama dengan matriks, warna semantik Kondisi resmi. Grafik Executive tidak diubah. |
| 100 | **Unduhan Data Monitoring: 10 kolom informasi** | Excel/PDF/Print Data Monitoring Admin/Viewer memuat kolom informasi urutan 1–10 pada 7.6.4 dan seluruh hasil filter yang terverifikasi. Tombol Detail pada kolom tampilan ke-11 tidak menjadi kolom file/cetakan. Detail tetap baca-saja di aplikasi; bukan unduhan otomatis seluruh 29 kolom. |
| 101 | **Rekap menyeluruh dengan Keterangan Rusak** | Rekap Admin/Viewer menjadi **23 kolom**, menambahkan KETERANGAN RUSAK setelah Kondisi dari field laporan yang sudah ada. Berlaku pada layar dan Excel/PDF/Print seluruh hasil Selesai. Tipe/makna isian dipertahankan: teks/angka/tanggal, nol awal teks dan kosong opsional; teks tidak menjadi rumus. Tidak menambah kolom penyimpanan atau mengubah Rekap User. |
| 102 | **Jadwal Hapus terlihat pada daftar master** | Pada aset dengan jadwal mendatang, tampilkan teks **Dijadwalkan Hapus: [tanggal]** di sel Aksi. Tetap enam kolom data, tombol Hapus/Edit, dan alur Ubah/Batalkan Jadwal yang sama. Penanda mengikuti master tersimpan, diperbarui setelah pemuatan sukses; bukan status Kondisi atau laporan. |
| 103 | **Rentang berlaku aset tidak boleh kosong** | Bila tanggal Hapus H diisi, wajib **H > Berlaku Mulai S**. Tolak H = S maupun H < S pada penetapan awal dan Ubah Jadwal; koreksi tanggal mulai harus S_baru < H tersimpan. Periksa di server dalam lock dengan versi/benturan laporan yang sudah ada. Tidak mengubah laporan/penghubung otomatis. Batas hari penetapan #105, perpindahan manual #106; koreksi setelah H tidak disediakan #107, pembatalan pendaftaran sebelum aktif tidak ditambahkan menurut #108. |
| 104 | **Urutan CRO berdasarkan angka** | Tampilan/keluaran Admin/Viewer yang mengurutkan CRO mengikuti 1 → 2 → … → 10 dari daftar resmi, bukan perbandingan teks yang menempatkan CRO 10 sebelum CRO 2. Berlaku sebelum pagination dan pada pilihan filter CRO; kode tetap teks/identitas yang sama, tidak mengubah hierarki, isi, jumlah, atau hak data. Rincian 7.6.1/7.6.5. |
| 105 | **Tanggal Hapus hanya mendatang** | Untuk setiap aksi baru penetapan awal/Ubah Jadwal, wajib **H > T** dan **H > Berlaku Mulai**, dengan T hari server Asia/Jakarta yang dihitung ulang di dalam lock saat commit. Hari ini/mundur ditolak meskipun tidak ada benturan laporan; paling awal besok kalender, bukan syarat selang 24 jam. Retry aksi yang sudah berhasil tidak menjadi penetapan baru atau menulis ulang H. Hak laporan susulan sebelum H tidak berubah; koreksi setelah H berlaku tidak tersedia menurut #107. |
| 106 | **Tanpa fitur mutasi; perpindahan memakai Hapus + Tambah manual** | Admin mengeluarkan aset dari Kebun asal melalui Hapus bertanggal mendatang, lalu mendaftarkan pada Kebun penerima melalui Tambah biasa. Dua aksi terpisah, bukan pemindahan otomatis/atomik lintas-Kebun. Penerima memperoleh ID master baru; ID/Kebun/seluruh laporan/penghubung asal tetap. Type sama lintas Kebun boleh bila lolos keunikan lokal; bukan bukti sistem bahwa dua pendaftaran adalah alat fisik yang sama. Admin menyelaraskan tanggal secara manual; tanpa deduplikasi/pelacakan aset global atau reaktivasi. Rincian 10.2.10. |
| 107 | **Kesalahan tanggal Hapus setelah berlaku adalah keterbatasan proyek — J2** | Jika Admin baru menyadari salah tanggal setelah H berlaku, aplikasi tidak menyediakan koreksi/pembatalan/pemulihan atau pengaktifan kembali. Ini risiko pengisian Admin yang diterima pemilik, bukan cacat alur Hapus normal atau fitur tertunda. Ubah/Batalkan Jadwal tetap hanya saat hari server pada commit < H tersimpan, dengan validasi/konfirmasi semula. Laporan sebelum H tetap tersimpan; larangan pelaporan berlaku untuk tanggal operasional ≥ H. Tidak mengubah hak susulan/Edit User untuk tanggal sebelum H, penyimpanan, atau batas lain yang belum diputuskan. Rincian 10.2.8. |
| 108 | **Pendataan aset sebelum aktif adalah tanggung jawab Admin** | Admin bertanggung jawab memastikan aset/konteks/tanggal yang didaftarkan benar. Kesalahan pendaftaran yang telah tersimpan sebelum aset aktif diterima sebagai keterbatasan proses manusia; tidak menambah fitur Pembatalan Pendaftaran, Undo Tambah, atau penghapusan permanen master khusus. Batal sebelum menyimpan form tetap tidak menulis master. Koreksi Type/Berlaku Mulai dan Hapus/Ubah/Batalkan Jadwal yang sudah ada tetap mengikuti semua validasi, bukan dihapus atau dijadikan celah H ≤ Berlaku Mulai/H hari ini/mundur. Tidak mengubah laporan, skema, atau alur User. Rincian 10.2.5. |
| 109 | **Filter harian dan Rekap BBM per tanggal/Kebun/Rincian/Type** | Dashboard/Rekap BBM menambah Tanggal operasional dan Jenis Alat, tanpa filter Rincian; Rincian tetap menjadi kolom Rekap. Enam kolom: Tanggal Input, Nama Kebun, Rincian Alat, Jenis Alat, Type Unit, Total Pemakaian BBM dengan penjelas Estimasi Kebutuhan BBM/Liter. Satu baris per tanggal + Kebun + Rincian + Type tersimpan menjumlahkan LITER seluruh laporan Selesai dalam kelompok, tidak mengubah/menggabungkan laporan sumber. Nama Jumlah Laporan Berkontribusi mengganti Jumlah unit berkontribusi dan tetap COUNT laporan Selesai dengan LITER > 0, bukan COUNT kelompok/aset. Bentuk grafik masih dibahas; tidak menetapkan realisasi BBM, sheet/form tambahan, atau perubahan alur User, master, Monitoring Alat, dan hak akses. Rincian Bagian 8. |
| 110 | **Grafik Dashboard BBM disetujui** | Dua diagram batang horizontal biasa untuk estimasi Liter per Jenis dan per Rincian, bukan bertumpuk/100% atau jumlah Kondisi/aset. Rincian mengikuti filter Jenis, tanpa filter Rincian tambahan. Grafik garis tren bulanan hanya ketika Kuartal/Tahun ditampilkan dan Tanggal kosong; jika satu Tanggal dipilih, tren disembunyikan dan total/komposisi mengikuti tanggal itu. Nilai grafik dan total memakai Selesai/filter/hasil pemuatan yang sama. Menetapkan bentuk grafik yang sebelumnya tertunda pada #109, bukan default, detail ekspor, seluruh Modul BBM final, atau perubahan sumber/master/alur User. Rincian 8.6–8.8. |
| 111 | **Persetujuan review Monitoring BBM A–F** | A: Tahun/Bulan berjalan server Asia/Jakarta, Tanggal/Kuartal kosong, wilayah/Jenis Semua. B: Jumlah Laporan Berkontribusi sebagai teks kecil di bawah total, bukan kartu baru. C: muat saat buka/filter/Muat Ulang; filter tetap, waktu data sukses, respons terbaru, gagal bukan 0. D: filter seluruh Selesai → kelompokkan → jumlahkan → urutkan CRO numerik/Regional/Kebun/Jenis-Rincian/tanggal/Type → pagination, satu hasil konsisten. E: Excel Dashboard ringkasan/tabel komposisi/tren bila tampil; PDF/Print angka/grafik yang sama; Rekap enam kolom seluruh kelompok; keluaran mengikat filter/hasil/waktu terverifikasi, bukan sumber pengganti. F: Total nilai Liter per Jenis = total nilai Liter per Rincian = Total Estimasi Kebutuhan BBM, bukan banyaknya batang. Tidak mengubah sumber, User, master, skema atau hak akses; pelaksanaan dan pengujian bukan dianggap selesai. Rincian 8.4–8.11. |
| 112 | **Hapus empat menu Rekap terpisah** | Rekap CRO, Rekap Regional, Rekap Bulanan, dan Rekap Tahunan tidak dibuat sebagai fitur/halaman/navigasi tersendiri pada cakupan proyek ini. Menggantikan pemulihan menu Rekap CRO pada #25. Filter CRO/Regional/Kebun dan periode pada halaman yang telah disepakati tetap mengikuti aturan masing-masing, termasuk ekspornya; tidak menghapus laporan atau membuat format/perbandingan lintas-CRO/Regional/antarbulan baru. Kelompok Laporan & Analisis tetap menyisakan Export Laporan dan Analisis Nasional, dengan rincian yang belum disepakati tetap ditinjau. Tidak mengubah alur User, Master, Monitoring Alat/BBM, skema, atau hak akses. Rincian Bagian 6 dan 9. |
| 113 | **Hapus Export Laporan, Analisis Nasional dan kelompok navigasinya** | Kedua halaman/navigasi dihapus dari cakupan proyek; kelompok Laporan & Analisis tidak ditampilkan setelah seluruh submenu dihapus melalui #112–#113. Menggantikan bagian keputusan/riwayat sebelumnya yang mempertahankan kedua menu, termasuk #71/#112, bukan hak keluaran #70. Admin/Viewer tetap menggunakan Excel/PDF/Print pada Executive, Monitoring Alat dan BBM menurut format/filter/hasil/waktu masing-masing. Tidak ada pusat unduhan, halaman analisis nasional, atau pemindahan grafik/tabel/insight usulan ke halaman lain. Filter, sumber laporan, User, master, BBM, skema dan hak akses tidak berubah. Ilustrasi kedua halaman hanya referensi pembahasan yang tidak dipakai untuk implementasi. Rincian Bagian 6 dan 9. |
| 114 | **Bentuk Master Wilayah tiga tab disetujui** | Satu navigasi Master CRO, Regional & Kebun, dengan tab CRO → Regional → Kebun sesuai ilustrasi. CRO merupakan sepuluh acuan resmi baca-saja; Regional menampilkan daftar menurut CRO, Kebun menurut CRO/Regional. Informasi kode/nama/induk/status dan konteks Lihat Regional/Lihat Kebun tetap di halaman tersebut. Bentuk daftar/form/tindakan disetujui sebagai dasar tampilan; tidak membuka Edit kode/induk terpakai atau memfinalkan format kode, aturan rinci Edit/Hapus/status induk yang dibahas berikutnya. Rincian 10.4.1/10.4.4; bukan menu baru per tab atau perubahan alur User/dashboard. |
| 115 | **Gabungkan Kebun/password dan hapus navigasi Master Akses** | Admin menambahkan identitas Kebun serta Password/Konfirmasi Password untuk satu akun User Kebun melalui form/proses simpan yang sama pada tab Kebun. Identitas dan akses dibuat konsisten, bukan dua tahap pindah menu. Navigasi Master Akses dihapus; akses internal tetap terpisah secara logis dan hanya Admin berwenang. Password tidak menjadi kolom daftar atau teks biasa; Edit identitas tidak otomatis menggantinya. Tidak membuat aset/laporan, mengubah login User, menggabungkan status wilayah/akun, atau mencabut hak/pengamanan global Admin/Viewer. Penempatan rinci kelola akses global dibahas berikutnya, bukan dibuat menu pengganti sepihak. Rincian 10.4.2–10.4.4. |
| 116 | **CRO baru dapat ditambahkan** | Tab CRO menyediakan Tambah CRO untuk perkembangan struktur resmi perusahaan. Sepuluh CRO pada 10.1 menjadi data awal, bukan batas maksimum. Kode/identitas CRO baru wajib unik dan disahkan melalui validasi server; tidak otomatis membuat Regional/Kebun/akun/aset/laporan. Urutan numerik #104 berlanjut ke CRO baru, bukan berhenti di 10 atau memakai perbandingan teks. Hanya penambahan yang disetujui: tidak membuka Edit/Hapus/Aktif-Nonaktif CRO atau pemindahan induk terpakai. Menggantikan pembatasan baca-saja/tanpa Tambah pada #114 sejauh penambahan tersebut. Rincian 10.1/10.4.1. |
| 117 | **Kode wilayah sebagai kunci identitas unik — A** | Kode Regional/Kebun menjadi primary key secara logis; Kode Kebun tidak boleh sama antarkebun, bukan hanya unik dalam satu Regional. Gunakan kode resmi perusahaan bila tersedia; kode tidak dibentuk dari nama yang dapat dikoreksi. Validasi keunikan termasuk wilayah nonaktif dan larang penggunaan ulang identitas lama; kode terpakai tidak dapat diganti. Keunikan/relasi harus ditegakkan aplikasi, bukan dianggap constraint otomatis spreadsheet. Format karakter rinci/ketentuan penomoran tanpa kode resmi belum ditebak dari ilustrasi. Rincian 10.4.5, melanjutkan #95. |
| 118 | **Batas Edit/Nonaktif/Hapus wilayah — B** | Edit biasa Regional/Kebun untuk koreksi nama, bukan pemindahan induk atau penggantian identitas terpakai. Nonaktif menghentikan kelayakan akses tanpa menghapus histori/aset. Tidak menyediakan Hapus permanen wilayah yang sudah digunakan; mekanisme untuk salah daftar yang benar-benar belum dipakai belum ditetapkan. Koreksi nama tidak mengganti password atau label historis laporan. Tidak mengubah alur Hapus aset pada Master Alat Kebun. Rincian 10.4.5. |
| 119 | **Status Wilayah dan Status Akses beserta dampaknya — C** | Dua status tetap terpisah dan terlihat; Kebun baru default Wilayah Aktif dan Akses Aktif sebelum Simpan. Login/aksi User memerlukan Regional aktif, Kebun aktif, akses akun aktif, dan sesi/kredensial valid. Nonaktif Regional memblokir akses efektif Kebun di bawahnya tanpa menimpa status anak/akun; aktifkan induk tidak otomatis mengaktifkan anak/akun yang nonaktif sendiri atau menghidupkan sesi lama. Perubahan berlaku setelah simpan berhasil, tanpa jadwal tanggal; konfirmasi dampak sebelum Nonaktif Regional. Cabut sesi akses sasaran, bukan seluruh pengguna. Laporan/master/relasi tetap dan hitungan aset tidak berkurang karena status. Rincian 10.4.6. |
| 120 | **Detail Reset Password User Kebun — D** | Pada tab Kebun, aksi terpisah dari Edit identitas menampilkan sasaran, Password Baru dan Konfirmasi Password Baru. Admin tidak perlu password lama User; wajib konfirmasi dan validasi server. Setelah berhasil, semua sesi lama akun Kebun sasaran dicabut dan User login ulang; bukan sesi Kebun lain/Admin/Viewer. Tidak membaca password tersimpan, mengubah identitas/induk/status, mengaktifkan akun nonaktif, membuat aset/laporan atau akun kedua. Isian belum tersimpan mengikuti batas sesi yang telah disepakati. Rincian 10.4.7; bukan reset Admin. |
| 121 | **Akses global di Pengaturan; Super Admin masih usulan — E** | Kelola akses global Admin/Viewer berada pada navigasi Pengaturan yang sudah ada, terpisah dari akses User Kebun pada Master Wilayah. Tidak membuat menu Master Akses/pengganti baru. Pemilik mengusulkan satu Super Admin pengelola akun Admin/Viewer, tetapi masih bimbang dan meminta pembahasan berikutnya: belum menetapkan role, jumlah akun Admin/Viewer, skema login/identitas, hak kelola/reset atau pemulihan baru. #96–#97, RBAC dan hak saat ini tetap sampai penggantinya disetujui secara eksplisit. Rincian 10.4.4/12. |
| 122 | **Konsistensi kode tanggung jawab Admin — review A** | Pemilik memastikan kode tidak sama dan umumnya memakai huruf kapital; usulan normalisasi trim/kapitalisasi otomatis tidak ditambahkan. Ini bukan aturan wajib semua kode kapital, bukan pengesahan format contoh, dan bukan pencabutan validasi keunikan server/larangan penggunaan ulang kode #95/#117. Prinsip identitas tetap; penulisan kode disiapkan konsisten oleh Admin. Rincian 10.4.8 A. |
| 123 | **Nama laporan baru memakai master terbaru — review B** | Kode Kebun tetap identitas/batas akses dari sesi yang diverifikasi server. Saat menyimpan entri baru, server membaca nama Kebun master terbaru berdasarkan kode tersebut, bukan menyalin label sesi lama. Laporan yang sudah tersimpan mempertahankan label historis dan tidak disinkronkan massal ketika master dikoreksi; koreksi nama tidak memaksa logout atau mengganti identitas. Tidak menambah isian User/kolom laporan atau izin Admin mengubah laporan. Rincian 7.3/10.4.8 B. |
| 124 | **Urutan commit Nonaktif vs simpan User — review C** | Perubahan status berlaku sejak commit server berhasil, bukan sejak pemberitahuan diterima browser. Baca ulang kelayakan akses/sesi terbaru dalam penguncian bersama sebelum mutasi User: laporan yang commit sah lebih dahulu tetap tersimpan, sedangkan aksi User yang belum commit ketika Nonaktif tersimpan lebih dahulu ditolak. Tidak membatalkan/menghapus laporan sebelumnya atau melakukan penulisan parsial. Respons Admin terputus tidak membatalkan status yang sudah tersimpan; tampilkan hasil belum pasti dan verifikasi sebelum retry. Urutan tombol/tanggal operasional bukan penentu; perlindungan sesi/retry tetap. Rincian 7.3.1/10.4.8 C. |
| 125 | **Penjelasan login terblokir tanpa status baru; histori tetap** | User Kebun diberi penjelasan saat Regional nonaktif menghalangi login meskipun akun Kebun aktif, berdasarkan pemeriksaan server yang terverifikasi, dengan arahan menghubungi Admin. Penjelasan bukan status tambahan yang diedit/disimpan, bukan izin masuk atau pengaktifan otomatis. Kegagalan kredensial/permintaan tidak terverifikasi tidak mengungkap status sasaran lain. Pemilik menegaskan kembali label nama laporan lama dipertahankan sebagai histori menurut #123; perbedaan nama tidak membuat dua Kebun karena identitas tetap kode yang sama. Tidak mengubah skema/hak/Super Admin. Rincian 10.4.6. |
| 126 | **Master Rincian Alat tanpa tab Dropdown Sistem** | Navigasi menjadi Master Data → Master Rincian Alat, menampilkan Rincian, Jenis, Warna Visual dan tindakan yang diizinkan. Tab Dropdown Sistem dihapus dari antarmuka Admin, bukan dropdown form atau referensi/validasi internal. Empat Kondisi, tiga Satuan, tiga Status Operasional, serta teks opsional SIO/SIM dan Uraian Pekerjaan tetap. Rincian 10.5.1/10.5.5. |
| 127 | **Tambah Rincian; 23 sebagai data awal** | Admin dapat menambah Nama Rincian yang unik, memilih salah satu dari lima Jenis tetap dan Warna Visual. Tidak menambah Jenis baru atau membuat aset/laporan. Rincian adalah klasifikasi bersama; aset baru dibuat melalui Master Alat Kebun dengan Type dan Berlaku Mulai sebelum dapat dipilih User sesuai Kebun/Rincian/tanggal. Nama disiapkan unik oleh Admin dan diperiksa server. Rincian 7.5/10.5.2. |
| 128 | **Ubah Warna Rincian oleh Admin** | Tiap Rincian memiliki Ubah Warna dengan pemilih warna, pratinjau dan Simpan. Nilai warna tidak sama persis dengan Rincian lain; perubahan diaudit dan diikuti tampilan terkait setelah pemuatan ulang. Tidak mengubah aset, laporan, Kondisi, Liter atau warna semantik Kondisi/Progres/Selesai. Ekspor baru konsisten dengan hasil/palet tampilan yang terverifikasi; file yang sudah diunduh tetap. Rincian 10.5.3/13.1. |
| 129 | **Urutan Rincian dinamis dalam Jenis** | Lima kelompok Jenis mempertahankan urutannya. Rincian baru otomatis di akhir kelompok Jenis yang dipilih; urutan relatif Rincian lama tetap, bukan alfabet atau urutan input laporan. Seluruh dropdown, daftar, matriks, grafik dan rekap/keluaran terkait membaca master, tanpa hardcode batas 23 atau selalu berhenti pada AMBULANCE. Tidak membuka pengurutan manual dan tidak mengubah prioritas tanggal/wilayah yang sudah ditetapkan pada tiap halaman. Rincian 7.10/10.5.4. |
| 130 | **Batas tindakan dan perlindungan referensi Rincian** | Pada tahap ini hanya Tambah Rincian dan Ubah Warna. Tidak menyediakan Edit nama, Hapus, Nonaktifkan, pemindahan Jenis atau pengurutan manual Rincian. Penambahan/perubahan warna tidak menulis ulang histori, mengubah hubungan aset–laporan, atau memberi Admin hak Edit laporan User. Mockup baca-saja/tab Dropdown Sistem lama bukan acuan yang mengalahkan perubahan ini. Rincian 10.5.5–10.5.6. |
| 131 | **Halaman Log Aktivitas disetujui** | Khusus Admin dan baca-saja; default kejadian hari ini Asia/Jakarta, terbaru di atas. Filter rentang tanggal, Role, jenis aktivitas dan Kebun sasaran, dengan Detail, Muat Ulang dan pagination. Waktu kejadian bukan tanggal operasional laporan; konteks sasaran terpisah dari aktor. Tidak menyediakan Edit/Hapus log. Rincian 11.1. |
| 132 | **Makna, kerahasiaan dan batas audit** | Log otomatis menyimpan tindakan/hasil yang dapat dipastikan, tanpa password/hash/salt/token atau pengakuan identitas dari login gagal. Jejak Hapus Permanen tetap ada tetapi bukan pembatalan/pemulihan laporan. Export/Print dicatat sebagai permintaan/hasil pembuatan keluaran, bukan bukti unduhan/kertas tercetak. Retry tidak menggandakan keberhasilan. Ekspor log dan kebijakan arsip belum disahkan; tidak menghapus log otomatis. Rincian 11.2–11.4. |
| 133 | **Fokus Pengaturan: password Admin dan Viewer** | Setelah diminta klarifikasi, pemilik menegaskan Admin dan Viewer, bukan User Kebun. Pengaturan berfokus pada Ganti Password Admin dengan password lama dan Reset Password Viewer oleh Admin. Reset User Kebun tetap pada tab Kebun di Master CRO, Regional & Kebun, tanpa duplikasi menu/form pengelolaan Kebun. Tidak menambah akun, profil, role Super Admin atau reset/pemulihan Admin. Seluruh sesi lama akses sasaran dicabut setelah perubahan password berhasil; akses/data pihak lain tetap. Rincian 12/12.5. |
| 134 | **Logout biasa hanya sesi yang digunakan** | Logout dengan konfirmasi pada Admin/User Kebun/Viewer; Batal tidak mencabut sesi. Keluar mencabut sesi sasaran di server, membersihkan data sesi/Remember Login terkait di browser dan kembali ke login. Tab yang memakai sesi sama kehilangan akses; sesi berbeda pada perangkat lain tidak otomatis dicabut. Tidak mengubah password/status akun atau sesi pengguna lain. Berbeda dari ganti/reset password yang mencabut seluruh sesi lama akses sasaran. Rincian 6.2 A/B. |
| 135 | **Logout bersamaan dengan aksi dan hasil belum pasti** | Mutasi yang commit sah sebelum pencabutan sesi tetap tersimpan; jika Logout commit lebih dahulu, mutasi belum commit dengan sesi tersebut ditolak melalui pemeriksaan sesi terbaru dalam lock. Data tersimpan tidak dihapus, isian belum tersimpan dibuang sesuai batas yang ada dan respons lama tidak menghidupkan akses. Koneksi putus tidak membuktikan pencabutan server berhasil; bersihkan tampilan lokal dan beri penjelasan hasil belum terkonfirmasi. Durasi sesi/Remember Login belum diberi angka, bukan izin sesi tanpa batas. Rincian 6.2 C–E. |
| 136 | **Nama Kebun pada baris dan header Rekap User — review A** | Kolom Kebun pada setiap baris Rekap User mengambil NAMA KEBUN dari laporan tersimpan, bukan label sesi/master terbaru. Header/konteks halaman boleh menampilkan nama master terbaru berdasarkan Kode Kebun sesi yang diverifikasi server. Kode tetap identitas/batas akses, sehingga perbedaan nama lama/baru bukan dua Kebun. Tidak menulis ulang laporan, menambah isian/kolom, atau mengubah hak/filter/urutan User. Rincian 7.10, menegaskan #123. |
| 137 | **Nama pada baris gabungan Rekap BBM — review B** | Tetap satu kelompok per tanggal operasional + Kode Kebun + Rincian + Type tersimpan. Pilih NAMA KEBUN dari laporan Selesai dengan TIMESTAMP INPUT terbaru di kelompok yang lolos filter yang sama; waktu sama memakai Record ID sebagai pembeda stabil. Nama bukan kunci kelompok dan tidak diambil dari master terbaru. Enam kolom, SUM(LITER), laporan sumber dan histori tetap; label layar/Excel/PDF/Print konsisten dalam hasil terverifikasi yang sama. Rincian 8.5.1. |
| 138 | **Sesi biasa: 8 jam dan 30 menit tidak aktif** | Berlaku untuk Admin, User Kebun dan Viewer. Maksimal 8 jam sejak login atau 30 menit sejak aktivitas terakhir yang diterima server, mana yang lebih dahulu. Aktivitas tidak menggeser batas absolut; sesi habis/dicabut tidak dapat dihidupkan lagi. Server memeriksa setiap endpoint dan kembali sebelum commit tulis. Isian belum tersimpan dibuang saat sesi berakhir; laporan tersimpan tetap. Rincian 6.3. |
| 139 | **Remember Login: 7 hari dan 24 jam tidak aktif** | Pilihan default tidak dicentang. Jika dipilih, sesi maksimal 7 hari sejak login atau 24 jam tidak aktif, mana yang lebih dahulu; bukan sesi biasa ditambah perpanjangan tanpa batas. Hanya pengenal sesi tersimpan di browser, bukan password/isian. Membuka kembali aplikasi tetap memerlukan validasi server dan tidak membuat sesi baru otomatis setelah kedaluwarsa/Logout/password berubah/akses dicabut. Cakupan pencabutan 6.2 tetap; Admin dianjurkan memakai sesi biasa. Rincian 6.3. |
| 140 | **Ketentuan password seluruh role** | Password baru 15–64 karakter, peka huruf besar/kecil; huruf, angka, simbol dan spasi diperbolehkan tanpa kewajiban kombinasi tertentu. Spasi bermakna, tidak dipangkas/diubah atau dipotong diam-diam. Konfirmasi harus sama persis; password umum/mudah ditebak ditolak. Tidak ada ganti berkala wajib. Berlaku pada pendaftaran/penetapan awal dan ganti/reset password, dengan validasi server. Tidak membuka pemulihan Admin atau mengubah kredensial lama otomatis. Rincian 12.6. |
| 141 | **Lima kegagalan login: jeda 5 menit per akses** | Lima kegagalan verifikasi kredensial berturut-turut menahan login akses sasaran selama 5 menit menurut server. Percobaan selama jeda tidak menggeser waktu akhirnya; setelah jeda penghitung dimulai ulang, login valid mereset penghitung. Pembatasan bukan Nonaktif permanen, tidak mencabut sesi yang sah dan tidak membatasi akses lain. Penghitung diperiksa konsisten lintas tab/perangkat, bukan hanya browser/cache. Pesan/audit tidak membocorkan rahasia atau menganggap identitas percobaan gagal terverifikasi. Rincian 12.7. |
| 142 | **Revisi minimum password menjadi 8 karakter** | Menggantikan hanya batas minimum 15 karakter pada #140. Password baru Admin, Viewer dan User Kebun kini **8–64 karakter**, bukan harus tepat delapan; boleh lebih panjang. Aturan lain #140, durasi sesi/Remember Login serta jeda login #141 tetap. Alasan revisi adalah kemudahan pengguna, bukan klaim delapan karakter menjamin keamanan atau standar universal. Tidak mengubah kredensial aktual/kode maupun membuka reset/pemulihan Admin. Rincian 12.6. |
| 143 | **Keadaan awal Input Harian — persetujuan B** | Pada pembukaan awal/ulang sesudah form dibuang: Kebun sesi terkunci, tanggal hari ini server Asia/Jakarta, isian alat kosong/belum dipilih. Bukan pemulihan form. Setelah simpan berhasil tetap mempertahankan tanggal pilihan menurut 7.4.6. Rincian 7.4.7. |
| 144 | **Filter terakhir per halaman selama sesi — persetujuan B** | Pembukaan pertama memakai default masing-masing; kembali/refresh sesi sah memakai filter terakhir halaman tersebut dan memuat sumber terbaru/halaman pertama. Lihat Data membawa konteks eksplisit mendahului preferensi. Bukan satu filter paksa lintas menu, autosave form atau otorisasi dari browser. Login baru/Logout/sesi berakhir membersihkan preferensi lama. Rincian 6.4. |
| 145 | **Super Admin tidak diperlukan — keputusan D** | Usulan #121 ditolak/ditutup, bukan pembahasan tertunda. Tetap Admin, User Kebun dan Viewer dengan kredensial global Admin/Viewer yang berlaku; lokasi ganti/reset, tanpa pemulihan Admin serta hak atas laporan tidak berubah. Tidak membuat akun/role/identitas global tambahan. Rincian 10.4.4/12. |
| 146 | **Perapihan redaksi dan pemisahan riwayat** | Pembaruan melalui pemuatan/filter/Muat Ulang, bukan push real-time; lima Rincian Mesin hanya data awal, tambahan mengikuti master; Global Search bukan fitur lingkup saat ini. Riwayat revisi/seluruh keputusan dipisahkan ke Lampiran B, bagian utama menjadi aturan aktif. Tidak mengesahkan kolom/batas validasi, data awal/migrasi atau kebijakan arsip log yang masih diminta penjelasan pada A/C/E/F. |
| 147 | **Monitoring User Kebun ringkas** | Tetapkan tepat lima kolom Tanggal, Rincian, Type Unit, Status Penginput dan Aksi (Edit/Hapus Permanen). Operator tidak ditampilkan pada daftar utama; data/form Edit/Rekap tetap menurut spesifikasi. Menggantikan kewajiban Operator pada daftar User dari #44, bukan menghapus field (7.9). |
| 148 | **Tanggal operasional dan tanggal submit** | Penegasan: operasional tanggal 25 yang dikirim 26 tetap dilihat/filter/dilaporkan pada 25; timestamp/kartu Submit/log pada 26. Keluaran Admin/Viewer tetap memakai tanggal operasional, User tanpa ekspor. Tidak membuat kolom tanggal baru (7.4). |
| 149 | **Validasi Tahun Perolehan** | Opsional; bila diisi positif empat digit/bilangan bulat ≤ tahun operasional. Tolak 0/huruf/desimal/tahun melampaui batas; tanpa tahun perkiraan otomatis/batas bawah bisnis tambahan (7.4.8). |
| 150 | **Panjang maksimum teks laporan** | No Mesin/Rangka, Operator/Helper dan SIO/SIM masing-masing 100; Uraian Pekerjaan 1.000, Keterangan Rusak 2.000, Uraian Kegiatan 3.000 karakter Unicode. Tolak kelebihan tanpa pemotongan, pertahankan form aktif. Type/Rincian tetap dropdown User; batas nama masternya belum disetujui (7.4.8). |
| 151 | **Produk dan pembulatan Liter wajib sah** | Server memvalidasi operand, hasil perkalian dan pembulatan dua desimal: angka terbatas ≥ 0 yang dapat disimpan. Tolak produk tidak sah/overflow tanpa penulisan laporan/relasi sebagian; 0,00 tetap valid. Bukan batas maksimum bisnis baru (7.4.8). |
| 152 | **Database baru dan satu Admin awal** | Data/kode lama hanya referensi, tanpa impor/migrasi. Pada implementasi nanti, pengelola berwenang menyiapkan tepat satu Admin global dengan password awal privat dari pemilik, hanya hash/salt dan kebijakan password normal. Tidak menuliskan rahasia pada dokumen/kode/log, menimpa Admin yang sudah ada saat inisialisasi/redeploy, atau membuka reset/pemulihan/Super Admin. Revisi belum membuat akun (10.2.5/12.8). |
| 153 | **Admin menyiapkan satu Viewer pertama** | Admin membuat satu akses global Viewer pada bagian Pengaturan yang sama bila belum ada; sesudah ada hanya Reset Password Viewer melalui aksi terpisah/konfirmasi/versi terbaru. Guard server/lock/retry mencegah dua akses atau reset diam-diam saat dua tab membuat. Memperbarui larangan Tambah global pada #133/#145 hanya untuk penyiapan satu Viewer, bukan banyak akun/username/email/role baru (12.5). |
| 154 | **Log dipertahankan pada versi magang** | Semua log tetap disimpan tanpa pembersihan otomatis berbasis umur atau Hapus manual; arsip/ekspor/Print Log tidak termasuk versi ini. Filter/pagination bukan penghapusan dan audit Hapus bukan pemulihan laporan. Perubahan karena kapasitas memerlukan pembahasan/persetujuan terpisah (11.3). |
| 155 | **Tanpa pemakaian memakai nol, bukan Liter kosong/manual** | Penegasan pemilik “input tinggal 0” mengikuti formula yang tetap: User mengisi Meter 0,00 saat tidak ada pemakaian, Faktor/Satuan tetap wajib, server menghasilkan Liter 0,00. Liter tidak diisi langsung; operand kosong tetap ditolak dan Liter tersimpan kosong/tidak sah tidak otomatis dianggap laporan nol yang sah. Menggantikan toleransi kosong = 0 pada pembacaan BBM (7.4/8.2). |
| 156 | **Batas Nama Rincian dan Type pada master** | Saran disetujui: Nama Rincian saat Tambah klasifikasi dan Type saat Tambah/koreksi aset oleh Admin masing-masing wajib, maksimal 100 karakter Unicode. Validasi client/server; kelebihan ditolak tanpa potong dan form aktif dipertahankan. User tetap dropdown, bukan teks bebas; hak Edit nama Rincian tidak ditambahkan. Menggantikan redaksi batas master belum disetujui pada #150 (7.4.8/10.2/10.5). |
| 157 | **Periode merupakan nilai turunan** | Periode YYYY-MM dihitung dari TANGGAL operasional untuk penyaringan/perhitungan, bukan kolom fisik tambahan pada DATA_MONITORING_ALAT_BERAT. Skema tetap 29 kolom dan penghubung dua kolom, tanpa perubahan tanggal/status/sumber (14). |
| 158 | **Kapasitas sebagai target pengujian** | Redaksi kepastian kapasitas diganti: LockService mencegah benturan, bukan jaminan memadai untuk sejumlah pengguna simultan. Batas volume/pengguna/waktu respons dibuktikan melalui pengujian menurut 13; target bukan bukti aplikasi telah teruji atau jaminan tanpa hambatan (2.1/13). |
| 159 | **Metadata versi dan hasil kiriman terpisah** | Saran disetujui: META_LAPORAN untuk versi per Record ID aktif dan HASIL_KIRIMAN untuk bukti operasi/identitas akses-cakupan-sasaran-isi laporan/hasil yang dapat dipastikan, bukan cache saja. Laporan/relasi/perubahan metadata/bukti keberhasilan/audit terkait ditulis dalam batch yang sama. Hapus metadata aktif tetap mempertahankan bukti retry/audit tanpa restore. Tidak menambah kolom bisnis/penghubung, menu atau hak ubah laporan; rincian 13.3.1. |
| 160 | **Paket hasil dan verifikasi layar/ekspor** | Saran disetujui: ringkasan kecil disimpan sementara sebagai paket hasil/konteks/waktu/acuan aset/palet; daftar besar memakai acuan versi untuk seluruh pagination/ekspor. Hasil sah dipakai, tidak tersedia/tidak terverifikasi meminta Muat Ulang dengan filter tetap/halaman pertama. Cache bukan bukti kiriman; perubahan sumber/master/palet/hari diperiksa, tanpa pencampuran versi/0 palsu/ekspor parsial (13.3.2). |
| 161 | **Penyiapan aplikasi satu kali terlindungi** | Saran disetujui, mempertegas #152: database baru/struktur/master awal resmi → satu Admin awal berwenang → login Admin untuk Kebun/password, satu Viewer dan aset. Proses konsisten, bukan klaim siap parsial; redeploy/retry tidak menimpa/reset Admin yang sudah ada. Tanpa password teks biasa, impor data lama, endpoint publik tanpa otorisasi atau pemulihan/Super Admin. Belum menjalankan penyiapan (12.8/13.3.3). |
| 162 | **Pengujian setiap tahap** | Pemilik menyetujui pengujian per tahap/modul sebelum dinyatakan selesai/menjadi dasar tahap berikutnya, bukan menunggu semua halaman selesai. Uji fungsi/validasi, retry/versi/batch/audit, RBAC/sesi, tanggal/master/histori dan seluruh hasil ekspor; uji volume/pengguna/ukuran setelah fungsi dasar lulus. Catat hasil/bukti pada data uji terpisah tanpa rahasia. Landasan Desain Teknis/Checklist, belum hasil uji aplikasi (13.3.4). |
| 163 | **Rujukan Admin dan penjelasan pelaksanaan teknis** | Pemilik menyetujui lima penjelasan/solusi: ganti redaksi Admin yang masih terbuka dengan rujukan Master 10/Log 11/Akses-Pengaturan 12/teknis 13.3; perjelas versi/retry dan bukti aksi terdahulu bukan keadaan laporan kini; verifikasi sepanjang pembacaan hasil/pagination/ekspor dengan fallback Muat Ulang; penyiapan terputus diverifikasi tanpa reset Admin; uji bertahap dengan bukti aktual terpisah. Mempertegas #159–#162 dan pembagian PRD/Desain Teknis/Checklist, bukan fitur/menu/role/kolom bisnis atau pembuatan kode/akun/database/dokumen pendamping sekarang. |
| 164 | **Konsolidasi tujuh temuan dan pengulangan** | Pemilik menyetujui: token antarmuka/semantik tetap resmi, warna Rincian mengikuti master; Nonaktif hanya Regional/Kebun/akses, bukan CRO; sisa frasa Admin masih ditinjau/Search dihapus atau diganti rujukan; metrik faktor rata-rata/rasio agregat dihapus tanpa menghapus field Faktor maupun rumus Liter; daftar out-of-scope BBM dibersihkan; rangkuman dipadatkan dengan detail tetap pada bagian fitur dan status pelaksanaan pada 17. Bagian 15 kini 22 aturan inti dari 131, bukan penghapusan keputusan. Riwayat dipertahankan; acuan mockup tunduk pada ketentuan aktif, bukan izin fitur/dropdown baru. |
| 165 | **Perapihan akhir rujukan dan batas versi** | Pemilik menyetujui tiga kelompok saran: Executive merujuk Data Monitoring 7.6.4/Rekap 7.6.5, bukan pembahasan penempatan lanjutan; BBM merujuk hak Admin/Viewer yang sudah ditetapkan dan status dokumen 17, bukan kesan aturan Admin belum selesai; Edit umum aset di luar Type/Berlaku Mulai serta pemindahan induk wilayah dinyatakan tidak disediakan dalam versi ini, bukan keputusan fitur tertunda. Jadwal Hapus/koreksi terbatas tetap alurnya sendiri. Tidak mengubah fitur, alur bisnis, hak akses, rumus, skema, histori atau batas proyek. Review kesiapan dokumen bukan hasil uji aplikasi atau pelaksanaan pembuatan kode/database. |
| 166 | **PRD v2.8 final dan folder percobaan/UI baru** | Pemilik menetapkan PRD sudah fix dan meminta versi 2.8 serta folder baru untuk uji coba dan pembuatan UI. PRD final menggantikan v2.7 sebagai acuan aktif; ketentuan bisnis, tiga role, skema, rumus, filter, keluaran dan batas proyek sampai #165 dipertahankan. Siapkan Fix Version 2.8 dengan dokumen final, README, ui dan uji-coba, terpisah dari arsip/kode/data lama. Penetapan ini belum mengimplementasikan halaman UI/backend, membuat database/akun, menjalankan deployment atau membuktikan hasil uji aplikasi; pengerjaan berikutnya mengikuti 13.3/16/17. |
| 167 | **Logo resmi perusahaan untuk sistem** | Pemilik menetapkan logo_agrinas_palma_nusantara.jpeg yang ditambahkan manual sebagai acuan identitas sistem. Sumber di root workspace v2.8, salinan identik pada ui/assets; gunakan pada Login dan navigasi sesuai desktop/mobile dengan proporsi/warna/gambar utuh dan teks alternatif. Latar putih tetap; tidak mengubah palet antarmuka atau ketentuan bisnis. Rincian aktif pada 13.1.2. |

**Penggantian keputusan:** #80–#108 mengesampingkan ketentuan Type bebas/tanpa master, seluruh angka Executive berupa laporan, Rekap agregat, tanpa batas tanggal pengeluaran, Uraian Kegiatan belum tegas, atau Dashboard/menu BBM terpisah untuk User. #89–#103 tetap mengatur relasi, keamanan, koreksi master, grafik/keluaran/penanda dan rentang tidak kosong. #104 menetapkan CRO numerik; #105 menolak H hari ini/mundur; #106 menetapkan perpindahan melalui Hapus + Tambah manual tanpa fitur mutasi atau pemindahan histori. Contoh J3 menegaskan interval yang sudah berlaku, bukan permintaan mengaktifkan aset kembali. **J2 ditetapkan sebagai keterbatasan #107:** tanpa koreksi setelah H berlaku. Pendataan sebelum aktif kini dibatasi #108; pekerjaan teknis/kompatibilitas data lama tetap 10.2.5; bukan seluruh Admin final. Riwayat lama bukan spesifikasi yang dijalankan bersamaan.

**Penajaman BBM #109–#111:** #109 menggantikan acuan filter BBM tanpa Tanggal/Jenis dan Rekap BBM yang hanya diringkas per wilayah/Rincian tanpa tanggal/Type. Rekap Monitoring Alat 23 kolom tetap individual; Rekap BBM enam kolom tetap hasil agregasi dan bukan tabel operasional baru. #110 menyelesaikan pilihan bentuk grafik, dan #111 menyelesaikan persetujuan A–F default/penghitung/pemuatan/pengurutan-pagination/ekspor serta koreksi redaksi total nilai Liter. Pernyataan riwayat #109–#110 bahwa poin tersebut masih dibahas bukan lagi keputusan terbuka. Pelaksanaan teknis/pengujian tetap pekerjaan berikutnya, bukan final seluruh Role Admin/PRD v2.8.

**Penggantian navigasi #112–#113:** keputusan #25 dan riwayat v2.6 tentang pemulihan Rekap CRO adalah catatan historis, bukan perintah untuk tetap membuat menu tersebut. #112 menghapus empat rekap terpisah; #113 menghapus Export Laporan/Analisis Nasional serta kelompok Laporan & Analisis. Pernyataan lama #71/#112 atau riwayat bahwa kedua menu masih ada/ditinjau telah digantikan, bukan kebutuhan yang dijalankan bersamaan. Dimensi CRO/Regional/periode dan tombol Excel/PDF/Print pada halaman yang sudah disepakati tetap berlaku.

**Penggantian alur Master #114–#115:** bentuk tiga tab dan Kebun/password satu form menggantikan alur Admin harus menambah Kebun dahulu lalu berpindah ke navigasi Master Akses untuk membuat akun. Master Akses bukan lagi menu; istilah akses/master akses pada skema, keamanan dan pemeriksaan referensi tetap berarti data internal yang diperlukan. Pemisahan dari Master Alat tetap berlaku: membuat Kebun/akun tidak menambah aset atau laporan. Penjelasan lanjutan pada 10.4.4 belum dianggap selesai oleh persetujuan tata letak dan penggabungan ini.

**Penajaman terbaru Master #116–#121:** pembatasan CRO baca-saja pada #114 digantikan **hanya untuk Tambah CRO**; sepuluh CRO tetap data awal resmi, bukan batas total. Urutan numerik #104 tetap dan mencakup CRO baru. Persetujuan A–D diselesaikan sesuai rincian 10.4.5–10.4.7; jangan tetap memperlakukannya sebagai seluruhnya usulan. #121 menetapkan lokasi akses global di Pengaturan, tetapi **belum mengesahkan Super Admin atau banyak akun Admin/Viewer**. Pernyataan lama bahwa lokasi pengelolaan global belum dipilih telah digantikan; kebijakan detail yang tersisa tetap 10.4.4. Riwayat #114–#115 dipertahankan sebagai jejak keputusan, bukan aturan yang dijalankan bertentangan dengan revisi ini.

**Penegasan review #122–#124:** usulan normalisasi kode tidak ditambahkan; konsistensi penulisan menjadi tanggung jawab Admin dan validasi unik yang sudah disepakati tetap. Redaksi lama bahwa seluruh nama/kode berasal dari sesi tidak berarti nama sesi lama menjadi sumber laporan baru sesudah koreksi master: identitas tetap dari sesi, nama baru diambil server dari master terbaru menurut #123. Status Nonaktif mengikuti commit server menurut #124, bukan menunggu respons browser. Batas fitur yang sudah ada tidak diperluas; Super Admin tetap ditunda dan bukan syarat untuk mengubah aturan wilayah yang telah disetujui.

**Penegasan penyajian #125:** penyebab login terblokir akibat Regional nonaktif dijelaskan kepada User sesuai hasil pemeriksaan server, tanpa status tambahan atau perubahan syarat akses. Nama master dan label nama historis boleh berbeda untuk kode Kebun yang sama; #123 tidak diubah dan tidak ada penulisan ulang histori. Persetujuan ini bukan finalisasi Super Admin atau penambahan fitur pengelolaan akses.

**Penggantian Master Rincian #126–#130:** 23 Rincian pada daftar lama adalah data awal, bukan himpunan tertutup atau batas maksimum. Nama menu Master Rincian Alat & Dropdown serta tab Dropdown Sistem tidak digunakan lagi. Urutan GENSET sampai AMBULANCE menggambarkan data awal; Rincian tambahan masuk di akhir kelompok Jenisnya menurut 10.5.4. Pernyataan historis yang membatasi daftar ke 23 atau master hanya baca-saja tidak dijalankan bersamaan dengan persetujuan ini. Dropdown form, nilai sistem yang dikunci, lima Jenis, hak laporan, skema dan tanggal berlaku aset tetap.

**Penajaman Log/Pengaturan/Logout #131–#135:** saran Log dan cakupan Logout telah disetujui, bukan seluruhnya usulan lagi. Pemilik mengklarifikasi “Admin dan User” pada Pengaturan sebagai **Admin dan Viewer**, sehingga reset User Kebun tetap di Master Wilayah sesuai #120. Fokus ini tidak mengesahkan Super Admin, banyak akun global atau reset Admin yang terlupakan. Logout biasa tidak berarti mencabut seluruh sesi sebuah akun seperti perubahan password. Durasi sesi/Remember Login yang pada persetujuan tersebut masih terbuka kini mengikuti #138–#139/6.3; kebijakan arsip/ekspor log tetap belum ditetapkan. Tidak ada perubahan hak laporan, data aktual atau alur master.

**Penegasan nama Rekap #136–#137:** frasa lama “Nama Kebun sesi” pada baris Rekap User digantikan sumber nama laporan tersimpan. Pada Rekap BBM, label satu kelompok dipilih menurut waktu input terbaru dari anggota Selesai yang sah, bukan seluruh nama historis diseragamkan atau ditambahkan ke kunci agregasi. Persetujuan A/B tersebut hanya tentang nama; parameter akses kemudian ditetapkan terpisah pada #138–#141, bukan disahkan secara tersirat oleh perubahan label Rekap.

**Penetapan parameter akses #138–#141:** persetujuan berikutnya menetapkan parameter yang masih terbuka pada riwayat #135–#137 dan penegasan di atas. Gunakan 6.3/12.6/12.7, bukan pernyataan historis bahwa durasi/ketentuan password belum disahkan. Angka ini adalah kebijakan proyek yang disetujui, bukan jaminan keamanan/kapasitas atau finalisasi v2.8. Tidak mengubah RBAC, data laporan/master, cakupan Logout/reset, kebijakan tanpa pemulihan Admin, atau mengesahkan Super Admin/arsip/ekspor log.

**Revisi password #142:** minimum 15 pada #140 dan riwayat persetujuan awal digantikan menjadi **8 karakter**, maksimum tetap 64. Gunakan aturan terkini 12.6 pada pendaftaran/penetapan awal dan ganti/reset seluruh role; bukan dua kebijakan minimum yang berlaku bersamaan. Hanya panjang minimum berubah. Durasi sesi, Remember Login, pembatasan login, aturan password lain dan batas tanpa pemulihan Admin tetap.


**Penegasan terbaru #143–#146, 26 Oktober 2026:** keadaan awal/filter mengikuti 7.4.7/6.4; usulan Super Admin ditolak, bukan ditunda. Redaksi pencarian/real-time/batas Rincian mengikuti bagian aktif. Pernyataan historis bahwa Super Admin masih dibahas tidak lagi menjadi keputusan terbuka. A/C/E/F yang sedang dijelaskan belum menjadi aturan kolom/validasi/data awal/arsip baru.

**Penetapan lanjutan #147–#154, 26 Oktober 2026:** persetujuan berikutnya menetapkan tabel lima kolom User, validasi Tahun/teks/hasil, database baru/satu Admin awal/satu Viewer pertama dan penyimpanan log. Karena itu pernyataan sebelumnya bahwa A/C/E/F masih seluruhnya terbuka telah digantikan. Type/Rincian tetap dropdown User dan batas panjang nama masternya tidak disahkan. Tidak membuat akun, kode atau migrasi maupun menyatakan PRD v2.8/final.
 
**Penegasan hasil review #155–#158, 26 Oktober 2026:** empat poin disetujui sesudah review menyeluruh. Nama Rincian/Type master kini maksimal 100 karakter, menggantikan pernyataan sebelumnya bahwa batasnya belum disahkan. Tanpa pemakaian memakai Meter 0,00 dan Liter otomatis; bukan input Liter manual, pelonggaran field wajib atau konversi kosong diam-diam. Periode bukan kolom tambahan; kapasitas target pembuktian. Hanya PRD berubah, bukan kode/akun/data atau final v2.8.
 
**Persetujuan landasan teknis #159–#162, 26 Oktober 2026:** empat saran ditetapkan sebagai ketentuan 13.3 untuk Desain Teknis/Checklist pendamping. Lokasi metadata dan pendekatan verifikasi/penyiapan/uji tidak lagi seluruhnya terbuka; struktur fisik, mekanisme terperinci dan pelaksanaannya tetap tahap berikutnya. Audit keberhasilan operasi laporan menjadi bagian batch commit yang sama, bukan sukses terpisah sesudahnya. Tetap 29 kolom laporan/dua kolom penghubung, tiga role, formula, hak laporan/keluaran dan batas proyek. Hanya PRD berubah, bukan kode, berkas pendamping, akun atau database aktual.

**Persetujuan penjelasan #163, 26 Oktober 2026:** lima solusi disetujui sebagai perapihan/penegasan #159–#162. Bagian aktif tidak lagi mengatakan seluruh aturan Master/Admin masih terbuka; gunakan rujukan 10–12/13.3. Riwayat lama dipertahankan sebagai histori, bukan ketentuan yang berlaku bersamaan. PRD menetapkan perilaku, Desain Teknis menjelaskan cara memenuhi, dan Checklist mencatat pembuktian; kedua berkas pendamping belum dibuat dan pengujian aplikasi belum dijalankan. Tidak mengubah alur bisnis, hak akses, skema, sesi, batas proyek atau status belum final v2.8.

**Konsolidasi #164, 26 Oktober 2026:** tujuh perapihan disetujui. Ketentuan aktif tidak lagi memakai tafsir palet mutlak untuk warna Rincian, CRO nonaktif, frasa Admin/Search masih terbuka, rumus faktor rata-rata bersyarat, atau catatan BBM dicoret dalam out-of-scope. Rangkuman lama dipadatkan menjadi aturan inti dengan rujukan ke detail, tanpa menghapus jejak keputusan terdahulu. Pernyataan lama yang berbeda pada lampiran ini tetap histori, bukan fitur yang harus dijalankan. Status pelaksanaan/finalisasi terpusat pada Bagian 17.

**Perapihan akhir #165, 26 Oktober 2026:** tiga kelompok saran disetujui. Rujukan detail Executive dan ketentuan BBM/Admin mengikuti bagian aktif; Edit umum aset serta pemindahan induk wilayah di luar cakupan dinyatakan tidak disediakan dalam versi ini. Frasa historis bahwa pembahasan tersebut masih terbuka bukan kewajiban implementasi. Seluruh keputusan terdahulu dipertahankan; tidak menambah fitur, mengubah data aktual atau melaksanakan pembuatan/pengujian aplikasi. Status finalisasi/pelaksanaan tetap Bagian 17.

**Finalisasi v2.8 #166, 26 Oktober 2026:** atas persetujuan eksplisit pemilik, status dokumen berubah menjadi PRD v2.8 final. Pernyataan riwayat sebelumnya bahwa v2.8 belum final atau masih menuju v2.8 menjelaskan status pada saat revisi tersebut, bukan status yang berlaku sekarang. Seluruh ketentuan aktif sampai #165 dipertahankan. Folder baru menampung dokumen final dan persiapan ui/uji-coba, tanpa menyalin kode/data/kredensial lama atau mengklaim aplikasi sudah dibangun/diuji. Tahap berikutnya mengikuti Bagian 17.

---

*PRD v2.8 Final, ditetapkan 26 Oktober 2026 — 167 keputusan (penetapan logo #167 pada 27 Oktober 2026). Menjadi acuan pembuatan prototipe, UI dan implementasi bertahap; rangkuman tetap 22 aturan inti. Seluruh riwayat keputusan dipertahankan pada Lampiran B. Finalisasi kebutuhan bukan hasil uji aplikasi; status pelaksanaan mengikuti Bagian 17.*
