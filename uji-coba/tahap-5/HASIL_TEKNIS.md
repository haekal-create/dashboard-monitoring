# Hasil aktual Tahap 5 — lokal

29 Oktober 2026. Platform uji: Node.js v26.3.0 pada Mac workspace v2.8. Perintah/bukti lengkap pada [HASIL_LOKAL.txt](HASIL_LOKAL.txt); hash paket pada [BUILD_MANIFEST.txt](BUILD_MANIFEST.txt). Status: **23 kelompok uji lokal lulus, 0 gagal**. Ini bukan 23 skenario aplikasi yang sudah lulus end-to-end pada Google, dan tidak mengubah 120 status penerimaan CP-1 menjadi Lulus.

## Yang diimplementasikan dan dibuktikan secara lokal

| Lingkup | Bukti aktual | Hubungan CP-1 / batas |
|---|---|---|
| Bootstrap | 18 sheet, 29/2 kolom; 10 CRO/17 Regional DUMMY/23 Rincian; satu Admin; seed tidak lengkap/owner salah/reinisialisasi ditolak | BOOT-01–08 sebagian; identitas Google, konfigurasi ID dan deployment nyata belum diuji T5 |
| Password/primitive | Unicode/code point, 8–64, spasi dipertahankan, daftar lemah/konfirmasi; golden PBKDF2 SHA256/600.000 bundle noble vs Node | AUTH-01–02; BOOT-09 sebagian. Fixture publik dalam memori, bukan credential akun Google/aplikasi nyata |
| Login | Lima kegagalan/jeda tepat 5 menit, retry hanya sekali, password berbeda pada attempt sama ditolak; interleaving dua verifikasi; credential revision berubah menolak penerbitan sesi usang | AUTH-06–07/15; interleaving terkontrol, bukan beban Google paralel |
| Sesi/Logout | Normal idle 30 menit/absolut 8 jam; Remember idle 24 jam/absolut 7 hari; touch tidak menghidupkan sesi habis; capability hanya sasaran sendiri; audit Logout sekali | AUTH-08–12; aktivitas manusia/browser dua perangkat belum terintegrasi |
| Akses | Satu Viewer; reset terpisah; Admin password lama wajib; sesi sasaran dicabut saja; reset Kebun Nonaktif tetap Nonaktif; role/scope/forgery ditolak | AUTH-03–05, SEC-01/03/05/08 sebagian; User/Viewer langsung melalui API fixture |
| Wilayah/histori | Kode persis, duplikat ditolak, CRO urut numerik, nama lama laporan tetap, Nonaktif induk memblokir akses tanpa menghapus aset/anak, aktif lagi tidak menghidupkan sesi lama | MASTER-01–04; laporan fixture hanya untuk pemeriksaan histori, belum alur laporan Tahap 6 |
| Rincian | Tambahan ke-24, urut akhir Jenis, warna unik case-insensitive, versi usang ditolak, 100 code point tepat diterima/101 ditolak, aksi di luar whitelist ditolak | MASTER-05–07 sebagian; grafik/ekspor/UI bukan lingkup tes ini |
| Aset | Type unik per Kebun/Rincian, termasuk retired; rentang S≤D<H; H wajib ke depan; cancel sebelum H; setelah H ditolak; Progres/Selesai melindungi rentang; relasi hilang ditolak; label laporan tidak ditulis ulang | MASTER-08–15 sebagian; race nyata terhadap simpan User menunggu Tahap 6 |
| Commit/audit | Respons hilang sesudah commit pulih via witness/receipt; dispatch sebelum commit yang ambigu tetap fenced walau waktu maju; baca witness hilang berstatus UNKNOWN; audit penolakan tepat satu, data tidak berubah | TX/LOG sebagian; provider tiruan atomik, bukan timeout Google riil |
| Random persisten | State maju/readback sebelum bytes; respons hilang membuang bytes; mismatch state/head, state hilang dan gagal sebelum persist ditolak; tidak reseed otomatis | DT-2/T5 gerbang RNG sebagian; seed/salt Google nyata belum dibuat |
| Isolasi | AppBundle tidak mengandung bridge/bootstrap; source vendor terpin diverifikasi saat build; DTO master/receipt/audit tidak membawa password atau token sesi | BOOT-05/08, SEC; pemeriksaan kode lokal, bukan pengujian pembatasan akses deployment baru |

