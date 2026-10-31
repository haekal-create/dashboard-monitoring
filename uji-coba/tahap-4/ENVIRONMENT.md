# Lingkungan percobaan Tahap 4

Persetujuan pemilik: 27 Oktober 2026, akun **fikrinurhaekal@gmail.com**. Akun tersebut diverifikasi pada antarmuka Drive, Sheets dan Apps Script di Chrome. Konektor Drive menggunakan akun berbeda sehingga tidak digunakan untuk membuat resource ini.

| Resource | Sasaran baru yang diamati setelah pembuatan |
|---|---|
| Folder | [APN Monitoring v2.8 — UJI TAHAP 4](https://drive.google.com/drive/folders/1k-7NYszC_m05EBPKEd2jaYXryUlGdAlk) |
| Spreadsheet | [APN Monitoring v2.8 — DB UJI](https://docs.google.com/spreadsheets/d/1yy5tDKWoaZykw2L09t3yMUnhrCygcMEo37FDzxJ25-4/edit) |
| Project terikat spreadsheet | [LAB TEKNIS](https://script.google.com/u/0/home/projects/1XbdePwepbQtwThyzAxFOJGQJgr8airG_js6lCO6SzJo4C3wZePOTGxUe/edit) |

Ini ID resource nonrahasia, bukan token akses. Jangan mengganti dengan ID dari versi lama. Folder dibuat dalam Drive Saya, spreadsheet dibuat di dalam folder tersebut, Apps Script dibuka dari menu Ekstensi spreadsheet baru. Belum membagikan resource kepada pihak lain atau mengaktifkan akses publik.

## Sumber awal

[Preflight.gs](Preflight.gs) hanya memverifikasi akun/project/spreadsheet, menjalankan perhitungan angka koma di memori dan membaca pengaturan. Tidak mengubah database atau menyediakan endpoint web. Guard akun pengelola pada harness ini bukan implementasi role aplikasi.

Status 28 Oktober: Sheets API v4 aktif; insiden locale id_ID diselesaikan dengan bukti dan setup in_ID berhasil membentuk 18 sheet. Enam kelompok uji transaksi lulus setelah pembacaan digabung dengan batchGet. Probe cache lulus. Deployment LAB privat versi 1 dibuat 28 Oktober pukul 14.17; akun aplikasi belum dibuat. Rincian serta pekerjaan tersisa berada di [HASIL_TEKNIS.md](HASIL_TEKNIS.md). Ini belum berarti database aplikasi siap.

## Akses instrumen privat

- [Deployment privat /exec](https://script.google.com/macros/s/AKfycbyjqjDftJWOvpODq3IKNjWT3QAjj6LDUnnJSJFWRmGtpZKltql0bX1MhCpyEppNhOCM/exec): execute-as fikrinurhaekal@gmail.com; akses Hanya saya sendiri. Versi 2 diterapkan 28 Oktober pukul 22.43; smoke test 22:44:43 menghasilkan renderer perbaikan.
- [Uji kode terbaru /dev](https://script.google.com/macros/s/AKfycbyzrDkeaGYJgfoS9CC-6-jOiKpRWx80UOie0uMOchc/dev): URL terlihat pada dialog Uji deployment. Menghasilkan paket perbaikan 22:26:12 WIB; akses pengelola project ditambah pemeriksaan active/effective owner.
- Guard memeriksa Script ID, effective user, active user dan DB ID sebelum akses. Container web memakai openById hanya ke DB LAB sesudah pemeriksaan identitas.
- Tidak memakai DriveApp pada renderer; hasil sementara disampaikan melalui chunk cache/RPC ke browser pemilik, diverifikasi ukuran/checksum. Salinan XLSX dummy diunggah manual ke folder LAB hanya untuk pembaca kedua.

Bukti XLSX pembaca kedua: [Rekap_DUMMY_perbaikan.xlsx](https://docs.google.com/spreadsheets/d/1IGXp8fmCyHCWZQwb861W2GdKhhUFM9yJ/edit), diunggah ke folder LAB pada akun Gmail pemilik. Tetap mode Microsoft Excel, bukan database aplikasi.

## Sumber editor saat penutupan

Bundle terakhir 233b54f8b68f7943d1b235dfd5c8d9bad41316438b82605b0e986923646c1d09 (115.858 unit UTF-16 pada alat transfer) tersimpan di editor, termasuk noble-hashes dan probe state publik. Deployment versi 2 mempertahankan bundle 8252ef… karena tambahan terakhir tidak mengubah halaman/renderer; probe kriptografi terakhir dijalankan privat melalui editor. Tahap 4 ditutup terbatas; akun aplikasi dan Tahap 5 belum dibuat.
