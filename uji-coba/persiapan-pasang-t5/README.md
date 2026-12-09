# Persiapan pemasangan kandidat lengkap ke T5

**Tindak lanjut:** pemilik sudah menyetujui, kandidat dengan koreksi sintaks BigInt sudah terpasang dan cocok baca balik. Portal/pilihan Regional Google tampil. [Hasil pemasangan](pemasangan/README.md) menggantikan status menunggu izin di catatan persiapan historis berikut; pengujian runtime terautentikasi tetap belum dijalankan.

**Persiapan selesai; pemasangan menunggu persetujuan pemilik.** Waktu dan hash aktual: [PERBANDINGAN.json](PERBANDINGAN.json). Ini bukan kelulusan runtime Google atau izin operasional.

## Sasaran dan bukti

- Project: APN v2.8 — UJI FONDASI T5, Script ID `1rfa2YHWkuXAzzs-PnrzEpxmBTjpv6zJzEvCfOcVkLI1zuQAhheoFU_Gq`. Browser menampilkan akun pemilik tercatat `fikrinurhaekal@gmail.com` dan nama project yang cocok. CLI show-authorized-user hanya menyebut unknown user; tidak digunakan sebagai bukti identitas pemilik OAuth.
- Profil OAuth T5 existing dipakai untuk pull. Percobaan sandbox gagal DNS; pull berizin jaringan kemudian berhasil. Kredensial tidak dibaca/dicetak atau disalin ke paket. Cadangan dua berkas tersedia di backup-google, tanpa Script Properties/database.
- Source Google SHA-256 `73da4421a8a37abf6dc4f17aaf3442ed585fd97ed85d3a4b840e0565c425c205`, cocok hash pemasangan audit fondasi terdahulu pada ENVIRONMENT.md. doGet masih halaman fondasi T5. Kandidat lokal/UI Master berbeda dan belum terpasang; jangan menganggap build lokal sebagai source Google terkini.
- Database sasaran tercatat tetap DB DUMMY T5 pada ENVIRONMENT.md. Kaitan Script Properties ke spreadsheet, status pending/fence dan sesi belum diperiksa ulang; belum diasumsikan aman/false dari keberhasilan pull.

## Perubahan yang diajukan

Ganti Code.gs dengan backend kandidat lengkap dan tambahkan UserApp.html yang memuat portal tiga peran, laporan, monitoring, ekspor, Log/Pengaturan serta Master Admin. Manifest dipasang sebagai bagian paket; isinya identik semantik dengan Google: V8, Asia/Jakarta, Sheets v4, scope Sheets/userinfo.email, akses MYSELF dan USER_DEPLOYING. Tidak ada penambahan scope/resource/deployment atau perubahan sharing.

Kandidat dibekukan pada candidate/; hash cocok paket UI Master yang telah diuji. Source Code.gs: `85beffdd850b66ac9e651f07db58704ea63597b6e043cf596ba743a018e0d758`; UserApp.html: `749737047040a3bc7d7533d70ce68c567f35e0937eb1c4e53dde64b2b7f2cc52`. Tidak ada bootstrap, fixture atau instrumen diagnostik dalam paket. Status clasp lokal menunjukkan tepat tiga berkas aplikasi yang diajukan.

Persetujuan yang diperlukan: pemasangan tiga berkas candidate/ ke project T5 yang sama dan baca balik/verifikasi pembukaan halaman privat /dev. Tidak menginisialisasi database, mereset akun, mengubah kunci/properti privat, menerbitkan versi operasional atau memperluas akses. Login dengan password dan pengujian mutasi dummy dilakukan pada langkah runtime setelah source/target terverifikasi; rahasia tetap dimasukkan pemilik secara privat.

## Urutan setelah izin konkret diterima

1. Verifikasi ulang checksum kandidat terhadap PERBANDINGAN.json. Pull ke folder baru dan bandingkan dengan cadangan ini tepat sebelum push; bila source berubah, hentikan untuk meninjau perubahan. Jangan menimpa pekerjaan lain yang muncul sesudah cadangan.
2. Push sekali memakai clasp-candidate.json dan profil T5 existing. Push mengganti isi source online; kandidat harus tepat tiga berkas. Jangan memakai konfigurasi bootstrap/watch/deploy.
3. Pull ke folder baca balik baru; bandingkan Code.gs/UserApp byte demi byte serta manifest semantik. Buka /dev privat dan pastikan halaman aplikasi lengkap hadir. Belum menyatakan login/transaksi/ekspor lulus hanya dari HTML.
4. Verifikasi sasaran database TEST_DUMMY dan keadaan siap/fence melalui alur berwenang yang aman sebelum mutasi uji. Jika tidak dapat diverifikasi, catat Terblokir; jangan membaca nilai rahasia atau memaksa pengosongan fence. Login peran menggunakan input privat pemilik, lalu jalankan kasus Master/laporan/RBAC/ekspor dan catat bukti terpisah.
5. Sesudah pengujian, cabut sesi uji serta verifikasi pending/source akhir. Jika source perlu dipulihkan, gunakan cadangan kompatibel setelah menghentikan writer dan meninjau perubahan data. Mengembalikan source tidak mengembalikan database; jangan menghapus receipt/audit/fence, bootstrap ulang atau mereset Admin untuk pemulihan.

## Status paket ini

Build/26 kelompok Master/82 backend dan regresi terkait mengikuti bukti UI Master. Paket persiapan ini memverifikasi kembali hash tiga berkas dan membaca source Google; tidak menjalankan ulang seluruh pengujian tersebut. Tidak ada source Google, database, deployment, sesi aplikasi atau akses berbagi yang diubah.
