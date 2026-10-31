# Instrumen uji runtime T5 — privat dan DUMMY

Instrumen sementara untuk menguji facade aplikasi yang sama pada Google, sebelum UI produk tersambung. Bukan fitur/navigasi PRD. Tidak membuat resource baru, laporan operasional, jalur reset Admin atau hak tambahan pada peran aplikasi.

- Sumber terpisah dari src/server dan build/app. Code.gs instrumen berasal dari AppBundle, dengan doGet khusus pemilik dan diagnostik baca-saja ownerT5Evidence. Tidak memuat Bootstrap_/ownerBootstrapSubmit.
- Google active/effective user harus pemilik konfigurasi dan environment harus TEST_DUMMY sebelum adapter database dibuka. Manifest tetap webapp.access MYSELF dan executeAs USER_DEPLOYING.
- Setiap pengisian, konfirmasi dan pengiriman password dilakukan pemilik sendiri. Login dan mutasi kredensial memakai API aplikasi yang sama; tidak ada pengisian password dalam source atau melalui agen.
- Token hanya dalam memori tab. Password dibersihkan setelah diambil untuk permintaan, tidak dikirim ke console, URL, localStorage, audit hasil uji atau unduhan. Hasil berkas hanya nama uji, status, hitungan dan indikator konsistensi.
- Akun Kebun fixture tetap DUMMY-T5-K1 pada DUMMY-R01. Viewer mengikuti batas satu Viewer. Jika akun sudah ada, instrumen hanya mencoba login dengan isian pemilik, tidak mereset atau menimpa kredensial.
- Mutasi Master terbatas pada fixture CRO 99001, DUMMY-T5-R, MESIN UJI T5 DUMMY, GNS-T5-DUMMY. Dataset awal, laporan dan password Admin tidak diubah suite Master. Jadwal Hapus aset ditetapkan ke depan lalu dibatalkan sebelum berlaku.
- Kegagalan transport/hasil commit tidak pasti menghentikan mutasi berikutnya. Tidak melakukan retry otomatis dengan request baru atau membuka fence. Retry identik yang diuji dilakukan sesudah respons commit terkonfirmasi.

Urutan uji: bukti server baca-saja → pemilik Login Admin → pemilik siapkan/login akun Kebun dan Viewer DUMMY → suite Master → bukti server/audit → unduh hasil tersanitasi → Logout seluruh sesi uji pada tab ini.

Build: node tools/build-runtime-probe.cjs. Empat uji batas diagnostik lokal: node --test uji-coba/tahap-5/tests/runtime-probe.test.cjs. Empat uji lokal tersebut belum membuktikan seluruh interaksi browser/Google; hasil runtime dicatat setelah benar-benar dijalankan.

Setelah pengujian selesai, ganti kembali source instrumen dengan build/app dan arsipkan deployment uji instrumen bila dibuat. Baca balik membuktikan ownerT5Evidence serta HTML instrumen tidak tertinggal. Jangan memakai instrumen ini pada TEST_OFFICIAL/operasional.

Batas bukti: fixture kecil; bukan uji beban, timeout provider nyata, semua kasus reset password, semua tab/perangkat, tanggal H yang benar-benar berlalu, atau seluruh 120 skenario CP-1. Perilaku yang memerlukan jam/tanggal terkontrol tetap dibuktikan pada suite lokal; perilaku UI produk diuji pada tahap integrasinya.

Untuk pemulihan akun DUMMY yang sudah ada, tombol reset pada instrumen memerlukan sesi Admin dan konfirmasi pemilik. Target selalu Kebun fixture atau satu Viewer; password baru hanya dimasukkan, dikonfirmasi dan dikirim pemilik. Ini memakai API aplikasi yang sudah ada dan membatalkan sesi lama akun yang direset. Jika login sedang ditangguhkan, reset tidak melewati batas lima menit. Setelah reset, isi kembali password baru untuk menguji login.
