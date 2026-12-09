# DT-6 — Keluaran, Log dan Pengaturan

10 November 2026. Pelaksanaan PRD 7.6.E/7.6.7, 8.10, 9, 11, 12 dan 13.3. Pengembangan Tahap 8 mengikuti instruksi pemilik; bukti Google Tahap 6/7 tetap tertunda. [Hasil dan batas](../uji-coba/tahap-8/README.md).

## Paket hasil dan artifact

Monitoring kini menyimpan salinan **seluruh proyeksi hasil filter**, referensi label/palet, filter, waktu sumber, dan descriptor terikat akses/sesi/role saat apiLoadView berhasil. CachePacket memecah JSON ASCII yang meloloskan Unicode sebagai escape menjadi chunk 48.000 karakter, checksum per bagian dan seluruh paket; manifest diterbitkan terakhir. Chunk hilang/rusak membatalkan paket. Snapshot maksimum 2 MiB adalah batas teknis percobaan; snapshot yang tidak tersedia membuat keluaran RESULT_UNAVAILABLE, bukan membaca sumber terbaru diam-diam. Descriptor pagination lama tetap memverifikasi sumber seperti DT-5.

Salinan terverifikasi memungkinkan keluaran hasil terpilih tetap memakai angka/nama/waktu yang sama sesudah sumber berubah. Seluruh output dibentuk server dari snapshot, bukan angka/HTML/halaman DOM client. Snapshot/manifest bukan tempat penyimpanan bukti commit atau kredensial. TTL maksimum 10 menit, dibatasi sesi dan hari acuan. Cache eviction tetap dapat membuat hasil/artifact hilang lebih awal.

- `apiExport`: payload `{resultId,format}`, format XLSX/PDF; requestId pada envelope. `apiPrint`: payload `{resultId}`, requestId pada envelope. Guard Admin/Viewer pada setiap tindakan; User, Log dan Pengaturan tidak memperoleh keluaran.
- Server membentuk ReportModel bertipe, merender di luar lock, menyimpan bytes sementara, lalu memeriksa sesi lagi di dalam lock dan commit receipt/audit/revisi LOG sebelum mengembalikan keberhasilan. Tidak membuat file atau spreadsheet di Drive.
- Manifest: artifactId/resultId, format, mime, fileName, bytes, sha256, chunkCount, fetchedAt asli, rows dan expiresAt. Tidak memuat token, password, source payload mentah atau URL database. `apiExportChunk` menerima `{artifactId,index}`, memeriksa sesi/role/pemilik/expiry, receipt COMMITTED yang menunjuk artifact tersebut, dan checksum paket sebelum mengembalikan potongan base64.
- Client mengambil seluruh chunk, memverifikasi index/artifactId, ukuran dan SHA-256 bytes sebelum Blob unduhan/halaman Print. Bagian rusak tidak menghasilkan unduhan. Print menggunakan dokumen terpisah tanpa kontrol aplikasi, bukan mencetak halaman dashboard interaktif.
- Identitas aksi mengikat requestId, akses, resultId dan format. Replay mengembalikan artifact yang sama dan tidak menambah audit; artifact hilang tidak diregenerasi diam-diam dari receipt. Audit commit ambigu tetap UNKNOWN/VERIFY_ONLY dan fence tidak dihapus paksa. UI menyimpan penanda upaya di memori dan memakai Periksa Keluaran dengan ID yang sama, termasuk sesudah pindah halaman.
- Audit menyatakan FILE_DISIAPKAN atau HALAMAN_CETAK_DISIAPKAN, bukan file tersimpan di perangkat/kertas tercetak. Kegagalan render yang pasti dan penolakan ukuran memperoleh satu receipt gagal/ditolak dan audit aman. Exception provider mentah tidak dibocorkan. Pembacaan chunk dan Log tidak membuat audit sukses tambahan.

## Renderer per halaman

| Halaman | Isi keluaran |
|---|---|
| Executive | Tabel total Liter, lima Jenis aset dan empat Kondisi; PDF/Print juga dua grafik horizontal |
| Dashboard Alat | Aset per Rincian, matriks enam informasi tanpa Lihat Data, subtotal Jenis; PDF/Print juga batang bertumpuk |
| Data Alat | Tepat 10 informasi, semua hasil filter, tanpa tombol/Detail 29 field |
| Rekap Alat | Tepat 23 kolom, satu laporan per baris XLSX; PDF/Print tiga blok beridentitas berulang dan bagian lanjutan teks panjang |
| Dashboard BBM | Total/kontribusi dan tabel komposisi/tren yang tampil; PDF/Print menyertakan grafik yang sama |
| Rekap BBM | Tepat enam kolom kelompok, termasuk nol; seluruh kelompok sebelum pagination |

XLSX merupakan ZIP OOXML asli dengan worksheet, styles, relasi dan content types. Tanggal numerik berformat dd/mm/yyyy, Tahun integer, Meter/Faktor/Liter numerik dua desimal; unit Meter pada Data Alat menggunakan custom number format. Type/nomor/uraian tetap inline string literal, termasuk awalan nol atau '='. Tidak menghasilkan formula. Metadata/filter dibungkus, kolom uraian diperlebar, header berwarna resmi dan freeze/filter tersedia. NULL tetap kosong dan nol tetap angka.

