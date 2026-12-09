# DT-3 — Fondasi akses dan Master

29 Oktober 2026. Melengkapi DT-1/DT-2, tanpa mengubah PRD v2.8. Status diperbarui 30 Oktober 2026: sumber dan pengujian lokal tersedia; resource T5 disetujui, source bootstrap Google terpasang dan baca baliknya sesuai. Konfigurasi privat, deployment, eksekusi bootstrap dan uji runtime mengikuti [ENVIRONMENT.md](../uji-coba/tahap-5/ENVIRONMENT.md).

## 1. Sumber, platform dan batas

Backend Apps Script berada di `src/server`; primitive noble-hashes 2.4.0 disalin sebagai sumber MIT terpin, bukan konfigurasi, akun, harness atau database LAB. Build memakai TypeScript yang sudah terpasang dengan VS Code; tidak memasang paket. Adapter Google memakai Sheets API v4, locale in_ID, Asia/Jakarta. Verifikasi ID/nama/header sheet dilakukan sebelum penggunaan. DB ID, Script ID, pemilik dan kunci tidak dikompilasi ke bundle.

Facade yang dibuat: apiLoginOptions, apiLogin, apiSession, apiActivity, apiLogout, apiCompleteLogout, apiMasterRead, apiMasterMutate, apiAccessSettings, apiAccessMutate, apiInputReferences, apiMutationStatus. Helper privat berakhiran underscore. Tidak ada facade menulis laporan atau membaca/menulis rentang spreadsheet bebas. Tahap 6 belum dimulai; antarmuka prototipe tetap simulasi.

Master dan akses memakai whitelist tindakan DT-1 4.3. Tiga role tetap; Admin tidak menulis laporan. Akses Viewer hanya satu, dengan Create dan Reset terpisah. Admin hanya ganti password sendiri dengan password lama; tidak ada reset/pemulihan Admin.

## 2. Kontrak dan konsistensi

Envelope mengikuti DT-1 4: protocolVersion 1, callId, sessionToken untuk jalur terlindungi, requestId untuk mutasi, action, targetId, expectedVersion, payload, confirmation. Field asing ditolak. Untuk Create, targetId/expectedVersion null; sasaran baru ditentukan dari isian atau ID server. Tindakan lain memakai versi/sasaran terbaru. Batas envelope teknis 65.536 unit UTF-16; bukan batas bisnis teks baru. Batas Nama Rincian/Type tetap 100 code point.

Konfirmasi: kind=action dan payloadDigest=SHA256(canonical([1, actorAccessId, action, targetId, expectedVersion, publicPayload])). Canonical mengurutkan key objek, mempertahankan urutan array dan tipe. publicPayload mengecualikan password, confirmation dan oldPassword. Ini pengikat konteks, bukan bukti otorisasi. UI tetap harus menampilkan dialog sebelum mengirim. Payload rahasia dibedakan dengan HMAC kunci privat, bukan hash password publik.

Urutan: guard → pemeriksaan awal → salt persisten/KDF di luar lock → satu ScriptLock → guard/versi/receipt terbaru → validasi → satu batch data, bukti privat bila perlu, receipt, audit, revisi dan witness. Audit penolakan yang sudah diketahui memakai rencana baru tanpa perubahan bisnis yang ditolak. Retry penolakan tidak menggandakan log. Penolakan otorisasi/envelope dan gangguan tanpa hasil pasti tidak dipalsukan menjadi keberhasilan audit bisnis.

WRITE_FENCE_JSON dipasang dan dibaca kembali sebelum dispatch. Semua penulis menghormatinya. Sesudah dispatch, kegagalan respons atau pembacaan witness menghasilkan COMMIT_UNKNOWN/VERIFY_ONLY. Witness cocok membuktikan commit dan mengizinkan pembacaan receipt; ketiadaan witness/receipt tidak membuktikan gagal. Tidak ada pembukaan berdasar umur, reset paksa, atau resolver insiden LAB dalam aplikasi. Request ID sama dengan isi/sasaran/aktor lain ditolak. Receipt berhasil merupakan bukti aksi terdahulu, bukan janji bahwa data belum berubah lagi.

