# Tahap 9 — Pengujian menyeluruh
## Kandidat efisiensi dipasang ke T5 — 23 November 2026

[Paket kandidat lokal](kandidat-efisiensi-lokal/README.md) berisi build, hash pembanding dan 101 regresi terbaru yang lulus. Hanya Repo dan daftar tabel Monitoring berbeda dari baseline T5. Pemilik menyetujui pemasangan; cadangan cocok baseline, lalu seluruh berkas hasil baca balik cocok kandidat. Executive dan Data Alat lulus uji singkat untuk Admin dan Viewer, termasuk halaman kedua Data Alat dengan baris ke-26. Sampel PDF Viewer dan Excel Admin sama-sama memuat 26 laporan. Variasi keluaran lain, akses simultan dan kondisi commit terkini masih terbuka. [Hasil pemasangan](kandidat-efisiensi-lokal/HASIL_PEMASANGAN.json).

## Hasil benchmark dengan penilaian terbaru

Rangkaian terbaru memverifikasi 100, 1.000, dan 10.000 laporan. Pada 10.000, p95 gabungan sekitar 178,58 ms, maksimum 200,25 ms dan RSS 269,53 MiB. Rangkaian 100.000 berhenti dalam anggaran 30 detik, kemudian selesai pada uji terpisah beranggaran 60 detik. Sesi berurutan 1, 5, 10, dan 25 lulus. [Hasil lengkap terbaru](HASIL_KAPASITAS_TERKINI.json).

Ekspor 200 laporan sempat timeout dalam rangkaian utama. Uji ulang terfokus serta worker asli kemudian lulus pada 200, 201, 1.000, dan 1.001 laporan, sesuai hasil atau penolakan ukuran yang diharapkan. Checksum dan jumlah audit diverifikasi. PDF dalam benchmark memakai stub lokal. Penyebab timeout ekspor pertama belum diketahui. [Uji ulang ekspor](HASIL_EXPORT_UJI_ULANG.json), [diagnosis 200 laporan](DIAGNOSIS_EXPORT_200.json).

## Uji 100.000 laporan dengan anggaran 60 detik

Rangkaian tiga putaran selesai dalam **40,705 detik**: enam tampilan dan halaman terakhir menghasilkan 21 pengukuran. Jumlah 100.000 laporan serta estimasi kebutuhan BBM 250.000 liter cocok dengan oracle fixture. p95 gabungan 2.682,492 ms, operasi terlama 2.747,901 ms, dan puncak RSS proses Node 875,28 MiB. Anggaran proses 60 detik dengan heap Node 512 MiB; RSS mencakup seluruh proses dan tidak sama dengan ukuran heap. [Bukti lengkap](HASIL_100000_ANGGARAN_60DETIK.json).

Statusnya **PASS_LOCAL** untuk pembacaan fixture sintetis ini. Hasil timeout 30 detik sebelumnya tetap disimpan. Pengukuran belum membuktikan Google, akses simultan, penulisan 100.000 laporan, maupun snapshot/ekspor pada volume tersebut. Perubahan efisiensi Repo dan pembacaan Monitoring ini kemudian dipasang ke T5 pada 23 November; uji beban 100.000 laporan tetap hanya bukti lokal.

Worker yang sama dapat diulang dengan `node --max-old-space-size=512 uji-coba/tahap-9/capacity-worker.cjs volume 100000`; pembungkus pengujian ini memberi batas 60 detik dan merekam durasi seluruh proses. Skrip utama capacity.cjs tetap memakai anggaran 30 detik, sehingga hasil pengukuran terpisah ini tidak menimpa rangkaian utamanya.

## Penilaian kapasitas yang berlaku

Ambang 400 MiB RSS dan 3 detik per operasi merupakan pilihan historis alat benchmark. PRD tidak menetapkan keduanya sebagai syarat penerimaan. Benchmark terbaru mencatat memori dan durasi sebagai hasil pengukuran. Timeout 30 detik dan heap Node 512 MiB tetap dipakai untuk membatasi satu proses uji lokal. Jika proses berhenti, hasil dicatat belum selesai dalam anggaran itu.

