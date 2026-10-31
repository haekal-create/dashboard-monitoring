# Pedoman Pengembangan — Monitoring Alat Berat v2.8

Tanggal penyusunan: 26 Oktober 2026. Acuan: [PRD v2.8 Final](PRD_Dashboard_Monitoring_AlatBerat_v2_8.md), keputusan sampai #167 (penetapan logo perusahaan, 27 Oktober 2026).

Dokumen ini mengatur cara bekerja di workspace v2.8. Ketentuan fitur, hak akses, field, rumus dan perilaku tetap ditentukan PRD. Pedoman tidak menambah fitur atau menggantikan Desain Teknis dan Checklist Pengujian.

**Penetapan aturan kerja, 27 Oktober 2026:** [AGENTS.md](AGENTS.md) menyimpan ketentuan wajib pemilik untuk seluruh workspace. Mulai pekerjaan dengan membacanya, lalu PRD dan dokumen tahap terkait. Desain Teknis serta Checklist Tahap 2 sudah tersedia; catatan pemeriksaan awal Tahap 1 di bawah tetap merupakan histori. Status aktual mengikuti README.

## 1. Workspace dan keadaan awal

Workspace pengembangan aktif:

~~~
/Users/haekal/Documents/Magang/Project/Fix Version 2.8
~~~

Hasil pemeriksaan awal Tahap 1:

- Tersedia PRD final, README utama, serta folder ui dan uji-coba yang masing-masing berisi README.
- Belum ada UI, backend, akun, database, konfigurasi deployment, Desain Teknis, Checklist Pengujian atau hasil uji aplikasi di workspace ini.
- Workspace belum menjadi repositori Git. Tahap 1 tidak menginisialisasi Git atau memasang dependensi.
- Tidak ditemukan AGENTS.md pada workspace atau direktori induk yang diperiksa.
- Folder referensi lama yang ditemukan saat pemeriksaan bernama **Version 2.7**, sejajar dengan workspace ini. Path historis **Fix Version 2.7** tidak ditemukan. Gunakan path yang benar-benar ada; jangan membuat ulang folder lama atau menganggapnya workspace aktif.
- Berkas sistem seperti .DS_Store bukan sumber kebutuhan maupun hasil implementasi.

Perubahan Tahap 1 dibatasi pada pedoman ini dan README terkait. Catatan keadaan awal di atas adalah hasil pemeriksaan sebelum perubahan, bukan status yang harus tetap sama setelah tahap berikutnya.

## 2. Acuan dan cara menyelesaikan konflik

| Acuan | Kegunaan dan kedudukan |
|---|---|
| PRD v2.8 Final | Sumber ketentuan produk aktif. Baca Bagian 3, ketentuan aktif Bagian 5–17 dan Lampiran A; Bagian 15 merangkum aturan. |
| Lampiran A PRD | Peta koreksi terhadap mockup/contoh lama; dibaca bersama ketentuan aktif. |
| [Riwayat keputusan](docs/RIWAYAT_KEPUTUSAN.md) (Lampiran B PRD) | Riwayat keputusan. Aturan yang telah digantikan tidak diterapkan bersamaan dengan aturan aktif. |
| AGENTS.md | Ketentuan wajib kerja lokal dari pemilik untuk root workspace beserta seluruh subfolder; tidak mengganti kebutuhan produk PRD. |
| Pedoman ini dan README | Batas kerja, susunan berkas, urutan pelaksanaan dan pencatatan kemajuan. |
| Desain Teknis, dibuat pada Tahap 2 | Cara memenuhi PRD: struktur fisik, kontrak antarmuka, alur server, konsistensi dan batas teknis yang harus diuji. |
| Checklist Pengujian, dibuat pada Tahap 2 | Skenario, harapan, hasil aktual dan bukti. Persetujuan rancangan tidak berarti pengujian lulus. |
| Skill, kode, spreadsheet dan mockup lama | Referensi terbatas. Gunakan hanya bagian yang sesuai PRD; tidak disalin sebagai implementasi atau konfigurasi aktif. |

