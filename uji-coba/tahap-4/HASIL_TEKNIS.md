# Hasil Tahap 4 — 28 Oktober 2026

**Tahap 4 selesai pada lingkup lingkungan percobaan dan pembuktian teknis awal.** Delapan kelompok T4-01–08 mempunyai bukti aktual/penilaian sumber dengan batas yang dicatat. Setup 18 sheet, transaksi, dua halaman cache, HtmlService privat dan contoh Excel/PDF/Print berhasil. PDF awal 20 halaman diperbaiki menjadi 9 halaman dan diperiksa seluruhnya; XLSX dibuka pada Excel dan Google Sheets. Kandidat noble-hashes 2.4.0 menyelesaikan PBKDF2 600.000 iterasi dalam 3.770 ms; vector serta persistensi state random publik cocok. Sumber/parameter/guard berikutnya tercatat pada [review kriptografi](REVIEW_KRIPTO.md) dan [DT-2](../../docs/ADENDUM_TEKNIS_TAHAP_4.md).

Kelulusan ini terbatas pada harness DUMMY, bukan kelulusan autentikasi, integrasi UI, kapasitas atau kesiapan aplikasi. Implementasi kunci/seed privat, generator salt dengan guard lengkap, akun, sesi/RBAC dan pengujian aplikasi tetap Tahap 5 dan seterusnya. Tahap 5 belum dimulai.

Acuan: PRD 13.3, Desain Teknis §7.3, [rencana uji](RENCANA_PELAKSANAAN.md), dan [identitas lingkungan](ENVIRONMENT.md). Semua waktu di bawah adalah WIB dari panel Log eksekusi Apps Script. Bukti berupa transkripsi hasil yang benar-benar terlihat, bukan keluaran yang diharapkan.

## 1. Hasil aktual Google

| Waktu 28 Oktober | Pemeriksaan | Hasil aktual | Batas bukti |
|---|---|---|---|
| 07:54:26–27 | runLabPreflight | Lulus: akun/script/spreadsheet cocok; 3 kasus hitung dan 6 penolakan format; durasi 901 ms. | Hitung di memori Apps Script, belum tipe sel hasil simpan. |
| 08:02:42–43 | runLabSetup | Gagal: COMMIT_UNKNOWN, labDispatch_ baris 157, pemanggil runLabSetup baris 193 pada kode yang saat itu diunggah. | Catch menyembunyikan galat provider asli; tidak boleh disebut timeout atau penolakan locale yang sudah pasti. |
| 08:03:55–56 | runLabPreflight | Lulus kembali; 147 ms; hanya Sheet1 terlihat. | Tidak adanya hasil bukan bukti definitif batch gagal. |
| 08:08:36–37 | runLabDiagnostics | Fence masih DISPATCH_POSSIBLE; Sheet1 id 0, lastRow 0. Sheets API get berhasil. | Baca-saja; fence tidak dibuka. |
| 08:10:06–07 | runLabDiagnostics ulang | Hasil sama; metadata API terbaca. | Bukan runLabValidationDiagnostic. |
| 08:52:06–07 | runLabValidationDiagnostic dijalankan pemilik | id_ID ditolak pada request[0]: Unsupported locale: id_ID. in_ID melewati validasi locale, lalu probe invalid ditolak pada request[1]: No grid with id: -999. Eksekusi selesai. | Terlihat pada screenshot pemilik dan dibaca ulang di panel log browser. Fence tidak diubah; setup belum diulang. |
| 13:08:42–45 | runLabResolveKnownSetupRejection | RESOLVED_NOT_COMMITTED; evidencePersisted=true. | Resolusi teknis insiden yang ditinjau, bukan pembukaan fence umum. |
| 13:09:24–31 | runLabSetup | PASS: 18 sheet; 29 kolom laporan; 2 kolom relasi; applicationReady=false. | Schema LAB, akun aplikasi tetap kosong. |
| 13:09:57–13:10:07 | runLabTransactions pertama | Dua kelompok PASS, kemudian Read requests per minute per user terlampaui sebelum update. | Bukan kegagalan atomisitas. Record CREATE dummy yang sudah berhasil tetap dipertahankan, tidak dibersihkan. |
| 13:11:59–13:12:12 | runLabTransactions setelah batchGet | Enam kelompok PASS, durationMs=12340. | Sequential harness dan fault injection; bukan beban paralel, RBAC atau timeout jaringan nyata. |
| 13:12:54–55 | runLabResultCache | PASS: paket kecil terbaca; revisi berbeda ditolak; paket dihapus menghasilkan RESULT_UNAVAILABLE. | Perubahan versi disimulasikan; belum pagination/ekspor UI. |
| 13:42:13–13:45:15 | runLabKdfProbe | Vector 1/2/4096 PASS (1/1/1586 ms). Adapter Utilities berhenti pada 416.768 iterasi, 180.007 ms. Web Crypto tidak tersedia. | Kandidat adapter ini tidak layak untuk jalur login. Tidak menurunkan work factor. |
| 13:51:37–48 | runLabKdfReference | Vector 1/2/4096/600000 PASS; 600.000 iterasi 10.381 ms. | Rujukan benchmark CryptoJS 4.2.0 terpin, bukan keputusan dependency produksi atau bukti throughput login. |

