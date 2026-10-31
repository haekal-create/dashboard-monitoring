# Alat lokal clasp — terpasang 30 Oktober 2026

30 Oktober 2026. Tujuan: memasang dan memverifikasi tiga berkas sumber yang sudah ditinjau pada project T5 yang sama, karena kontrol editor/clipboard tidak konsisten. Tidak membuat project/DB pengganti, mengubah PRD, atau mengganti backend Apps Script dengan Node.

Paket resmi: `@google/clasp`. Kandidat terpin 3.4.1 dari package.json repository Google, diperiksa 30 Oktober 2026; sebelum pemasangan cocokkan bahwa versi tersebut sudah dipublikasikan pada npm. Jika belum tersedia, hentikan pemilihan versi untuk pemeriksaan, jangan memakai versi acak/latest diam-diam. Persetujuan pemasangan diterima; versi 3.4.1 sudah dikonfirmasi pada registry npm dan dipasang lokal dengan --ignore-scripts.

Alat ditempatkan lokal di `tools/clasp/node_modules`, tanpa instalasi global. Node yang sudah terpasang cukup. Gunakan profil OAuth baru `apn-t5-owner`, pada fikrinurhaekal@gmail.com; jangan mengambil atau menampilkan isi credential profil lama. Pemilik memeriksa dan menyetujui sendiri layar izin OAuth. Ini memberi clasp kemampuan mengelola project Apps Script pada akun sesuai izin Google, sehingga tidak disamakan dengan izin aplikasi User/Admin/Viewer.

Urutan setelah disetujui:

1. Verifikasi versi resmi/registry dan pasang versi terpin beserta lockfile lokal. Jangan menaruh secret pada berkas paket.
2. Login profil baru; pemilik menyelesaikan persetujuan Google sendiri. Jangan membaca/menyalin token ke chat atau bukti. Aktifkan Apps Script API hanya pada akun sasaran jika diperlukan dan disetujui.
3. Dari `uji-coba/tahap-5`, gunakan `clasp-readback.json` untuk menarik salinan kode Google ke folder baca-balik terpisah. Periksa/arsipkan tiga berkas dan perbedaan terlebih dahulu; jangan menimpa `src` atau build lokal. Salinan ini tidak mencakup Script Properties/password.
4. Cocokkan Script ID, akun pemilik, hash build dan daftar yang akan dikirim. Root `build/bootstrap` hanya boleh berisi Code.gs, OwnerSetup.html dan appsscript.json; konfigurasi rahasia berada di luar workspace dan tidak ikut.
5. Push satu kali sesuai target T5. Push mengganti seluruh isi kode online, sehingga harus didahului pemeriksaan salinan dan daftar file. Tidak memakai watch atau menyasar LAB.
6. Pull kembali ke folder verifikasi terpisah lalu bandingkan sumber/manifest dengan build. Catat hasil aktual dan hash. Jangan mengklaim berhasil hanya dari keluaran push.
7. Konfigurasi privat dan password tetap diisi pemilik. Deployment awal tetap Hanya saya sendiri; tidak membuka publik atau membuat akun otomatis lewat terminal.

Konfigurasi target nonrahasia tersedia di `uji-coba/tahap-5/clasp-bootstrap.json` dan `clasp-readback.json`. Keduanya menunjuk hanya Script ID T5 yang teramati. Tidak ada kredensial atau konfigurasi project lama yang disalin.

Rujukan primer: [panduan Google](https://developers.google.com/apps-script/guides/clasp), [repository resmi](https://github.com/google/clasp), [package.json resmi](https://raw.githubusercontent.com/google/clasp/master/package.json). Dokumentasi resmi menegaskan push mengganti seluruh isi kode online; backup/readback diperlukan. Perintah persis diperiksa lagi melalui help versi yang dipasang.

## Verifikasi pemasangan aktual

- CLI melaporkan versi 3.4.1; 296 paket terpasang lokal, tanpa pemasangan global atau lifecycle scripts. package-lock.json tersedia.
- Profil `apn-t5-owner` awalnya Not logged in. Gunakan berkas auth privat baru di luar workspace; jangan memakai credential default lama.
- `clasp-login.json` dan `auth-manifest/appsscript.json` dipakai **hanya untuk login** dengan --use-project-scopes. Scope dibatasi script.projects dan userinfo.email. Berkas manifest ini tidak dikirim ke project aplikasi; push tetap memakai konfigurasi bootstrap T5. Pemilik menyetujui layar OAuth sendiri.
- npm audit melaporkan 2 entri High: zod serta clasp sebagai parent (satu akar advisory GHSA-mrhx-c7xc-m3w5). Source clasp hanya mengimpor Zod langsung pada `build/src/mcp/server.js`; alur yang dipakai hanya login/status/pull/push, tidak memulai MCP server atau menerima input MCP. Ini pembatasan penggunaan berdasarkan inspeksi kode, bukan pernyataan paket bebas kerentanan. Tidak menjalankan audit fix/downgrade otomatis.
- Advisory: https://github.com/advisories/GHSA-mrhx-c7xc-m3w5. Hasil audit lengkap: AUDIT_INSTALL.json.
