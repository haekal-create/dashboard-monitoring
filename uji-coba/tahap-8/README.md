# Tahap 8 — Keluaran dan halaman pendukung

**10 November 2026: terimplementasi dan lulus pengujian lokal; Google belum diuji.** Pekerjaan mengikuti instruksi pemilik. Gerbang Google Tahap 6/7 tetap tertunda. Tahap 9 belum dimulai.

## Implementasi

- Excel XLSX, PDF dan Print untuk enam halaman Admin/Viewer. Seluruh hasil filter memakai snapshot server terverifikasi, tidak hanya halaman terlihat; metadata/nama/palet/waktu tidak diganti diam-diam oleh sumber baru.
- Artifact terikat sesi/role, chunk/checksum/expiry, audit dan receipt idempoten. Unduhan menunggu seluruh bytes lolos ukuran/SHA-256. Respons hilang memakai requestId yang sama; chunk rusak tidak diunduh. Tidak membuat resource/file Drive baru.
- Log Admin-only: default hari ini, filter rentang/Role/aktivitas/Kebun sasaran, pagination dan Detail baca-saja. Tidak ada ekspor/arsip/Hapus. Identitas login gagal tetap belum terverifikasi. Audit laporan baru memiliki ringkasan perubahan terbatas tanpa salinan yang dapat dipulihkan.
- Pengaturan: ganti password Admin, buat satu Viewer pertama/reset Viewer, konfirmasi/Batal, versi dan pencabutan sesi sasaran. Unknown pada perubahan Admin ditangani lewat login normal tanpa pengiriman ulang buta. Password tidak disimpan pada log, cache atau penyimpanan browser.

[DT-6 / kontrak](../../docs/ADENDUM_TEKNIS_TAHAP_8.md) · [Matriks penerimaan](MATRIKS_PENERIMAAN.md).

## Bukti pengujian

**96 tes regresi gabungan lulus, 0 gagal**, termasuk **12 tes Tahap 8**. [Output](HASIL_REGRESI.txt). Provider Sheets tiruan, layanan aplikasi sebenarnya. Variasi mencakup seluruh enam view, replay/audit tunggal, snapshot setelah perubahan sumber, chunk hilang/rusak/expired, akses User/Viewer, seluruh 56 hasil ketika layar hanya 10, failure audit, Log dan ringkasan Hapus, serta penolakan karakter XML tanpa truncation.

**8 kelompok browser lokal lulus, tanpa page error**: unduhan lengkap/retry ID sama; chunk rusak tanpa unduhan; HTML Print tanpa kontrol aplikasi; filter/Detail Log; Reset Viewer dengan Batal/konfirmasi dan isolasi; perubahan Admin dengan respons hilang/login normal; Viewer boleh ekspor tetapi tidak Log/Pengaturan; pembuatan Viewer pertama lalu hanya Reset. [Hasil](bukti-browser/HASIL.json), [output](HASIL_BROWSER.txt), [Log](bukti-browser/log-desktop.png), [Pengaturan](bukti-browser/settings-desktop.png). Password uji adalah string sintetis pada provider lokal, bukan kredensial Google/aplikasi nyata.

**21 artifact dummy** disimpan: tujuh XLSX, tujuh PDF lokal dan tujuh HTML Print, untuk keenam halaman ditambah Rekap teks panjang. [Manifest/hash](artifacts/MANIFEST.json). Contoh: [Rekap lengkap XLSX](artifacts/ALAT_REKAP_LONG.xlsx), [Rekap panjang PDF](artifacts/ALAT_REKAP_LONG.pdf), [Executive PDF](artifacts/EXECUTIVE.pdf), [Rekap BBM](artifacts/BBM_REKAP.xlsx).

