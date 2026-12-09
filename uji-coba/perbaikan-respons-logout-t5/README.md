# Perbaikan respons Logout T5 — 10 November 2026

**Uji Tahap 5 ditutup atas konfirmasi pemilik, 10 November 2026, dengan batas bukti di bawah. Perbaikan terbaru lulus lokal; uji Google build baru tetap terhalang.**

`src/server/App.gs` kini mengklasifikasikan INTERNAL_ERROR setelah route Logout dimulai sebagai UNKNOWN/VERIFY_ONLY, termasuk exception ketika keluar lock setelah commit. Kode error, envelope versi 1, respons string JSON dan capability terikat sesi dipertahankan. Penolakan pasti (konfirmasi/capability tidak sah dan kedaluwarsa) tetap NOT_COMMITTED. Pembacaan gagal setelah route dimulai diperlakukan konservatif sebagai UNKNOWN. Tidak ada perubahan mutasi, hak akses atau aturan PRD.

## Bukti lokal

Perintah: `node --test uji-coba/tahap-5/tests/*.test.cjs uji-coba/perbaikan-audit-fondasi/runtime/runtime.test.cjs uji-coba/isolasi-internal-error-t5/runtime/runtime.test.cjs uji-coba/perbaikan-respons-logout-t5/runtime/runtime.test.cjs`.

**64 tes lulus, 0 gagal.** Hasil lengkap tersimpan di HASIL_LOKAL_LENGKAP.txt. Tes memakai provider tiruan, bukan Google. Paket historis 7 November tidak dibangun ulang atau ditimpa.

| Variasi | Expected / actual |
|---|---|
| apiLogout dan apiCompleteLogout: exception keluar lock setelah commit | UNKNOWN/VERIFY_ONLY; sesi tercabut, audit satu, fence bersih; retry capability sama replay; PASS lokal |
| Exception baca sebelum commit | UNKNOWN konservatif; sheet tidak berubah; PASS lokal |
| Batch sebelum diterapkan | COMMIT_UNKNOWN; fence aktif, tanpa audit sukses/pencabutan; PASS lokal |
| Batch sesudah commit / witness gagal | Verifikasi aksi sama lalu replay; satu audit, fence selesai; PASS lokal |
| Capability tidak sah, konfirmasi ditolak, capability kedaluwarsa | Ditolak, NOT_COMMITTED; PASS lokal |
| Logout normal, sesi sudah dicabut, isolasi sesi lain | Replay audit tunggal; sesi lain tetap sah; PASS lokal |
| Client privat menerima INTERNAL_ERROR atau kehilangan respons setelah commit | Auth/Remember dibersihkan, tampilan ditutup, respons lama ditolak, REVOCATION_UNCONFIRMED sampai capability sama terkonfirmasi; PASS lokal |

`runtime/private-client.cjs` adalah simulator client privat yang diuji di Node; bukan UI produk atau bukti browser terintegrasi. Instrumen Google disalin ke paket baru dan guard pemilik/TEST_DUMMY diuji. Builder `tools/build-logout-response.cjs` memverifikasi source terhadap src/server sebelum membangun instrumen. AppBundle final di build/app tidak memuat instrumen, bootstrap atau simulator client.

## Google dan penutupan

Kontrol browser diperiksa melalui cua.getState: `Browsers: Error: The browser access host is unavailable`. Chrome berjalan tetapi tidak ada permukaan browser yang dapat dikontrol. Akun/sasaran privat tidak dapat diverifikasi ulang; tidak ada pemasangan atau tindakan mutasi Google pada run ini, dan tidak ada sesi uji Google baru yang dibuat.

Backup terbaru, pemasangan, uji dummy, pencabutan sesi, pending commit, akses privat dan baca balik build baru **BELUM DIVERIFIKASI**. Bukti pemulihan source tanpa instrumen dan pending=false pada 7 November tetap historis, bukan verifikasi keadaan Google saat ini. Jangan menyatakan AppBundle baru sudah terpasang. Lanjutkan dengan pemulihan koneksi, pemeriksaan target dan backup/perbandingan source, baru pemasangan instrumen/login privat pemilik, variasi Google, cleanup dan baca balik AppBundle baru. Jangan melanjutkan mutasi jika status commit belum pasti.

## Build dan keputusan

SHA-256 AppBundle baru: `a6d6e81cd594ec0eb7f1491feae8f7882f426338d819362eedcc59f2e43006b1`. RUNTIME_BUILD_CHECK.json merekam hash instrumen secara terpisah.

Perbaikan klasifikasi respons terbukti lokal. Penyebab INTERNAL_ERROR Google historis **belum terbukti**. Tahap 5 belum ditutup; keputusan menerima risiko sisa menunggu pemilik setelah bukti/batas ditinjau. Tahap 6 tidak dilanjutkan, seluruh 120 skenario dan kesiapan produksi tidak dinyatakan lulus.

## Percobaan verifikasi ulang — 10 November 2026, 10.46 WIB

[Bukti pemeriksaan terbaru](verifikasi-20261110-034623/HASIL_VERIFIKASI.json): kontrol browser diperiksa, runtime kontrol direset, lalu diperiksa ulang. Kedua pemeriksaan menghasilkan `The browser access host is unavailable`; Chrome berjalan tetapi tidak ada permukaan browser tersedia. Sesuai rencana, seluruh tindakan Google dihentikan sebelum pemeriksaan target/pemasangan. Tidak ada sesi Google baru atau mutasi Google pada percobaan ini.

Suite relevan dijalankan ulang: **64 lulus, 0 gagal**, [output tersendiri](verifikasi-20261110-034623/HASIL_LOKAL.txt). Kecocokan source/AppBundle, hash instrumen, ketiadaan instrumen pada AppBundle final, dan manifest privat lokal terverifikasi. Ini tidak membuktikan source/akses privat di Google saat ini.

Backup source Google, pemasangan instrumen, login privat, seluruh variasi Google build baru, cleanup sesi, pending commit dan baca balik final tetap belum dijalankan/diverifikasi. Pemulihan browser menjadi prasyarat langkah berikutnya. Gerbang Tahap 5 tetap terbuka dan keputusan risiko menunggu pemilik.

## Konfirmasi penutupan pemilik — 10 November 2026

> oke saya mengkonfirmasi untuk uji tahap 5 selesai

Pemilik mengonfirmasi penyelesaian uji dan penutupan Tahap 5 pada 10 November 2026 setelah batas bukti disampaikan. Penutupan berdasarkan keputusan pemilik; uji Google build perbaikan terbaru tetap belum dijalankan karena kontrol browser terhalang. Penyebab R-LOGOUT-01 tetap belum terbukti dan risiko sisa tetap tercatat. Ini bukan kelulusan seluruh CP-1 atau kesiapan produksi. Tahap 6 menunggu instruksi terpisah. Pernyataan menunggu keputusan/gerbang terbuka pada bagian sebelumnya mencatat keadaan sebelum konfirmasi ini; hasil pengujian dan keadaan Google tidak berubah karena keputusan penutupan.
