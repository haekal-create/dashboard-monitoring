# Matriks pelaksanaan Tahap 9 — 10 November 2026

Semua **Lulus lokal** hanya berlaku pada variasi yang benar-benar dijalankan. Tiap tes memakai fixture DATA DUMMY terisolasi melalui harness sumber terbaru. Clock F1 = Juni 2026, eksekusi bukti = 10 November 2026. Build/hash pada VERSI_SUMBER.json. Google: Terblokir. Rujukan CP-1 tidak berarti seluruh variasi ID selesai.

| ID / rujukan | Langkah dan expected | Actual | Status / bukti |
|---|---|---|---|
| T9-01; VIEW-11, AUDIT-03 | F1→Hapus R2→ubah Progres/Selesai/tanggal; dashboard dan histori menyesuaikan, stok tetap; ekspor lama utuh | Liter nasional 41→35→39→35, bulan45; nama kembali R1; snapshot lama16; stok3; laporan/relasi/META masing-masing7 aktif; replay Hapus audit1 | Lulus lokal; integration.test.cjs, HASIL_INTEGRASI.txt |
| T9-02/a,b; AUTH-11/13 | Dua urutan save vs Logout, ulangi capability; sesi lain tetap | Save dahulu tersimpan1; Logout dahulu menolak save; audit mutasi1/0; sesi lain sah | Lulus lokal; dua tes |
| T9-03; SEC-05/06 | Ambil artifact/page Viewer, cabut sesi, minta chunk/page lagi; sesi Viewer lain tidak mengambil paket lama | Sesi lama SESSION_EXPIRED; sesi baru FORBIDDEN pada paket lama; halaman baru sah; audit ekspor1 | Lulus lokal |
| T9-04; MASTER-03/06, RESULT-08 | Palet/nama berubah sesudah load; page lama ditolak, ekspor snapshot lama tetap | RESULT_STALE; warna baru setelah reload; laporan tidak berubah; nama historis BBM tetap | Lulus lokal |
| T9-05; MASTER-09, RESULT-07 | Jadwal Hapus besok, lewati tengah malam, ekspor lama lalu input susulan/hari H | RESULT_EXPIRED; stok3→2; susulan12 diterima; tanggal13 ASSET_OUT_OF_RANGE | Lulus lokal; clock terkontrol |
| T9-06; TX-09, AUDIT-03 | Hilangkan witness read setelah commit ekspor, verifikasi request sama, replay | UNKNOWN/VERIFY_ONLY; status COMMITTED; artifact sama dapat diambil; audit1; fence kosong setelah resolusi | Lulus lokal; fault injection |
| T9-07; TX-09 | Provider gagal sebelum batch; verifikasi/retry aksi yang sama | COMMIT_UNKNOWN; semua sheet tetap; fence tetap, tidak dibersihkan | Lulus lokal negatif; bukan cleanup Google |
| T9-08; VIEW-14, RESULT-02/03 | 101 timestamp sama, page25→5 halaman; Hapus record halaman akhir; ekspor lama/reload | 101 ID unik terurut; page lama stale; ekspor lama101; reload100; BBM250 | Lulus lokal; fixture F4 langsung |
| T9-09; SEC-07/08, AUDIT-05 | Teks script/formula-like, error provider, parameter range asing; periksa HTML/log/receipt | HTML escaped, sentinel rahasia tidak terekspos, INVALID_REQUEST, laporan tidak berubah | Lulus lokal; subset field/input |
| Regresi lintas tahap | Jalankan fondasi, layanan6/7/8, batas tambahan dan regresi Logout historis | 134/134; termasuk10 tes baru | Lulus variasi lokal; HASIL_REGRESI.txt; bukan134 ID CP-1 |
| Browser User | Login→nol/koma→Selesai+Batal→respons hilang→Edit→dua tab→Hapus→Rekap→Logout/expired | 9 kelompok PASS, 0 page error | Lulus lokal; bukti-browser/suite-6/ |
| Browser Admin/Viewer | Enam halaman, F1, drilldown, Detail29, Rekap23, tren, respons terlambat/gagal, mobile/role User | 10 kelompok PASS setelah koreksi ekspektasi lama tombol Excel | Lulus lokal; suite-7; kegagalan awal disimpan |
| Browser keluaran/Pengaturan | Unduh/retry/checksum/chunk rusak/Print/Log/reset/ganti Admin unknown/Viewer/create pertama | 8 kelompok PASS, 0 page error | Lulus lokal; suite-8 |
| CAP-01/a,b | Fixture100/1000,6 view nasional+last page,3 pengulangan; oracle count dan2,50×N | Count/Liter/urutan cocok, waktu/memori tersimpan | Lulus lokal terbatas; HASIL_KAPASITAS.json |
| CAP-01/c | Rangkaian10.000 dalam worker30 detik | Dihentikan timeout; hasil lengkap/p95 tidak tersedia | Gagal menyelesaikan benchmark dalam anggaran; T9-CAP-01 terbuka |
| CAP-01/d | 100.000 hanya jika langkah sebelumnya selesai | Tidak dijalankan sesudah10.000 timeout | Belum diuji; safety gate |
| CAP-02/subset | 1/5/10/25 sesi berbeda; login/tulis/replay/baca/cabut | Semua aksi berurutan tepat; tidak ada audit ganda; sesi benchmark tercabut | Lulus subset lokal; **bukan simultan** |
| CAP-02/simultan | 1/5/10/25 pengguna serentak, lock/timeout/kuota nyata | Tidak dijalankan pada Google | Terblokir kontrol browser/prasyarat runtime |
| CAP-03 | Pertumbuhan log/receipt/sesi independen dengan ukur indeks/scan | Tidak dijalankan terpisah | Belum diuji |
| CAP-04/subset, EXPORT-10/11 | Data Alat100/200/201/1000/1001; bytes/checksum dan penolakan utuh/replay | XLSX1000 diterima1001 ditolak; Print200 diterima201 ditolak; audit penolakan1 | Lulus lokal; PDF hanya kontrak stub; bukan batas semua renderer/teks |
| CAP-05/subset | Chrome headless desktop1440×1000/mobile390×844, alur User/Admin/Viewer | Alur/tabel/role diperiksa oleh27 kelompok | Lulus subset lokal; seluruh browser/keyboard/koneksi lambat belum diuji |
| CAP-06 | Review bukti negatif, batas, prasyarat dan risiko | Status terbuka dinyatakan; belum ada keputusan pilot pemilik | Dokumentasi review tersedia; penerimaan pilot belum diuji/disetujui |
| Google Tahap6–9; EXPORT-07/08 | Runtime, PDF Google, Excel native/pembaca lain, hak akses/cleanup/readback | Browser host unavailable; tidak ada mutasi Google baru; source/privat/pending belum diverifikasi | Terblokir untuk Google; pembaca native belum diuji |

Rincian 120 ID CP-1: [inventaris](CAKUPAN_CP1.json). Tidak mengubah status rancangan CP-1 atau mengklaim seluruh aplikasi lulus. Tidak ditemukan cacat bisnis baru pada variasi fungsional yang lulus; timeout kapasitas dan penghalang eksternal tetap terbuka.
