# DT-4 — Integrasi User Kebun, 10 November 2026

Pelaksanaan PRD v2.8 Bagian 6, 7.3–7.5, 7.9–7.10, 10.2, 11 dan 13.3. Tahap 6 dimulai atas instruksi pemilik setelah konfirmasi penutupan Tahap 5. Status pengujian aktual dan batas provider ada pada [paket Tahap 6](../uji-coba/tahap-6/README.md). Tidak mengubah PRD atau skema.

## Kontrak dan penyimpanan

- `apiReportForEdit` / `apiReportForDelete` menerima payload `{recordId}` dan mengembalikan `{recordId,version,payload,kebunName,kind,liter,inputAt}` terbaru. Guard User dan Kebun sesi berlaku sebelum proyeksi. Sasaran Kebun lain mendapat NOT_FOUND; Admin/Viewer ditolak.
- `apiMutateReport` menerima envelope versi 1 DT-1: REPORT_CREATE/REPORT_UPDATE/REPORT_DELETE, requestId, targetId, expectedVersion, payload. CREATE memakai target/version null; DELETE payload kosong. Payload laporan mengikuti DT-1 4.1. Selesai memerlukan confirmation.kind SELESAI; DELETE HAPUS. Digest SHA-256 serialisasi kanonik `[1,accessId,action,targetId,expectedVersion,payload]`, diverifikasi server. Login menambahkan accessId aman pada DTO sesi agar adapter dapat menghitung digest; ini tidak memberikan otorisasi baru.
- Kebun, hierarki wilayah, Jenis, label Type, aktor, tanggal serial Sheets, timestamp dan Liter ditentukan server. Label Type terbaru/rentang aset diperiksa pada setiap CREATE/UPDATE. UPDATE mempertahankan ID, nama Kebun historis, aktor dan timestamp input; tidak mengganti label historis melalui pembacaan master.
- Sel bertipe literal; laporan 29 kolom, relasi dua kolom, META, receipt, audit dan revisi LAPORAN/LOG direncanakan bersama dalam satu batch. DELETE memakai deleteDimension untuk masing-masing baris laporan/relasi/META, menyisakan master/receipt/audit. Tidak ada data laporan lengkap pada audit/receipt.
- Reuse requestId diperiksa sebelum versi aktif. Replay sukses lama setelah DELETE mengakui receipt tanpa restore. Penolakan terarah memakai receipt REJECTED_NO_COMMIT dan satu audit Ditolak; facade tetap mengembalikan galat. Receipt legacy fondasi REJECTED tetap dikenali.
- ScriptLock/fence/witness yang sama dengan fondasi mengikat pemeriksaan sesi dan commit. INTERNAL_ERROR pada route mutasi laporan diklasifikasikan UNKNOWN/VERIFY_ONLY karena exception dapat terjadi setelah batch commit. `apiMutationStatus` memeriksa receipt milik akses yang sah; receipt belum ada bukan bukti gagal.

## Hasil dan pagination

`apiLoadView`: payload `{view,filters,pageSize}`, dengan view USER_MONITORING atau USER_REKAP. Monitoring memakai status/date/month YYYY-MM; Rekap memakai date/month MM atau kosong/year. pageSize 1–100, adapter memakai 25. Scope palsu dan view role lain ditolak.

`apiPage`: payload `{resultId,page}`. Descriptor cache kecil di CacheService terikat sesi, akses, Kebun, filter, pageSize, revisi dan digest seluruh proyeksi. Daftar dihitung ulang di bawah lock yang sama; pergantian revisi/digest menimbulkan RESULT_STALE. Cache hilang = RESULT_UNAVAILABLE, bukan hasil nol. TTL maksimum 10 menit, dibatasi umur sesi dan tanggal acuan; akses diverifikasi setiap halaman. Ini belum membuktikan kapasitas 100.000 laporan atau durasi lock pada Google.

Respons memuat resultId, contextHash, fetchedAt, expiresAt (ms epoch), asOfDate, filters, columns, rows, summary kartu, totalCount dan page/pageSize. Monitoring lima kolom, Rekap 12. Dua kartu menghitung laporan aktif menurut TIMESTAMP INPUT server untuk hari/bulan saat ini, independen dari filter operasional; Edit tidak menaikkan kartu dan Hapus menurunkannya. Urutan sesuai DT-1 9.1, dengan Record ID sebagai pembeda akhir.

## UI dan build

UI produksi memakai `google.script.run`, parser JSON bersama, Domain/komponen/gaya/logo resmi. Prototipe `ui/` tetap terpisah. Build `node tools/build-stage6.cjs` menghasilkan aplikasi di `uji-coba/tahap-6/build/app`, tanpa bootstrap, dummy adapter atau panel fault. Main.doGet menyajikan UserApp HtmlService. Jangan memakai builder historis Tahap 5 untuk paket Tahap 6.

Sesi biasa disimpan di sessionStorage, Remember di localStorage; password tidak disimpan. Filter disimpan terikat sesi, tanpa form. Aktivitas pointer/keyboard manusia memicu heartbeat paling sering sekali per menit; pembacaan tidak memperpanjang sesi. Pemeriksaan sesi periodik dan setiap RPC menutup tampilan setelah kedaluwarsa/penolakan. Generation halaman/sesi menolak respons lama. Logout menutup data lokal, menyimpan hanya capability pencabutan untuk verifikasi, serta tidak menyatakan sukses server bila belum terkonfirmasi. Sinkronisasi tab hanya menutup sesi dengan ID yang sama; penyimpanan sesi berbeda dipertahankan. Kedaluwarsa capability menggunakan selisih waktu server, bukan asumsi jam perangkat benar.

Simpan yang hasilnya belum pasti tetap dibekukan, termasuk jika apiMutationStatus juga terputus; tombol Periksa Status Kiriman memakai requestId yang sama. Tidak ada pengiriman CREATE pengganti otomatis. Konfirmasi Hapus memuat ulang sasaran/version terbaru; konflik memerlukan peninjauan ulang.

## Batas penyerahan

Build lokal dan browser dengan provider tiruan tersedia; tidak ada pemasangan/uji Google pada run ini karena browser access host tidak tersedia. Target/izin tindakan eksternal Tahap 6 harus ditegaskan sebelum pemasangan; persetujuan T5 tidak diartikan sebagai izin resource/deployment baru. Uji Google memakai login privat pemilik, dua Kebun berbeda, Admin/Viewer, backup/baca balik, pencabutan sesi dan pemeriksaan pending commit. Tahap 6 belum ditutup dan Tahap 7 belum dimulai.