Kebutuhan volume, waktu respons, pengguna serentak, dan lingkungan pilot masih harus ditetapkan pemilik serta diuji di Google. Pembacaan lokal 100.000 laporan lulus tiga putaran pada anggaran 60 detik; snapshot ekspor pada profil besar sebelumnya tidak tersimpan. Catatan ini belum membuktikan seluruh fungsi pada volume tersebut.

Skrip capacity.cjs kini menghasilkan HASIL_KAPASITAS_TERKINI.json saat dijalankan. Berkas HASIL_KAPASITAS.json serta laporan optimasi terdahulu tetap menjadi bukti historis dengan kebijakan saat itu. passedGate pada laporan lama berarti memenuhi batas benchmark lama. [Penilaian ulang bukti](TINJAUAN_KAPASITAS.json).



## Kapasitas setelah optimasi lokal

Indeks referensi Monitoring mengurangi pencarian berulang. Sebanyak 101 tes regresi lulus. Benchmark tiga putaran lulus pada 1.000 laporan (0,93 detik) dan 10.000 laporan (3,67 detik, p95 184,14 ms, maksimum 189,64 ms, RSS 272,89 MiB). Volume 100.000 diuji dan berhenti pada batas 30 detik. [Hasil setelah optimasi](HASIL_KAPASITAS_OPTIMASI.json).

Usulan sesi T5: cadangkan sumber aktual, cocokkan dengan baca balik T10-PRINT-01, pasang hanya perubahan fungsi Monitoring pada Code.gs (SHA-256 kandidat `a668cf1da53f7bb45fc25beb7f4a3250dffa56d081470f56da7420b963988bb5`), baca balik, dan siapkan pemulihan sumber dari cadangan bila runtime gagal. Uji Admin/Viewer dan akses baca bertingkat 1, 5, 10, dan 25 sesi dengan data dummy yang sudah ada. Berhenti jika ada timeout, galat kuota, hasil tidak cocok, atau status commit tidak pasti. Uji beban dengan fixture besar dan penulisan ditunda sampai batas pilot disetujui. Persetujuan spesifik mencakup pemasangan, pemulihan jika gagal, dan uji baca simultan.

Pemasangan T5 disetujui dan baca balik cocok. Uji singkat Data Alat Admin dan Viewer masing-masing mendapatkan 26 laporan, termasuk baris ke-26 di halaman kedua. Kontrol browser hanya memungkinkan verifikasi berurutan pada sesi yang tersedia. Print Admin dan PDF Viewer dari halaman kedua masing-masing menghasilkan 4 halaman dan seluruh 26 laporan, termasuk baris terakhir. XLSX Admin kemudian berhasil diunduh dan dibuka di Microsoft Excel. Berkas memuat 26 laporan dan 10 kolom. Uji serentak, variasi ekspor lainnya, dan kondisi commit masih terbuka. [Catatan T5](t5-kapasitas/HASIL_T5.json).

## Diagnosis 100.000 laporan

Uji lokal terfokus berhasil memuat Data Alat, mengonfirmasi total 100.000 laporan, dan mengambil halaman 1.000. Pemuatan memerlukan 1,93 detik dan halaman terakhir 1,91 detik. Puncak RSS sekitar 790,47 MiB melewati ambang historis benchmark 400 MiB. Rangkaian tiga putaran sebelumnya tetap berstatus timeout. Bukti ini menunjukkan tekanan memori pada jalur baca Data Alat; biaya setiap tahap alokasi belum diprofilkan. [Hasil diagnosis](DIAGNOSIS_KAPASITAS_100000.json). Profil lokal lanjutan menunjukkan RSS naik dari 135,31 menjadi 440,95 MiB saat adaptor in-memory membaca 13 tabel, lalu menjadi 574,81 MiB setelah tabel laporan dibentuk dan diperiksa. Pada run terpisah, puncaknya 816,75 MiB dan snapshot ekspor tidak tersimpan. Halaman terakhir dan ID akhirnya tetap cocok. Angka ini mencakup biaya adaptor dummy dan proses Node; rekam sebagai profil lokal, tanpa menyimpulkan pemakaian memori di Google. [Profil memori](PROFIL_MEMORI_100000.json).

