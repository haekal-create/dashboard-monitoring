# Pemasangan kandidat lengkap T5 — hasil aktual

**Pemilik menyetujui pemasangan melalui percakapan. Push berhasil, baca balik tiga berkas cocok, portal login dan pilihan Regional berhasil dimuat di Google /dev.** [Hasil terstruktur](HASIL_PEMASANGAN.json) dan [bukti layar](login-google.png). Ini belum kelulusan login/transaksi/Master/ekspor atau UAT.

## Pelaksanaan dan koreksi

Pull sebelum push identik dengan cadangan persiapan. Percobaan push pertama ditolak Google: `ParseError: Unexpected token ILLEGAL line:1557 Code.gs`, pada literal `100n` di ReportValidation. Pull sesudah penolakan membuktikan source online tetap dua berkas lama, byte identik; tidak ada rollback data atau bootstrap.

Koreksi kompatibilitas pada ReportValidation.gs dan Monitoring.gs mengganti literal `0n`, `50n`, `100n` dengan `BigInt(0)`, `BigInt(50)`, `BigInt(100)`. Operasi aritmetika tetap BigInt dengan konstanta sama; formula/validasi bisnis dan skema tidak diganti. [Regresi kompatibilitas](HASIL_REGRESI_KOMPATIBILITAS.txt) lulus 82 tes, 0 gagal. Bukti kandidat asli tidak ditimpa; kandidat perbaikan dibekukan terpisah di candidate-compatible.

Push kedua berhasil mengirim Code.gs, UserApp.html dan manifest. Source akhir Code.gs SHA-256 `82c0619e39ada5db285cd869fe48da38b7eb040af464efb0d6a37459b6012935`; HTML tetap `749737047040a3bc7d7533d70ce68c567f35e0937eb1c4e53dde64b2b7f2cc52`. Manifest identik dengan sebelumnya, privat MYSELF/USER_DEPLOYING, scope Sheets/userinfo.email tetap. Baca balik pada readback-compatible cocok ketiga berkas byte demi byte.

URL /dev menampilkan APN — Monitoring Kebun, banner Data Dummy, dua jalur login dan pilihan Regional hasil panggilan server. Tidak ada deployment versi baru, resource Google baru, perubahan sharing/properti privat/reset akun atau sesi aplikasi baru yang dibuat agen. Script Properties dan isi kredensial tidak dibaca/disalin ke bukti.

## Batas dan berikutnya

Kelulusan ini membuktikan pemasangan source dan pembukaan portal/pembacaan pilihan login. BigInt pada fungsi hitung belum dipanggil oleh uji runtime Google ini. Login tiga peran, Master, penyimpanan/Edit/Hapus laporan, audit/receipt, RBAC, keluaran Google/native dan kapasitas tetap perlu uji dummy terpisah. Pengikatan database/status pending belum diverifikasi ulang dan tidak diisi false berdasarkan keberhasilan HTML/pull.

Berikutnya: verifikasi sasaran TEST_DUMMY dan keadaan siap secara aman, pemilik memasukkan password secara privat pada alur login, kemudian jalankan matriks runtime tiga peran dan catat hasil/cleanup. Jangan menjalankan bootstrap ulang atau membersihkan fence untuk memaksa uji lulus. Cadangan before/backup-google tetap tersedia; rollback source tidak berarti rollback data.