Locale aktual dari SpreadsheetApp maupun Sheets API: **in_ID**. Timezone spreadsheet dan script: **Asia/Jakarta**. Penolakan deterministik **id_ID** kini terbukti. Sumber batch setup awal memiliki request[0] yang sama dengan locale tidak didukung tersebut. Berdasarkan sumber yang ditinjau, bukti provider dan atomisitas batch, insiden setup awal dapat diselesaikan sebagai NOT_COMMITTED. Ketiadaan sheet saja tidak digunakan sebagai dasar keputusan.

Preflight menguji 5,00 × 2,00 = 10; 0,00 × 2,00 = 0; 1,01 × 0,50 = 0,51. Format kosong, 5.00, -1, 1e3, NaN dan 1,234 ditolak.

## 2. Keadaan lingkungan dan kode

- Sheets API v4 telah ditambahkan setelah persetujuan khusus pemilik. Resource baru memakai akun Gmail yang disetujui.
- Schema 18 sheet telah diverifikasi oleh setup dan suite transaksi. Pemulihan fence awal menyimpan bukti privat RECOVERY_SETUP_20261028. Fence injected response loss terselesaikan melalui saksi commit dan replay receipt.
- Enam kelompok yang lulus: NUMERIC_AND_LITERAL_CELLS, RETRY_BOUND_TO_CONTENT, VERSION_AND_ZERO, INVALID_BATCH_ATOMIC, INJECTED_RESPONSE_LOSS_RECOVERED, NO_RESURRECTION. Suite juga membuat satu record KEEP baru; artefak percobaan sebelumnya tetap ditandai DUMMY.
- Deployment LAB privat versi 1 dibuat pukul 14.17 dengan execute-as pemilik Gmail dan akses Hanya saya sendiri. Akun aplikasi dan integrasi UI Tahap 3 belum dibuat. Tidak ada laporan operasional nyata.
- Bundle empat modul dengan perbaikan locale, penolakan probe, diagnostik/resolusi dan batchGet sudah diunggah serta diuji. Duplikasi saat penempelan dibersihkan. Suntingan percobaan yang gagal di editor dibuang melalui reload sebelum uji, tanpa mengubah database.
- KdfProbe.gs dan pembanding ReferenceBenchmark.gs sudah dijalankan pada Google. Artifacts.gs/LabWeb.gs serta pemeriksaan active owner sudah disinkronkan. Versi 1 /exec semula memakai renderer awal. Versi 2 berhasil diterapkan pukul 22.43, tetap akses khusus pemilik, dan smoke test /exec 22:44:43 menghasilkan keluaran renderer perbaikan. Jangan menganggap /exec otomatis mengikuti perubahan editor tanpa pembaruan versi. build-bundle.cjs menyusun sumber; opsi --artifacts menambahkan renderer/RPC privat, --reference menambahkan pembanding. Jangan memasang bundle bersama modul asal dalam project yang sama karena akan menduplikasi deklarasi.

