# Tahap 6 — Alur User Kebun terintegrasi

**10 November 2026: terimplementasi dan lulus pengujian lokal; belum lulus Google.** Pemilik telah mengonfirmasi penutupan uji Tahap 5, lalu menginstruksikan Tahap 6. Penyebab historis R-LOGOUT-01 tetap belum terbukti; penanganan Logout belum pasti diterapkan pada UI baru.

Login → Input Harian → Simpan Progres/Selesai → Monitoring → Edit/Hapus → Rekap Kebun kini memakai adapter produksi dan backend laporan. UI pada build HtmlService memakai transport JSON versi 1 dan sesi server. Prototipe dummy tetap terpisah di ui/. [Kontrak dan pilihan teknis](../../docs/ADENDUM_TEKNIS_TAHAP_6.md).

## Implementasi

- Reports.gs dan ReportValidation.gs: guard User/Kebun, validasi field/angka/rentang/label aset, konfirmasi, versi, replay, laporan 29 kolom dan relasi dua kolom. CREATE/UPDATE/DELETE, metadata, receipt/audit/revisi satu batch dengan lock/fence/witness. Hapus tidak menghapus master atau menghidupkan laporan lewat replay.
- apiReportForEdit/Delete, apiMutateReport, apiLoadView dan apiPage terhubung pada facade. Monitoring lima kolom, Rekap 12 kolom/kartu submit, filter dan pagination descriptor terverifikasi.
- google-adapter.js dan user-app.js: sesi biasa/Remember, heartbeat manusia, generasi respons, konfirmasi, field error, konflik dua tab, status kiriman belum pasti, serta Logout dengan antrean capability dan isolasi sesi lain. Password tidak menjadi penyimpanan form. Tampilan resmi/logo utuh dipakai dari aset lokal.
- Build terpisah `build/app/` berisi Code.gs, UserApp.html dan manifest privat. Hash ada pada `build/BUILD_CHECK.json`. Tidak ada bootstrap atau fault injection pada paket aplikasi.

## Pemeriksaan aktual

Perintah:

```sh
node tools/build-stage6.cjs
node --test uji-coba/tahap-6/*.test.cjs uji-coba/tahap-5/tests/*.test.cjs uji-coba/perbaikan-audit-fondasi/runtime/runtime.test.cjs uji-coba/isolasi-internal-error-t5/runtime/runtime.test.cjs
node uji-coba/tahap-6/browser.cjs
```

**73 tes gabungan lulus, 0 gagal**, termasuk 22 tes domain/layanan/adapter Tahap 6. [Hasil regresi](HASIL_REGRESI.txt). Provider tiruan menggunakan aritmetika/KDF/layanan aplikasi yang sama; tidak membuktikan provider Google.

**Sembilan kelompok browser lokal lulus**, tanpa page error: login; nol/Progres; koma/Selesai dengan Batal lalu konfirmasi dan respons hilang (termasuk pemeriksaan status pertama ikut terputus, Simpan tetap beku); Edit; dua tab konflik versi/isolasi sesi; Hapus dengan Batal/konfirmasi; Rekap; Logout; sesi habis. [Hasil browser](bukti-browser/HASIL.json), [desktop](bukti-browser/monitoring-desktop.png), [mobile](bukti-browser/rekap-mobile.png). Browser menghubungkan UI produksi → string JSON → AppCore → provider Sheets tiruan; bukan dummy adapter Tahap 3 dan bukan Google. Chrome headless terisolasi memakai alat yang sudah tersedia. Tanggal terkontrol lokal adalah Juni 2026; bukan tanggal uji Google.

[Matriks penerimaan](MATRIKS_PENERIMAAN.md) membatasi bukti per variasi. Uji awal validasi 3 tes sebelumnya dipertahankan pada report-validation.test.cjs; termasuk dalam hitungan terbaru, bukan tambahan di luar 73. Oracle F1 User menggunakan jumlah 7/1/6, tanggal 8 lima laporan dan kartu 7; ini hanya variasi User, bukan bukti seluruh oracle dashboard/BBM. Uji pagination sampai 101 laporan; tidak ada klaim kapasitas 100.000.

## Google dan gerbang

Pemeriksaan cua.getState pada run ini: Chrome berjalan, tidak ada browser terkontrol, `The browser access host is unavailable`. Tidak ada resource, deployment, perubahan source/data Google atau sesi uji Google baru dibuat. Backup/baca balik terbaru, private access, pending commit dan sesi Google saat ini tidak diverifikasi oleh paket ini. Bukti penutupan T5 tetap historis.

Uji Google dan browser pada server nyata belum dijalankan. Setelah kontrol pulih, tetapkan target dan izin eksternal Tahap 6 sebelum pemasangan; backup/bandingkan source terlebih dahulu. Gunakan dua User Kebun berbeda serta Admin/Viewer, password dikirim privat oleh pemilik, tanggal operasional sah menurut server. Verifikasi seluruh variasi terkait, cabut sesi yang dibuat dan pastikan pending=false serta source akhir cocok bebas instrumen. Hasil commit ambigu harus diverifikasi untuk aksi yang sama, tanpa request pengganti atau force-clear fence.

Tahap 6 **belum selesai** sampai pembuktian server nyata dan penutupan teknis selesai. Dashboard nasional/BBM/ekspor/Tahap 7 dan klaim seluruh 120 CP-1 atau produksi tidak termasuk hasil ini.

## Instruksi tahap berikutnya

Setelah penyerahan lokal di atas, pemilik menginstruksikan pembangunan enam halaman Tahap 7. [Paket Tahap 7](../tahap-7/README.md) mencatat pekerjaan tersebut. Instruksi pengembangan ini tidak mengubah bukti Google Tahap 6 yang masih belum dijalankan atau menutup gerbangnya. Build/hasil Tahap 6 di atas tetap bukti versi sebelumnya.