PDF Google menggunakan HtmlService.getAs(application/pdf); Print memakai HTML statis yang sama. CSS A3 landscape, Poppins 10 pt, header identitas/kolom, pengulangan No/tanggal/Kebun/Type pada blok Rekap. Teks panjang dibagi berdasarkan code point menjadi potongan yang seluruhnya ditampilkan; tidak memotong isi akhir. XML/control yang tidak dapat direpresentasikan ditolak, bukan dihapus diam-diam. Semua file mencantumkan konteks filter, sumber status, estimasi Liter, waktu sumber dalam WIB, serta tanggal aset khusus keluaran yang memuat aset. TEST_DUMMY diberi label Data Dummy dan menggunakan logo resmi.

Batas teknis prototipe tetap XLSX 1.000 baris, PDF/Print 200 baris, artifact 1 MiB, anggaran render 240 detik. Batas ini adalah penolakan utuh, bukan truncation atau maksimum bisnis baru. Paket ini membuktikan variasi 56 hasil/halaman terlihat 10, bukan kapasitas maksimum tersebut atau 100.000 baris.

## Log Aktivitas

Endpoint `apiLogLoad` menerima `{filters:{from,to,role,activity,kebun},pageSize}`; `apiLogPage` menerima `{resultId,page}`; `apiLogDetail` menerima `{eventId}`. Seluruhnya Admin-only. Default hari ini Asia/Jakarta, rentang kejadian dan tiga pilihan lain Semua; urut EVENT_AT menurun lalu EVENT_ID naik. Filter target Kebun memakai TARGET_KEBUN, bukan Role aktor. Login gagal ditampilkan Belum terverifikasi dengan Role aktor null.

Snapshot hasil filter/pagination terikat sesi, masa berlaku dan checksum; halaman lama tidak dicampur dengan kejadian baru. Daftar tujuh informasi dan Detail aman, tanpa ekspor, perubahan, penghapusan/arsip atau jalur pemulihan. Guard detail menolak key rahasia bila data log tidak sesuai kontrak. Ringkasan audit laporan baru menambahkan before/after terbatas (identitas, tanggal, Type/Rincian, status, Liter), versi dan daftar field berubah; tidak menyimpan seluruh laporan/uraian untuk restore. Log historis tidak ditulis ulang.

## Pengaturan

UI Admin memakai apiAccessSettings/apiAccessMutate fondasi: Password Lama/Baru/Konfirmasi untuk Admin; pembuatan satu Viewer bila belum ada, lalu Reset Viewer dengan versi terbaru. Konfirmasi tidak menampilkan password, Batal tidak menulis, isian sensitif dibersihkan dan tidak menjadi cache/localStorage. Tidak menambah reset Admin, role baru, Hapus/Nonaktif global atau reset Kebun di Pengaturan.

Reset Viewer mencabut seluruh sesi Viewer lama; Admin/User tetap. Ganti password Admin mencabut sesi Admin lama dan mengarahkan login normal. Respons Admin yang belum pasti membersihkan autentikasi lokal dan meminta pemeriksaan lewat login normal dengan kredensial yang diketahui; tidak mengulang perubahan atau membuka bypass token. INTERNAL_ERROR apiAccessMutate yang mungkin pascacommit diperlakukan UNKNOWN. Untuk hasil Viewer belum pasti, UI memeriksa requestId yang sama melalui apiMutationStatus.

## Provider dan batas pembuktian

Builder terbaru `node tools/build-stage8.cjs`; aplikasi tetap HtmlService/Sheets, manifest/scope privat tidak diperluas. XLSX Google dibentuk Utilities.zip, PDF Google memakai HtmlService; provider lokal memakai ZIP Python, dan sampel PDF memakai Chromium lokal. PDF stub pada unit test tidak dihitung sebagai bukti render PDF; tujuh PDF nyata lokal diperiksa terpisah.

Acuan resmi diperiksa 10 November 2026: [kuota Apps Script](https://developers.google.com/apps-script/guides/services/quotas), [batas Sheets API](https://developers.google.com/workspace/sheets/api/limits), dan [HtmlOutput.getAs](https://developers.google.com/apps-script/reference/html/html-output#getAs(String)). Ketersediaan API tidak membuktikan layout/kuota pada project Google. Konversi Google, pembukaan XLSX baru pada Excel native/Sheets, dialog Print fisik, volume dan masa cache nyata masih memerlukan pengujian yang tercatat terpisah.

## Koreksi renderer PDF/Print — 12 November 2026

GOOGLE-PDF-01 ditangani dengan SVG rect sebagai batang, bukan CSS background. Lebar/offset tetap dihitung terhadap maksimum grafik, kategori nol tetap tampil tanpa batang positif, warna kategori/Kondisi mengikuti data semula. Kelas grafik garis dipisahkan; print-color-adjust exact membantu mempertahankan latar tabel. Tidak ada perubahan model data, agregasi atau RBAC. Uji lokal mematikan printBackground dan mengatur economy untuk membuktikan batang tidak bergantung pada latar. Bukti dan kandidat Google ada di [paket perbaikan](../uji-coba/perbaikan-keluaran-google/README.md); hasil Google masih menunggu pemasangan/uji ulang.
