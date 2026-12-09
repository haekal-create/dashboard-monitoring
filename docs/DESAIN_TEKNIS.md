# Desain Teknis — Monitoring Alat Berat v2.8

Pelaksanaan keluaran/pelengkap: [DT-6 — Tahap 8](ADENDUM_TEKNIS_TAHAP_8.md), artifact terverifikasi, Log dan Pengaturan; bukti lokal dan batas Google terpisah.

Pelaksanaan pemantauan: [DT-5 — Tahap 7](ADENDUM_TEKNIS_TAHAP_7.md), enam view Admin/Viewer dan bukti lokal terpisah dari gerbang Google.

Pelaksanaan User: [DT-4 — Tahap 6](ADENDUM_TEKNIS_TAHAP_6.md), dengan bukti lokal dan batas Google pada paket tahap terkait.

Pelaksanaan fondasi: [DT-3 — Tahap 5](ADENDUM_TEKNIS_TAHAP_5.md). Status aktual pada README; bagian bertanggal DT-1 di bawah mencatat keadaan rancangan awal, bukan status implementasi terkini.

Pembaruan hasil percobaan: [DT-2 — Adendum Tahap 4](ADENDUM_TEKNIS_TAHAP_4.md). Bagian kandidat/belum diuji di DT-1 mencatat rancangan awal; gunakan adendum untuk bukti dan perubahan teknik terbaru.

Tanggal: **27 Oktober 2026** · Revisi teknis: **DT-1** · Tahap: **2 — dokumentasi**.

Acuan produk: [PRD v2.8 Final](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md), keputusan #1–#166. Acuan kerja: [Pedoman Pengembangan](../PANDUAN_PENGEMBANGAN.md). Pembuktian: [Checklist Pengujian](CHECKLIST_PENGUJIAN.md).

Dokumen ini menetapkan rancangan implementasi, bukan perubahan PRD. Nama modul, kolom teknis, kontrak dan parameter percobaan di bawah adalah pilihan teknik untuk memenuhi PRD. Belum ada kode, sheet, akun, konfigurasi Google atau deployment yang dibuat; seluruh pengujian aplikasi masih **Belum diuji**.

## 1. Keputusan dasar dan batas

| Pokok | Keputusan teknik |
|---|---|
| Runtime | Satu project Google Apps Script, HtmlService, satu spreadsheet database baru per lingkungan. Semua penulis database melalui project yang sama. |
| Akses Google | Rancangan web app berjalan sebagai pengelola teknis deployment; pengguna aplikasi memakai login internal PRD. Pengaturan siapa yang dapat membuka deployment harus dibuktikan pada akun Google sasaran, termasuk pembatasan organisasi. |
| Sumber data | Sheets untuk laporan, master, akses dan metadata persisten. Script Properties untuk konfigurasi privat dan penghalang penulisan saat hasil commit belum pasti. CacheService hanya percepatan/paket hasil sementara. |
| Client | HTML/CSS/JavaScript; adapter komunikasi produksi google.script.run dan adapter dummy terpisah. Prototipe tidak tersambung ke database operasional. |
| Identitas | RECORD ID untuk laporan; ID_MASTER_ALAT untuk aset; ACCESS_ID untuk kredensial; SESSION_ID untuk sesi; REQUEST_ID untuk satu aksi; RESULT_ID untuk hasil baca. Tidak saling dipertukarkan. |
| Waktu | Kalender bisnis Asia/Jakarta; server menentukan hari dan deadline. Tanggal laporan terpisah dari waktu input/update/log. |
| Integritas | Mutasi laporan + relasi + versi + bukti sukses + audit sukses + versi sumber dalam **satu spreadsheets.batchUpdate**. ScriptLock mengatur penulis, bukan menggantikan transaksi. |
| Pembacaan | Versi sumber diperiksa sebelum dan setelah seluruh pembacaan. Paket ringkasan boleh dipertahankan; daftar besar diperiksa ulang terhadap versi yang diikat. |
| Kewenangan | Tetap tiga role. Admin tidak menulis laporan User. Viewer boleh keluaran enam halaman tetapi tidak mengelola sistem. |
| Tidak disediakan | Import, migrasi, Search, Super Admin, pemulihan Admin/laporan/aset, perubahan induk wilayah, input BBM aktual atau menu tambahan. |