Setiap pekerjaan harus menyebut bagian PRD yang dipenuhi. Bila contoh lama bertentangan dengan aturan aktif yang sudah jelas, gunakan PRD dan catat penyesuaiannya; tidak perlu membuka kembali keputusan bisnis tersebut. Penyebutan v2.7 pada riwayat tidak otomatis merupakan konflik.

Jika ada ketidakjelasan yang benar-benar mengubah perilaku produk, jelaskan lokasi, dampak dan pilihan kepada pemilik sebelum mengerjakan bagian yang bergantung padanya. Pekerjaan lain yang tidak bergantung boleh dilanjutkan dalam batas tahap aktif. Jangan mengubah PRD, memperluas hak akses atau menambahkan fitur melalui asumsi teknis.

## 3. Batas pekerjaan dan platform

- Kerjakan hanya tahap yang diminta. Setelah selesai, laporkan hasil dan tunggu arahan untuk tahap berikutnya.
- Semua hasil pengembangan baru berada di workspace v2.8. Pertahankan perubahan pengguna yang sudah ada dan periksa ulang kondisi berkas sebelum mengedit.
- Platform aplikasi mengikuti PRD 2.1: Google Apps Script dengan HtmlService dan Google Sheets sebagai database. HTML/CSS/JavaScript digunakan untuk UI. Node.js, bila kelak diperlukan, hanya alat pengembangan; tidak mengganti backend yang disepakati.
- Kode, template spreadsheet, konfigurasi clasp, Script ID, database, akun dan deployment lama tidak digunakan ulang atau dimigrasikan. Data operasional baru dimulai pada database baru sesuai PRD 12.8 dan 13.3.3.
- Pada tahap persiapan dokumen/UI, jangan membuat resource Google, menghubungkan database, memasang alat atau melakukan deployment. Sebelum tindakan tersebut pada tahap yang membutuhkannya, jelaskan sasaran dan minta persetujuan pemilik sesuai AGENTS.md.
- Persetujuan PRD, rancangan teknis atau prototipe tidak otomatis menjadi izin tindakan eksternal tersebut. Kegiatan deployment operasional memerlukan persetujuan yang jelas mencakup target operasional.
- Batas fitur yang sudah diterima tetap berlaku. Tidak menambah Super Admin, pemulihan Admin, restore laporan/aset, migrasi, Search atau menu yang sudah dihapus.

## 4. Struktur berkas

Struktur setelah Tahap 2 dan penetapan aturan kerja:

~~~text
Fix Version 2.8/
├── AGENTS.md
├── PRD_Dashboard_Monitoring_AlatBerat_v2_8.md
├── PANDUAN_PENGEMBANGAN.md
├── README.md
├── docs/
│   ├── DESAIN_TEKNIS.md
│   └── CHECKLIST_PENGUJIAN.md
├── ui/
│   └── README.md
└── uji-coba/
    └── README.md
~~~

| Lokasi | Tanggung jawab |
|---|---|
| PRD di root | Ketentuan produk final; perubahan hanya melalui revisi yang disetujui. |
| AGENTS.md | Aturan wajib lintas tahap dari pemilik untuk seluruh workspace. |
| PANDUAN_PENGEMBANGAN.md | Acuan kerja lintas tahap dan penanganan referensi lama. |
| README.md | Pintu masuk, struktur dan status aktual pekerjaan. |
| ui/ | Prototipe HTML/CSS/JavaScript, komponen dan aset UI pada tahap UI. |
| uji-coba/ | Data sintetis, skenario percobaan serta bukti hasil aktual pada tahap terkait. |
| docs/DESAIN_TEKNIS.md — tersedia dari Tahap 2 | Rincian implementasi dan hubungan ke ketentuan PRD; bukan kode aplikasi yang telah bekerja. |
| docs/CHECKLIST_PENGUJIAN.md — tersedia dari Tahap 2 | Rencana pembuktian dan pencatatan hasil tiap tahap; seluruh skenario aplikasi masih Belum diuji. |