Fake provider menjalankan layanan produksi yang sama, dengan Sheets/Properties/Lock dan jam terkontrol. Node crypto dipakai pada sebagian KDF fixture agar tes layanan singkat; satu golden vector memakai primitive noble bundle dengan work factor penuh. Fake provider mengabaikan format presentasi repeatCell: format tanggal/angka di Google masih perlu diperiksa. Test fixture menulis laporan sintetis langsung ke memori untuk membuktikan aturan Master; tidak membuat endpoint baru atau hak Admin menulis laporan.

## Pemeriksaan berkas dan batas tahap

- PRD tetap SHA-256 `0a28fd5eec26ef6eb9d90ad02670e83450217635e42b242f8f52a294c69d489b`.
- Template kode resmi berisi 17 kolom kode kosong/null, tidak memakai kode DUMMY sebagai kode resmi. Data lama tidak diimpor.
- Tidak ada Script ID/DB ID/deployment aktif Tahap 5, password nyata, token nyata atau kunci baru yang ditanam dalam source/bukti. Alat private config disiapkan tetapi belum dijalankan.
- Sumber global skill, folder versi lama, PRD dan harness/resource Tahap 4 dipertahankan. Salinan sumber vendor baru tidak mengubah asalnya.
- Tidak memasang alat/paket. Belum membuat/menghubungkan Google resource atau melakukan deployment T5.
- Uji kuota/volume/latensi Google, otorisasi akun lain, private Admin input, UI/dua tab/perangkat, lock/runtime paralel, bootstrap terputus nyata, dan alur laporan/ekspor penuh belum dilakukan. Tahap 5 tetap terbuka untuk pelaksanaan eksternal yang disetujui.


## Pelaksanaan eksternal berikutnya — 30 Oktober 2026

Bagian hasil lokal di atas mencatat keadaan 29 Oktober sebelum persetujuan resource/alat. Perkembangan berikut tidak mengubah batas pembuktian 23 kelompok uji lokal:

- Resource T5 baru telah disetujui dan dibuat pada akun Gmail pemilik; ID dan sasaran tercatat pada [ENVIRONMENT.md](ENVIRONMENT.md).
- Clasp resmi Google 3.4.1 dipasang lokal setelah persetujuan terpisah. Pemilik menyelesaikan OAuth melalui Chrome dan mengaktifkan Apps Script API. Akun diperiksa melalui CLI, tanpa membaca token.
- Source bootstrap tiga berkas berhasil dikirim ke T5. Pull dan pembandingan checksum kode/HTML serta JSON manifest lulus; lihat [CLASP_READBACK.json](CLASP_READBACK.json). Cadangan source sebelum push dipertahankan.
- Konfigurasi privat sudah dihasilkan sekali di luar workspace dengan mode 0600, tanpa dicetak/dibaca agen. Pemasangan Script Properties oleh pemilik, deployment privat, penciptaan satu Admin dan uji runtime Google T5 masih belum dilakukan pada titik pencatatan ini.
- Temuan dependensi alat clasp dan pembatasan jalur penggunaan tercatat di [tools/clasp/README.md](../../tools/clasp/README.md); paket tidak dinyatakan bebas kerentanan.


## Bukti Google bootstrap yang telah diperoleh