HASIL_KIRIMAN/TX_ID dan EVENT_ID menghubungkan batch serta audit. Password/konfirmasi/token tidak ditulis ke receipt/audit. Hash/salt hanya di sheet kredensial privat. Status kiriman dibatasi aktor yang sama; hasil login diambil ulang melalui verifikasi password dan sesi yang masih sah, bukan melalui request ID saja.

## 3. Password, random dan sesi

PBKDF2-HMAC-SHA256/600.000/dkLen32, salt 16 byte; konversi UTF-8 eksplisit. Password 8–64 code point persis, tanpa trim atau normalisasi/komposisi wajib. Daftar/pola lemah lokal versi awal berada pada Util.gs: nilai umum, pola urutan/pengulangan, identitas akses/sistem. Tidak memanggil layanan password pihak ketiga. Daftar ini bukan klaim seluruh password lemah dapat dikenali.

Dua kunci HMAC independen 256 bit mengikat sesi dan bukti rahasia. Alat pemilik memakai Node crypto.randomBytes untuk kunci, entropy 32 byte dan nonce 16 byte, tanpa password. Berkas privat dibuat eksklusif mode 0600 di luar workspace; path saja yang dicetak. Alat sudah dijalankan sekali pada sasaran T5 yang disetujui; jangan mengulang pembuatan atau mengganti kunci/state berjalan. Rahasia ditempatkan sendiri oleh pemilik pada APN_PRIVATE_CONFIG di Script Properties target baru yang disetujui, tidak melalui chat.

HMAC-DRBG menggunakan RNG_STATE, RNG_HEAD dan RNG_FENCE di Script Properties. Di dalam ScriptLock: validasi state/head → generate → fence versi/digest → persist state maju → persist head → baca ulang → lepas fence → baru keluarkan bytes. Respons hilang sesudah state maju membuang bytes, bukan mengulang. Fence yang cocok dapat menyelesaikan head; ketidakcocokan/kegagalan sebelum state maju memblokir. State hilang tidak membuat seed otomatis. RNG_INITIALIZED membatasi bootstrap; salt/password tidak berasal dari UUID/Math.random. Batas request random 16–64 byte, counter reseed 2^48; tidak ada reseed otomatis. Perubahan/rollback serentak seluruh konfigurasi privat oleh pemilik berhak bukan ancaman yang dapat dicegah dengan witness dalam storage yang sama; jangan melakukan restore state/kunci ke deployment berjalan.

Sesi normal: absolut 8 jam, idle 30 menit. Remember: absolut 7 hari, idle 24 jam. Batas tepat ditolak sebelum touch. apiSession tidak memperpanjang sesi; apiActivity hanya boleh dikirim UI karena aktivitas manusia, dibatasi minimal 60 detik di server. Belum terhubung ke UI, sehingga AUTH-10 perilaku browser belum terbukti dari tes service. Setiap operasi memeriksa status dan credential revision/epoch terbaru. Nonaktif Regional tidak menimpa status anak, tetapi epoch memutus sesi lama.

Lima kegagalan verifikasi per akses menimbulkan jeda 5 menit yang tidak bergeser karena percobaan tambahan. Counter persisten, loginAttemptId mengikat seluruh konteks termasuk password melalui HMAC; retry gagal dihitung sekali. KDF di luar lock dan credential revision/status dibaca ulang sebelum penerbitan sesi. Login ulang yang berhasil tidak mencabut perangkat lain. Logout capability hanya dapat mencabut sesi terikat sampai batas absolut; tidak membuka baca/akun. Audit Logout hanya sekali per sesi.

## 4. Penyiapan privat — penyempurnaan metode DT-1

DT-1 menyebut bootstrap privat bukan endpoint UI aplikasi/google.script.run. Untuk menerima password secara tersamar dan memvalidasinya di server tanpa menyimpannya dalam properti/source, DT-3 membedakan **build pemilik** dan **build aplikasi**:

1. BootstrapBundle hanya dipasang pada deployment Google **Hanya saya sendiri**, execute-as pemilik. Guard memerlukan Script ID/DB ID yang cocok, active user dan effective user pemilik yang sama, serta BOOTSTRAP_ALLOWED=OWNER_ONLY. Form HtmlService ini instrumen penyiapan teknis, bukan role/navigation/register aplikasi.
2. Bridge ownerBootstrapSubmit ada **hanya dalam build ini**, dibatasi guard pemilik; ia tidak ada dalam AppBundle. Ini perubahan cara input teknis DT-1, bukan pembuatan registrasi publik, Super Admin atau reset Admin. Pengaturan deployment wajib diperiksa sebelum form digunakan.
3. Pemilik memilih seed yang diperiksa dan **mengisi, mengonfirmasi serta menekan Simpan password sendiri**. Jangan mengirim password kepada agen/chat. Bridge tidak menaruh nilai pada URL, log, receipt atau penyimpanan browser.
4. Setup struktur/seed atomik menghasilkan PREPARING. Commit berikutnya menambah tepat satu Admin, LOGIN_LIMIT, receipt, audit dan READY bersama. Retry/redeploy tidak menimpa Admin yang sudah ada. Audit langsung tersedia; tidak menunggu halaman Log.
5. Setelah commit, BOOTSTRAP_ALLOWED dilepas. Verifikasi hasil secara baca-saja; hapus entropy/nonce awal dari konfigurasi privat setelah state tersimpan terverifikasi. Jangan mengganti kunci/state. Pasang AppBundle menggantikan build pemilik dan arsipkan deployment penyiapan. Versi lama sekalipun menolak karena guard flag/keberadaan Admin.

Sasaran yang diusulkan: spreadsheet dan project baru **APN v2.8 — UJI FONDASI T5**, pemilik fikrinurhaekal@gmail.com, deployment awal Hanya saya sendiri. Tidak memakai ulang DB/script LAB. Seed DUMMY untuk uji terisolasi; seed resmi tetap ditolak sampai kode Regional lengkap. Persetujuan khusus sasaran ini diterima melalui jawaban “Setujui lingkungan uji T5”; persetujuan clasp lokal diterima terpisah. AGENTS 2.6 telah dipenuhi untuk sasaran T5 ini; persetujuan LAB Tahap 4 tidak dipakai untuk menggantikannya. Detail hasil dan langkah yang belum dilaksanakan ada pada catatan lingkungan.

Bootstrap tidak mengimpor laporan lama, membuat Kebun/aset/laporan, atau membuat Viewer sebelum tindakan Admin yang sah. Konfigurasi TEST_DUMMY/TEST_OFFICIAL sengaja belum membuka lingkungan operasional.

## 5. Master, pembacaan dan keterbatasan

Nama/induk Regional pada template mengikuti PRD, kode resmi null. CRO baru diurut nomor yang terbaca dari identitas CRO berangka, atau pemetaan resmi privat jika tidak jelas; tidak menebak urutan dari posisi baris. Kode wilayah dibandingkan persis; Type memakai trim dan uppercase untuk TYPE_KEY. Rincian baru mendapat max urutan dalam Jenis +1, warna HEX unik tanpa membedakan kapital. Tidak ada Edit/Hapus/Nonaktif Rincian/Dropdown Sistem.

MasterRead khusus Admin, DTO whitelist, pagination 1–100 baris dengan revisi sumber; API pengelolaan tidak mengirim hash/salt. Bila revisi berubah saat pengguna berpindah halaman Master, UI perlu memuat ulang daftar; bukan paket laporan/ekspor permanen. Guard tidak memuat laporan nasional. Pemeriksaan perubahan rentang aset saja membaca laporan/relasi/meta berkelompok dalam lock, memverifikasi pasangan dan kepemilikannya, tidak menebak dari label Type.

S≤tanggal<H, H>hari ini dan H>S. Jadwal/cancel/correct ditolak mulai hari H. Koreksi Type tidak menulis ulang label laporan. InputReferences dibatasi Kebun sesi/tanggal operasional, termasuk input susulan sebelum H. Tidak tersedia endpoint transfer atau hapus fisik baris aset.