Lokasi sumber Apps Script, pengemasan berkas HtmlService, konfigurasi lingkungan uji dan alat bantu ditetapkan dalam Desain Teknis sebelum dibuat. Jangan membuat kerangka backend, file manifest atau konfigurasi deployment hanya untuk melengkapi pohon folder Tahap 1.

## 5. Peta bacaan sebelum mengerjakan fitur

Semua nomor berikut merujuk [PRD v2.8 Final](PRD_Dashboard_Monitoring_AlatBerat_v2_8.md). Tabel ini membantu penelusuran, bukan salinan spesifikasi.

| Pekerjaan | Bagian yang harus menjadi acuan |
|---|---|
| Cakupan, peran dan navigasi | 2–6; keluaran per peran pada 9 |
| Login, sesi, Remember Login, Logout dan filter selama sesi | 6.2–6.4, 10.4.6–10.4.8, 12.1–12.7 |
| Input Harian, Edit, Hapus dan Rekap Kebun | 7.2–7.5.1, 7.7–7.10 |
| Skema laporan, relasi, versi, retry dan commit | 7.3–7.3.1, 7.4.4–7.4.5, 13.3.1, 14 |
| Executive dan tiga halaman Monitoring Alat Admin/Viewer | 7.6–7.6.8 |
| Dashboard dan Rekap BBM | 8, termasuk aturan kelompok/nama pada 8.5.1 |
| Pagination dan Excel/PDF/Print | 7.6.7, 8.9–8.10, 9, 13.3.2 |
| Master Alat Kebun dan rentang aset | 10.2, termasuk koreksi/jadwal/perpindahan manual |
| Master Wilayah, akses Kebun dan histori | 10.1, 10.3–10.4 |
| Master Rincian Alat dinamis dan warna | 7.5, 10.5, 13.1 |
| Log Aktivitas dan Pengaturan | 11–12 |
| Database baru dan Admin awal | 12.8, 13.3.3 |
| Tampilan, komponen dan koreksi mockup | 6.1, 13.1–13.2, Lampiran A |
| Pengujian, kapasitas dan urutan implementasi | 13.3.4, 16–17 |

## 6. Referensi lama yang harus diselaraskan saat digunakan

Pemeriksaan ini menemukan konflik nyata pada panduan/contoh berikut. Sumber global dan folder lama tetap dipertahankan; tabel ini mengarahkan implementasi v2.8.

Identitas sumber:

- **D** — skill alatberat-domain: SKILL.md, references/kolom-data-monitoring.md dan references/rbac-matrix.md.
- **U** — skill apex-ui-kit: SKILL.md dan references/components.md.
- **G** — skill gas-backend-standards: SKILL.md, references/file-structure.md dan references/security-checklist.md.
- **R** — RBAC_AUDIT.md versi lama, dari arsip `Version 2.7` yang dicatat saat Tahap 1; berkas arsip tersebut tidak tersedia pada lokasi relatif checkout saat ini.
- **M** — mockup yang dikoreksi dalam Lampiran A PRD. Temuan mockup di bawah bersumber dari peta koreksi tersebut, bukan klaim bahwa seluruh berkas mockup telah diaudit ulang.

Lokasi skill terpasang saat pemeriksaan:

~~~
/Users/haekal/.codex/plugins/cache/claude-cowork/anthropic-skills/1.0.0/skills/
├── alatberat-domain/
├── apex-ui-kit/
└── gas-backend-standards/
~~~