Pemilik sendiri mengisi/konfirmasi/mengirim password pada form deployment privat versi 1. Pemeriksaan server sesudah pesan sukses menghasilkan state READY, adminCount 1, rngStatePresent true, pendingDatabaseCommit false dan pendingRngCommit false. Ini bukti aktual penyiapan satu Admin, bukan sekadar hasil provider tiruan. Password/hasil hash/salt/state tidak dibaca atau disalin ke bukti.

Source utama kemudian diganti AppBundle, dibaca balik dan cocok; bootstrap bridge serta HTML penyiapan tidak ada. Manifest tetap MYSELF/USER_DEPLOYING. Status pengarsipan deployment versi lama masih perlu verifikasi; reload URL lama menunjukkan judul Salah dengan body tidak terbaca, sehingga penyebab spesifik tidak diklaim.

Instrumen runtime owner/TEST_DUMMY terpisah telah dibuat dan source-nya cocok melalui baca balik. Empat uji batas diagnostik lokal lulus: penolakan identitas lain sebelum adapter, penolakan lingkungan selain DUMMY, hasil hitungan tanpa rahasia, serta pemisahan bundle. API login/Master melalui instrumen Google belum dijalankan pada titik catatan ini. Tidak menyamakan empat uji ini dengan pengujian penerimaan aplikasi.


## Bukti runtime awal melalui /dev

[BUKTI_SERVER_AWAL.json](BUKTI_SERVER_AWAL.json) diunduh dari instrumen Google dan lolos pemeriksaan lokal atas bentuk/nilai serta ketiadaan field rahasia. Google melaporkan 18 sheet; laporan29/relasi2; Admin1; CRO10/Regional17/Rincian23; Kebun/Viewer/aset/laporan/sesi0. Audit1 dan receipt1 konsisten, EVENT_ID unik, flag bootstrap sudah tidak ada dan kedua indikator commit tertunda false.

Ini membuktikan penyiapan pada provider nyata dan diagnostik aman dapat diakses pemilik. Ini belum membuktikan login, role guard serta mutasi Master pada Google; pengisian credential akses uji diserahkan kepada pemilik dan suite Master menunggu hasilnya. Material entropy/nonce awal masih terdeteksi pada konfigurasi; pembersihan dilakukan sesudah verifikasi state dan mempertahankan kunci/state berjalan.


## Login Admin Google terverifikasi; akses uji lain menunggu koreksi input

UI instrumen menunjukkan Login Admin, sesi normal 30 menit: PASS sesudah satu LOGIN_FAILED. Penetapan password Kebun dan Viewer menghasilkan PASSWORD_WEAK dan belum menunjukkan Akses siap. Suite Master ditahan sampai kedua akses benar-benar berhasil. Ini membedakan validasi penolakan isian yang memang diharapkan dari pengujian fitur yang belum selesai; tidak menganggap seluruh akses lulus berdasarkan konfirmasi umum.


## Temuan dan perbaikan transport null

Pada suite pertama Google, pagination, CRO/Regional, versi, retry, Rincian dan keunikan Type lulus; suite kemudian berhenti pada CANCEL_NOT_APPLIED. Pembacaan langsung server menunjukkan aset versi4, tanggal Hapus null, receipt ASSET_CANCEL_DELETE COMMITTED versi4. Jadi penyimpanan dan pembatalannya berhasil.

Probe HtmlService menunjukkan respons objek biasa menghilangkan properti bernilai null, sedangkan pengiriman respons sebagai string JSON lalu JSON.parse mempertahankan properti dan nilainya. Probe yang sama menunjukkan properti null pada objek permintaan masuk tetap diterima server. Bukti: [BUKTI_TRANSPORT_GOOGLE.json](BUKTI_TRANSPORT_GOOGLE.json); hasil pertama disimpan di [BUKTI_RUNTIME_SEBELUM_PERBAIKAN.json](BUKTI_RUNTIME_SEBELUM_PERBAIKAN.json).