Google membedakan eksekusi web app sebagai pemilik dan sebagai pengguna pengakses; kebijakan deployment harus cocok dengan rancangan akses database di atas. Ini belum merupakan konfigurasi yang telah diterapkan. [Dokumentasi Web Apps](https://developers.google.com/apps-script/guides/web).

Versi teknis dapat diperbaiki berdasarkan pengujian tanpa mengubah kebutuhan produk. Perubahan perilaku bisnis tetap melalui persetujuan/revisi PRD. Kode resmi Regional dan identitas CRO baru harus berasal dari pemilik; contoh kode uji tidak disahkan menjadi data organisasi.

## 2. Konvensi penyimpanan

### 2.1 Tipe dan pengenal

- Baris pertama setiap sheet adalah header, nama/urutan diverifikasi terhadap manifest skema. Sheet ID dipetakan server; nomor baris bukan identitas bisnis.
- **T** = teks literal; **I** = integer aman; **N2** = angka dengan tampilan dua desimal; **D** = tanggal kalender tanpa jam; **TS** = waktu server.
- D pada sheet berupa serial tanggal numerik dengan format yyyy-mm-dd. TS bisnis pada sheet berupa serial tanggal/jam dalam Asia/Jakarta, dengan format sampai milidetik untuk pemetaan ulang yang stabil. Metadata autentikasi/deadline memakai integer epoch-millisecond. API mengirim tanggal YYYY-MM-DD dan waktu ISO-8601 UTC, bukan objek Date.
- Teks ditulis sebagai userEnteredValue.stringValue; angka sebagai numberValue. Jangan memakai formulaValue untuk isian pengguna. Sel kosong opsional tetap kosong; respons memakai null, bukan angka 0 atau teks "null".
- UUID menjadi identitas sistem. UUID biasa hanya pengenal; kekuatan token sesi tidak diasumsikan berasal dari UUID.
- VERSION dimulai 1 dan bertambah untuk perubahan sah. READ result memiliki versi sendiri, tidak memakai versi salah satu laporan.
- Nilai NO pada kolom fisik laporan adalah slot nomor tampilan, boleh kosong dalam penyimpanan. Nomor hasil selalu dihitung sesudah filter/urut dengan offset pagination; tidak memperbarui semua laporan setiap kali urutan berubah.
- Tidak ada formula spreadsheet sebagai sumber otorisasi, ID, versi atau hasil perhitungan resmi. Server menghitung nilai, menulis angka, kemudian memverifikasi hasil commit.
- Spreadsheet locale Indonesia dan timezone Asia/Jakarta diperiksa saat bootstrap. Pengolahan tidak bergantung pada format tanggal/angka dari browser atau tampilan sheet.

### 2.2 Inventaris sheet

Seluruh sheet berikut berada di **file database yang sama**. Sheet tambahan teknis tidak menjadi halaman, form atau kolom ekspor.

| Sheet | Kunci/keunikan | Fungsi |
|---|---|---|
| DATA_MONITORING_ALAT_BERAT | RECORD ID | Tepat 29 kolom bisnis pada 2.3. |
| RELASI_LAPORAN_ASET | RECORD_ID | Tepat dua kolom: RECORD_ID, ID_MASTER_ALAT. |
| META_LAPORAN | RECORD_ID | Versi laporan yang masih tersimpan. |
| HASIL_KIRIMAN | REQUEST_ID | Hasil aksi yang sudah dapat dipastikan; tetap setelah Hapus laporan. |
| MASTER_CRO | KODE_CRO | Kode dan urutan numerik resmi, hanya Tambah. |
| MASTER_REGIONAL | KODE_REGIONAL | Induk CRO, nama, status wilayah dan revisi akses induk. |
| MASTER_KEBUN | KODE_KEBUN, unik nasional | Induk Regional, nama, status wilayah dan revisi akses. |
| MASTER_RINCIAN_ALAT | NAMA_RINCIAN | Klasifikasi, urutan dalam Jenis, warna dan versi. |
| MASTER_DROPDOWN | GRUP + NILAI | Referensi terkunci Jenis, Kondisi, Satuan, Operasional dan Penginput. |
| MASTER_ALAT_KEBUN | ID_MASTER_ALAT; Kebun + Rincian + TYPE_KEY | Satu baris per aset; rentang berlaku dan versi. |
| ACCESS_KEBUN | ACCESS_ID; KODE_KEBUN unik | Tepat satu kredensial per Kebun. |
| ACCESS_GLOBAL | ACCESS_ID; ROLE unik | Tepat satu Admin; paling banyak satu Viewer. |
| SESSIONS | SESSION_ID | Batas sesi, aktivitas, pencabutan dan revisi akses saat diterbitkan. |
| LOGIN_LIMIT | ACCESS_ID | Penghitung/jeda persisten per akses. |
| BUKTI_AKSES_PRIVAT | REQUEST_ID | Pembanding rahasia untuk retry perubahan kredensial; hanya modul akses. |
| ACTIVITY_LOG | EVENT_ID | Kejadian yang dapat dipastikan, tanpa rahasia dan tanpa retensi hapus. |
| VERSI_SUMBER | DOMAIN | Versi monotonik laporan/master/log untuk hasil baca. |
| META_SISTEM | KEY | Identitas skema/setup serta penanda commit internal terakhir. |

Tidak membuat DATA_BBM, Master Kalibrasi, sheet snapshot aset bulanan, salinan laporan terhapus atau tabel hasil ekspor permanen.

### 2.3 DATA_MONITORING_ALAT_BERAT — 29 kolom

Nama header berikut mengikuti PRD 7.3; alias camelCase hanya untuk kontrak API.

| No | Header | Tipe | Asal/ketentuan |
|---|---|---|---|
| 1 | RECORD ID | T | UUID server, tetap saat Edit. |
| 2 | NO | I/kosong | Slot nomor tampilan; aturan 2.1. |
| 3 | TANGGAL | D | Tanggal operasional User. |
| 4 | NAMA KEBUN | T | Nama master terbaru untuk laporan baru; histori tetap pada Edit. |
| 5 | RINCIAN | T | Nama master yang dipilih; validasi referensi. |
| 6 | JENIS ALAT | T | Mapping server dari Rincian. |
| 7 | TYPE UNIT | T | Label aset yang dipilih dan ditinjau User. |
| 8 | TAHUN PEROLEHAN | I/kosong | Tahun empat digit opsional. |
| 9 | NO. MESIN | T/kosong | Pertahankan nol awal. |
| 10 | NO. RANGKA | T/kosong | Pertahankan nol awal. |
| 11 | KONDISI | T | Empat nilai resmi. |
| 12 | NILAI METER (KM/HM/JAM) | N2 | Wajib, termasuk nol. |
| 13 | LITER | N2 | Hasil Meter × Faktor dibulatkan dua desimal. |
| 14 | FAKTOR KONSUMSI BBM | N2 | Wajib, termasuk nol. |
| 15 | SATUAN | T | KM, HM atau JAM. |
| 16 | OPERASI/TIDAK OPERASI | T | OPERASI, TIDAK OPERASI atau STANDBY. |
| 17 | OPERATOR INTI | T/kosong | Opsional, independen dari Helper. |
| 18 | PEMBANTU OPERATOR | T/kosong | Opsional. |
| 19 | SIO/SIM | T/kosong | Teks opsional. |
| 20 | URAIAN PEKERJAAN | T/kosong | Teks opsional. |
| 21 | KETERANGAN RUSAK | T/kosong | Wajib jika Kondisi bukan Baik. |
| 22 | URAIAN KEGIATAN UNIT | T/kosong | Opsional. |
| 23 | KODE KEBUN | T | Scope sesi, tidak dari payload User. |
| 24 | KODE REGIONAL | T | Induk Kebun; histori kode dipertahankan. |
| 25 | KODE CRO | T | Induk Regional; histori kode dipertahankan. |
| 26 | STATUS PENGINPUT ALAT BERAT | T | Progres atau Selesai. |
| 27 | AKTOR INPUT | T | User Kebun – [Kode Kebun]; tetap saat Edit. |
| 28 | TIMESTAMP INPUT | TS | Waktu input server, tetap saat Edit. |
| 29 | TIMESTAMP UPDATE | TS | Waktu commit aplikasi untuk Tambah/Edit. |

Periode YYYY-MM diturunkan dari TANGGAL. ID master, versi, REQUEST_ID, status kiriman dan acuan hasil tidak ditambahkan ke tabel ini.

### 2.4 Struktur master

Urutan field pada baris di bawah menjadi urutan header fisik. Field bersama **M** diperluas berurutan menjadi VERSION:I, CREATED_AT:TS, CREATED_BY:T, UPDATED_AT:TS, UPDATED_BY:T; waktu/aktor dari server.

| Sheet | Header selain M | Ketentuan |
|---|---|---|
| MASTER_CRO | KODE_CRO:T, NOMOR_CRO:I, lalu M | NOMOR_CRO adalah metadata urut dari identitas resmi yang berangka, bukan nomor baris atau field tambahan User. Tidak membatasi sampai 10. Bila kode resmi baru tidak memberi nomor yang jelas, selesaikan pemetaan resmi sebelum seed/tambah; jangan menebak. |
| MASTER_REGIONAL | KODE_REGIONAL:T, NAMA_REGIONAL:T, KODE_CRO:T, STATUS_WILAYAH:T, AUTH_EPOCH:I, lalu M | Kode/induk tidak diedit; status Aktif/Nonaktif. AUTH_EPOCH naik saat Nonaktif agar sesi lama tidak hidup saat diaktifkan lagi. |
| MASTER_KEBUN | KODE_KEBUN:T, NAMA_KEBUN:T, KODE_REGIONAL:T, STATUS_WILAYAH:T, AUTH_EPOCH:I, lalu M | Kode unik lintas Regional, termasuk nonaktif. Tambah bersama ACCESS_KEBUN satu commit. |
| MASTER_RINCIAN_ALAT | NAMA_RINCIAN:T, JENIS_ALAT:T, WARNA_HEX:T, URUTAN_DALAM_JENIS:I, lalu M | Nama unik persis sesuai input; tanpa kebijakan normalisasi nama baru. HEX disimpan #RRGGBB dan dibandingkan tanpa perbedaan kapital. Tambah/warna saja. |
| MASTER_DROPDOWN | GRUP:T, NILAI:T, URUTAN:I | Kelompok JENIS, KONDISI, SATUAN, OPERASIONAL, PENGINPUT. Nilai resmi PRD 7.5/10.5.5; tidak ada endpoint ubah. |
| MASTER_ALAT_KEBUN | ID_MASTER_ALAT:T, KODE_KEBUN:T, RINCIAN:T, TYPE_UNIT:T, TYPE_KEY:T, BERLAKU_MULAI:D, TANGGAL_PENGHAPUSAN:D/kosong, lalu M | TYPE_KEY = Type dengan spasi tepi dirapikan dan kapital disamakan untuk pembandingan; pemeriksaan mencakup aset yang sudah keluar. Jenis/Regional/CRO diturunkan dari master, tanpa isian jumlah. |

Tambahan Rincian mendapat urutan max dalam Jenis + 1 di dalam lock. Urutan lima Jenis mengikuti PRD. Type pada laporan menyimpan label historis, bukan lookup dinamis ketika dibaca.

Tanggal aset memenuhi S ≤ tanggal operasional < H, atau tanpa akhir jika H kosong. Stok memakai tanggal **hari ini**, tidak dipengaruhi status akses/wilayah. Daftar aktif Admin boleh menampilkan S mendatang, tetapi stok belum menghitungnya; H yang sudah tiba mengecualikannya dari daftar aktif, tanpa menghapus baris fisik.

### 2.5 Relasi, versi dan hasil kiriman

**RELASI_LAPORAN_ASET:** RECORD_ID:T, ID_MASTER_ALAT:T. Tepat satu relasi per laporan; aset boleh dirujuk banyak laporan.

**META_LAPORAN:** RECORD_ID:T, VERSION:I. Tepat satu baris per laporan tersimpan. Tambah versi 1, Edit +1, Hapus menghilangkan metadata aktif bersama laporan/relasi.

**HASIL_KIRIMAN**, urutan kolom:

| Kolom | Tipe dan fungsi |
|---|---|
| REQUEST_ID | T, unik global untuk aksi; bukan nomor percobaan HTTP/RPC. |
| ACTION | T, nama tindakan whitelist. |
| ACTOR_ACCESS_ID | T/kosong untuk kejadian publik yang belum terverifikasi. |
| SCOPE_KEY | T, representasi JSON tuple scope yang ditentukan server. |
| TARGET_ID | T/kosong; Record ID, ID aset, kode wilayah atau akses sasaran. |
| BASE_VERSION | I/kosong; versi dasar mutasi bila relevan. |
| PAYLOAD_HASH | T/kosong; SHA-256 serialisasi kanonik isi **nonrahasia**. |
| OUTCOME | T: COMMITTED atau REJECTED_NO_COMMIT; keadaan belum pasti bukan sukses/gagal baru. |
| RESULT_VERSION | I/kosong; versi yang dihasilkan saat aksi terdahulu. |
| RESULT_JSON | T; ringkasan aman, misalnya Record ID/versi/waktu, tanpa salinan laporan. |
| EVENT_ID | T/kosong; audit terkait bila kejadian perlu diaudit. |
| TX_ID | T, pengenal percobaan commit yang diterapkan. |
| RESOLVED_AT_MS | I, waktu hasil dipastikan. |

Hasil belum pasti dilacak oleh penghalang penulisan privat pada 7.3. Tidak menyisipkan payload/password/token pada HASIL_KIRIMAN. Bukti COMMITTED tidak dihapus saat laporan dihapus; tidak ada TTL yang membuat kiriman lama dapat dijalankan ulang.

Serialisasi kanonik memiliki versi format, key terurut, tanggal baku, field opsional null yang konsisten, angka input dalam string koma yang sudah dinormalisasi, identitas aset/label yang ditinjau, target dan versi dasar. Hash tidak memasukkan token sesi, RPC callId, timestamp client atau nilai Liter turunan yang dikirim client. Aksi baru berisi identik tetap sah dengan REQUEST_ID baru.

### 2.6 Akses, sesi dan pembatasan login

**ACCESS_KEBUN:** ACCESS_ID:T, KODE_KEBUN:T, STATUS_AKSES:T, PASSWORD_HASH:T, PASSWORD_SALT:T, KDF_ALGORITHM:T, KDF_PARAMS_JSON:T, CREDENTIAL_REV:I, AUTH_EPOCH:I, lalu M.

**ACCESS_GLOBAL:** ACCESS_ID:T, ROLE:T, STATUS_AKSES:T, PASSWORD_HASH:T, PASSWORD_SALT:T, KDF_ALGORITHM:T, KDF_PARAMS_JSON:T, CREDENTIAL_REV:I, AUTH_EPOCH:I, lalu M. ROLE hanya Admin/Viewer. Status Admin aktif dilindungi; tidak ada kelola Nonaktif/Delete global.

**SESSIONS:** SESSION_ID:T, ACCESS_ID:T, MODE:T, CREDENTIAL_REV_AT_ISSUE:I, ACCESS_EPOCH_AT_ISSUE:I, REGIONAL_EPOCH_AT_ISSUE:I/kosong, KEBUN_EPOCH_AT_ISSUE:I/kosong, ISSUED_AT_MS:I, LAST_ACTIVITY_AT_MS:I, ABSOLUTE_EXPIRES_AT_MS:I, IDLE_LIMIT_MS:I, REVOKED_AT_MS:I/kosong, TOKEN_DIGEST:T, LOGOUT_CAP_DIGEST:T, LOGOUT_EVENT_ID:T/kosong.

**LOGIN_LIMIT:** ACCESS_ID:T, FAILURE_COUNT:I, BLOCKED_UNTIL_MS:I/kosong, VERSION:I, UPDATED_AT_MS:I. Tidak membuat baris bebas dari kode akses rekaan client. Sasaran tidak sah gagal umum; audit percobaannya tidak mengklaim identitas.

**BUKTI_AKSES_PRIVAT:** REQUEST_ID:T, ACTOR_ACCESS_ID:T/kosong, TARGET_ACCESS_ID:T, SECRET_REQUEST_MAC:T, CREATED_AT_MS:I. Mengikat retry Tambah Kebun/Viewer, Reset, Ganti Password dan percobaan Login ke isi sensitif yang sama; aktor Login gagal belum terverifikasi. SECRET_REQUEST_MAC memakai HMAC dengan kunci privat berbeda dari kunci sesi atas isi kanonik aksi termasuk input password; bukan plaintext atau hash password tanpa kunci. Ini bagian penyimpanan akses yang berwenang, tidak dibaca modul laporan/log, tidak dikirim ke client, tidak diletakkan di HASIL_KIRIMAN. Tidak menyimpan konfirmasi sebagai field terpisah atau salinan payload. MAC disimpan dalam commit yang sama dengan perubahan akses/penghitung/sesi dan buktinya.

CREDENTIAL_REV naik saat perubahan password; AUTH_EPOCH saat akun dinonaktifkan. Sesi yang membawa revisi/epoch lama ditolak. Nonaktif Regional/Kebun menaikkan epoch induknya, bukan menimpa status anak; seluruh sesi cabang lama otomatis tidak sah meskipun baris SESSIONS tidak dihapus satu per satu.

### 2.7 Audit dan versi sumber

**ACTIVITY_LOG:** EVENT_ID:T, EVENT_AT_MS:I, TANGGAL:D, JAM:T, ACTOR_ACCESS_ID:T/kosong, ACTOR_LABEL:T, ROLE:T/kosong, ACTOR_VERIFIED:boolean, TARGET_KEBUN:T/kosong, ACTIVITY:T, MODULE:T, TARGET_ID:T/kosong, REQUEST_ID:T/kosong, OUTCOME:T, DETAIL_JSON:T.

OUTCOME log hanya Berhasil/Ditolak/Gagal yang dapat dipastikan. Login gagal memakai aktor belum terverifikasi, ROLE kosong; role/kode yang dicoba disimpan sebagai konteks percobaan aman, bukan peran terautentikasi. Tidak mencatat isi form penuh, token, hash/salt atau password. Detail Edit/Hapus cukup identitas, versi dan ringkasan field yang berubah; uraian panjang tidak disalin sebagai arsip pemulihan. Default log hari ini, sort waktu menurun lalu EVENT_ID menaik. Tidak ada hapus/arsip/ekspor log.

**VERSI_SUMBER:** DOMAIN:T, REVISION:I, UPDATED_AT_MS:I. Domain awal: LAPORAN, ASET, WILAYAH, RINCIAN, REFERENSI, LOG. Setiap perubahan relevan menaikkan domain terkait di batch yang sama. Aktivitas sesi tidak menaikkan LAPORAN; audit login menaikkan LOG saja.

**META_SISTEM:** KEY:T, VALUE_JSON:T. Key: SCHEMA_VERSION, SETUP_STATE, SETUP_RUN_ID, SEED_MANIFEST_HASH, LAST_COMMIT_TX_ID. SETUP_STATE hanya internal: PREPARING/READY. Tidak ada status bisnis/halaman tambahan.

**Script Properties privat:** DB_ID, SCHEMA_VERSION_EXPECTED, lingkungan TEST/OPERASIONAL, versi aplikasi, kunci HMAC sesi dan bukti akses, parameter percobaan, dan WRITE_FENCE_JSON. Kunci dari sumber acak kriptografis saat penyiapan berwenang; tidak ditanam dalam repository atau diputar otomatis ketika redeploy. Kehilangan kunci bukan alasan membuat jalur reset Admin.

### 2.8 Indeks dan pemeriksaan integritas

Sheets tidak menegakkan primary/foreign key. Repo membaca rentang berkelompok dan membentuk Map di memori untuk ID, kode, referensi, Type key, versi dan request. Cache indeks hanyalah petunjuk: sebelum mutasi, baca ulang baris pada lokasi kandidat dan cocokkan ID/versi; jika bergeser atau hilang, bangun ulang. Jangan menulis memakai indeks cache/nomor baris lama.

Pada bootstrap dan pengujian, periksa: header/kolom; ID unik; setiap laporan tepat satu relasi dan metadata; seluruh ID aset tersedia; pemilik Kebun/Rincian cocok; akses tunggal; master/rentang sah; receipt sukses memiliki audit bila diwajibkan. Kesalahan integritas memblokir mutasi terkait dan memberi pesan, tidak membuat relasi dengan menebak Type. Pembacaan histori tidak diam-diam membuang laporan yang bermasalah; tampilkan informasi yang dapat dibuktikan dan peringatan integritas. Agregasi/keluaran yang tidak dapat dibuktikan dihentikan, bukan dianggap nol.

Tidak melakukan full-scan seluruh histori audit pada setiap form. Indeks per domain dibangun berkelompok dan dibuktikan ulang sesuai versi; ukuran/biaya diuji pada Tahap 4/9.

## 3. Pembagian modul

Rencana sumber produksi berada di src/; konfigurasi pengemasan/proyek dibuat pada tahap terkait. Tidak ada file .gs/.html produksi yang dibuat pada Tahap 2.

| Modul rencana | Tanggung jawab |
|---|---|
| Main.gs | doGet mengirim shell tanpa data terlindungi; facade RPC publik yang terbatas. |
| Config.gs / Schema.gs | Konfigurasi privat, manifest header, versi protokol, nilai referensi yang dikunci. |
| Auth.gs / Crypto.gs | Password, penerbitan/verifikasi sesi, pembatasan login dan kemampuan pencabutan sesi. |
| Rbac.gs | Session guard, role, scope Kebun dan kelayakan induk terbaru. |
| Validation.gs / Decimal.gs / DateTime.gs | Validasi whitelist, hitung desimal tepat, kalender/format; tidak menulis sheet. |
| Repo.gs | Batch read dan rencana subrequest sel/baris; tidak memberi izin akses sendiri. |
| Mutation.gs / Receipt.gs | ScriptLock, fence, pemeriksaan ulang, idempotensi, satu batch, verifikasi hasil. |
| Reports.gs | Tambah/Edit/Hapus laporan dan relasi berdasarkan aturan User. |
| MasterWilayah.gs / MasterRincian.gs / MasterAlat.gs | Tindakan master yang secara eksplisit diizinkan; bukan CRUD generik. |
| AccessSettings.gs | Ganti Admin, Buat/Reset Viewer, Tambah/Reset/Status akses Kebun. |
| Audit.gs | Membentuk event aman sebagai subrequest transaksi; pembacaan log Admin. Tidak mengambil lock kedua dari transaksi yang sudah memegang lock. |
| Query.gs / Aggregate.gs | Filter, pengurutan, proyeksi halaman, aset vs laporan, agregasi BBM. |
| ResultStore.gs | Manifest/paket/chunk/cache hasil; verifikasi versi, scope, hash dan expiry. |
| Export.gs / XlsxWriter.gs / PdfRenderer.gs | Model laporan terverifikasi, pembuatan file/cetakan dan jejak hasil yang dapat dipastikan. |
| Bootstrap.gs | Fungsi privat berwenang untuk database baru; tidak diekspos via RPC/doGet. |
| UI adapter / store / komponen | Pemanggilan async, generation/callId, filter per halaman, form dalam memori, modal/toast/tabel/grafik. Adapter dummy tidak ikut bundle produksi. |

Helper internal berakhiran underscore dan tidak diekspos ke google.script.run. Tidak membuat endpoint eval, arbitrary sheet/range atau penulis database generik. Semua facade terlindungi melewati guard sebelum pembacaan bisnis, dan kembali memeriksanya saat commit/finalisasi hasil.

## 4. Kontrak UI–server

### 4.1 Envelope dan tipe

google.script.run bersifat asynchronous dan urutan respons tidak dijamin. Nilai yang melintasinya dibatasi ke JSON sederhana: string, number terbatas, boolean, null, array dan objek; Date/BigInt tidak dikirim langsung. Gunakan success/failure handler, termasuk untuk kegagalan transport. [Komunikasi HtmlService](https://developers.google.com/apps-script/guides/html/communication).

**Temuan runtime T5 — respons API:** pada uji HtmlService 30 Oktober 2026, properti objek bernilai `null` tidak muncul pada hasil `google.script.run`. Facade API aplikasi karena itu mengirim envelope sebagai **string JSON**; adapter bersama `src/client/gas-transport.js` memvalidasi lalu `JSON.parse` sebelum data dipakai UI. Ini mempertahankan `null`, nol, false dan teks seperti nomor mesin berawalan nol. Permintaan UI–server tetap objek sesuai envelope di bawah. Respons bukan string/JSON atau bentuk envelope tidak sah dianggap transport belum pasti; mutasi tidak otomatis dikirim ulang. Jangan mencatat string respons, token atau password ke log. Implementasi UI produksi Tahap 6 dan seterusnya harus memakai adapter ini; adapter dummy Tahap 3 tetap terpisah.


Contoh permintaan **Edit laporan**; nilai berikut ilustrasi data uji:

~~~json
{
  "protocolVersion": 1,
  "callId": "rpc-uuid",
  "sessionToken": "<hanya-di-memori-transport>",
  "requestId": "mutation-uuid",
  "action": "REPORT_UPDATE",
  "targetId": "record-uuid",
  "expectedVersion": 3,
  "payload": {
    "tanggal": "2026-10-25",
    "rincian": "GENSET",
    "assetId": "asset-uuid",
    "expectedTypeLabel": "GNS-012",
    "tahunPerolehan": null,
    "noMesin": null,
    "noRangka": null,
    "kondisi": "Baik",
    "nilaiMeter": "5,00",
    "faktorKonsumsi": "2,00",
    "satuan": "JAM",
    "statusOperasional": "OPERASI",
    "operatorInti": null,
    "pembantuOperator": null,
    "sioSim": null,
    "uraianPekerjaan": null,
    "keteranganRusak": null,
    "uraianKegiatan": null,
    "statusPenginput": "Selesai"
  },
  "confirmation": {
    "kind": "SELESAI",
    "payloadDigest": "<digest-form-yang-ditinjau>"
  }
}
~~~

Kode Kebun, Jenis, Liter, aktor dan timestamp tidak dapat ditulis client. Confirmation adalah bukti konteks UI yang harus cocok dengan kiriman; bukan pengganti validasi/otorisasi server atau bukti manusia yang tidak dapat dipalsukan.

~~~json
{
  "ok": true,
  "callId": "rpc-uuid",
  "serverTimeISO": "2026-10-27T03:00:00.000Z",
  "data": {
    "requestId": "mutation-uuid",
    "outcome": "COMMITTED",
    "recordId": "record-uuid",
    "committedVersion": 4,
    "replayed": false,
    "committedAt": "2026-10-27T03:00:00.000Z",
    "liter": 10
  },
  "error": null
}
~~~

Retry sukses mengembalikan hasil aksi terdahulu dengan replayed=true. committedVersion bukan janji versi laporan saat ini; muat keadaan terkini terpisah. Jika sudah dihapus, jangan mengirim salinan laporan dari receipt atau membangkitkannya kembali.

~~~json
{
  "ok": false,
  "callId": "rpc-uuid",
  "serverTimeISO": "2026-10-27T03:00:00.000Z",
  "data": null,
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Periksa isian yang ditandai.",
    "fieldErrors": {
      "nilaiMeter": "Gunakan koma sebagai pemisah desimal, misalnya 2,00."
    },
    "retryMode": "CORRECT_OR_RELOAD",
    "outcome": "NOT_COMMITTED"
  }
}
~~~

Transport failure tidak disamakan dengan NOT_COMMITTED. RequestId aksi tidak berubah saat retry; callId berubah untuk setiap pemanggilan. Pending/unknown memakai outcome=UNKNOWN dan retryMode=VERIFY_ONLY, tidak mengembalikan ok=true untuk simpan.

### 4.2 Facade yang diizinkan

| Facade / tindakan | Role dan input pokok | Keluaran |
|---|---|---|
| apiLoginOptions | Publik, kode Regional opsional | Kode/nama wilayah untuk login, tanpa data akses/status rahasia. |
| apiLogin | Publik, jalur Kebun atau Global, password, remember, loginAttemptId | Sesi dan konteks aman; kegagalan umum/jeda sesuai 12.7. |
| apiSession / apiActivity | Sesi sah; penanda aktivitas nyata | Konteks/deadline; tidak menerima waktu client sebagai acuan. |
| apiLogout / apiCompleteLogout | Sesi aktif atau kemampuan pencabutan khusus 6.4 | Hanya hasil pencabutan SESSION_ID sasaran. |
| apiInputReferences | User; tanggal/rincian | Pilihan Type ID+label, jenis, referensi; hanya Kebun sesi. |
| apiReportForEdit / apiReportForDelete | User; recordId | Nilai terbaru + versi dan konteks konfirmasi; Kebun diperiksa. |
| apiReportDetail | Admin/Viewer; recordId | Detail 29 kolom yang aman, waktu/versi terbaru; baca-saja. |
| apiMutateReport | User; CREATE/UPDATE/DELETE, requestId, target/version, payload | Receipt aman; CREATE saja menghasilkan Record ID baru. |
| apiLoadView / apiPage | Role sesuai view; filter atau resultId/page | Hasil terverifikasi 8, bukan seluruh sheet. |
| apiMutationStatus | Sesi berwenang; requestId | Status aksi milik akses/cakupan yang sama. Token Admin lama setelah ganti password tetap ditolak. |
| apiMasterRead / apiMasterMutate | Admin; tindakan whitelist dan versi | Data aman/receipt, tidak ada generic CRUD. |
| apiAccessSettings / apiAccessMutate | Admin; tindakan khusus akses dan versi | Status aman/receipt; hash/salt/password tidak dikembalikan. |
| apiExport / apiExportChunk / apiPrint | Admin/Viewer; resultId + format + requestId | Manifest/file/cetakan terverifikasi; bukan URL database. |
| apiLogDetail | Admin; eventId | Detail audit yang aman. |

Tindakan master whitelist: CRO_CREATE; REGIONAL_CREATE/RENAME/SET_STATUS; KEBUN_CREATE/RENAME/SET_STATUS; KEBUN_ACCESS_SET_STATUS/RESET_PASSWORD; RINCIAN_CREATE/SET_COLOR; ASSET_CREATE/CORRECT/SCHEDULE_DELETE/RESCHEDULE_DELETE/CANCEL_DELETE. Tindakan global: ADMIN_CHANGE_PASSWORD, VIEWER_CREATE, VIEWER_RESET_PASSWORD. Perpindahan aset tetap dua aksi manual, tidak ada ASSET_TRANSFER.

### 4.3 Query hasil dan galat

apiLoadView menerima view, filters dan pageSize. apiPage menerima resultId dan page saja; filter berbeda wajib load baru. Hasil memuat resultId, fetchedAt, expiresAt, asOfDate bila relevan, filter kanonik, descriptor kolom, rows/summary/chart, totalCount, page/pageSize, serta contextHash. Descriptor resultId server menentukan scope/sort/kolom; tidak mempercayai versi atau angka bebas kiriman client.

| Kode | Perlakuan UI |
|---|---|
| UNAUTHENTICATED / SESSION_EXPIRED / SESSION_REVOKED | Tutup data terlindungi, buang form/filter sesi lama, login. |
| FORBIDDEN | Tolak tindakan; tidak bocorkan objek Kebun lain. |
| VALIDATION_FAILED / INVALID_FILTER | Pesan field/konstelasi filter; form aktif tetap. |
| VERSION_CONFLICT | Muat ulang dan tinjau/konfirmasi baru; tanpa force overwrite. |
| ASSET_SELECTION_CHANGED / ASSET_OUT_OF_RANGE | Perbarui pilihan/peninjauan Type; isian lain tetap. |
| NOT_FOUND | Sasaran tidak tersedia; tidak mengganti sasaran berdasarkan nomor baris. |
| REQUEST_REUSE_MISMATCH | Penanda dipakai dengan isi/target berbeda; tidak menulis. |
| WRITE_BUSY / COMMIT_UNKNOWN | Verifikasi aksi, bukan kirim sebagai entri baru. |
| RESULT_EXPIRED / RESULT_STALE / RESULT_UNAVAILABLE | Muat Ulang, filter tetap; setelah sukses halaman 1. |
| INTEGRITY_ERROR / DATA_UNAVAILABLE | Gagal, bukan angka 0; tidak memperbaiki sumber diam-diam. |
| EXPORT_TOO_LARGE | Jelaskan batas teruji dan minta persempit filter; tanpa file parsial. |
| RATE_LIMITED | Waktu tunggu server; percobaan tidak memperpanjang akhir jeda. |

Pesan umum tidak membocorkan stack trace, Sheet ID, rahasia atau detail akses lain. UI hanya menerapkan respons dengan sessionGeneration + pageGeneration + callId terbaru, termasuk Muat Ulang berulang pada filter sama.

## 5. Validasi dan aturan transformasi

Acuan: PRD 7.3–7.5, 7.9–7.10, 10.2–10.5, 12.6. Validasi browser membantu pengguna; server tetap memeriksa seluruh aturan.

### 5.1 Laporan dan bilangan

- Tanggal operasional wajib, tanggal kalender sah, tidak melewati hari ini Asia/Jakarta. Input susulan diperbolehkan. Tanggal operasional dan waktu submit tidak saling menggantikan.
- Rincian, ID aset/Type, Kondisi, Meter, Faktor, Satuan, Status Operasional dan Status Penginput wajib untuk **Progres maupun Selesai**. Status Operasional, Kondisi dan Status Penginput merupakan tiga pilihan independen. Tidak mengisi pilihan tersebut secara otomatis saat form baru dibuka.
- Keterangan Rusak wajib berisi teks bermakna ketika Kondisi bukan Baik; tidak otomatis dihapus ketika Kondisi menjadi Baik. Operator Inti dan Pembantu independen, keduanya opsional.
- Bilangan input diterima sebagai string sesuai pola `^[0-9]+(?:,[0-9]{1,2})?$`: bilangan bulat, satu atau dua digit desimal koma. Titik, pemisah ribuan, tanda negatif, notasi ilmiah, Infinity, NaN, kosong dan desimal lebih dari dua digit ditolak. Tidak menafsirkan kosong sebagai 0.
- Parse digit menjadi bilangan berskala 100. Perkalian dilakukan dalam aritmetika desimal/integer yang tidak kehilangan digit; jika memakai BigInt internal, jangan mengirim BigInt melalui RPC. Keputusan teknis pembulatan: **half-up dua desimal untuk nilai nonnegatif**. Contoh 1,01 × 0,50 = 0,505 → 0,51. Rumus sen Liter: `floor((meterSen × faktorSen + 50) / 100)`.
- Sebelum menulis numberValue, periksa operand, produk sebelum pembulatan, hasil pembulatan dan konversi balik angka Sheets: semuanya terbatas, nonnegatif, dan representasi dua desimal tidak berubah. Tolak nilai yang melampaui representasi aman; jangan membulatkan operand besar diam-diam. Ini batas representasi teknis, bukan maksimum pemakaian bisnis baru.
- LITER dihitung server dari dua operand, disimpan sebagai angka, ditampilkan dua desimal koma. Nilai LITER yang dikirim client bukan sumber kebenaran. Agregasi menjumlahkan **Liter tersimpan yang sudah dibulatkan**, memakai sen integer; tidak menghitung ulang setiap laporan memakai faktor terbaru. Total yang tidak dapat direpresentasikan dengan benar menimbulkan galat, bukan hasil terpotong.
- Tahun Perolehan boleh kosong; jika diisi harus positif empat digit, bilangan bulat dan tidak melampaui tahun tanggal operasional. Tidak menambahkan batas bawah 1900.
- Hitung panjang dengan code point Unicode, bukan jumlah byte atau unit UTF-16. Batas laporan: No. Mesin/Rangka, Operator/Helper, SIO/SIM masing-masing 100; Uraian Pekerjaan 1.000; Keterangan Rusak 2.000; Uraian Kegiatan 3.000. Nama Rincian dan Type pada master maksimal 100. Tolak kelebihan tanpa memotong.
- Teks disimpan sebagai teks literal, bukan formula. Render memakai textContent/escaping yang sesuai konteks HTML/XML; tidak mengeksekusi isi sebagai HTML atau JavaScript. Nomor mesin/rangka seperti 00123 tetap teks.

### 5.2 Relasi aset, master dan histori

Saat CREATE/UPDATE laporan, di dalam lock periksa ID_MASTER_ALAT terbaru: Kebun sama dengan sesi, Rincian sama dengan pilihan dan `Berlaku Mulai ≤ tanggal operasional < Tanggal Hapus` jika Hapus terisi. Aset tanpa Hapus berlaku sampai batas lain yang disepakati PRD. Aset yang sudah keluar hari ini tetap bisa dipilih untuk input susulan tanggal sebelum Hapus dan sesudah/mulai berlaku.

Bandingkan expectedTypeLabel dengan label master terbaru. Perubahan label membutuhkan peninjauan ulang User; perubahan jadwal saja tidak menolak pilihan apabila tanggal laporan masih sah. **Versi master tidak menggantikan pemeriksaan rentang**, dan tidak setiap perubahan versi master otomatis membatalkan form laporan.

Untuk laporan baru, kode wilayah, Nama Kebun, Jenis, label Type dan AKTOR INPUT ditentukan server. Untuk Edit, RECORD ID, TIMESTAMP INPUT, AKTOR INPUT dan Nama Kebun historis dipertahankan; Type mengikuti pilihan aset yang telah ditinjau User saat menyimpan Edit. Perubahan master tidak menulis ulang laporan lama secara massal.

Aturan mutasi master:

| Sasaran | Pemeriksaan server |
|---|---|
| Wilayah | Kode unik menurut perbandingan persis dan tidak dapat diubah; nama boleh dikoreksi; induk tidak dipindahkan. CRO hanya Tambah, tidak memiliki status Nonaktif. |
| Kebun + akses | Tambah keduanya satu commit, tidak membuat aset/laporan otomatis. Wilayah aktif dan akses aktif merupakan status berbeda. |
| Rincian | Nama wajib/unik; Jenis salah satu lima nilai; warna HEX valid dan unik setelah normalisasi kode warna; hanya Tambah/Ubah Warna. Urutan baru diletakkan terakhir dalam Jenisnya. |
| Aset baru | Satu baris = satu aset; Type pembeda unik dalam Kebun+Rincian memakai TYPE_KEY, termasuk aset yang telah Hapus. Tidak ada kolom jumlah. |
| Koreksi aset | Hanya Type/Berlaku Mulai, sebelum Hapus berlaku; versi terbaru; tanggal mulai tidak boleh melewati tanggal laporan terkait paling awal atau membentuk rentang kosong. |
| Jadwal Hapus | Tanggal Hapus > hari ini server dan > Berlaku Mulai. Tidak boleh ada laporan terkait, baik Progres maupun Selesai, bertanggal ≥ Hapus. |
| Ubah/batalkan Hapus | Hanya sebelum jadwal berlaku, versi terbaru, validasi ulang rentang dan seluruh laporan terkait. Setelah berlaku tidak ada pemulihan atau koreksi tanggal Hapus melalui aplikasi. |

Konfirmasi tindakan destruktif/master membawa versi sasaran dari pembacaan terbaru. Laporan terkait dicari menggunakan RELASI_LAPORAN_ASET, bukan kecocokan label Type. Perpindahan aset tetap dua aksi manual Admin dengan ID berbeda, bukan endpoint transfer.

## 6. Sesi, otorisasi dan kredensial

Acuan: PRD 5, 6.2–6.3, 10.4, 12.1–12.8. Detail ini bukan penambahan role/akun personal.

### 6.1 Password dan penerbitan sesi

Kandidat KDF untuk pembuktian Tahap 4 adalah PBKDF2-HMAC-SHA256 dengan salt acak per kredensial, keluaran 32 byte dan work factor 600.000. Pilihan ini harus memakai implementasi teruji/test vector, bukan SHA256 sekali atau loop buatan tanpa standar. Angka tersebut mengikuti acuan [OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html); kelayakan waktu/memori pada Apps Script **belum dibuktikan**. Jika tidak layak, hentikan jalur autentikasi untuk penyesuaian teknis yang tetap memenuhi PRD; jangan diam-diam menurunkan keamanan atau memindahkan database.

Password 8–64 code point, peka kapital, spasi bermakna, tanpa pemotongan/normalisasi dan tanpa kewajiban kombinasi karakter. Konfirmasi persis sama; ganti password Admin memerlukan password lama dan nilai baru berbeda. Daftar lokal password umum beserta pola mudah ditebak diberi versi, ditinjau sebelum bootstrap, dan diuji pada semua jalur penetapan password. Tidak mengirim password ke layanan pemeriksa pihak ketiga. Password awal tidak dicantumkan dalam dokumen ini.

Gunakan dua kunci server independen: penandatanganan token dan MAC privat permintaan kredensial. Keduanya minimal 256 bit dari CSPRNG melalui alat penyiapan berwenang yang nanti diverifikasi; UUID bukan pengganti rahasia acak. Salt juga berasal dari generator aman yang dibuktikan, bukan Math.random. Simpan kunci di konfigurasi privat, bukan HTML atau spreadsheet yang dibagikan. Tidak mengganti kunci otomatis saat redeploy.

Token sesi berbentuk opaque `sessionId.signature`; signature HMAC mengikat ID dan konteks penerbitan server. Server menyimpan digest token serta catatan sesi, membandingkan dengan cara yang tidak berhenti pada karakter salah pertama. Role/cakupan selalu dibaca dari akses server, bukan klaim role dari browser. Login ulang tidak otomatis mencabut sesi perangkat lain.

### 6.2 Umur dan aktivitas sesi

| Mode | Batas absolut dari login | Tidak aktif | Penyimpanan browser |
|---|---|---|---|
| Biasa | 8 jam | 30 menit | sessionStorage untuk pengenal sesi; bukan password/form. |
| Remember Login | 7 hari | 24 jam | localStorage untuk pengenal sesi; default pilihan tidak dicentang. |

Sesi habis ketika `now ≥ min(absoluteExpiresAt, lastActivityAt + idleLimit)`. Periksa kedaluwarsa/pencabutan **sebelum** memperbarui aktivitas. Aktif mengetik/memilih kontrol boleh mengirim aktivitas terbatasi, kandidat interval minimal 60 detik, dengan waktu penerimaan server. Timer latar, polling status dan pembuatan file bukan aktivitas yang memperpanjang sesi tanpa tindakan pengguna.

Setiap endpoint terlindungi memeriksa sesi, CREDENTIAL_REV, epoch akses/wilayah, role dan cakupan. Mutasi memeriksa kembali tepat sebelum commit. Respons terlambat tidak menghidupkan sesi/UI yang sudah ditutup. Preferensi filter per halaman terikat SESSION_ID; login baru membersihkan preferensi lama. Form dan penanda kiriman aktif hanya di memori halaman; bukan autosave.

### 6.3 Login, reset dan Nonaktif

Sebelum KDF, periksa bentuk input, sasaran, LOGIN_LIMIT persisten dan bukti loginAttemptId jika ada. Percobaan yang masih dijeda ditolak tanpa KDF mahal. Pemakaian ulang loginAttemptId dengan password/konteks berbeda ditolak dari MAC privat **sebelum verifikasi password**; ID yang sama tidak dapat dipakai untuk mencoba banyak password tanpa menambah penghitung.

Verifikasi KDF yang mahal dilakukan di luar lock. Saat masuk lock, baca ulang versi kredensial, status, epoch dan LOGIN_LIMIT; hasil verifikasi lama tidak boleh diterapkan pada password yang sudah diganti. Setiap percobaan login memakai loginAttemptId supaya pengulangan transport tidak menghitung satu kegagalan dua kali. Replay sukses tetap harus mengautentikasi kredensial dan memastikan sesi terdahulu belum habis/dicabut; tidak boleh menerbitkan token hanya dari ID percobaan, membuat sesi pengganti, atau memperpanjang deadline sesi terdahulu. Bukti aman hanya menyimpan ID sesi/hasil, bukan token.

Lima kegagalan verifikasi berturut-turut per ACCESS_ID menahan login selama 5 menit. Penghitung persisten, diperbarui atomik bersama audit/bukti percobaan. Percobaan selama jeda tidak memperpanjang akhir jeda; setelah jeda penghitung dimulai ulang, keberhasilan sebelum ambang mereset penghitung. Input yang belum lengkap bukan kegagalan verifikasi password. Penghitung akses lain dan sesi yang telah sah tidak ikut dicabut.

Akun Kebun dengan password benar tetapi induk/wilayah/akses Nonaktif tidak mendapat sesi; jelaskan penyebab blokir tanpa membuat status baru. Jangan membocorkan rincian status akses melalui password salah atau ID tidak dikenal.

Reset/ganti password menaikkan CREDENTIAL_REV/epoch akses sasaran; semua sesi lamanya gagal pada pemeriksaan berikutnya. Nonaktif Regional menaikkan epoch Regional, tanpa mengganti status masing-masing Kebun. Aktif kembali tidak menghidupkan sesi lama. Perubahan terhadap Admin tidak mengubah kredensial, laporan, atau sesi User/Viewer.

### 6.4 Logout terkonfirmasi dan hasil belum pasti

Logout normal memerlukan konfirmasi dan mencabut SESSION_ID yang sedang digunakan, bukan semua sesi akun. Tab dengan ID sama ikut kehilangan akses. Jika mutasi laporan commit lebih dulu, laporan tetap sah; jika pencabutan commit lebih dulu, mutasi dengan sesi lama ditolak.

Untuk respons Logout yang hilang, sediakan **kemampuan pencabutan saja**: token terpisah yang diterbitkan bersama sesi, digest disimpan pada sesi, hanya boleh mencabut ID tersebut sampai batas absolut sesi. apiCompleteLogout menerima token ini tanpa memberikan data, sesi baru, role, atau hak mutasi lain. Sesudah logout lokal, browser boleh menyimpan antrean token pencabutan ini hingga dikonfirmasi/kedaluwarsa; token autentikasi dan Remember Login tetap dibersihkan segera. Antrean bukan penyimpanan form.

Retry pencabutan yang sudah commit mengembalikan kepastian hasil tanpa audit sukses kedua. Jika server belum dapat dihubungi, tampilkan hasil pencabutan belum terkonfirmasi; jangan mengklaim seluruh perangkat sudah keluar. Capability yang salah/kedaluwarsa tidak boleh mengubah sesi lain.

## 7. Commit konsisten, retry, versi dan audit

Acuan: PRD 7.3.1, 7.4.2–7.4.6, 7.9, 10–12, 13.3.1. **Lock mengurutkan penulis; batch menyatukan perubahan; receipt membuktikan aksi terdahulu. Ketiganya berbeda.**

### 7.1 Jalur tulis normal

1. Validasi bentuk permintaan, autentikasi awal dan payload tanpa menulis. Bekukan payload konfirmasi Selesai/Hapus; perubahan setelah konfirmasi membatalkan konfirmasi tersebut.
2. Ambil ScriptLock bersama dengan waktu tunggu terbatas. Semua deployment penulis menggunakan proyek dan protokol yang sama. [ScriptLock](https://developers.google.com/apps-script/reference/lock/lock-service) mencakup eksekusi dalam proyek, bukan writer di proyek lain atau edit manual spreadsheet.
3. Periksa fence 7.3, sesi/role/cakupan terbaru. Cari REQUEST_ID persisten. Jika receipt telah ada, cocokkan aksi/aktor/cakupan/target/versi dasar/hash; kembalikan bukti hasil terdahulu tanpa menulis ulang. Pemeriksaan autentikasi tetap mendahului replay.
4. Untuk aksi baru, verifikasi sasaran/versi, master/rentang, nilai, konfirmasi dan referensi terbaru. CREATE menghasilkan ID baru; UPDATE membandingkan BASE_VERSION lalu menaikkan versi; DELETE menghapus metadata aktif.
5. Bentuk satu batch dalam file database yang sama. Temukan baris dari ID di dalam lock, bukan nomor baris lama. DeleteDimension yang melibatkan beberapa baris satu sheet diurut menurun.
6. Pasang fence persisten sebelum dispatch. Jalankan **satu** spreadsheets.batchUpdate dengan seluruh perubahan keberhasilan terkait. Jangan menulis laporan dahulu lalu audit/receipt melalui panggilan terpisah.
7. Pastikan hasil commit, bersihkan fence, lepas lock. Kembalikan receipt aman; pemuatan ulang UI terpisah dan dapat gagal tanpa membatalkan simpan.

Sheets API memvalidasi seluruh subrequest dan menerapkan batch secara atomik. Hal itu tidak membuat dua panggilan batch terpisah menjadi satu transaksi. Rujukan: [Google Sheets — Batch requests](https://developers.google.com/workspace/sheets/api/guides/batch).

### 7.2 Isi batch dan optimistic concurrency

| Aksi | Perubahan satu batch |
|---|---|
| CREATE laporan | Append laporan + relasi + META versi 1 + HASIL_KIRIMAN sukses + ACTIVITY_LOG sukses + revisi LAPORAN/LOG + saksi TX. |
| UPDATE laporan | Update laporan/relasi bila pilihan aset berubah + META versi N+1 + receipt + audit + revisi LAPORAN/LOG + saksi TX. |
| DELETE laporan | Hapus laporan/relasi/META aktif + receipt + audit minimal + revisi LAPORAN/LOG + saksi TX. Receipt terdahulu tetap. |
| Mutasi master | Baris master/versinya, epoch bila relevan, receipt, audit, revisi domain terkait/LOG, saksi TX. Tambah Kebun menyertakan ACCESS_KEBUN dan LOGIN_LIMIT awal. |
| Ganti/reset/buat akses | Kredensial/versi/epoch + bukti privat permintaan bila membawa rahasia + receipt aman + audit + revisi LOG + saksi TX. |
| Login/Logout | Perubahan sesi/penghitung yang relevan + bukti aman aksi (dan MAC privat percobaan Login) + audit hasil yang benar-benar diketahui + revisi LOG + saksi TX. |
| Aktivitas sesi | LAST_ACTIVITY_AT saja dan saksi TX; tidak membuat log per ketikan atau receipt permanen untuk setiap heartbeat. |

Saksi TX adalah LAST_COMMIT_TX_ID pada META_SISTEM, diperbarui oleh **setiap** batch penulis. LOG bertambah hanya ketika log ditambahkan; perubahan sesi biasa tidak membatalkan hasil laporan.

Contoh dua tab versi 3: A commit versi 4; aksi baru B dengan versi 3 mendapat VERSION_CONFLICT. Retry A memakai requestId yang sama mengenali receipt versi 4, meskipun sekarang laporan versi 5 atau sudah dihapus. Receipt menyatakan **aksi pernah commit**, bukan keadaan laporan terbaru. Tidak melakukan restore dari audit/receipt.

Untuk permintaan kredensial, identitas isi rahasia hanya berupa MAC dalam BUKTI_AKSES_PRIVAT, tidak di HASIL_KIRIMAN atau audit. Replay berwenang wajib mencocokkan bukti privat itu; penggantian password dengan requestId sama tetapi password berbeda ditolak. Setelah ganti password Admin, sesi lama tetap dicabut; hasil yang tidak diterima tidak menjadi alasan membuka endpoint bypass. Pengguna masuk melalui login normal dengan kredensial yang berlaku.

### 7.3 Respons provider hilang: fence sebelum dispatch

Masalah teknis: melepaskan lock setelah timeout lalu mengirim ulang append dapat menggandakan data jika permintaan pertama ternyata masih commit. **Receipt belum ditemukan tidak membuktikan gagal.**

Protokol konservatif yang harus dibuktikan pada Tahap 4:

1. Di dalam ScriptLock, simpan WRITE_FENCE_JSON pada ScriptProperties, berisi TX_ID, requestId bila ada, aksi/identitas sasaran aman, waktu dan fase DISPATCH_POSSIBLE. Baca ulang untuk memastikan fence tersimpan **sebelum** mengirim batch apa pun.
2. Bila fence tidak dapat dipastikan, jangan dispatch. Bila proses mati sesudah fence tetapi sebelum dispatch, fence tetap diperlakukan belum pasti; keselamatan lebih penting daripada menganggap belum pernah menulis.
3. Jika batch sukses terkonfirmasi, receipt/saksi TX mengidentifikasi commit; fence boleh dibersihkan di dalam lock. Jika pembersihan gagal, permintaan berikutnya memverifikasi bukti dan membersihkannya tanpa menjalankan batch lagi.
4. Jika provider memberikan penolakan yang memastikan seluruh batch tidak diterapkan, hasil NOT_COMMITTED boleh ditetapkan. Galat transport/timeout/5xx yang ambigu **bukan** bukti tersebut.
5. Untuk hasil ambigu, pertahankan fence. Pemeriksaan baca mencari receipt dan saksi TX; ditemukannya bukti commit menyelesaikan ketidakpastian. Ketiadaan bukti tetap COMMIT_UNKNOWN. Jangan mengirim batch ulang, mengganti requestId, menggeser baris lain, atau membersihkan fence karena umur tertentu.
6. Semua jalur tulis, termasuk login/pembaruan sesi dan audit, menghormati fence yang belum terselesaikan. Pembacaan sumber baru ditahan bila konsistensinya tidak dapat dibuktikan; paket lama hanya boleh digunakan jika otorisasi mutakhir tetap dapat diverifikasi tanpa melewati fence.
7. Bila penyelesaian otomatis tidak dapat dibuktikan, perlu pemeriksaan teknis berwenang terhadap eksekusi/provider dan keadaan persisten. Tidak menyediakan tombol perbaikan/force unlock kepada role aplikasi. Tidak ada “anggap gagal setelah 5 menit”.

Konsekuensi: kejadian provider ambigu dapat menahan sementara penulisan aplikasi, termasuk aksi akses. Ini **batas ketersediaan saat kegagalan infrastruktur**, bukan perilaku normal perubahan password Admin yang mencabut sesi User. Tidak menjanjikan transaksi terdistribusi atau exactly-once mutlak di luar asumsi satu writer/proyek. Pengujian tidak boleh sekadar menonaktifkan fence agar demo berjalan.

### 7.4 Keadaan form, retry dan audit

| Keadaan yang diketahui | Tindakan |
|---|---|
| Validasi gagal sebelum dispatch | Field error, isian tetap; perbaikan payload menjadi upaya baru. Tidak ada laporan/relasi sukses parsial. |
| Lock belum didapat dan tidak ada dispatch | WRITE_BUSY; pertahankan isian/penanda, boleh retry terbatas dengan penanda sama. |
| UI timeout / koneksi hilang / COMMIT_UNKNOWN | Bekukan upaya yang belum pasti; periksa apiMutationStatus. Jangan membuat entri pengganti otomatis. |
| Receipt COMMITTED | Nyatakan simpan terdahulu berhasil; jangan tulis ulang. CREATE tetap di Input, pertahankan tanggal/Kebun, kosongkan isian alat. UPDATE tutup edit dan muat ulang Monitoring. |
| Commit pasti tidak terjadi | Izinkan mencoba lagi sesuai hasil server. Receipt REJECTED_NO_COMMIT tidak diubah diam-diam menjadi sukses; upaya baru memakai ID baru hanya setelah kepastian tersebut. |
| Simpan berhasil tetapi reload daftar gagal | Nyatakan simpan berhasil, pemuatan daftar gagal; tombol Muat Ulang, bukan Simpan laporan baru. |
| Pindah menu/refresh/tutup edit/sesi habis | Buang form dan penanda memori sesuai PRD; tidak ada pemulihan otomatis. Input manual berikutnya bisa menjadi laporan identik yang sah. |

Audit sukses selalu satu per aksi yang commit. Validasi yang ditolak dapat mencatat kegagalan aman secara terpisah bila diwajibkan log, tetapi tidak melabeli sukses; kegagalan audit sukses di batch berarti seluruh mutasi tidak boleh dinyatakan berhasil. Jangan menaruh password, token, payload lengkap atau salinan laporan yang dapat dipulihkan dalam log. Audit pembacaan tidak dibuat untuk tiap halaman/heartbeat sehingga Log tidak membatalkan dirinya sendiri terus-menerus.

## 8. Hasil terverifikasi, pagination dan masa berlaku

Acuan: PRD 6.4, 7.6.7, 8.9–8.10, 13.3.2.

### 8.1 Membaca sumber yang konsisten

Setiap perubahan sumber menaikkan revisi domain dalam batch yang sama. Pembaca:

1. Memeriksa akses/fence, menangkap vektor revisi R0 dan tanggal acuan server.
2. Membaca seluruh sumber yang diperlukan dengan batch/rentang, membentuk proyeksi, kelompok, urutan, jumlah dan digest seluruh hasil filter. Bukan hanya halaman pertama.
3. Memeriksa lagi akses, fence, revisi R1 serta tanggal acuan. Jika dependensi berubah, buang hasil. Kandidat satu pengulangan baca otomatis; setelah itu minta Muat Ulang/nyatakan gagal, tidak memberi hasil campuran.
4. Menerbitkan resultId hanya untuk hasil konsisten. Tidak memegang ScriptLock selama render grafik/PDF; pemeriksaan batas baca singkat tetap mencegah penulis melewati pembacaan revisi.
5. Saat transaksi provider belum pasti, jangan menganggap R0=R1 cukup: fence yang belum terselesaikan juga menggagalkan penerbitan hasil baru.

| Keluarga hasil | Dependensi minimum |
|---|---|
| Executive/Dashboard Alat | LAPORAN, ASET, WILAYAH, RINCIAN, REFERENSI, hari acuan stok. |
| Data/Rekap Alat dan BBM | LAPORAN, WILAYAH, RINCIAN, REFERENSI; bukan label Type terbaru master aset untuk mengganti histori. |
| Monitoring User | LAPORAN dan konteks akses; referensi tampilan yang benar-benar digunakan. |
| Rekap User | LAPORAN, WILAYAH, RINCIAN, REFERENSI, hari/bulan kartu submit. |
| Daftar Master | Domain master terkait, WILAYAH/RINCIAN bila digunakan, hari acuan status aset. |
| Log | LOG dan konteks akses Admin. |

Hanya dependensi yang memengaruhi hasil yang diperiksa. Logout/password tidak mengubah revisi laporan tetapi selalu memerlukan pemeriksaan otorisasi mutakhir.

### 8.2 Dua bentuk penyimpanan hasil

**Ringkasan kecil:** cache paket lengkap angka, baris agregat, grafik, filter kanonik, label, palet, urutan, waktu sumber dan tanggal acuan. Bila paket lama masih utuh dan sah, ekspor boleh memakai waktu lama itu meskipun sumber laporan sudah berubah. Jangan mencampurkan palet baru dengan angka paket lama.

**Daftar besar:** cache manifest/result descriptor, bukan seluruh database. Manifest memuat pemilik akses/cakupan, view, filter, sort, versi proyeksi, vektor sumber, jumlah baris, digest hasil penuh, pageSize, waktu dan kedaluwarsa. Setiap permintaan halaman/ekspor memverifikasi seluruh konteks dan sumber; bila versi berubah dan isi lama tidak tersedia, RESULT_STALE → Muat Ulang. Tidak menjamin daftar lama tetap dapat dilanjutkan setelah mutasi.

Cache dibagi menjadi potongan maksimum kandidat 80 KiB **setelah serialisasi UTF-8**, diberi checksum; manifest dipublikasikan terakhir. Kunci melibatkan lingkungan, view, ACCESS_ID/scope dan contextHash, bukan asumsi identitas Google pengguna sama dengan role aplikasi. Hilangnya satu potongan membatalkan seluruh paket. Masa berlaku kandidat 10 menit, dibatasi umur sesi dan pergantian hari untuk paket bergantung hari ini.

Angka 80 KiB/10 menit adalah parameter awal percobaan, bukan janji cache selalu tersedia. Google menetapkan batas per key dan dapat mengeluarkan cache sebelum kedaluwarsa; lihat [CacheService Cache](https://developers.google.com/apps-script/reference/cache/cache). Cache tidak menyimpan satu-satunya bukti commit atau izin akses.

### 8.3 Pagination dan aksi lanjutan

apiPage hanya menerima resultId dan nomor halaman, memvalidasi pemilik/role/cakupan serta batas halaman. Nomor urut dihitung `offset + indeks + 1`, tidak memodifikasi kolom NO pada sumber. Kandidat pageSize 25, maksimum 100, tetap untuk satu resultId. Halaman di luar rentang ditolak, bukan diam-diam berisi sumber berbeda.

Kembali ke halaman/refresh sesi sah memulihkan **filter terakhir halaman itu**, lalu memuat hasil terbaru halaman 1. Pagination saja memakai resultId yang sama. Lihat Data dari matriks mengirim konteks eksplisit yang mendahului preferensi; tetap load baru sehingga selisih jumlah setelah perubahan sumber bukan manipulasi status.

Detail/Edit/Hapus selalu mengambil sasaran terbaru menurut ID dan otorisasi. Detail yang dibuka setelah daftar lama tidak boleh dianggap snapshot edit; tampilkan waktu/versi terbaru bila berbeda. Hapus/konfirmasi ulang memakai versi terbaru.

Pergantian hari tidak memerlukan penghapusan baris master atau trigger harian untuk membuat Hapus efektif: rentang dihitung terhadap tanggal acuan. Paket yang bergantung “hari ini” kedaluwarsa saat hari berganti. Filter tanggal pilihan tidak otomatis diganti besok; Muat Ulang memperbarui data sesuai filter tersebut dengan stok hari acuan terbaru.

Ekspor yang sudah dimulai terikat resultId/filter awal; perubahan filter UI selanjutnya tidak mengganti pekerjaan itu. Otorisasi tetap dicek saat pengambilan potongan file. Jika hasil tidak lagi sah, hentikan, jangan mengekspor bagian yang sempat terbaca.

## 9. Proyeksi, filter, hitungan dan urutan halaman

Acuan utama tetap bagian fitur PRD; tabel ini mengikat kontrak query agar satu endpoint generik tidak membuka filter/hak yang tidak tersedia.

### 9.1 Matriks view

“Filter dasar Admin” = Tahun wajib; Bulan atau Kuartal saling eksklusif, keduanya kosong berarti seluruh tahun; Tanggal opsional harus berada dalam periode; CRO → Regional → Kebun. Pilihan turunan yang tidak lagi sesuai direset di UI dan kombinasi palsu tetap ditolak server. Wilayah Nonaktif tetap dapat ditelusuri pada laporan. Tidak ada Search.

| View | Sumber dan filter | Bentuk hasil/default pembukaan pertama |
|---|---|---|
| USER_MONITORING | Kebun sesi; Status Semua/Progres/Selesai, Tanggal, Bulan YYYY-MM wajib | 5 kolom: Tanggal, Rincian, Type, Status, Aksi. Semua status; bulan berjalan; tanggal kosong. |
| USER_REKAP | Kebun sesi; Tanggal, Bulan/semua bulan, Tahun wajib; kedua status | 12 kolom PRD 7.10 + dua kartu submit. Tahun/bulan berjalan; tanggal kosong. |
| EXECUTIVE | Selesai untuk BBM/Kondisi; master berlaku hari ini untuk aset; filter dasar saja | Total Liter, 5 hitungan aset Jenis, 4 hitungan laporan Kondisi, dua diagram batang horizontal. Default tanggal hari ini. |
| ALAT_DASHBOARD | Selesai; filter dasar + Jenis/Rincian | Aset saat ini per Rincian; matriks Rincian + 4 Kondisi + Total (6 informasi) dan aksi Lihat Data; subtotal serta batang horizontal bertumpuk. Bulan berjalan, tanggal kosong. |
| ALAT_DATA | Kedua status; dasar + Jenis/Rincian/Kondisi/Operasional/Status | 10 informasi PRD 7.6.4 + Detail = 11 kolom layar; status default Semua; bulan berjalan, tanggal kosong. |
| ALAT_REKAP | Selesai; dasar + Jenis/Rincian | 23 kolom PRD 7.6.5; bulan berjalan, tanggal kosong. |
| BBM_DASHBOARD | Selesai; dasar + Jenis, tanpa filter Rincian | Total Liter; jumlah laporan berkontribusi; batang horizontal Jenis/Rincian. Tren garis per bulan hanya konteks Kuartal/Tahun tanpa Tanggal. |
| BBM_REKAP | Selesai; dasar + Jenis, tanpa filter Rincian | 6 kolom kelompok harian PRD 8.5; default bulan berjalan, tanggal kosong. |
| ACTIVITY_LOG | Admin; rentang tanggal, Role, Aktivitas, Kebun sasaran | Default hari ini; aktor dan sasaran dibedakan; tanpa Export/Print. |

Data Monitoring Admin menampilkan jumlah hasil. Jika pembagian Progres/Selesai ditampilkan, keduanya mengikuti seluruh filter aktif termasuk Status, bukan total Liter gabungan Progres+Selesai (PRD 7.6.4). Detail adalah 29 kolom baca-saja, bukan tombol Edit.

### 9.2 Perhitungan dan label

- **Aset** = COUNT ID_MASTER_ALAT yang berlaku pada hari acuan, sesuai wilayah/klasifikasi. Tidak memfilter status login wilayah atau kehadiran laporan. Lima Jenis mengikuti urutan resmi.
- **Kondisi** = COUNT RECORD ID Selesai periode/filter. Tidak mengambil kondisi terakhir per aset dan tidak menghilangkan laporan Liter nol.
- **BBM** = SUM LITER Selesai; jumlah laporan berkontribusi = COUNT laporan Selesai dengan Liter > 0, bukan jumlah aset atau baris rekap.
- Komposisi BBM per Jenis dan per Rincian masing-masing berjumlah sama dengan total. Tampilkan seluruh kategori yang relevan, termasuk nol; tidak Top-N. Tidak menjumlahkan meter beda satuan atau menghitung faktor rata-rata.
- Kartu Submit User memakai TIMESTAMP INPUT hari/bulan server dan laporan Kebun yang masih tersimpan, baik Progres maupun Selesai; tidak dipengaruhi filter tabel/tanggal operasional. Edit bukan submit baru; Hapus mengurangi hitungan catatan tersimpan.
- Rekap BBM mengelompokkan tuple `[tanggal operasional, Kode Kebun, Rincian, Type tersimpan]` dengan serialisasi JSON, bukan penggabungan string raw yang bisa bertabrakan delimiter. Zero-Liter group tetap ada.
- Nama Kebun baris kelompok BBM diambil dari anggota Selesai dengan TIMESTAMP INPUT terbaru; bila sama, RECORD ID urut naik sebagai tie-break. Bukan TIMESTAMP UPDATE atau nama master saat ini.
- Label wilayah dari kode tersimpan dan master wilayah yang diperbolehkan; Nama Kebun historis laporan tidak diganti. Snapshot label/palet hasil disimpan dalam konteks result, bukan menambah kolom histori baru pada laporan.
- Sukses tanpa laporan = nol/keadaan kosong yang sah, aset masih mungkin >0. Gagal membaca = galat, tidak boleh dikonversi menjadi nol.

### 9.3 Comparator deterministik

| Hasil | Urutan |
|---|---|
| Monitoring User dan Data Admin | TIMESTAMP INPUT menurun → RECORD ID naik; Edit tidak memindahkan entri sebagai input baru. |
| Rekap User | Tanggal operasional naik → urutan Jenis/Rincian master → TIMESTAMP INPUT naik → RECORD ID naik. |
| Rekap Admin | CRO numerik naik → Regional → Kebun → Jenis/Rincian → tanggal operasional naik → TIMESTAMP INPUT naik → RECORD ID naik. |
| Rekap BBM | CRO numerik naik → Regional → Kebun → Jenis/Rincian → tanggal operasional naik → Type tersimpan naik. |
| Log | EVENT_AT_MS menurun → EVENT_ID naik. |

Regional dan Kebun pada pengelompokan memakai kode stabil urut naik; perbandingan teks teknis konsisten memakai urutan code point, bukan locale browser yang berbeda-beda. Jenis memakai urutan lima kelompok resmi; Rincian memakai URUTAN_DALAM_JENIS. CRO 2 mendahului CRO 10; jangan urut leksikografis label. Penambahan Rincian ke Mesin menempatkannya setelah Rincian Mesin yang ada, sebelum kelompok Alat Berat.

## 10. Kontrak Excel, PDF dan Print

Acuan: PRD 7.6.E, 7.6.7, 8.10, 9, 13.1 dan 13.3.2. Hanya Admin/Viewer pada enam view laporan. Tidak membuat menu pusat unduhan, file Google Sheets baru atau jalur impor balik.

### 10.1 Isi per halaman

| Halaman | Excel (.xlsx) | PDF / Print |
|---|---|---|
| Executive | Tabel total Liter, 5 Jenis aset, 4 Kondisi laporan | Angka dan dua diagram batang horizontal yang sama. |
| Dashboard Alat | Aset per Rincian, matriks Kondisi, subtotal/total | Aset, matriks/subtotal dan batang horizontal bertumpuk. |
| Data Alat | 10 kolom informasi, semua catatan sesuai filter; tanpa tombol Detail | 10 kolom yang sama, tidak menambahkan Detail 29 kolom. |
| Rekap Alat | 23 kolom lengkap termasuk Keterangan Rusak dan uraian utuh | 23 kolom lengkap; pecah blok/halaman secara terbaca dengan identitas berulang bila perlu. |
| Dashboard BBM | Total, jumlah berkontribusi, tabel per Jenis/per Rincian, tabel tren hanya bila tampil | Angka, dua grafik komposisi, tren hanya bila tampil. |
| Rekap BBM | 6 kolom, semua kelompok filter | 6 kolom sama; tidak menambah kolom No/ID/CRO/Regional. |

Rekap Alat 23 kolom berurutan: No; Tanggal Input (operasional); Nama Kebun; Rincian; Jenis Alat; Type Unit; Tahun Perolehan; No Mesin; No Rangka; Kondisi; Keterangan Rusak; Nilai Meter; Liter; Faktor Konsumsi BBM; Satuan; Operasi/Tidak Operasi/Standby; Operator Inti; Pembantu Operator; SIO/SIM; Uraian Pekerjaan; Uraian Kegiatan; Regional; CRO.

Semua format menyertakan judul, filter yang diikat, status sumber, satuan/penjelas estimasi, waktu hasil asli; keluaran aset menyebut tanggal acuan aset saat ini yang berbeda dari periode laporan. Tombol, navigasi, token, audit dan metadata internal tidak dicetak.

### 10.2 Rantai pembuatan file

1. Validasi sesi/role, format yang diizinkan, resultId dan requestId ekspor. Ambil manifest server, bukan angka/grafik/HTML kiriman browser.
2. Ambil paket utuh atau baca seluruh hasil dengan verifikasi bagian 8. Bentuk ReportModel bertipe yang tidak berubah selama pekerjaan. Jangan membuat file dari halaman DOM yang kebetulan terlihat.
3. Periksa batas baris/ukuran/waktu percobaan sebelum render, serta ukuran hasil aktual sesudah render. Keluaran terlalu besar ditolak utuh dengan saran mempersempit filter.
4. Renderer menghasilkan bytes atau HTML Print. Manifest artifact memuat pemilik/cakupan, resultId, format, ukuran, jumlah chunk, checksum, waktu hasil dan expiry. Cache artifact boleh hilang: jangan mengklaim file tersedia dari receipt lama saja.
5. Audit memakai tahap yang benar: permintaan keluaran, file berhasil disiapkan atau kegagalan yang diketahui. Keberhasilan render dan bukti aksi persisten tidak menyimpan isi file/database ke log. Audit keberhasilan disimpan sebelum menyerahkan artifact sebagai sukses; bila audit belum pasti, verifikasi dahulu.
6. Setiap permintaan chunk memeriksa sesi/role/manifest. Client menggabungkan **seluruh** chunk dan memverifikasi ukuran/checksum sebelum menawarkan unduh; tidak mengunduh file separuh.
7. Retry requestId ekspor yang sama tidak membuat audit sukses ganda. Jika artifact hilang, kembalikan RESULT_UNAVAILABLE; jangan membaca sumber baru diam-diam. Filter UI yang berubah tidak mengganti artifact yang sedang disiapkan.

Print hanya membuktikan halaman cetak telah disiapkan/diminta, **bukan** kertas telah tercetak atau dialog telah disetujui. Pembatalan dialog tidak mengubah laporan.

### 10.3 Adapter format yang harus dibuktikan

- **XLSX:** kandidat writer OOXML lokal yang menghasilkan paket .xlsx asli melalui ZIP, dengan worksheet, style, relasi paket dan content types yang benar. Bukan CSV berakhiran .xlsx. Implementasi dapat memakai komponen teruji yang diaudit lisensinya, tetapi pemilihan/pemasangannya baru Tahap 4/8. Uji buka di Excel dan pembaca lain sebelum dipakai.
- Angka menjadi sel numerik, tanggal menjadi tanggal numerik berformat, kode/Type/nomor mesin menjadi string literal termasuk nol awal dan awalan =/+/-/@. Jangan menghasilkan formula dari teks input. Format desimal mengikuti tampilan Indonesia, nilai sel tetap angka.
- Pada Data Alat, Meter+Satuan tetap satu kolom dari 10 informasi; XLSX dapat memakai sel meter numerik dengan custom number format yang menambahkan satuan per sel. Pada Rekap lengkap, Satuan mempunyai kolom tersendiri. Jangan menambah kolom hanya untuk menyederhanakan renderer.
- **PDF:** kandidat HTML laporan statis → HtmlOutput.getAs(application/pdf), dengan tabel/grafik yang sudah dirender dan escaped, bukan menjalankan dashboard interaktif di converter. API konversi tersedia menurut [HtmlOutput](https://developers.google.com/apps-script/reference/html/html-output), tetapi font, grafik, page-break dan tabel lebar **harus dibuktikan**; keberadaan API bukan bukti hasil cetak memenuhi PRD.
- **Print:** HTML cetak dari ReportModel yang sama, CSS print, heading/identitas berulang, tanpa kontrol aplikasi. Font/token mengikuti PRD 13.1; jangan memakai token mockup lama.
- Keterangan panjang/23 kolom tidak dipotong atau dikecilkan sampai tidak terbaca. Jika adapter tidak mampu, perbaiki renderer dalam lingkup Excel/PDF/Print; jangan menghapus kolom atau mengubah PRD diam-diam.

### 10.4 Parameter awal percobaan, bukan kapasitas produk

| Parameter | Kandidat awal lingkungan uji |
|---|---|
| Page size | 25, maksimum 100 per halaman. |
| Cache chunk / TTL | 80 KiB UTF-8 per chunk / 10 menit; batas sesi/hari dan eviction tetap berlaku. |
| Tunggu ScriptLock | 10 detik; gagal = WRITE_BUSY, bukan submit baru. |
| Aktivitas sesi client | Maksimal satu heartbeat per 60 detik ketika ada aktivitas nyata. |
| Baca konsisten | Satu retry otomatis bila revisi berubah; selanjutnya Muat Ulang. |
| Pengiriman chunk file | Maksimum 80 KiB terenkode per respons awal; ukur latensi dan jumlah chunk. |
| Batas prototipe ekspor | XLSX 1.000 baris data; PDF/Print 200 baris data; bytes artifact 1 MiB. Jika satu ringkasan/kategori melebihi batas, tolak utuh. |
| Anggaran render | Hentikan pekerjaan sebelum 240 detik, sisakan ruang untuk hasil/galat; bukan jaminan kuota Google cukup. |

Batas prototipe ekspor di atas **bukan keputusan maksimum bisnis PRD dan bukan batas produksi yang telah teruji**. Tahap 4/8 mengukur dan mengganti parameter dengan batas yang terbukti; dokumentasikan perubahan DT dan bukti sebelum pilot. Jangan menerapkan batas ini sebagai alasan memotong baris diam-diam. Nilai maksimum aman untuk produk belum diklaim.

Kuota Apps Script/Sheets dapat berubah, berbeda menurut akun dan termasuk konversi/eksekusi/penyimpanan. Sebelum implementasi periksa ulang [kuota Apps Script](https://developers.google.com/apps-script/guides/services/quotas) dan [batas Sheets API](https://developers.google.com/workspace/sheets/api/limits). Retry baca boleh backoff terbatas; retry mutasi ambigu tetap protokol 7, bukan generic retry append.

## 11. Penyiapan sekali dan pemisahan lingkungan

Acuan: PRD 12.8, 13.3.3; Pedoman tahap 4–5. **Belum dilaksanakan pada Tahap 2.**

1. Tetapkan spreadsheet/proyek uji baru dengan pemilik berwenang. Manifest memuat environmentId, versi schema, daftar sheet/header, master awal, checksum seed dan konfigurasi timezone/locale. Jangan menunjuk file lama atau menyalin kredensial/.clasp konfigurasi lama.
2. Seed resmi: hubungan 10 CRO/17 Regional, 23 Rincian awal/lima Jenis dan dropdown terkunci menurut PRD. Nama/relasi mengikuti PRD; kode wilayah yang tidak disebut eksplisit perlu disuplai/diverifikasi pemilik sebelum seed nyata. Kode fixture tidak otomatis menjadi kode organisasi. Kebun, Viewer dan aset dibuat melalui alur Admin setelah bootstrap.
3. Siapkan kunci privat/KDF melalui jalur teknis berwenang. Password Admin awal diterima privat saat pelaksanaan, tidak ditanam pada kode/dokumen/fixture.
4. Fungsi bootstrap privat, tidak tersedia melalui google.script.run. Guard sasaran, hak pengelola, schema, manifest dan kondisi belum ada Admin; periksa ulang di ScriptLock. Jangan menyediakan parameter force/reset.
5. Persiapan struktur/seed boleh bertahap dengan SETUP_STATE=PREPARING. Aplikasi tidak menerima login operasional sebelum seluruh prasyarat lolos verifikasi. Langkah struktur idempoten hanya mengisi yang belum ada dan cocok manifest, tidak menimpa data yang berbeda. Batch struktur pertama memakai sheetId yang ditetapkan dalam manifest dan sekaligus membuat META_SISTEM/saksi TX; fence privat sudah ada sebelum dispatch. Dengan demikian putus pada pembuatan sheet pertama juga diverifikasi, bukan mengulang AddSheet secara buta.
6. Setelah struktur/seed tervalidasi, buat Admin pertama, audit/bukti bootstrap, versi awal yang diperlukan dan SETUP_STATE=READY dalam satu batch. Jika Admin sudah ada, inisialisasi baru ditolak; retry lama hanya memverifikasi hasil, bukan reset kredensial.
7. Jika terputus, periksa keadaan persisten/fence. READY bukan sekadar flag di browser. Jangan memperbaiki bagian lain dengan membuat Admin kedua atau menimpa Admin. Ketidakcocokan membutuhkan inspeksi teknis, tanpa jalur pemulihan password.
8. Setelah siap, Admin login normal → Master Wilayah untuk Kebun+password → Pengaturan untuk satu Viewer → Master Alat untuk aset. Menambah akses tidak otomatis membuat laporan.
9. Dummy UI tetap adapter lokal terpisah. Fault injection, jam buatan dan fixture hanya di harness uji privat/lingkungan uji; tidak menambah parameter debug publik pada endpoint produksi.

Pembuktian ulang/redeploy harus memastikan satu Admin, tidak ada laporan lama, password tidak kembali ke nilai awal, dan tidak ada URL database/secret yang ikut dalam client/bukti.

## 12. Gerbang pelaksanaan dan batas yang harus dibuktikan

| Tahap pedoman | Keluaran/verifikasi teknis |
|---|---|
| 2 — dokumen sekarang | Kontrak ini dan Checklist lengkap; PRD tetap utuh; belum klaim hasil uji aplikasi. |
| 3 — UI dummy | Tiga menu User, state form/filter/error/konfirmasi dan kontrak dummy; tanpa menganggap login/simpan dummy sebagai keamanan nyata. |
| 4 — lingkungan uji & percobaan teknis | Bukti KDF/randomness, deployment sesuai akun, batch atomik/fence/timeout, tipe angka/tanggal, cache dan adapter file. Tidak melewati kegagalan keamanan/integritas agar lanjut. |
| 5 — fondasi | Bootstrap, sesi/RBAC, Master, akses dan audit lulus skenario terkait. |
| 6 — User | CREATE/UPDATE/DELETE, retry/versi, rentang aset, angka dan alur form lulus. |
| 7 — Admin/Viewer | Enam proyeksi/filter/agregasi/pagination/role lulus data oracle. |
| 8 — keluaran & pelengkap | Excel/PDF/Print, Log/Pengaturan UI, histori/palet dan hasil terikat lulus. |
| 9 — lintas fitur & kapasitas | Race, reset/Nonaktif/logout, tengah malam, eviction, volume, simultan dan ukuran laporan terukur. |
| 10 — pilot | Pemilik meninjau bukti dan batas nyata; bukan klaim “tanpa cacat” dari persetujuan dokumen. |

Risiko yang masih memerlukan bukti, bukan pertanyaan fitur baru: biaya KDF pada Apps Script; akses deployment organisasi; fence setelah respons provider ambigu; memori/latensi hasil besar; font/grafik/kolom panjang PDF; kuota cache/konversi; pertumbuhan receipt/log tanpa retensi hapus. PRD tidak menjanjikan batas simultan/100.000 baris sudah tercapai.

Perubahan mekanisme atau parameter dicatat sebagai DT-2 dan seterusnya beserta alasan, dampak dan skenario ulang. Jika perubahan membutuhkan role/menu/kolom bisnis/hak/retensi berbeda, hentikan bagian terkait dan minta keputusan pemilik; jangan mengubah PRD lewat detail teknik.

## 13. Kriteria selesai Tahap 2 dan keterlacakan

- Seluruh schema, metadata, kontrak, guard, transaksi, sumber hasil dan renderer mempunyai pemilik modul.
- [Checklist Pengujian](CHECKLIST_PENGUJIAN.md) memuat prasyarat/aksi/harapan, rujukan PRD dan tahap pelaksanaan; hasil aktual baru diisi setelah pengujian.
- README menautkan dokumen dan membedakan Tahap 2 selesai dokumentasi dari implementasi yang belum dimulai.
- PRD/Pedoman dan sumber global lama tidak diubah; ketentuan lama yang bertentangan tidak disalin menjadi aturan aktif.
- Tidak ada kode aplikasi, UI, akun, spreadsheet, konfigurasi deployment atau hasil uji aplikasi yang dibuat/dianggap lulus dalam tahap ini.

Rujukan platform pada dokumen ini menjelaskan pilihan teknik, bukan menggantikan aturan PRD. Validasi dokumentasi dapat dilakukan sekarang; uji perilaku aplikasi membutuhkan tahap implementasi berikutnya.

## Lampiran — Ketentuan Teknis PRD v2.8

Ketentuan berikut dipindahkan dari PRD 13.3.1–13.3.3 secara editorial dan tetap wajib. DT-1, DT-2, dan DT-3 menjelaskan pelaksanaan serta bukti; jika bertentangan, ketentuan PRD berikut mengendalikan.

<a id="ketentuan-prd-13-3-1"></a>
### Ketentuan PRD 13.3.1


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

<a id="ketentuan-prd-13-3-2"></a>
### Ketentuan PRD 13.3.2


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

<a id="ketentuan-prd-13-3-3"></a>
### Ketentuan PRD 13.3.3


**Keputusan #161 mempertegas #152/12.8**, bukan menggantikannya dengan jalur reset/pemulihan baru.

1. Pengelola teknis yang berwenang menetapkan sasaran **database baru**, lalu menyiapkan struktur sheet/metadata dan master awal resmi: CRO/Regional, Rincian beserta hubungan ke lima Jenis, serta nilai Kondisi/Satuan/Status yang dikunci. Laporan dimulai kosong; kode/data/kredensial lama hanya referensi, tanpa impor/migrasi.
2. Setelah prasyarat struktur/data awal siap, siapkan **tepat satu Admin awal** memakai rahasia dari pemilik secara aman; simpan hash/salt pada data akses dan ikuti kebijakan password 12.6. Jangan menanam password awal dalam dokumen/kode/log atau melaporkan aplikasi siap saat struktur/data awal/kredensial yang diperlukan belum tersimpan konsisten.
3. Pemeriksaan bahwa Admin belum ada dan keputusan penyiapan diperiksa kembali dalam penguncian berwenang. Retry/kegagalan respons tidak membuat Admin kedua, menimpa data yang sudah berhasil, atau mereset password. Jika Admin sudah ada, tolak inisialisasi baru; redeploy bukan izin kembali ke password awal. Desain pelaksanaan/verifikasi menghindari status siap palsu/penulisan parsial.
4. Admin login normal, kemudian mendaftarkan Kebun beserta password melalui Master Wilayah, satu Viewer pertama melalui Pengaturan, serta aset melalui Master Alat Kebun. Menambah wilayah/akses bukan otomatis membuat aset/laporan.
5. Inisialisasi bukan tombol/endpoint publik tanpa otorisasi, Super Admin atau jalur pemulihan ketika Admin lupa password. Seluruh perlindungan 12.1–12.8 tetap, termasuk tidak mencabut akses pengguna lain karena aksi terhadap Admin.

**Penyiapan terputus #163:** verifikasi hasil/prasyarat sebelum menyatakan aplikasi siap. Bila proses terputus, pengelola teknis berwenang memeriksa keadaan yang benar-benar tersimpan; jangan menyatakan siap dari sebagian struktur/data awal atau menimpa kredensial Admin yang sudah terbentuk untuk mengatasi kegagalan bagian lain. Pemeriksaan/verifikasi teknis ini bukan izin menjalankan inisialisasi baru saat Admin sudah ada, endpoint perbaikan publik atau reset password. Mekanisme pelaksanaan rinci dan bukti uji dicatat dalam dokumen pendamping.

Pelaksanaan dan hasil verifikasi penyiapan dicatat pada Dokumen Desain Teknis/Checklist Pengujian; status pelaksanaan mengacu Bagian 17.