| Sumber/topik | Panduan atau contoh lama yang tidak dipakai | Ketentuan aktif dan rujukan PRD |
|---|---|---|
| D — sumber kebenaran | Skill menyebut v2.7 sebagai otoritas tertinggi. | PRD v2.8 final mengendalikan kebutuhan aktif; pengantar dan Bagian 17. |
| D — skema dan periodisasi | 31 kolom, Kode Unit/FISIK, satu snapshot per unit per bulan. | 29 kolom laporan, penghubung dua kolom, laporan harian dengan Record ID masing-masing; 7.2–7.3.1. |
| D/G/U — identitas | Generator Kode Unit, kolom Kode Unit dan penentuan aset dari kode lama. | ID master internal tetap, Type dropdown dari aset sesuai Kebun/Rincian/tanggal; 7.3.1 dan 10.2. |
| D — rumus/isian | Liter diketik, rasio = Liter ÷ Meter, meter boleh kosong; SIO/SIM dan pekerjaan dropdown. | Liter = Meter × Faktor; Meter/Faktor/Satuan wajib, nol sah; SIO/SIM dan pekerjaan teks opsional; 7.3–7.5.1. |
| D/R/G — hak laporan | Admin boleh Input/Edit/Hapus; User tidak boleh Hapus. | Laporan operasional hanya dikelola User Kebun sesuai cakupan. Admin/Viewer baca-saja; Hapus Permanen User melalui Monitoring; 5 dan 7.9. |
| D/R/G — keluaran/import | Export/Print Admin saja; jalur Import tersedia. | Admin dan Viewer boleh Excel/PDF/Print pada halaman yang ditetapkan, tanpa Import dan tanpa keluaran User; 5 dan 9. |
| D — stok aset | Snapshot bulan terakhir menjadi dasar jumlah unit kuartal/tahun. | Stok dari master pada posisi hari ini; kondisi dan estimasi BBM dari laporan Selesai dalam periode; 7.6, 7.6.3 dan 10.2.4. |
| D — klasifikasi | Menolak semua Rincian di luar 23 nilai awal. | 23 adalah data awal; Admin boleh menambah Rincian dalam lima Jenis tetap, seluruh pemakai membaca master dinamis; 7.5 dan 10.5. |
| D/R — Search | Global Search tersedia. | Tidak ada Search dalam lingkup saat ini; filter mengikuti masing-masing halaman; 7.6.2. |
| D — BBM | Rasio rata-rata/agregat dan label jumlah unit berkontribusi. | Tanpa rasio agregat; gunakan Estimasi Kebutuhan BBM dan Jumlah Laporan Berkontribusi; 8. |
| U — navigasi/hak | Logout disebut tab kerja keempat; danger/Hapus diberi catatan Admin saja. | User memiliki tiga menu kerja dan aksi Logout. Hak Hapus laporan berbeda dari Hapus master; 5, 6–6.2, 7.9, 10.2.7 dan 13.1.1. |
| U/M — arti status/tampilan | Contoh teks “Selesai diverifikasi”, RFU, Meter Awal/Akhir, font/token mockup. | Jangan menambah alur verifikasi Admin; status mengikuti 7.7. Poppins/token resmi dan koreksi Lampiran A berlaku; warna kategori tetap dari master. |
| G — audit dan commit | Audit ditulis terpisah dan kegagalannya boleh diabaikan setelah transaksi utama. | Laporan, relasi, versi, bukti kiriman dan audit keberhasilan terkait berada dalam satu batch dengan validasi/lock bersama; 7.3.1 dan 13.3.1. |
| G — pembatasan login | Penghitung/jeda hanya di CacheService. | Acuan server andal lintas tab/perangkat, bukan cache yang dapat hilang sebagai satu-satunya sumber; 12.7. |

Prinsip yang masih cocok, seperti pemisahan tanggung jawab, validasi server, isolasi Kebun, rendering teks aman dan pembacaan berkelompok, tetap dapat digunakan setelah dicocokkan dengan PRD. Jangan menyalin contoh endpoint, struktur autentikasi, TTL atau teknik hashing sebagai keputusan final tanpa evaluasi dalam Desain Teknis.

