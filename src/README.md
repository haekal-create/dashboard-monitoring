# Fondasi backend v2.8 — Tahap 5

**Kandidat terkini mencakup UI Master Admin:** bangun dengan `node tools/build.cjs` ke `build/app`. Modul `master-app.js` menggunakan endpoint Master existing dan hanya dipasang pada navigasi Admin. [Implementasi/bukti lokal](../uji-coba/ui-master-admin/README.md). Instruksi builder tahap di bawah mencatat riwayat, bukan pengganti builder kanonik terkini. Google kandidat belum diuji/dipasang pada paket UI Master.

Acuan: PRD 5, 6.2–6.3, 7.3.1, 10–12, 13.3, 14; DT-1 + DT-2 + [DT-3](../docs/ADENDUM_TEKNIS_TAHAP_5.md).

Kode baru; build bootstrap telah dipasang dan source baca balik Google T5 terverifikasi pada 30 Oktober 2026. Konfigurasi privat, deployment dan eksekusi mengikuti [catatan lingkungan](../uji-coba/tahap-5/ENVIRONMENT.md). Tidak menggunakan konfigurasi/database/akun LAB atau versi lama. Prototipe `ui/` masih memakai adapter dummy; integrasi laporan adalah Tahap 6.

| Berkas | Tanggung jawab |
|---|---|
| server/Util.gs; Schema.gs | Validasi Unicode/tanggal/envelope, skema 18 sheet dan referensi awal |
| server/Crypto.gs | Adapter noble 2.4.0, PBKDF2 600.000, HMAC, HMAC-DRBG persisten |
| server/Repo.gs; Mutation.gs | Sel bertipe, lock, fence/witness, receipt, audit dan revisi atomik |
| server/Auth.gs | Sesi, role/scope terbaru dan kemampuan Logout terbatas |
| server/Masters.gs | Whitelist tindakan Master dan akses, rentang/relasi aset |
| server/App.gs | Orkestrasi API, login dan jeda persisten, pengaturan, DTO aman |
| server/GooglePorts.gs; Main.gs | Adapter Google privat dan facade aplikasi yang mengirim envelope JSON |
| client/gas-transport.js | Memvalidasi dan mem-parse respons JSON agar null tetap utuh; dipakai adapter UI produksi |
| bootstrap/ | Build inisialisasi khusus pemilik; tidak disertakan dalam build aplikasi |
| vendor/noble-hashes-2.4.0/ | Sumber MIT terpin; hash diverifikasi saat build; tanpa pemasangan paket |

Build aplikasi kanonik terkini: `node tools/build.cjs` → `build/app` (Code.gs, UserApp.html, manifest; hash pada build/BUILD_CHECK.json). Build hanya memakai source/vendor, tanpa artefak aplikasi historis. Lihat [verifikasi kandidat](../uji-coba/review-kandidat/README.md). Uji: `node --test uji-coba/tahap-5/tests/backend.test.cjs`.
Lokasi `uji-coba/tahap-5/build/app` dan `build/bootstrap` berikut adalah artefak penyiapan historis, bukan keluaran build aplikasi kanonik terkini. Jangan memasukkan keduanya ke project Apps Script bersamaan. Tidak ada ID Google, deployment atau rahasia yang dikompilasi dalam sumber ini. Konfigurasi target clasp nonrahasia berada terpisah pada uji-coba/tahap-5.

Jangan jalankan alat `prepare-private-config.cjs` sebelum sasaran eksternal disetujui. Password selalu diisi pemilik pada form penyiapan privat; alat tersebut hanya menyiapkan entropy/kunci konfigurasi.

## Implementasi User Tahap 6 — 10 November 2026

[DT-4](../docs/ADENDUM_TEKNIS_TAHAP_6.md) dan [paket bukti](../uji-coba/tahap-6/README.md) mencatat integrasi laporan terbaru. Reports.gs/ReportValidation.gs menangani CRUD/transaksi/proyeksi User; google-adapter.js dan user-app.js menghubungkan UI HtmlService ke sesi/backend nyata. Main.doGet kini menyajikan UserApp. Prototipe di ui/ tetap dummy.

Gunakan **`node tools/build-stage6.cjs`** untuk aplikasi terbaru di `uji-coba/tahap-6/build/app`. Perintah builder Tahap 5 di atas bersifat historis dan tidak mengemas UserApp. Build T6 tidak membawa bootstrap/fault injection. Regresi lokal 73 tes dan sembilan kelompok browser lulus; Google belum diuji pada build ini. Tidak ada pemasangan Google dalam pengembangan ini.

## Pemantauan Admin/Viewer Tahap 7 — 10 November 2026

Gunakan **`node tools/build-stage7.cjs`** untuk paket terkini di `uji-coba/tahap-7/build/app`. Paket mencakup portal tiga role, UI User dan enam halaman global, Monitoring.gs, dispatcher baca/detail/references, tanpa bootstrap/dummy adapter/fault panel. API laporan tetap User-only. Builder/paket tahap sebelumnya dipertahankan sebagai riwayat; jangan memasangnya sebagai build pemantauan terbaru. [DT-5](../docs/ADENDUM_TEKNIS_TAHAP_7.md) · [hasil/batas](../uji-coba/tahap-7/README.md). Google dan keluaran belum diuji/diimplementasikan pada tahap ini; 84 tes gabungan dan 10 kelompok browser lokal lulus.

## Keluaran dan pelengkap Tahap 8 — 10 November 2026

Builder terbaru **`node tools/build-stage8.cjs`** menghasilkan `uji-coba/tahap-8/build/app`. CachePacket/ReportRenderer/Exports/ActivityLog menyediakan snapshot/chunk, OOXML, HTML PDF/Print, audit/receipt dan Log Admin; UI Pengaturan memakai layanan akses fondasi. Adapter Google memakai Utilities.zip/HtmlService.getAs, tanpa resource Drive/scope baru. Header/Logo statis bukan konfigurasi privat. [DT-6](../docs/ADENDUM_TEKNIS_TAHAP_8.md) · [hasil dan batas](../uji-coba/tahap-8/README.md). Paket lama tetap bukti historis; jangan memakai builder historis untuk aplikasi terbaru.