## 3. Perbaikan lokal dan pemeriksaannya

Schema.gs kini mencatat nama dan pesan galat provider terbatas pada fixture LAB sebelum memberi COMMIT_UNKNOWN, tanpa mencatat payload/kredensial. Ini mencegah kehilangan alasan penolakan untuk percobaan berikutnya; tidak memulihkan galat asli yang sudah hilang.

Perbaikan setelah bukti 08:52: setup memakai **in_ID**. Pengenal penolakan probe menerima pesan aktual **No grid with id: -999**, terbatas subrequest updateCells dan ID probe tersebut. Galat untuk ID lain tetap mempertahankan fence. Semua pengenal penolakan tetap khusus harness, bukan classifier produksi untuk sembarang payload.

Perbaikan kuota: verifikasi 18 header sekarang memakai satu batchGet; labCounts_ membaca lima tabel sekaligus; labMutate_ membaca receipt/laporan/relasi/versi/sumber dalam satu batchGet. Tidak meng-cache keadaan transaksi. Witness tetap dibaca ulang. [Kuota resmi Sheets](https://developers.google.com/workspace/sheets/api/limits) menetapkan 60 baca/menit/pengguna/project dan menghitung batch sebagai satu permintaan. Batas tersebut benar-benar ditemukan pada harness awal; pengujian setelah optimasi berhasil.

Diagnostics.gs menambahkan **runLabResolveKnownSetupRejection**, alat inspeksi editor khusus insiden 28 Oktober 08:02 WIB. Fungsi memeriksa akun/project/database TEST, identitas waktu/fase fence, keadaan kosong target, dan mengulang probe validasi yang mustahil commit untuk membuktikan locale id_ID ditolak. Setelah itu, bukti beserta fence lama disimpan pada ScriptProperties **RECOVERY_SETUP_20261028** dan dibaca ulang sebelum fence dilepas. Ini resolusi teknis berdasarkan sumber batch invalid yang sudah ditinjau; bukan TTL, tombol role aplikasi atau pemulihan umum untuk timeout. Fence insiden lain ditolak. Eksekusi Google berhasil pada 13:08.

Diagnostics.gs menyediakan baca metadata dan probe validasi dengan subrequest sheetId negatif yang sengaja invalid. Probe bukan retry setup, tidak menghapus fence dan tidak boleh dipakai untuk menyimpulkan hasil batch lama tanpa penilaian bukti. Dasar keselamatan probe: Sheets memvalidasi setiap subrequest; satu subrequest invalid menggagalkan seluruh batch tanpa perubahan, sesuai [dokumentasi batchUpdate Google](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/batchUpdate).

Pemeriksaan lokal dijalankan:

```sh
node uji-coba/tahap-4/harness.test.cjs
```

Hasil **PASS lokal**: sintaks empat modul; hitung desimal; schema 18 sheet/29 kolom laporan/2 kolom relasi; timeout tiruan mempertahankan fence; fence memblokir dispatch berikutnya; saksi berbeda tidak membuka fence; saksi cocok menyelesaikan fence; penolakan probe spesifik dikenali. Layanan tiruan tidak membuktikan perilaku provider Google.

Pengujian ulang setelah perbaikan juga lulus untuk pesan No grid aktual, penolakan ID lain yang tetap fenced, penolakan resolusi insiden yang berbeda, galat ambigu yang tidak melepaskan fence, penyimpanan bukti sebelum resolusi serta pengulangan resolusi yang tidak menulis ulang.

Artifacts.gs/artifacts.test.cjs: PASS struktur XML enam bagian paket XLSX, 23 kolom, tanggal numerik berformat, 00123 dan awalan = tetap inlineStr, nilai nol numerik, teks 2.000/3.000 karakter utuh, tanpa formula. HTML awal menampilkan enam blok; perbaikan memecah menjadi sembilan bagian dengan judul/identitas berulang. PDF aktual serta pembukaan Excel diperiksa di §5.

KdfProbe.gs/kdf.test.cjs: PBKDF2-HMAC-SHA256 dkLen=32 dengan test vector publik ASCII cocok node:crypto pada 1, 2, 4.096 dan 600.000 iterasi. Pemeriksaan lokal memakan sekitar 9 detik, bukan ukuran Apps Script. Adapter Utilities pada Google terbukti melampaui 180 detik; tidak menurunkan work factor. node:crypto randomBytes tersedia lokal; sampel 32 byte dihapus dari memori tanpa ditampilkan/disimpan. Ini calon sumber kunci penyiapan, belum solusi salt runtime aplikasi.

Pembanding JavaScript menggunakan empat modul CryptoJS 4.2.0 dari tag upstream, dengan LICENSE MIT dan manifest SHA-256 di vendor/. Sumber diperiksa untuk jalur HMAC/PBKDF2, pembacaan acak dan ketergantungan; benchmark tidak memanggil random atau kode jaringan. Compiler TypeScript bawaan VS Code hanya menghapus komentar untuk berkas benchmark, tanpa pemasangan alat. Node sandbox tanpa require/network memverifikasi hash teks termasuk Unicode serta PBKDF2; 600.000 iterasi cocok. Hasil Google 10.381 ms menunjukkan komputasi JavaScript menghindari overhead layanan per iterasi. Upstream menyatakan maintenance dihentikan; **belum ditetapkan sebagai dependency keamanan produksi**. Tidak ada kredensial asli atau secret baru dibuat.

Artifacts.gs kini tidak memakai DriveApp. Blob dipecah menjadi base64 chunk 48.000 karakter dalam cache sementara 10 menit; manifest memuat ukuran/checksum. LabWeb.gs menyediakan RPC khusus active/effective owner dan halaman unduh yang memeriksa ukuran/SHA-256 lengkap sebelum menawarkan file. Hilang/expired → gagal dan Muat Ulang. Pemeriksaan lokal lulus untuk batas file/chunk, expiry, bagian hilang dan guard sebelum membaca cache. Tidak menambah izin seluruh Drive. Ini proof transport, belum jalur ekspor Admin/Viewer dengan sesi/audit aplikasi.

## 4. Kendala dan urutan berikutnya

Kontrol komputer sempat mengembalikan noWindowsAvailable dan ScreenCaptureKit error. Pemilik mengonfirmasi Mac tidak terkunci. Keluar dari layar penuh memulihkan pemilih fungsi dan penyalinan bundle melalui tab sumber lokal. Klik koordinat masih tidak andal; navigasi keyboard disertai observasi per langkah dipakai. Akun Gmail selalu diperiksa; jendela Chrome akun IPB tidak dipakai untuk resource LAB.

Pilihan KDF dan sumber entropy sudah ditinjau dan probe state publik sudah lulus (§7). Hasil percobaan memenuhi sasaran Tahap 4 dengan batas berikut:

- Sebelum akun dibuat pada Tahap 5, implementasikan adapter noble-hashes terpin, seed/kunci privat dari CSPRNG melalui penyiapan berwenang, validasi profil seed, state/lock/fence dan seluruh guard akses. Uji terkait harus lulus sebelum akun dinyatakan siap.
- Pengujian dua tab/banyak pengguna, timeout provider nyata, seluruh batas teks, file besar dan retensi kapasitas tetap pada tahap terkait. Race yang diinjeksi tidak diberi label kejadian jaringan nyata.
- Penolakan akun Google nonpemilik yang sudah login belum diuji langsung. Pengujian anonim berhasil; parameter authuser=1 tidak membuktikan perpindahan akun. RBAC/sesi aplikasi tetap harus diuji pada Tahap 5.
- Penyempurnaan pembungkusan judul/pemadatan halaman dan batas teks semua kolom menjadi bagian implementasi ekspor Tahap 8. Contoh T4-07 membuktikan kelengkapan 23 kolom dan teks uji, bukan format final seluruh laporan.

PRD dan 120 status skenario penerimaan aplikasi tidak diubah. Tunggu instruksi pemilik sebelum Tahap 5.

## 5. Pembuktian keluaran dan HtmlService aktual

**Kode renderer yang menghasilkan bukti 22:26:** bundle SHA-256 `7c51c5eaf847da6bfa344eff1aacd1d10e1a620f57f17199f687e56a8d644744`, 66.162 karakter. Seluruh sumber diganti dan disimpan; hasil /dev membuktikan renderer baru berjalan. Tidak mengklaim checksum jarak jauh sudah dibandingkan byte demi byte.

| Pemeriksaan | Hasil aktual | Batas |
|---|---|---|
| Deployment 14.17 | Berhasil, versi 1; execute-as Gmail pemilik dan Hanya saya sendiri terlihat sebelum terapkan. | Halaman instrumen LAB, bukan aplikasi produksi. |
| Paket awal 14:23:14 WIB | XLSX 3.627 byte, PDF 56.329 byte, Print HTML 11.408 byte; ukuran/SHA-256 cocok pada UI sebelum unduhan. | Dua laporan sintetis, model tetap. |
| Excel awal | Microsoft Excel membuka A1:W6 tanpa dialog repair; tanggal 24/25 Oktober, 00123/00045, tahun kosong, header Poppins terlihat. | Belum validasi semua aplikasi/locale. |
| PDF awal | 20 halaman A3 landscape; kolom keterangan sempit menyebabkan halaman berlebihan dan penanda akhir terbungkus. | Tidak diterima sebagai tata letak percobaan final. Data akhir tetap ada, bukan kehilangan isi. |
| Paket perbaikan 22:26:12 WIB | XLSX 3.631 byte, PDF 41.310 byte, HTML 15.011 byte, dari satu waktu hasil; seluruh file berhasil diunduh. | /dev kode terbaru ketika bukti dibuat. /exec kemudian diperbarui ke versi 2 pukul 22.43. |
| PDF perbaikan | 9 halaman, seluruh PNG halaman 1–9 diperiksa; 23 kolom tersebar pada blok, identitas/filter/waktu berulang, nilai 0,00/10,00, nomor 00123/00045 dan dua penanda akhir terlihat. Font resource berisi Poppins-Regular/SemiBold. | Judul kolom operasional masih membungkus panjang; efisiensi halaman dan kasus teks maksimum seluruh kolom perlu diperbaiki/diuji saat implementasi ekspor. |
| Print | HTML aktual dibuka di Chrome; pratinjau cetak menampilkan 9 halaman. Dialog ditutup tanpa pencetakan fisik. | Belum uji printer fisik. |
| Akses anonim | URL /exec di Incognito mengarah ke Sign in Google; halaman LAB/data tidak tampil. | Belum bukti penolakan akun Google lain yang sudah login, atau RBAC aplikasi. |

Bukti tersimpan pada [folder bukti](bukti/2026-10-28/README.md) beserta file asli/perbaikan, render sembilan halaman dan [manifest checksum](bukti/2026-10-28/MANIFEST.json). Tanggal operasional tetap 24/25 Oktober walaupun berkas dibuat 28 Oktober.

Pemeriksaan XML hasil unduhan aktual membuktikan 23 header, tanggal numerik berformat dd/mm/yyyy, Liter numerik 0 dan 10, nomor mesin/rangka inlineStr, teks `=TEKS DUMMY BUKAN FORMULA` literal, keterangan 2.000 karakter dan kegiatan 3.000 karakter utuh, serta tidak ada elemen formula. Ini melengkapi pemeriksaan visual, bukan pengganti pembaca kedua.

Perbaikan renderer: uraian mendapat bobot lebar lebih besar; isi panjang dipecah 1.200 karakter dengan semua bagian ditampilkan; setiap bagian mengulang judul/filter/waktu/identitas; header menggunakan teks hijau yang tetap terbaca saat latar cetak tidak disertakan. Alignment tanggal dan angka Excel dibuat di atas. Tidak menambah/menghapus kolom PRD.

Apple PDFKit menampilkan font Helvetica pada hasil attributedString (substitusi ekstraktor). Pemeriksaan dictionary Font melalui CoreGraphics menemukan Poppins tertanam. Karena itu, nama font dari ekstraktor teks saja tidak dipakai sebagai bukti fallback. Pemeriksaan memakai framework macOS terpasang; tidak memasang paket atau alat baru.

## 6. Hasil lanjutan 22.30–22.44 WIB

- Microsoft Excel kembali membuka berkas perbaikan tanpa repair, dengan used range A1:W6.
- Pembaca kedua: XLSX dummy diunggah ke folder LAB, lalu terbuka di [Google Sheets mode Microsoft Excel](https://docs.google.com/spreadsheets/d/1IGXp8fmCyHCWZQwb861W2GdKhhUFM9yJ/edit). Badge .XLSX terlihat, tanpa konversi menjadi database baru. H5 = 00123, B5 = 24 Oktober 2026, M5 = 0, M6 = 10, T5 menampilkan teks literal berawalan = tanpa #ERROR. Font header Poppins terlihat. Pemeriksaan tidak mengedit sel. Format pada formula bar tanggal mengikuti locale pembaca; makna tanggal dan format sel XLSX diperiksa terpisah.
- Teks PDF perbaikan dibandingkan dengan XML XLSX unduhan aktual setelah normalisasi whitespace: dua potongan keterangan dan tiga potongan kegiatan masing-masing cocok. Kedua marker akhir cocok; [hasil inspeksi](bukti/2026-10-28/PDF_INSPEKSI.json) mencatat halaman/font/panjang teks.
- **22:40:38 runLabRandomProbe PASS:** instantiate K/V dan dua keluaran berurutan cocok NIST HMAC-DRBG SHA-256, durationMs=8. Ini vector publik profil 128 bit, belum entropy/state/reseed/generator aplikasi atau sertifikasi.
- **22:41:07–09 runLabResultCache PASS:** dua halaman, tiga baris unik, jumlah Liter fixture 15. Penolakan: konteks lain, halaman di luar batas, versi berbeda, versi berubah selama baca, hash chunk rusak, chunk hilang, expiry, manifest hilang. CacheService dan pembacaan versi Google nyata; race/expiry/konteks diinjeksi, tanpa mengubah VERSI_SUMBER database. Fixture ini terpisah dari contoh ekspor dua laporan/total Liter 10.
- **22.43 deployment versi 2 berhasil**, ID/URL sama dan izin tetap Hanya saya sendiri. **22:44:43 smoke test /exec** berhasil membuat XLSX 3.632 byte, PDF 41.304 byte dan HTML 15.011 byte. Ini bukti render versi deployment terbaru; berkas bukti yang disimpan tetap paket 22:26.

Bundle terbaru: SHA-256 `8252efcc5efdee79ee0c2903eaaf612e6ed7ac9d510a4eafda64326132ee36b5`, 70.885 karakter. Kode tersimpan dan dua probe di atas dijalankan dari bundle ini. Sintaks/keunikan fungsi top-level diperiksa lokal. PRD tetap SHA-256 `0a28fd5eec26ef6eb9d90ad02670e83450217635e42b242f8f52a294c69d489b`.

Hasil pemeriksaan lokal terkait tambahan lulus: random.test.cjs, result-cache.test.cjs, artifacts.test.cjs dan harness.test.cjs. Tidak mengulang beban transaksi Google yang sudah lulus karena perubahan tambahan tidak mengubah protokol tulis. [DT-2](../../docs/ADENDUM_TEKNIS_TAHAP_4.md) mencatat perubahan parameter dan gerbang yang tersisa.

**Status pada 22.44 WIB (sebelum probe lanjutan):** review KDF/generator masih terbuka. Probe dan review sesudahnya diselesaikan pada §7; gunakan status penutupan §8.

## 7. Penilaian KDF terpelihara dan persistensi random publik

| Waktu | Pemeriksaan | Hasil | Batas |
|---|---|---|---|
| 22:56:08–13 | runLabKdfMaintainedProbe | noble-hashes 2.4.0: enam vector PBKDF2 PASS; waktu 7/3/79/3.770/42/30 ms. Satu vector HMAC PASS. | ASCII, Unicode, password multi-blok HMAC dan salt biner publik; belum login/throughput/RBAC. |
| 22:56:46–47 | runLabRandomStateProbe | PASS / 836 ms: persist/readback; gagal sebelum tulis; respons hilang setelah tulis terkonfirmasi; versi usang; state maju sebelum output; state hilang menolak tanpa fallback. | Satu eksekusi dengan ScriptLock, semua state/seed vector publik. Bukan uji timeout provider nyata, entropy/reseed/konkurensi atau secret aplikasi. |

Dipilih basis adapter KDF **noble-hashes 2.4.0**, SHA-256/600.000 iterasi/dkLen 32 byte. CryptoJS tetap pembanding LAB. Sumber/lisensi/manifest dan perubahan build tercatat pada [REVIEW_KRIPTO.md](REVIEW_KRIPTO.md). Tidak memasang npm/clasp/alat, membuka backend Node atau membuat kunci/password aplikasi. Compiler TypeScript VS Code yang sudah tersedia dipakai untuk closure statis; runtime tidak memerlukan TextEncoder/Web Crypto/require OS. Pengelolaan source tetap terpin.

Bundle editor terakhir: SHA-256 `233b54f8b68f7943d1b235dfd5c8d9bad41316438b82605b0e986923646c1d09`, 115.858 unit UTF-16 pada alat transfer. Dua probe di atas berjalan dari editor dengan bundle ini. Deployment privat versi 2 tetap memakai bundle `8252ef…` yang sudah diuji pada 22:44:43; tambahan terakhir hanya benchmark/probe privat editor, tidak mengubah renderer atau halaman. Tidak melakukan redeploy tanpa perubahan perilaku halaman.

## 8. Penutupan Tahap 4 dan serah terima

| Kelompok | Status pembuktian awal | Bukti utama |
|---|---|---|
| T4-01 | Lulus terbatas | Resource baru Gmail, guard sasaran, izin privat, akses owner berhasil/anonim ke login; batas akun lain dicatat. |
| T4-02 | Lulus pada fixture | Angka koma/pembulatan/nol, tipe sel numerik/tanggal, nol awal dan teks literal. |
| T4-03 | Lulus pada fixture | Batch lengkap dan subrequest invalid tanpa bagian sukses. |
| T4-04 | Lulus pada fixture | Retry terikat isi, versi usang, Hapus dan tidak resurrection. |
| T4-05 | Lulus fault injection | Fence/saksi/receipt sesudah respons hilang yang diinjeksi. Timeout jaringan nyata belum diuji. |
| T4-06 | Lulus pada fixture | CacheService dua halaman; delapan penolakan konteks/versi/chunk/expiry. |
| T4-07 | Lulus contoh terbatas | Dua pembaca XLSX, 23 kolom/teks utuh, sembilan halaman PDF dan Print preview, Poppins tertanam. |
| T4-08 | Lulus pembuktian kandidat | KDF terpelihara terukur, penilaian CSPRNG, vector DRBG dan state publik persisten. Implementasi secret/guard aplikasi tetap tahap berikutnya. |

Perubahan teknik ada pada DT-2. Tidak ada perubahan bisnis/PRD, pemakaian ulang database lama, akun aplikasi, bootstrap Admin atau data nyata. Tahap 5 hanya dilanjutkan setelah instruksi pemilik. Seluruh batas pada §4 dan review tetap berlaku; tidak menyatakan aplikasi aman/siap hanya dari hasil ini.