DEPLOYMENT.md, arsip .skill, template spreadsheet dan konfigurasi lama hanya ditemukan sebagai referensi; tidak dijalankan, diimpor atau disahkan ulang. Pemeriksaan Tahap 1 bukan audit seluruh kode lama.

## 7. Urutan tahap pengembangan

Urutan berikut memecah pekerjaan menjadi hasil yang dapat ditinjau. Nomor **Tahap** di sini berbeda dari nomor **Fase** pada PRD 16. Persyaratan dan ketergantungan PRD tetap berlaku; penggabungan BBM setelah fondasi Monitoring mengikuti kelonggaran urutan pada Bagian 16.

| Tahap | Hasil dan batas pekerjaan | Syarat untuk menutup tahap |
|---|---|---|
| **1 — Pedoman dan penyelarasan acuan** | Periksa workspace/PRD/README, catat konflik referensi, buat pedoman dan perbarui README. Tanpa UI/backend/akun/database/deployment. | Struktur, tautan dan cakupan dokumen diperiksa; PRD dan referensi yang diperiksa tetap utuh. |
| **2 — Desain Teknis dan Checklist** | Buat docs/DESAIN_TEKNIS.md dan docs/CHECKLIST_PENGUJIAN.md. Rinci struktur fisik, kontrak UI–server, otorisasi, sesi, validasi, metadata/retry/versi, commit, audit, hasil terverifikasi, bootstrap dan pengujian. | Rancangan bisa ditelusuri ke PRD, cukup untuk implementasi terkait; skenario belum dijalankan diberi status Belum diuji. |
| **3 — Prototipe UI User** | Komponen reusable, Login → Input Harian → Monitoring → Rekap Kebun memakai data dummy. Tampilkan keadaan kosong, memuat, gagal dan sukses serta responsivitas. | Tampilan/alur prototipe diperiksa terhadap PRD; simulasi dibedakan dari autentikasi dan penyimpanan nyata. |
| **4 — Lingkungan uji dan percobaan teknis** | Setelah target disepakati, siapkan Apps Script dan spreadsheet uji baru. Uji lebih awal angka desimal, commit konsisten dan kelayakan laporan/ekspor lebar. | Hasil percobaan serta batasnya dicatat; lingkungan uji terpisah dari operasional. Percobaan bukan klaim seluruh fitur selesai. |
| **5 — Fondasi akses dan Master** | Penyiapan satu Admin terlindungi, login/sesi/RBAC/pembatasan login/Logout, Master Wilayah + akses Kebun, akses Viewer/Pengaturan dasar, Master Rincian dan Master Alat. Audit inti ikut setiap aksi sejak dibuat. | Uji akses, bootstrap berulang, master/histori, validasi tanggal, sesi/pencabutan dan audit terkait lulus. |
| **6 — Alur User terhubung backend** | Input/Edit/Hapus/Monitoring/Rekap sesuai PRD, relasi aset, angka, status, retry, versi, kegagalan simpan dan konsistensi mutasi. | Uji alur User, isolasi Kebun, tanggal susulan, nol/kosong, dua tab, respons hilang, Hapus dan audit lulus. |
| **7 — Halaman Admin/Viewer** | Executive; Dashboard, Data dan Rekap Monitoring Alat; Dashboard dan Rekap BBM. Bangun filter, perhitungan, grafik, Detail/pagination dan hasil terverifikasi sesuai tiap halaman. | Angka, cakupan status, stok hari ini, urutan dan hak baca sesuai PRD. Keluaran yang belum dibuat pada Tahap 8 dicatat belum selesai, bukan diberi tombol sukses palsu. |
| **8 — Keluaran dan kelengkapan halaman pengelolaan** | Lengkapi Excel/PDF/Print seluruh hasil filter, halaman Log Aktivitas dan sisa tampilan Pengaturan. Audit otomatis sudah bekerja sejak Tahap 5. | Hasil layar/berkas konsisten, seluruh data tercakup, tipe isian dan keterbacaan terjaga; hak akses setiap keluaran terbukti. |
| **9 — Pengujian lintas fitur dan kapasitas** | Integrasi peran, histori, perubahan master, pergantian hari, sesi, gangguan, keluaran dan beban representatif. Perbaiki temuan dalam cakupan. | Catat hasil aktual, kegagalan tersisa dan batas volume/waktu/ukuran yang benar-benar diuji; tidak menjanjikan kapasitas tanpa bukti. |
| **10 — Uji pengguna dan penyerahan** | Jalankan uji coba terisolasi, petunjuk penggunaan dan penyerahan berdasarkan hasil yang telah diuji. | Pemilik dapat meninjau hasil/batas aplikasi. Deployment operasional menjadi tindakan terpisah dengan target dan arahan yang jelas. |