Workbook dibuka kembali dengan openpyxl: 10/23/6 kolom sesuai halaman, tanggal berformat numerik, angka/zero tetap numerik, `00123` dan awalan '=' tetap teks, tidak ada formula, penanda akhir uraian tetap ada. Ini bukan bukti pembukaan workbook baru di Excel native atau Google Sheets. Excel sedang dipakai untuk dokumen lain saat pemeriksaan native; dokumen tersebut tidak diubah.

**Seluruh 56 halaman tujuh PDF lokal dirender dan diperiksa melalui contact sheet**, dengan pemeriksaan detail halaman teks panjang. QA memeriksa penanda akhir Keterangan/Uraian, tidak ada teks keluar bidang halaman, dan ukuran huruf sekurangnya 8 pt (body dirancang 10 pt). [Hasil terstruktur](qa/HASIL.json), [contact Rekap panjang](qa/ALAT_REKAP_LONG-contact.png), [detail terbaca](qa/detail-long-11.png). Rekap 23 kolom dipecah menjadi tiga blok beridentitas berulang; sampel panjang 20 halaman mempertahankan seluruh isian. Print hanya diuji sebagai halaman yang berhasil disiapkan, bukan kertas yang tercetak.

PDF nyata pada paket ini menggunakan **Chromium lokal** dari HTML renderer aplikasi yang sama. Provider unit-test PDF memakai stub dan tidak dianggap render aktual. Adapter Google `HtmlService.getAs(application/pdf)` sudah tersedia pada source, tetapi hasil Google baru belum dibuktikan. Uji memastikan HTML sampel enam halaman sama persis dengan HTML yang dibentuk source renderer terkini.

Perintah utama:

```sh
node tools/build-stage8.cjs
node --test uji-coba/tahap-8/*.test.cjs uji-coba/tahap-7/*.test.cjs uji-coba/tahap-6/*.test.cjs uji-coba/tahap-5/tests/*.test.cjs uji-coba/perbaikan-audit-fondasi/runtime/runtime.test.cjs uji-coba/isolasi-internal-error-t5/runtime/runtime.test.cjs
node uji-coba/tahap-8/browser.cjs
node uji-coba/tahap-8/render-samples.cjs
```

`verify-artifacts.py` menggunakan Python runtime yang sudah tersedia (openpyxl/pypdf/pdfplumber/Pillow dan Poppler), tanpa pemasangan paket. Build aplikasi di build/app, hash pada build/BUILD_CHECK.json; hanya Code.gs, UserApp.html, manifest privat. Sumber baru CachePacket/ReportRenderer/Exports/ActivityLog; dispatcher/adapter/UI dan ringkasan audit terkait diperbarui. Build/bukti tahap sebelumnya dipertahankan.

## Batas dan gerbang

Kontrol Google diperiksa pada run ini: `The browser access host is unavailable`; tidak ada browser terkontrol. Tidak ada source Google dipasang, akun/deployment/resource/scope baru, login Google atau mutasi Google pada pekerjaan ini. Source/akses privat/sesi/fence terkini Google belum diverifikasi, dan tidak ada sesi Google baru untuk dicabut pada run ini.

Sebelum pemasangan/uji Google, target dan tindakan eksternal harus jelas/disetujui, backup/bandingkan source, verifikasi TEST_DUMMY/privat, lalu password diisi/dikirim pemilik secara privat. Buktikan adapter Google, chunk, audit/retry, Log/Pengaturan dan layout PDF; tutup sesi uji serta verifikasi pending=false dan baca balik source bebas instrumen. Persetujuan T5 tidak dianggap izin resource baru.

Batas teknis prototipe: XLSX 1.000 baris, PDF/Print 200 baris, artifact 1 MiB, render 240 detik. Paket ini belum membuktikan volume maksimum, semua variasi teks/Unicode/pergantian hari/cache Google, atau seluruh 120 CP-1. Jika hasil tidak dapat disiapkan utuh, keluaran ditolak, tidak dipotong. **Tahap 8 belum ditutup untuk Google/penyerahan lengkap**; tidak ada klaim kesiapan produksi dan Tahap 9 menunggu instruksi pemilik.
