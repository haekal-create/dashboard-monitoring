# Fondasi backend v2.8 — Tahap 5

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

Build lokal: `node tools/build.cjs`. Uji: `node --test uji-coba/tahap-5/tests/backend.test.cjs`.
Hasil build berada di `uji-coba/tahap-5/build/app` dan `build/bootstrap`. Jangan memasukkan keduanya ke project Apps Script bersamaan. Tidak ada ID Google, deployment atau rahasia yang dikompilasi dalam sumber ini. Konfigurasi target clasp nonrahasia berada terpisah pada uji-coba/tahap-5.

Jangan jalankan alat `prepare-private-config.cjs` sebelum sasaran eksternal disetujui. Password selalu diisi pemilik pada form penyiapan privat; alat tersebut hanya menyiapkan entropy/kunci konfigurasi.