Pengujian fungsi dan keamanan dilakukan pada tahap yang membangun fungsi tersebut, tidak ditunda seluruhnya ke Tahap 9. Hak akses/commit/audit wajib selesai sebelum fitur terkait dinyatakan selesai. Persetujuan prototipe tidak menggantikan pembuktian backend.

Rincian teknis Tahap 2 tersedia pada [Desain Teknis](docs/DESAIN_TEKNIS.md) dan [Checklist Pengujian](docs/CHECKLIST_PENGUJIAN.md): urutan/tipe/indeks metadata, identitas isi kiriman, mekanisme pembacaan satu hasil, penyimpanan/masa berlaku paket, parameter percobaan dan mekanisme bootstrap. Pelaksanaan serta pembuktiannya mengikuti tahap terkait. Jangan mengubah 29 kolom laporan, penghubung dua kolom, lokasi metadata atau perilaku fallback yang sudah ditetapkan PRD untuk mempermudah implementasi.

## 8. Aturan revisi dan pemeliharaan dokumentasi

1. Baca bagian PRD terkait sebelum membuat atau mengubah hasil tahap.
2. Bedakan **perubahan produk** dari **keputusan implementasi**. Role, hak, field, rumus, filter, keluaran, status dan batas fitur adalah keputusan produk. Pemisahan modul atau format internal yang memenuhi aturan dicatat dalam Desain Teknis.
3. Perubahan produk harus mendapat persetujuan pemilik dan dicatat sebagai revisi PRD yang dapat ditelusuri sebelum implementasi yang bergantung padanya. Jangan menaikkan versi atau mengedit PRD secara otomatis.
4. Jika hanya memilih cara implementasi, catat alasan, rujukan dan cara mengujinya tanpa membuka kembali keputusan bisnis.
5. Saat tahap selesai, perbarui status aktual README dan dokumen pendamping terkait. Jangan mengubah catatan historis PRD seolah aplikasi sudah dibuat ketika PRD difinalkan.
6. Jangan mengubah skill global, folder lama atau panduan plugin dalam pekerjaan penyelarasan lokal ini. Perbaikan sumber global merupakan pekerjaan terpisah bila diminta.
7. Jaga perubahan tetap kecil dan dapat ditinjau. Bila menemukan perubahan pengguna yang tumpang tindih, pahami dan pertahankan sebelum melanjutkan; jangan menimpa tanpa mengetahui maksudnya.

## 9. Data dummy, data uji dan data operasional

| Jenis | Pemakaian |
|---|---|
| Dummy prototipe | Data sintetis untuk memperlihatkan UI/alur; ditandai **Data Dummy / Simulasi**. Simulasi login atau simpan tidak boleh diklaim sebagai backend berfungsi. |
| Database uji | Spreadsheet baru khusus pengujian backend saat Tahap 4 dan seterusnya. Sasaran tercatat dan diperiksa sebelum pengujian yang menulis, menghapus atau mengubah akses. |
| Data operasional | Digunakan hanya pada lingkungan operasional yang ditetapkan pemilik. Tidak dipakai untuk uji Hapus, reset, gangguan atau beban. |
| Data/berkas lama | Referensi pemahaman; tidak diimpor atau dimigrasikan ke database baru. |