Percobaan efisiensi berikutnya menggabungkan validasi kunci dengan pembentukan baris, melepas referensi tabel mentah setelah dikonversi, dan menghapus pembacaan ulang tabel sesi serta akses dari kueri Monitoring. Sebanyak 101 regresi lulus; 10.000 laporan lulus dalam 3,69 detik dengan RSS 269,50 MiB. Rangkaian 100.000 kembali mencapai 30 detik. Pada uji Data Alat terfokus, puncak RSS turun dari 790,47 menjadi 772,44 MiB, dan dicatat sebagai metrik memori lokal. Perubahan ini baru diuji secara lokal. [Hasil efisiensi memori](HASIL_UJI_EFISIENSI_MEMORI.json).

## Uji ulang kapasitas lokal

Uji ulang 10.000 laporan berhenti pada batas 30 detik. Uji 25 sesi berurutan lulus dalam sekitar 2,24 detik, dengan p95 operasi sekitar 59,76 ms, 25 penulisan, tanpa audit ganda, dan sesi uji dicabut. Kedua uji memakai data dummy lokal dan penyimpanan in-memory. Volume 100.000, akses simultan, dan kapasitas Google masih belum diuji. [Hasil uji ulang](HASIL_KAPASITAS_UJI_ULANG.json).

Satu putaran diagnostik terpisah pada 10.000 laporan menyelesaikan enam tampilan dan pembacaan halaman terakhir dalam sekitar 21 detik, termasuk persiapan data. Operasi terlama adalah pemuatan Data Alat (3,85 detik) dan halaman terakhir (3,83 detik). Hasil ini menunjukkan titik awal untuk profiling. Rangkaian kapasitas tiga putaran masih mencapai batas waktu.

**10 November 2026, Asia/Jakarta: pengujian lokal dijalankan; Tahap 9 belum ditutup.** Instruksi pemilik memulai pengujian lintas fitur, bukan mengubah bukti Google Tahap 6–8 yang masih tertunda. Tahap 10 belum dimulai. Acuan: PRD v2.8 Bagian 5–13, terutama 9/13.3.1–13.3.4; Pedoman Tahap 9; CP-1 SEC/TX/MASTER/VIEW/RESULT/EXPORT/AUDIT/CAP.

## Hasil aktual

- **134 tes regresi lulus, 0 gagal**, termasuk **10 tes integrasi baru**. Provider Sheets sintetis dalam memori, layanan aplikasi sebenarnya. Jumlah tes bukan jumlah skenario CP-1: beberapa tes mengulang fondasi dan instrumen historis. [Regresi lengkap](HASIL_REGRESI.txt), [integrasi baru](HASIL_INTEGRASI.txt), [kode tes](integration.test.cjs).
- **27 kelompok browser lokal lulus, 0 page error**: User 9, Admin/Viewer 10, keluaran/Pengaturan 8. Chrome headless, profil sementara terisolasi, transport JSON dengan bridge lokal. UI memakai build aplikasi yang identik byte dengan build Tahap 8 dan build terpisah Tahap 9. Tidak terhubung ke Google. [User](bukti-browser/suite-6/HASIL.json), [Admin/Viewer](bukti-browser/suite-7/HASIL.json), [keluaran/Pengaturan](bukti-browser/suite-8/HASIL.json).
- Build baru di `build/app/` cocok sumber melalui builder yang sama dengan Tahap 8; ketiga hash identik dengan build T8. Tidak ada perubahan backend/UI produk, manifest/scope atau PRD pada tahap ini. [Versi/hash sumber dan alat uji](VERSI_SUMBER.json), [build](build/BUILD_CHECK.json).

Tes baru mencakup Hapus R2 F1 (41→35 Liter, nama kelompok kembali ke R1), Progres→Selesai→Progres serta perpindahan tanggal, stok tetap terpisah, snapshot ekspor lama tetap utuh; dua urutan save/Logout; pencabutan saat pagination/chunk dan isolasi sesi lain; perubahan palet/nama tanpa penulisan ulang histori; pergantian hari dan rentang aset; hasil commit ambigu/witness; fence tanpa witness; 101 timestamp sama dengan pagination unik lalu Hapus menjadi 100; escaping teks berbahaya dan keluaran galat/audit/receipt tanpa material autentikasi. [Expected/actual dan batas per kasus](MATRIKS_PENERIMAAN.md).

## Volume, sesi dan ukuran keluaran

