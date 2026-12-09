# Lingkungan Uji Fondasi T5

29 Oktober 2026. Persetujuan pemilik diterima melalui jawaban “Setujui lingkungan uji T5”.

- Akun pemilik yang diverifikasi pada UI Google: fikrinurhaekal@gmail.com. Konektor Drive akun IPB tidak dipakai membuat resource.
- Spreadsheet baru: [APN v2.8 — UJI FONDASI T5 — DB DUMMY](https://docs.google.com/spreadsheets/d/1wYXiQdi7XhhhQib2pWrY1YZkLYSQG5Xgt9vgrivTFNQ/edit). ID teramati dari UI setelah pembuatan; nama tersimpan ke Drive.
- Project baru: [APN v2.8 — UJI FONDASI T5](https://script.google.com/u/0/home/projects/1rfa2YHWkuXAzzs-PnrzEpxmBTjpv6zJzEvCfOcVkLI1zuQAhheoFU_Gq/edit). Kode bootstrap 1.980 baris sudah ditempel dan tersimpan; fungsi ownerBootstrapSubmit dikenali editor. HTML/manifest/layanan/deployment masih disiapkan.
- Kunci/entropy konfigurasi sudah dibuat sekali dengan alat privat berwenang; berkas mode 0600 di luar workspace, tidak dibaca/dicetak agen. Belum dipasang ke Script Properties. Password dan Admin aplikasi belum dibuat.
- Seed: TEST_DUMMY, bukan kode Regional resmi.

Sempat terjadi kegagalan ScreenCaptureKit -3811 dan timeout review otomatis saat membuat file. Pembacaan ulang memastikan belum ada tab spreadsheet baru sebelum melanjutkan, sehingga tidak diketahui ada file ganda. Resource LAB T4 tetap dipertahankan.

## Catatan pemasangan saat ini

- Bundle penyiapan utama berasal dari build lokal yang disetujui, disalin melalui TRANSFER_T5.html (108.145 unit UTF-16) ke Kode.gs yang sudah dikosongkan. Sesudah Save dan reload, awal source noble 2.4.0 dan daftar fungsi penyiapan teramati. Ini verifikasi UI terbatas, bukan checksum readback seluruh source Google.
- File HTML baru sudah terbentuk dengan nama sementara `Tanpa judul.html` dan template bawaan. Isinya belum diganti. Kontrol menu file melaporkan elementHasNoFrame/noWindowsAvailable; bantuan pemilik diminta untuk mengganti nama menjadi OwnerSetup.html dan membukanya.
- Belum menekan Jalankan pada fungsi bootstrap. Belum memasang konfigurasi privat, mengaktifkan layanan baru, membuat deployment, atau menerima ketentuan layanan baru untuk project T5.
- Peninjauan otomatis sempat timeout, bukan penolakan keamanan. Tidak ada bypass izin atau pemakaian akun IPB.

- Pemilik membantu menamai file HTML menjadi `OwnerSetup.html` dan membukanya. Penempelan isi melalui kontrol editor belum terverifikasi bersih: AX menunjukkan karakter `>` tambahan pada akhir. Form tidak dianggap siap dan belum dijalankan/deploy. Sumber lokal `src/bootstrap/OwnerSetup.html` tetap benar dan menjadi acuan penggantian utuh.

## Kelanjutan 30 Oktober 2026

- Pengaturan runtime V8 dan timezone Jakarta teramati; checkbox penampilan manifest diaktifkan. appsscript.json kini tersedia di daftar editor. Isi manifest belum diganti/terverifikasi.
- UI tetap tidak konsisten: pemilihan file lewat AX sering tidak berpindah, menu tidak mempunyai frame, coordinate click noWindowsAvailable, dan penempelan HTML belum bersih. Tidak ada deployment atau bootstrap Admin dijalankan.
- Jalur pemasangan clasp resmi Google disetujui pemilik melalui jawaban “Setujui clasp lokal”. Paket terpin 3.4.1 sudah dipasang lokal; sasaran tetap project T5 yang sama. Persetujuan resource T5 tetap berlaku dan tidak diminta ulang.


## Autentikasi dan cadangan clasp — 30 Oktober 2026

- Pemilik meminta memakai Chrome yang sudah terhubung. Halaman OAuth dipindahkan ke Chrome, akun fikrinurhaekal@gmail.com dipilih, dan pemilik menyelesaikan persetujuan Google sendiri. CLI mengonfirmasi akun tersebut berhasil login meskipun tab callback localhost kemudian menampilkan pesan jaringan. Pesan browser itu tidak dipakai sebagai bukti kegagalan OAuth.
- Profil baru `apn-t5-owner` memakai berkas auth tersendiri di direktori privat, mode 0600. Token tidak dibaca/dicetak ke bukti; log OAuth sementara dihapus setelah keberhasilan terverifikasi. Scope alat terbatas `script.projects` dan `userinfo.email`.
- Salinan awal ketiga berkas kode Google tersimpan di `backup-online-20261030-before-clasp/`; hash tercatat pada `CLASP_BACKUP.json`. Kode `Kode.gs` cocok dengan build lokal, sedangkan HTML hanya 99 byte dan manifest masih bawaan. Cadangan ini tidak mengambil Script Properties.
- Percobaan push pertama ditolak Google karena Apps Script API akun belum aktif, sehingga tidak mengubah source. Pemilik kemudian mengaktifkannya sendiri; status UI “Aktif” teramati. Pemasangan dilanjutkan ke sasaran T5 yang sama.


## Source Google terverifikasi

- Clasp melaporkan tiga berkas berhasil dikirim. Pull berikutnya menghasilkan `Code.gs`, `OwnerSetup.html` dan `appsscript.json`; pembandingan otomatis `tools/clasp/verify-transfer.cjs` lulus.
- Code.gs: SHA-256 `decccc19c4cff535f75ec8348d13e1cc883e90a5fa71f271a9add5f48043899a`; OwnerSetup.html: `ea2d7850c67848b6bc419d06e67d1b4a8102bea25f23a72e1c1fe02483348e5b`. Manifest dibandingkan secara semantik JSON dan sesuai runtime V8/Jakarta, exceptionLogging NONE, layanan Sheets v4 serta scope aplikasi Sheets/email.
- Bukti: `CLASP_READBACK.json`; salinan source Google: `readback-bootstrap/`. Keberhasilan ini membuktikan transfer source, belum eksekusi bootstrap atau penerimaan fitur aplikasi.
- Pada titik ini konfigurasi privat masih perlu dipasang pemilik; deployment dan Admin aplikasi belum dibuat.


## Penggantian konfigurasi sebelum inisialisasi — 30 Oktober 2026

- Pemilik melaporkan pemasangan konfigurasi. Konteks IDE berikutnya ikut menyertakan isi berkas konfigurasi awal. Nilai rahasia tidak disalin ke source, dokumentasi atau bukti pengujian.
- Pemeriksaan UI database masih menampilkan Sheet1 tanpa sheet hasil bootstrap. Di halaman Properti Skrip, nama APN_PRIVATE_CONFIG terlihat, sedangkan BOOTSTRAP_ALLOWED/RNG_STATE/WRITE_FENCE_JSON tidak terlihat. Tidak ada bukti Admin atau sesi telah diterbitkan.
- Konfigurasi pengganti untuk script/DB/owner/TEST_DUMMY yang sama dibuat lewat alat CSPRNG lokal berwenang; berkas baru mode 0600, isinya tidak dibaca/dicetak agen. Berkas pengganti: `/Users/haekal/.apn-private/tahap-5-1793323794683.json`. Berkas konfigurasi awal tidak dipakai melanjutkan bootstrap.
- Pemilik diminta memasang sendiri JSON pengganti dan BOOTSTRAP_ALLOWED=OWNER_ONLY, memakai TextEdit agar isi privat tidak ikut konteks IDE. Menunggu konfirmasi pemasangan dan kembali ke Editor. Deployment/bootstrap belum dilanjutkan dengan kunci awal.
- Ini perbaikan pada penyiapan sebelum inisialisasi, bukan fitur reset Admin, pemulihan RNG, force unlock, atau penggantian state aplikasi berjalan. Kode/PRD/target Google tidak berubah.


## Pemeriksaan setelah pemasangan properti

- Setelah petunjuk penggantian, pemilik meminta lanjut. Nama APN_PRIVATE_CONFIG dan BOOTSTRAP_ALLOWED kini terlihat pada halaman Properti Skrip; nilai kunci tidak dicetak ke bukti dan file konfigurasi pengganti tidak dibaca agen. Penggantian nilai mengikuti tindakan pemilik; kecocokan isi rahasia tidak diklaim telah dibandingkan agen.
- Agen kembali ke rute Editor. UI/AX Chrome sempat berbeda dengan screenshot; menu Terapkan akhirnya terbaca setelah Raise, tetapi memilih Deployment baru kembali menghasilkan elementHasNoFrame. Coordinate click sempat menghasilkan noWindowsAvailable. Tidak ada deployment atau bootstrap dibuat dari percobaan tersebut.
- Clasp tetap memakai scope proyek/email yang telah disetujui. Tidak menambah scope deployment atau meminta OAuth ulang untuk mengatasi kendala UI. Pemilik diminta membuka dialog Deployment baru → Aplikasi web saja, lalu agen memeriksa execute-as pemilik dan akses Hanya saya sendiri sebelum menerapkan.


## Deployment bootstrap — menunggu otorisasi runtime

- Pemilik membuka dialog Deployment baru → Aplikasi web. Agen memverifikasi langsung: Jalankan sebagai Saya (fikrinurhaekal@gmail.com), Yang memiliki akses Hanya saya sendiri.
- Deskripsi diisi `T5 — Penyiapan Admin privat — TEST_DUMMY`, lalu Terapkan ditekan sesuai persetujuan lingkungan T5 yang telah diterima.
- Google meminta Izinkan akses untuk runtime aplikasi. Halaman otorisasi menampilkan “Google hasn’t verified this app” dengan pengembang akun Gmail pemilik. Agen tidak melewati peringatan atau memberikan persetujuan runtime.
- Pemilik diminta meninjau peringatan dan menyelesaikan sendiri izin spreadsheet/email bila memilih melanjutkan. URL/ID deployment final belum teramati; penyiapan Admin belum dijalankan. Status akhir deployment tidak diklaim berhasil pada tahap ini.


## Deployment versi 1 terverifikasi aktif

- Pemilik menyatakan izin runtime Google selesai. Dialog asal tetap menunjukkan Memperbarui penerapan, sehingga agen membuka tab pemeriksaan terpisah dan Kelola deployment secara baca-saja; tidak menekan Deployment baru lagi.
- Daftar Aktif memuat satu deployment `T5 — Penyiapan Admin privat — TEST_DUMMY`, versi 1. Pengaturan tersimpan kembali teramati: execute-as fikrinurhaekal@gmail.com, Hanya saya sendiri.
- ID deployment: `AKfycbwaZe8hFFFazeZcqXdpfxIVyoZUpVjcGp_jNJKhTwUJWAdfGJcpmplwOT0YkK60ACdHBQ`.
- URL penyiapan: https://script.google.com/macros/s/AKfycbwaZe8hFFFazeZcqXdpfxIVyoZUpVjcGp_jNJKhTwUJWAdfGJcpmplwOT0YkK60ACdHBQ/exec
- Baca balik source setelah pengaturan deployment tetap cocok untuk Code.gs/HTML. Manifest Google hanya menambah webapp.executeAs=USER_DEPLOYING dan webapp.access=MYSELF; komponen runtime lain tetap sesuai. Bukti: DEPLOYMENT_MANIFEST_CHECK.json. Verifikasi tersebut tidak membaca Script Properties atau token.
- Form penyiapan sedang dibuka; keberhasilan pembuatan satu Admin belum diklaim.


## Bootstrap Admin berhasil dan AppBundle terpasang

- Pemilik mengisi, mengonfirmasi dan mengirim password sendiri pada form privat. Pesan sukses diikuti pemeriksaan server aktual: state READY, adminCount 1, rngStatePresent true, pendingDatabaseCommit false, pendingRngCommit false.
- Tindakan mengarsipkan deployment bootstrap sempat terkendala kontrol UI. Pemilik menyebut menekan Terapkan; status Diarsipkan belum terverifikasi. Akses ulang URL versi 1 menampilkan judul Salah tanpa form, namun body pesan belum terbaca sehingga penyebab spesifik tidak disimpulkan.
- AppBundle dua berkas berhasil dikirim ke source utama T5 melalui clasp. Baca balik aktual cocok; ownerBootstrapSubmit, Bootstrap_ dan OwnerSetup.html tidak ada pada source utama. Bukti: APP_READBACK_CHECK.json. HMAC/RNG state, akun, database dan password tidak diganti.
- Manifest sumber T5 kini menyatakan MYSELF/USER_DEPLOYING secara eksplisit agar push berikutnya mempertahankan batas privat yang disetujui. Tidak menambah scope OAuth.
- Instrumen runtime sementara tersedia terpisah di runtime/ dan build/runtime-probe; bukan UI produk atau fitur PRD baru. Empat uji lokal guard owner/TEST_DUMMY, hasil tersanitasi dan pemisahan bundle lulus. Pengiriman/integrasi runtime berikutnya tidak dianggap bukti uji API sampai benar-benar dijalankan.


## Persiapan uji runtime terbaru

- Instrumen runtime terbaru berhasil dikirim dan dibaca balik dengan checksum sesuai; bukti RUNTIME_READBACK_CHECK.json diperbarui. Empat uji lokal instrumen tetap lulus setelah penambahan pagination/penolakan tulis laporan dan Logout seluruh sesi uji.
- Source HEAD saat ini adalah instrumen owner/TEST_DUMMY, bukan build bootstrap. Build aplikasi akhir tetap tersedia terpisah untuk dipasang kembali setelah uji. Tidak ada password/token yang ditanam dalam source.
- Reload editor belum menampilkan konten halaman melalui kontrol komputer. Percobaan mode jendela biasa tidak menyelesaikan noWindowsAvailable; mode layar penuh dikembalikan. Pemilik diminta membuka Terapkan → Uji deployment → Aplikasi web agar URL /dev dapat diambil tanpa membuat akun/Admin/deployment publik baru.
- Uji login/akses/Master Google belum dijalankan. Status pengarsipan bootstrap masih menunggu verifikasi; pesan pemilik “menekan Terapkan” tidak dianggap bukti Diarsipkan. Bootstrap flag sudah dilepas menurut alur sukses; instrumen akan memverifikasi indikatornya tanpa mengembalikan nilai privat.


## URL uji source terbaru

- Pemilik membuka dialog Uji deployment → Aplikasi web. ID Deployment Utama terbaca: `AKfycbxaTvZSTa5LH5sRaQM0G1mNvwbz2GjU9JMAYvL9JcHp`.
- URL /dev yang diambil langsung dari dialog: https://script.google.com/macros/s/AKfycbxaTvZSTa5LH5sRaQM0G1mNvwbz2GjU9JMAYvL9JcHp/dev
- URL ini dipakai untuk instrumen owner/TEST_DUMMY dengan source terbaru, tidak membuat Admin baru atau mengubah properti autentikasi.


## Pemeriksaan runtime awal di Google

- Halaman instrumen /dev terbuka dan doGet owner/TEST_DUMMY/READY lolos. Tombol Periksa bukti server menghasilkan PASS.
- Berkas hasil tersanitasi diunduh dari browser dan diperiksa secara lokal: state READY, 18 sheet, satu Admin, 10 CRO, 17 Regional DUMMY, 23 Rincian, laporan 29 kolom dan relasi 2 kolom. Kebun/Viewer/aset/laporan/sesi masih nol pada saat pemeriksaan awal.
- Audit awal satu dan receipt satu, EVENT_ID unik, tiap receipt mempunyai audit, key JSON publik aman. bootstrapFlagPresent false, pendingDatabaseCommit false, pendingRngCommit false. initialMaterialPresent masih true; ini material awal yang belum dibersihkan, bukan permintaan mengganti kunci/state.
- Bukti aktual lengkap: BUKTI_SERVER_AWAL.json. Berkas diperiksa tidak membawa password, token, sessionKey/requestKey, entropy atau nonce.
- Pemilik diminta melakukan Login Admin, kemudian membuat/login akses Kebun DUMMY-T5-K1 dan satu Viewer melalui form masing-masing. Pemilik sendiri memasukkan/konfirmasi/mengirim seluruh password. Menunggu hasil akses sebelum menjalankan suite Master.


## Pemeriksaan akses setelah handoff password

- Pemilik menyatakan akses uji siap. Pembacaan UI sebelum suite memperlihatkan Login Admin, sesi normal 30 menit: PASS dan Admin terautentikasi.
- Riwayat instrumen juga memperlihatkan satu LOGIN_FAILED sebelum login Admin berhasil, serta dua PASSWORD_WEAK. Status form Kebun dan Viewer masih Belum diperiksa, sehingga keberhasilannya tidak diasumsikan dari pernyataan umum.
- Suite Master belum ditekan. Pemilik diminta mengulangi hanya penetapan password Kebun dan Viewer secara privat, menunggu status Akses siap/login berhasil di masing-masing form. Tidak ada password yang diminta atau dicatat agen.
- PASSWORD_WEAK merupakan hasil validasi input yang diketahui; bukan bukti gangguan penyimpanan atau alasan menurunkan ketentuan password PRD. Riwayat hasil awal tetap dipertahankan.


## Koreksi transport setelah uji Google

- Suite Master pertama berhenti pada CANCEL_NOT_APPLIED, namun pembacaan owner-only menemukan aset versi4 dengan Hapus null dan receipt ASSET_CANCEL_DELETE COMMITTED versi4. Tidak ada tindakan perbaikan data; pembatalan memang sudah tersimpan.
- Probe RPC Google membuktikan respons objek menghilangkan field null. Setelah facade memakai JSON string dan adapter mem-parse-nya, probe menunjukkan field null ada dan bernilai null; field null pada request objek masuk ke server dengan benar. Bukti tersanitasi: BUKTI_TRANSPORT_GOOGLE.json.
- Build AppBundle, owner-only runtime dan adapter diperbarui; 33 uji lokal lulus. Source runtime terbaru cocok melalui readback. Instrumen lama ditutup sebelum mengganti format agar tidak memproses respons baru dengan client lama.
- Akun Admin, Kebun DUMMY dan Viewer telah dibuat; sesi terdahulu sudah melewati batas idle. Pemilik perlu login ulang secara privat sebelum suite Master diulang. Data uji awal dipertahankan; tidak membuat akun ganda atau mereset password.


## Penutupan uji fondasi — 30 Oktober 2026

Suite login, role dan Master Google lulus dengan fixture DUMMY; bukti tersanitasi, rincian dan batasnya tercatat di HASIL_TEKNIS.md. Tiga sesi tab uji dicabut. Pemilik menjalankan pembersihan material awal; indikator akhir READY, satu Admin, material awal tidak ada dan tidak ada fence tertunda; hasil menunjukkan kunci dan state acak tidak berubah.

AppBundle final dipasang kembali dan cocok melalui APP_FINAL_READBACK.json; manifest MYSELF/USER_DEPLOYING dan instrumen sementara tidak tersisa di source HEAD. Deployment “T5 — Penyiapan Admin privat — TEST_DUMMY” diarsipkan; Google menampilkan “Deployment berhasil diarsipkan”. Spreadsheet/project tidak dihapus. Ini tetap lingkungan TEST_DUMMY, bukan deployment publik atau produksi. Kode Regional resmi dan pengujian aplikasi terintegrasi tetap diperlukan pada tahap selanjutnya.


## Pemasangan perbaikan audit fondasi — persetujuan lanjutan

Pemilik menyetujui pemasangan/uji DUMMY T5 dalam percakapan. Clasp memverifikasi akun pemilik yang sama; backup source aktual identik dengan APP_FINAL_READBACK historis. Build perbaikan dua berkas berhasil dipush dan dipull terpisah: source SHA-256 73da4421a8a37abf6dc4f17aaf3442ed585fd97ed85d3a4b840e0565c425c205, manifest tetap MYSELF/USER_DEPLOYING. Bukti: [READBACK_CHECK](../perbaikan-audit-fondasi/google/READBACK_CHECK.json), [batas dan langkah lanjut](../perbaikan-audit-fondasi/README.md). Tidak membuat deployment baru, mengubah konfigurasi privat atau memasang instrumen sementara.

Uji runtime perbaikan belum dijalankan karena layanan kontrol komputer gagal terhubung (Sky Computer Use native pipe startup failed). Tidak ada sesi uji aplikasi baru diterbitkan melalui agen. Pemasangan source tidak dianggap kelulusan runtime atau pembaruan deployment versi tetap; gerbang Tahap 5 tetap terbuka sampai pengujian tersebut selesai.


## Runtime audit lanjutan — 7 November 2026

Login tiga peran dan reset Kebun dummy oleh pemilik selesai melalui form privat. Uji Google lulus sebagian dan berhenti INTERNAL_ERROR setelah pembatalan jadwal/retry. [Hasil, batas serta penutupan](../perbaikan-audit-fondasi/google/runtime-20261107/HASIL.md). Sesi yang dipegang tab dicabut; AppBundle perbaikan dua berkas dikembalikan dan cocok melalui baca balik, manifest MYSELF/USER_DEPLOYING, tanpa instrumen/bootstrap. Tidak ada resource/deployment/scope baru. Gerbang T5 tetap terbuka dan Tahap 6 belum dimulai.


## Kelanjutan isolasi T5 — 7 November 2026

Retry jadwal asli setelah pembatalan, versi usang/replay dan F-03 lulus pada Google; sesi uji dicabut dan pending=false. AppBundle akhir cocok baca balik tanpa instrumen/bootstrap, manifest privat. Suite lokal 60/60 lulus. INTERNAL_ERROR historis tidak terulang; RPC/akar penyebab belum terbukti, backend tidak diubah berdasarkan dugaan. [Bukti aktual dan batas penerimaan](../isolasi-internal-error-t5/README.md). Kriteria akar penyebab masih terbuka; Tahap 6 belum dimulai.


Penelusuran UI Eksekusi Google berikutnya pada 7 November mengisolasi panggilan historis terakhir ke **apiCompleteLogout pertama, 18.05.36 WIB**. Tidak ada log detail untuk execution tersebut; penyebab internal belum terbukti. Pemeriksaan source terbaru tetap cocok AppBundle akhir, tanpa perubahan eksternal atau sesi aplikasi baru. Bukti urutan ada dalam laporan isolasi T5.


## Uji Logout dengan tahap proses — 7 November 2026

[Hasil dan risiko R-LOGOUT-01](../logout-diagnostic-t5/README.md): seluruh variasi Google paket lanjutan lulus; suite lokal 69/69 lulus. Empat sesi uji dicabut dan pending=false; AppBundle dikembalikan/cocok baca balik, tanpa diagnostik/bootstrap, manifest privat. Error historis tidak terulang dan penyebabnya belum terbukti. Simulasi lokal menunjukkan kemungkinan exception setelah commit; tidak dianggap penyebab Google dan backend tidak diubah berdasarkan dugaan. Risiko diserahkan kepada pemilik untuk keputusan penutupan Tahap 5. Tahap 6 menunggu keputusan/instruksi berikutnya.