Tes lokal memakai provider Sheets/Properties/Lock tiruan dan jam terkontrol. Sebagian KDF pengujian memakai Node PBKDF2 dengan parameter sama; golden vector menjalankan primitive bundle terpin. Tes interleaving deterministik bukan bukti semua eksekusi Google paralel. Kuota, lock nyata, hak deployment/akun Google berbeda, input privat, browser, pencabutan lintas tab/perangkat dan volume nasional masih wajib diuji. Sesi/receipt/audit persisten bertambah; belum ada klaim kapasitas. Daftar master aset dan pemeriksaan rentang harus diukur dengan volume representatif pada Tahap 9.

## 6. Rujukan primer yang diperiksa 29 Oktober 2026

Private helper berakhiran underscore tidak dapat dipanggil google.script.run menurut [dokumentasi HtmlService Google](https://developers.google.com/apps-script/guides/html/communication). Pemisahan bundle tetap wajib: bridge penyiapan bukan helper privat dan karena itu harus dibatasi deployment/identitas pemilik secara eksplisit.

Batch Sheets memvalidasi dan menerapkan request secara atomik menurut [referensi batchUpdate](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/batchUpdate). Timeout transport tetap tidak membuktikan batch gagal. Manifest memakai exceptionLogging NONE yang tercantum pada [struktur manifest resmi](https://developers.google.com/apps-script/manifest); ini tidak menggantikan audit aplikasi yang tersanitasi.


## 7. Koreksi transport null berdasarkan uji Google

Pada uji T5, pembatalan jadwal aset tersimpan (nilai Hapus pada sheet kosong, versi 4), tetapi pemeriksaan UI mendapati properti `end` tidak ada. Probe HtmlService owner-only mengonfirmasi properti objek bernilai null dihilangkan pada respons RPC. Ini dapat memengaruhi field opsional lain dan envelope `error/data`, sehingga perbaikan berlaku pada seluruh facade API aplikasi.

`appCall_` mengirim envelope sebagai string JSON; `src/client/gas-transport.js` memvalidasi dan mem-parse-nya. Objek permintaan tidak diubah. `null`, nol, false, nilai array dan teks berawalan nol harus tetap berbeda. Undefined, BigInt, nilai numerik tidak hingga, fungsi/symbol atau respons yang tidak dapat diserialisasi menghasilkan SERVICE_UNAVAILABLE dengan outcome UNRESOLVED dan VERIFY_ONLY, agar kemungkinan commit tidak dianggap gagal. Adapter menolak bentuk respons tidak sah tanpa mencatat data sensitif.

Instrumen owner/TEST_DUMMY memuat adapter yang sama; UI produk belum terhubung dan harus memakainya pada integrasi. Tiga uji kontrak transport dan suite lokal backend/guard berjalan ulang; pembuktian pada Google dan suite Master diulang sebelum status fitur dinyatakan lulus. Aturan bisnis, sheet dan PRD tetap sama.


## 8. Perbaikan audit fondasi — 5 November 2026

Bukti lokal terbaru: [hasil dan batas verifikasi](../uji-coba/perbaikan-audit-fondasi/README.md). Penolakan validasi Master dicatat `Ditolak`; hasil belum pasti tetap mengikuti fence/VERIFY_ONLY. Kebun sasaran mutasi berasal dari objek yang sudah diverifikasi server, terpisah dari Kebun aktor. Koreksi dan jadwal Hapus aset menyimpan ringkasan `before`/`after` (ID, Kebun, Rincian, Type, tanggal mulai dan penghapusan) dalam audit pada batch yang sama. Tidak mengubah skema atau API publik.

Capability Logout yang sah mengikat identitas sesi/akses untuk audit, termasuk setelah idle atau revokasi akses. Pemulihan identitas ini tidak memanggil guard akses data, tidak menerbitkan sesi dan tidak memberi izin membaca data. Syarat kedaluwarsa capability tetap; replay tidak menambah audit.

Kontrak respons yang dipakai implementasi dan transport adalah `serverTimeISO` dan retryMode `CORRECT_OR_RELOAD`; contoh DT-1 diselaraskan. Respons darurat facade tanpa waktu server tetap mengikuti bentuk fallback teruji yang sudah ada. Transport tetap string JSON untuk menjaga nilai null. Tidak mengganti nama API atau menaikkan protocolVersion.

Sebanyak 51 tes lokal dan 12 kelompok domain dummy lulus. Empat regresi audit historis kini lulus pada provider tiruan. Build perbaikan dipisahkan dari build historis; belum dipasang atau diuji ulang pada Google. Ini tidak menutup seluruh CP-1 atau memulai Tahap 6.


### Hasil runtime audit 7 November 2026

[Hasil aktual](../uji-coba/perbaikan-audit-fondasi/google/runtime-20261107/HASIL.md): F-01/F-02 dan variasi koreksi/jadwal F-04 lulus Google; INTERNAL_ERROR menghentikan suite sebelum retry lama, versi usang dan F-03 terbukti penuh. AppBundle perbaikan sudah dipulihkan dan cocok baca balik; instrumen/bootstrap tidak tersisa. Gerbang fondasi tetap terbuka, tidak menaikkan seluruh CP-1 atau memulai Tahap 6. Catatan belum dipasang pada paragraf 5 November di atas adalah status historis.


## Kelanjutan isolasi T5 — 7 November 2026

Retry jadwal asli setelah pembatalan, versi usang/replay dan F-03 lulus pada Google; sesi uji dicabut dan pending=false. AppBundle akhir cocok baca balik tanpa instrumen/bootstrap, manifest privat. Suite lokal 60/60 lulus. INTERNAL_ERROR historis tidak terulang; RPC/akar penyebab belum terbukti, backend tidak diubah berdasarkan dugaan. [Bukti aktual dan batas penerimaan](../uji-coba/isolasi-internal-error-t5/README.md). Kriteria akar penyebab masih terbuka; Tahap 6 belum dimulai.


Penelusuran UI Eksekusi Google berikutnya pada 7 November mengisolasi panggilan historis terakhir ke **apiCompleteLogout pertama, 18.05.36 WIB**. Tidak ada log detail untuk execution tersebut; penyebab internal belum terbukti. Pemeriksaan source terbaru tetap cocok AppBundle akhir, tanpa perubahan eksternal atau sesi aplikasi baru. Bukti urutan ada dalam laporan isolasi T5.


## Uji Logout dengan tahap proses — 7 November 2026

[Hasil dan risiko R-LOGOUT-01](../uji-coba/logout-diagnostic-t5/README.md): seluruh variasi Google paket lanjutan lulus; suite lokal 69/69 lulus. Empat sesi uji dicabut dan pending=false; AppBundle dikembalikan/cocok baca balik, tanpa diagnostik/bootstrap, manifest privat. Error historis tidak terulang dan penyebabnya belum terbukti. Simulasi lokal menunjukkan kemungkinan exception setelah commit; tidak dianggap penyebab Google dan backend tidak diubah berdasarkan dugaan. Risiko diserahkan kepada pemilik untuk keputusan penutupan Tahap 5. Tahap 6 menunggu keputusan/instruksi berikutnya.

## Respons Logout belum pasti — 10 November 2026

Setelah route apiLogout/apiCompleteLogout dimulai, exception INTERNAL_ERROR diklasifikasikan outcome UNKNOWN dan retryMode VERIFY_ONLY. Exception saat keluar lock dapat terjadi setelah commit; facade tidak boleh menyimpulkan NOT_COMMITTED dari exception tersebut. COMMIT_UNKNOWN tetap UNKNOWN. Penolakan terarah seperti konfirmasi/capability tidak sah atau kedaluwarsa tetap dibedakan; kontrak envelope/kode error tidak berubah. Capability yang sama memverifikasi pencabutan tanpa audit kedua. Pengujian client privat membersihkan autentikasi/tampilan lokal dan menahan klaim sukses sampai revokasi terkonfirmasi; integrasi UI produk tetap Tahap 6. [Bukti dan batas build baru](../uji-coba/perbaikan-respons-logout-t5/README.md). Ini memperbaiki klasifikasi yang direproduksi lokal, bukan menetapkan penyebab Google historis. Keputusan risiko masih menunggu pemilik.