Uji kapasitas dimulai **setelah** regresi awal 96/96 dan integrasi awal 9/9 lulus. Hasil awal tersebut disimpan terpisah; tes sanitasi ke-10 ditambahkan sesudahnya. [Data pengukuran](HASIL_KAPASITAS.json), [ringkasan eksekusi](HASIL_KAPASITAS.txt), [statistik per operasi](STATISTIK_PER_OPERASI.json).

| Variasi lokal | Hasil aktual | Batas pembuktian |
|---|---|---|
| 100 laporan | Enam view nasional + halaman akhir, masing-masing 3 pengulangan; jumlah/Liter sesuai oracle | 21 pengukuran, p95 gabungan 3,489 ms; RSS puncak 79,41 MiB |
| 1.000 laporan | Variasi yang sama lulus; total 2.500 Liter dan urutan ID tepat | p95 gabungan 56,391 ms; RSS puncak 158,16 MiB |
| 10.000 laporan | **Dihentikan: worker mencapai 30 detik** | Timeout seluruh rangkaian, bukan bukti satu panggilan memakan 30 detik; p95/kelengkapan hasil tidak tersedia |
| 100.000 laporan | **Belum dijalankan** | Gerbang berhenti setelah langkah 10.000 tidak selesai |
| XLSX 1.000/1.001 baris | 1.000 diterima: 37.439 bytes/2 chunk, checksum tepat; 1.001 ditolak utuh | Sampel Data Alat pendek; bukan maksimum bisnis atau seluruh bentuk teks/halaman |
| Print 200/201 baris | 200 diterima: 186.815 bytes/6 chunk; 201 ditolak utuh | HTML yang disiapkan, bukan kertas tercetak/QA visual 200 baris |
| PDF 200/201 baris | Kontrak batas diterima/ditolak sesuai | Provider PDF **stub**, bukan PDF nyata; jangan memakai ukuran/waktunya sebagai kapasitas konversi PDF |
| 1/5/10/25 sesi User berbeda | Login, simpan, replay, baca dan pencabutan sesi lulus; satu audit per mutasi | Dispatch **berurutan**, bukan pengguna simultan; antrean ScriptLock/throughput Google tidak diukur |

Generator volume membentuk 29 kolom/relasi/META langsung sebagai fixture F4; semua laporan Selesai, timestamp sama, Liter 1,25×2=2,50. Ini pengukuran baca/proyeksi, bukan throughput penulisan 1.000 laporan. Hanya cakupan nasional enam view dan halaman akhir yang dibenchmark, bukan semua kombinasi wilayah/filter. Jam operasional fixture mengikuti F1 (Juni 2026), berbeda dari tanggal eksekusi bukti.

Durasi diukur Node lokal, sampel kecil; p50/p95 gabungan mencampur jenis operasi sehingga statistik per operasi disediakan terpisah. RSS adalah puncak proses Node, bukan memori Apps Script. Batas pengaman worker 30 detik/heap 512 MiB; setelah worker sukses, hentikan peningkatan bila maksimum panggilan >3 detik atau RSS >400 MiB. Kuota Google tidak diukur. Semua batas ekspor prototipe tetap 1.000/200 baris, 1 MiB, 240 detik; tidak dinaikkan dari hasil ini.

## Temuan dan penghalang

1. **T9-CAP-01 — terbuka:** rangkaian volume 10.000 tidak selesai dalam anggaran 30 detik. Belum ada bukti kapasitas 10.000/100.000. Pemeriksaan sumber menunjukkan pencarian relasi/META berulang melalui `U_.one` yang memindai array; ini kandidat biaya yang perlu diprofilkan, bukan akar timeout yang sudah dibuktikan. Anggaran eksekusi lanjutan harus dicatat beserta hasilnya. Optimasi berikutnya harus menjaga validasi, otorisasi, snapshot, histori, commit dan audit lalu diuji ulang.
2. **T9-TEST-01 — ekspektasi tes lama diperbaiki:** suite browser T7 gagal karena mengharapkan tombol Excel nonaktif, sesuai keadaan sebelum implementasi T8. T9 menuntut tombol aktif sesudah hasil sah. Bukti gagal tetap di [hasil awal](HASIL_BROWSER_7_AWAL.txt); penyesuaian terarah pada `browser-worker.cjs` kemudian lulus. Sumber/bukti T7 asli tidak diubah. Penyesuaian lain hanya entry login portal, source harness terbaru dan tujuan bukti/build.
3. **T9-GOOGLE-01 — terblokir:** pemeriksaan CUA `getState()` pada run ini mengembalikan `browsers=[]` dan `The browser access host is unavailable`. Chrome lokal headless berhasil setelah dijalankan dengan profil sementara di luar sandbox; hal itu tidak memulihkan kontrol Google. Tidak ada pemasangan source, resource, scope, sesi atau mutasi Google baru. Target/akun/akses privat/source terkini/pending commit Google belum diverifikasi; pending commit **unknown/null**, bukan false.

