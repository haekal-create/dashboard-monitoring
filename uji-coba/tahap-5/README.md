# Tahap 5 — Fondasi backend, akses dan Master

Status 30 Oktober 2026: **satu Admin privat READY; uji login, role dan suite Master DUMMY pada Google lulus.** Tiga sesi uji tab dicabut; pembersihan material awal berhasil dengan kunci/state tetap dan tidak ada proses tertunda. AppBundle dipasang kembali dan baca balik cocok; instrumen sementara tidak ada di source utama. Deployment penyiapan lama telah diarsipkan. UI produk tetap dummy, kode Regional resmi belum tersedia, dan tidak semua skenario penerimaan aplikasi telah diuji.

Berkas utama:

- [Template kode Regional resmi](seed/TEMPLATE_KODE_REGIONAL.csv), [template seed JSON](seed/TEMPLATE_KODE_RESMI.json), [petunjuk seed](seed/README.md).
- [Sumber backend](../../src/README.md) dan [DT-3](../../docs/ADENDUM_TEKNIS_TAHAP_5.md).
- [Hasil/batas aktual](HASIL_TEKNIS.md), [output pengujian](HASIL_LOKAL.txt), [manifest build](BUILD_MANIFEST.txt).
- [Build aplikasi](build/app/Code.gs) dan [build penyiapan pemilik](build/bootstrap/Code.gs); jangan dipasang bersamaan.

Sasaran eksternal telah disetujui pemilik pada 29 Oktober 2026; pelaksanaan aktual dicatat di [ENVIRONMENT.md](ENVIRONMENT.md). Urutan pelaksanaan:

1. Dengan akun fikrinurhaekal@gmail.com, buat spreadsheet dan project baru **APN v2.8 — UJI FONDASI T5**. Jangan gunakan DB/script LAB atau data lama. Catat ID baru nonrahasia pada catatan lingkungan.
2. Pasang `build/bootstrap/Code.gs`, `OwnerSetup.html`, manifest baru, dan aktifkan Sheets API v4. Periksa tidak ada kode/properti lama. Belum ada password/akun aplikasi.
3. Jalankan alat konfigurasi privat secara berwenang dengan ID baru dan TEST_DUMMY. Alat membuat berkas mode 0600 di luar workspace, tidak mencetak isinya dan tidak menerima password. Pemilik sendiri memasang isinya pada Script Property APN_PRIVATE_CONFIG, serta BOOTSTRAP_ALLOWED=OWNER_ONLY. Jangan menyalin rahasia ke chat, source atau bukti.
4. Buat deployment penyiapan execute-as pemilik, **Hanya saya sendiri**. Periksa pembatasan sebelum membuka form; penyiapan tidak boleh publik. Verifikasi guard identitas Google dan target pada project baru.
5. Pemilik memilih `seed/SEED_DUMMY.json`, mengisi password privat/konfirmasi, lalu menekan tombol penyiapan sendiri. Agen tidak mengisi atau membaca password. Kode DUMMY tidak dianggap resmi.
6. Periksa status secara baca-saja dari form: READY, tepat satu Admin, tidak ada database/RNG commit tertunda. Jangan membuat Admin pengganti atau membuka fence jika hasil belum pasti. Sesudah commit, flag bootstrap otomatis dilepas. Hilangkan entropy/nonce awal secara privat setelah state tervalidasi; pertahankan seluruh kunci/state yang sudah dipakai.
7. Pasang AppBundle menggantikan build penyiapan, arsipkan deployment penyiapan dan uji kembali bahwa jalur tersebut tertutup. Deployment uji aplikasi tetap hanya pemilik pada awalnya. Tidak membuka cakupan publik/domain tanpa sasaran dan persetujuan yang sesuai.
8. Uji login/sesi/Master pada runtime Google dengan fixture terisolasi; credential input/create/reset dilakukan secara privat oleh pemilik. Uji kegagalan, retry, versi, pencabutan sesi, audit dan batas tanggal. Simpan bukti tersamarkan tanpa credential/token. API backend saat ini tersedia; tampilan Login/Input/User produksi belum disambungkan pada tahap ini.
9. Catat hasil aktual dan kekurangan. Baru tutup Tahap 5 setelah gerbang akses/penyiapan/Master terbukti. Jangan lanjut Tahap 6 otomatis.

Perintah lokal yang sudah digunakan:

```sh
node tools/build.cjs
node --test uji-coba/tahap-5/tests/backend.test.cjs
```

Alat privat (contoh placeholder; sudah dijalankan sekali untuk target T5 yang disetujui, jangan diulang atau mengganti kunci):

```sh
node tools/prepare-private-config.cjs NEW_SCRIPT_ID NEW_SPREADSHEET_ID OWNER_EMAIL TEST_DUMMY --approved-target
```

Persetujuan khusus T5 diterima 29 Oktober 2026; clasp lokal disetujui 30 Oktober. Source/HTML/manifest bootstrap telah terpasang dan terverifikasi melalui readback. Konfigurasi privat, deployment, bootstrap Admin dan uji runtime mengikuti ENVIRONMENT.md, bukan hasil uji lokal. Tidak memakai ulang resource LAB.


Instrumen uji runtime sementara: [runtime/README.md](runtime/README.md), [empat uji batas lokal](HASIL_PROBE_LOKAL.txt), [bukti baca balik AppBundle](APP_READBACK_CHECK.json) dan [bukti baca balik instrumen](RUNTIME_READBACK_CHECK.json). Sumber instrumen tidak dimasukkan ke build aplikasi akhir. Hasil Google belum dinyatakan lulus hanya karena source sudah terpasang.