- Simpan fixture sintetis dan bukti yang telah disamarkan di uji-coba ketika tahap terkait dimulai.
- Jangan menaruh password awal/nyata, token, hash/salt akses atau konfigurasi rahasia di dokumentasi, fixture, kode client, screenshot, log pengujian atau keluaran laporan.
- Konfigurasi target lingkungan dan rahasia disiapkan terpisah menurut Desain Teknis; jangan memakai konfigurasi deployment lama.
- Bedakan tanggal operasional dari waktu simpan ketika membuat contoh: laporan tanggal 25 yang disimpan tanggal 26 tetap direkap untuk tanggal 25.
- Dummy harus mampu memperlihatkan batas penting: nilai nol, status Progres/Selesai, laporan berulang, tanggal berlaku aset dan beberapa Kebun. Kehadiran contoh tersebut bukan bukti bahwa aturan server sudah lulus.

## 10. Kriteria penyelesaian dan bukti

Suatu tahap dapat dinyatakan selesai bila:

1. Hasil sesuai cakupan tahap dan dapat ditelusuri ke PRD.
2. Berkas yang dibuat/diubah disebutkan secara jelas; perubahan pengguna dan sumber di luar cakupan tetap terjaga.
3. Pemeriksaan yang relevan benar-benar dijalankan dan hasil aktualnya dilaporkan. Tahap dokumentasi cukup diperiksa secara struktural dan isi; tidak memerlukan tes aplikasi yang belum dibuat.
4. Pada tahap implementasi, skenario terkait mencakup jalur berhasil, gagal serta batas akses/konsistensi yang relevan. Temuan yang menggagalkan prasyarat tidak ditutupi dengan status selesai.
5. Bagian yang belum dikerjakan atau belum diuji disebutkan secara eksplisit. Bedakan **Selesai dokumentasi**, **Selesai prototipe**, **Terimplementasi**, **Lulus uji terkait** dan **Siap uji pengguna**.
6. README dan catatan tahap menunjukkan keadaan aktual, bukan rencana yang ditulis seolah sudah terlaksana.

Setelah Tahap 2 tersedia, setiap bukti uji mengikuti format Checklist: identitas skenario, rujukan PRD, prasyarat/data uji, langkah, harapan, hasil aktual, status dan bukti tanpa rahasia. Status lulus hanya diisi setelah uji benar-benar dilakukan.

Untuk Tahap 1, verifikasi mencakup kelengkapan pedoman, tautan lokal, struktur berkas, kesesuaian batas tahap dan pembandingan hash PRD serta sumber referensi yang diperiksa. Ini bukan pengujian keamanan, performa atau fungsi aplikasi.

## 11. Format penyerahan setiap tahap

Laporan penyerahan singkat memuat:

- Tahap yang dikerjakan dan bagian PRD yang digunakan.
- Berkas yang dibuat/diubah serta perubahan utamanya.
- Pemeriksaan/pengujian yang benar-benar dijalankan dan hasilnya.
- Yang belum dibuat/diuji, kendala nyata atau keputusan yang masih diperlukan.
- Tahap berikutnya yang disarankan, tanpa otomatis mengerjakannya.

Tahap 1 dan 2 telah selesai pada lingkup dokumentasi. Penetapan aturan kerja di AGENTS.md tidak memulai tahap implementasi. **Tahap berikutnya adalah Tahap 3 — Prototipe UI User**, setelah ada instruksi pemilik. Status kemajuan aktual selanjutnya dicatat di README.

## Lampiran — Fase Pengembangan PRD v2.8

Fase berikut mempertahankan usulan asli PRD Bagian 16; nomor fase berbeda dari nomor tahap pada Bagian 7 pedoman ini.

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
