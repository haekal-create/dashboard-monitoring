# Matriks penerimaan Tahap 6 — 10 November 2026

Semua hasil di bawah menggunakan provider tiruan lokal. **Seluruh variasi Google build Tahap 6: BELUM DIUJI.** ID CP-1 menunjukkan keterkaitan, bukan kelulusan seluruh skenario lintas role/halaman. Bukti: HASIL_REGRESI.txt, reports.test.cjs, client.test.cjs, report-validation.test.cjs, browser.cjs dan bukti-browser/HASIL.json.

| Rujukan / variasi | Expected | Actual lokal | Batas |
|---|---|---|---|
| Akses User A/B, Admin/Viewer | Hanya Kebun sesi, tanpa mutasi Admin/Viewer | PASS layanan: baca/Edit/Hapus/UPDATE/DELETE lintas Kebun ditolak, aset Kebun lain ditolak, view Admin/Viewer ditolak, scope tambahan ditolak | Google belum diuji |
| FORM-01/02/04 | Nol sah, koma, half-up, sukses reset alat tetap tanggal | PASS domain/layanan/browser: 0 dan 1,01×0,50=0,51 | Semua batas agregasi nasional belum diuji |
| FORM-03/05/06/07 | Blank/format salah/overflow ditolak, pilihan independen, optional/Unicode | PASS 24 kombinasi, format/produk/tahun, sebagian batas teks/Unicode | Bukan seluruh field maksimum+1 pada browser |
| FORM-08, MASTER-09 | Tanggal susulan sah dan H eksklusif | PASS layanan: tanggal 9 sebelum H10 sah; tanggal10/start-1 ditolak; kartu menurut waktu submit | Google memakai jam server sah, belum dilakukan |
| FORM-09, TX-06 | Konfirmasi Selesai/Hapus dan Batal tanpa mutasi | PASS server digest dan browser Batal/konfirmasi | Seluruh pergantian status belum diuji satu per satu |
| FORM-11/12, TX-01/07 | UPDATE identitas/inputtime tetap; input identik beda ID sah; replay setelah Hapus tidak restore | PASS layanan; Edit browser tetap Monitoring; laporan/relasi/META dihapus bersama | Bukan audit pemulihan/Undo |
| TX-02/09/11/14 | Tidak ada batch parsial/audit sukses palsu | PASS provider BATCH_BEFORE/AFTER/WITNESS_LOST dan penolakan batch audit, fence tidak dibersihkan tanpa witness | Simulasi lokal; bukan fault Sheets nyata atau semua titik subrequest |
| TX-03/04/05 | Replay tunggal, mismatch ditolak, versi lama konflik | PASS layanan/adapter/browser dua sesi/tab; request lama tidak restore | Interleaving lokal terurut, bukan seluruh race provider |
| TX-08/13, hasil belum pasti | Status aksi sama; tidak ada CREATE pengganti | PASS browser respons simpan dan status pertama hilang; Simpan beku lalu verifikasi receipt sama | Respons dibuang terkontrol, bukan pemutusan jaringan nyata |
| MASTER-14/15 dan label/rentang | Label perlu ditinjau; jadwal/rentang diperiksa saat simpan; nama historis tetap | PASS layanan label stale, benturan jadwal/laporan, UPDATE nama historis | Tidak semua urutan Nonaktif vs simpan diuji khusus laporan |
| VIEW-02/04/05 | Filter, 5/12 kolom, kartu 7, tanggal8 lima, 7/1/6 status; pagination stabil | PASS oracle User F1, browser kolom/kartu; 101 laporan tanpa duplikasi antarhalaman; cache stale/hilang ditolak | Penyimpanan filter ada, seluruh transisi refresh belum diuji browser |
| Sesi/Logout/R-LOGOUT-01 | Respons lama ditolak, expired tutup data, uncertain Logout tidak klaim server sukses | PASS adapter stale response, pembersihan auth/Remember/capability sama, sesi lain tetap; browser Logout/expired | Penyebab historis tetap belum terbukti; browser uncertain Logout belum diinjeksi tersendiri |

Skenario belum dicakup tidak dinaikkan menjadi Lulus pada checklist CP-1. Tidak ada hasil Google atau kapasitas produksi yang disimpulkan dari paket ini.
