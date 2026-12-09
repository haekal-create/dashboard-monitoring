# Instrumen audit runtime fondasi — DATA DUMMY

Status 7 November 2026: instrumen dipasang dan dijalankan pada Google; lulus sebagian, terhenti INTERNAL_ERROR. Sesi tab dicabut, AppBundle perbaikan dikembalikan dan baca balik cocok. Lihat [hasil aktual](../google/runtime-20261107/HASIL.md). Instrumen tidak lagi terpasang pada source HEAD.

## Build dan batas

Jalankan `node tools/build-audit-runtime.cjs` dari root workspace. Builder membaca **build perbaikan** pada paket ini, memeriksa kecocokan semua modul dengan src/server terkini, lalu menulis build/audit-runtime di paket ini. Tidak membaca/menimpa build Tahap 5 historis. Jika sumber aplikasi berubah, bangun dan verifikasi AppBundle perbaikan dahulu; builder menolak bundle usang. RUNTIME_BUILD_CHECK.json mencatat checksum sumber dan keluaran. Build aplikasi akhir terpisah tetap build/app.

Instrumen mengganti doGet untuk pemilik dan TEST_DUMMY saja, tanpa bootstrap. Pemeriksaan diagnostik terbatas ownerRuntimeState dan ownerAuditEvidence (tindakan tetap dan satu ID korelasi), hanya baca, hasil berupa string JSON. Audit aset dibatasi Kebun DUMMY-T5-K1 dan Type berawalan AUDIT-DUMMY-. Respons tidak mengembalikan payload kredensial, sesi, konfigurasi, hash/salt atau keseluruhan log. Diagnostik ini tidak ditambahkan ke src/server atau AppBundle akhir.

Empat tes pada runtime.test.cjs menguji guard sebelum provider, batas tindakan/field tanpa tulis, rangkaian client melalui layanan aplikasi dengan provider tiruan, dan pemisahan build. Rangkaian client mencakup reset/retry, penolakan, koreksi Type/tanggal, tiga aksi jadwal/retry, versi usang, Logout/isolasi dan penghentian mutasi pada transport tidak pasti. Ini bukan tes browser atau provider Google.

## Pelaksanaan setelah kontrol Chrome pulih

1. Verifikasi akun pemilik T5 dan tarik backup source baru. Bandingkan dengan checksum AppBundle perbaikan; jika berbeda, periksa sebelum mengganti source. Cadangan terbaru yang sudah diperoleh ada di google/runtime-precheck-app.
2. Pasang tiga berkas dari build/audit-runtime memakai konfigurasi clasp yang rootDir-nya berada dalam root project konfigurasi. Manifest wajib MYSELF/USER_DEPLOYING. Pull terpisah dan cocokkan kode/HTML byte serta manifest semantik sebelum membuka URL /dev T5 dari ENVIRONMENT Tahap 5. Tidak membuat deployment publik, akun atau database baru, tidak menambah scope.
3. Pemilik mengisi dan mengirim sendiri password Admin, User DUMMY-T5-K1, dan Viewer yang sudah ada. Form instrumen hanya login, tidak membuat akun baru. Jangan meminta password melalui chat atau membaca nilainya dari UI.
4. Untuk F-02, pemilik sendiri mengisi password Kebun dummy baru, konfirmasi dan menekan Reset. Reset memakai API Admin biasa, replay identik dan pemeriksaan sasaran audit. Sesi User lama dicabut; sesi Admin tetap. Login User lagi memakai password baru sebelum suite. Instrumen tidak mereset Admin/Viewer.
5. Jalankan suite audit. Suite memakai hari server Asia/Jakarta, membuat satu aset GENSET khusus run dengan Type AUDIT-DUMMY-UUID, mengoreksi Type dan tanggal mulai satu hari lebih awal, menetapkan H+2, mengubah H+3, lalu membatalkannya. Setiap aksi diuji replay identik dan audit tunggal. Retry jadwal lama tidak boleh memulihkan jadwal; versi lama ditolak. Laporan operasional tidak ditulis. Aset dummy dan audit tetap tersimpan.
6. Suite juga menguji penolakan validasi Rincian tanpa perubahan jumlah master serta Logout User melalui capability dengan audit aktor dan penolakan sesi. Sesi Admin/Viewer tetap sah. Catat F-01/F-03/F-04 terpisah dari F-02; kegagalan atau pemeriksaan tidak dijalankan tidak boleh ditandai lulus.
7. Unduh hasil tersanitasi, periksa kelengkapan kasus dan indikator server/fence. Jika commit/transport belum pasti, hentikan mutasi; jangan reload atau membuat request pengganti untuk mengakali keadaan tersebut. Verifikasi hasil aksi melalui sumber sebelum melanjutkan.
8. Cabut sesi tab uji, kembalikan dua berkas build/app, lalu pull dan verifikasi checksum serta tidak adanya fungsi diagnostik/bootstrap/HTML instrumen. Lakukan penutupan ini juga bila uji gagal; bila ada sesi yang belum dapat dicabut atau commit tertunda, laporkan keadaan aktual tanpa klaim bersih.

Persetujuan T5 terdahulu tetap berlaku. Hasil runtime baru, penutupan sesi dan readback disimpan terpisah dari bukti historis. Gerbang Tahap 5 belum ditutup dan Tahap 6 belum dimulai sampai bukti diterima.


Diagnostik penutupan sementara `ownerRuntimeSummary` dibatasi pemilik/TEST_DUMMY dan envelope kosong. Hanya membaca keadaan, aset AUDIT-DUMMY terbaru di DUMMY-T5-K1 serta ringkasan audit terkait; tidak mengembalikan kredensial/token/raw log. Rute `auditSummary=1` hanya tampilan diagnostik sementara; tidak ada dalam AppBundle akhir. Pemeriksaan localeCompare tidak menghasilkan bukti yang terbaca pada Google dan bukan diagnosis final.