Facade aplikasi dan adapter bersama diperbaiki. Sebanyak 33 pengujian lokal lulus; source runtime yang diperbaiki cocok pada baca balik Google. Probe null Google lulus, tetapi suite Master penuh masih perlu diulang dengan login ulang karena sesi uji sebelumnya sudah berakhir. Tidak ada password, token atau state privat pada bukti.

## Pengaturan ulang akses DUMMY dan jeda login

Setelah login Admin ulang berhasil, percobaan User Kebun dan Viewer menampilkan LOGIN_FAILED. Pemilik memilih mengatur ulang kedua password DUMMY. Instrumen owner-only diperbarui agar memakai API reset Admin yang sama dengan fondasi aplikasi; pemilik memasukkan dan mengirim password baru secara privat. Source Code.gs dan HTML dibaca kembali cocok, dengan manifest MYSELF/USER_DEPLOYING. Pada UI Google, kedua reset menampilkan berhasil. Password Admin, data laporan dan kredensial asli tidak diubah; hasil login menggunakan password baru masih menunggu verifikasi.

Sepuluh uji lokal instrumen/transport lulus. Pengujian lokal tambahan dengan fixture terisolasi membuktikan reset tidak melepas sesi Admin serta tidak melewati jeda lima menit setelah lima kegagalan. Ini bukan bukti seluruh skenario login Google selesai. Instrumen sementara masih harus diganti AppBundle setelah uji selesai.

## Suite Master Google selesai setelah perbaikan transport

Uji Google nyata setelah reset akses DUMMY menunjukkan login dan pembatasan role Admin/Kebun/Viewer PASS. Pengujian skema, pagination, CRO, Regional, Rincian dinamis, warna, versi, keunikan Type, jadwal Hapus dan pembatalannya, larangan Admin menulis laporan, referensi User serta konsistensi audit/receipt juga PASS. Hasil dan keadaan server tersedia di [BUKTI_RUNTIME_SETELAH_PERBAIKAN.json](BUKTI_RUNTIME_SETELAH_PERBAIKAN.json).

Ketiga sesi yang dibuat di tab uji dicabut dan pemakaian kembali tokennya ditolak; [BUKTI_LOGOUT_RUNTIME.json](BUKTI_LOGOUT_RUNTIME.json). Ini tidak menyatakan semua sesi di perangkat atau tab lain dicabut. Uji retry identik pada provider Google telah lulus pada suite sebelumnya dan tidak dijalankan ulang pada fixture Rincian yang sudah ada; perbaikan transport memiliki uji lokal dan probe Google tersendiri.

Instrumen owner-only sementara untuk pemeriksaan penutupan material awal sudah dibangun dan dibaca balik sesuai source, manifest tetap MYSELF/USER_DEPLOYING. Lima uji lokal finalizer lulus, termasuk penolakan environment lain dan penghalang hasil tidak pasti. Pembersihan belum dijalankan; perlu verifikasi status aktual dan konfirmasi pemilik untuk penghapusan permanen material awal. Kunci aktif, RNG state, akun dan data tidak direncanakan untuk diubah.


## Penutupan penyiapan dan pengembalian paket

Pemilik menyetujui dan menjalankan pembersihan material awal; hasil UI menyatakan kunci autentikasi dan state acak tetap sama. Status baca-saja sesudahnya READY, adminCount 1, initialMaterialPresent false, cleanupDone true dan seluruh indikator pending/bootstrap false. Tidak ada nilai privat dicatat.

AppBundle dua file dipasang kembali; [APP_FINAL_READBACK.json](APP_FINAL_READBACK.json) membuktikan Code.gs sesuai dan manifest MYSELF/USER_DEPLOYING. Bootstrap, diagnostik runtime, finalizer dan HTML instrumen tidak ada pada source utama. Deployment penyiapan versi lama berhasil diarsipkan: Google menampilkan “Deployment berhasil diarsipkan”. Pengujian lokal/Google di atas tidak membuktikan beban produksi, timeout riil, semua perangkat, UI produk atau seluruh CP-1.