Belum diuji lengkap: CAP-02 simultan 1→5→10→25 pada layanan Google; CAP-03 pertumbuhan log/receipt/sesi terpisah; semua kombinasi role/filter/Unicode/whitespace; seluruh perangkat/browser/keyboard/koneksi lambat CAP-05; Excel native dan pembaca kedua untuk berkas terbaru; konversi PDF Google; penerimaan runtime Google tahap 6–9. QA 56 halaman PDF lokal Tahap 8 tetap bukti historis, tidak dihitung sebagai render baru tahap ini.

## Penutupan run dan gerbang

Uji positif dan benchmark memeriksa fence kosong. Kasus negatif T9-07 sengaja mempertahankan fence yang tidak dapat diselesaikan pada fixture dalam memori, lalu fixture dibuang; tidak ada penghapusan fence untuk memaksa lulus. Sesi benchmark baru diverifikasi tercabut, sesi pembanding tetap sah. Browser/profil sementara ditutup oleh harness; fixture lain habis bersama proses. **Tidak ada sesi Google baru**, sehingga tidak ada cleanup Google baru yang diklaim berhasil. Pemulihan/readback dan pending=false di Google tidak dapat dibuktikan pada run ini.

`CAKUPAN_CP1.json` menginventarisasi 120 ID dan sebagian rujukan bukti lokal. Status skenario lengkap tidak dinaikkan menjadi Lulus; inventaris bukan klaim bahwa seluruh variasi sudah dipetakan atau diuji. Bukti Tahap 5–8 dipertahankan. Penutupan Tahap 5 oleh pemilik tidak dibuka kembali; risiko historis Logout tidak dinyatakan ditemukan penyebabnya oleh tes lokal baru.

**Tahap 9 belum selesai untuk penyerahan/pilot.** Lanjutkan dari pemulihan kontrol Google dan verifikasi sasaran TEST_DUMMY yang disetujui, backup/bandingkan sumber sebelum pemasangan, lalu fungsi dasar runtime, konversi keluaran dan cleanup/readback. Beban Google hanya sesudah fungsi dasar Google lulus dan batas/tindakan pengujiannya jelas; persetujuan T5 tidak digunakan untuk membuat resource baru. Volume besar, simultan, dan metadata yang tertunda tetap terbuka. Tidak memulai Tahap 10 atau deployment operasional.

## Menjalankan ulang

```sh
node tools/build-stage9.cjs
node --test uji-coba/tahap-9/integration.test.cjs
node --test uji-coba/tahap-9/*.test.cjs uji-coba/audit-tahap-7/batas.test.cjs uji-coba/tahap-8/*.test.cjs uji-coba/tahap-7/*.test.cjs uji-coba/tahap-6/*.test.cjs uji-coba/tahap-5/tests/*.test.cjs uji-coba/perbaikan-audit-fondasi/runtime/runtime.test.cjs uji-coba/isolasi-internal-error-t5/runtime/runtime.test.cjs uji-coba/logout-diagnostic-t5/runtime/runtime.test.cjs uji-coba/perbaikan-respons-logout-t5/runtime/runtime.test.cjs
node uji-coba/tahap-9/browser-worker.cjs 6
node uji-coba/tahap-9/browser-worker.cjs 7
node uji-coba/tahap-9/browser-worker.cjs 8
node uji-coba/tahap-9/capacity.cjs
node uji-coba/tahap-9/finalize.cjs
```

Simpan stdout/stderr tiap perintah ke bukti baru bila mengulang; jangan menimpa hasil historis untuk menyembunyikan kegagalan. Finalizer memeriksa file bukti yang sudah ditulis dan hash, bukan menjalankan pengujian. Tidak memasang dependensi baru.
