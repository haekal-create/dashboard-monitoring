# Matriks bukti Tahap 7 — 10 November 2026

Status berikut hanya untuk variasi yang dijalankan secara lokal. **Seluruh variasi Google build ini: BELUM DIUJI.** Tidak mengubah status awal seluruh skenario CP-1 menjadi Lulus.

| Rujukan / variasi | Expected | Actual | Batas |
|---|---|---|---|
| VIEW-06/07: Executive F1 nasional/A, periode berubah, wilayah Nonaktif | BBM/Kondisi dari Selesai; aset posisi hari ini terpisah | PASS layanan: 41/36 Liter, 3/2 aset, A Kondisi 2/1/0/1; seluruh Juni 51, stock tetap; Nonaktif tidak mengurangi aset | Pergantian hari cache belum diuji khusus paket ini |
| VIEW-08: Dashboard Alat | Sel Kondisi, total, subtotal, grafik dan Lihat Data konsisten | PASS layanan/browser: GENSET A 3 laporan, Kondisi 1/1/0/1, stok GENSET A 1; drilldown Ringan satu laporan, Selesai tetap | Semua kondisi drilldown belum diuji browser satu per satu |
| VIEW-09: Data/Detail | Dua status, 11 kolom layar, Detail29 baca-saja | PASS layanan/browser: enam baris tanggal8 nasional, satu Progres/lima Selesai; tidak ada Simpan/Edit/Hapus di Detail | Detail diubah/dihapus setelah daftar belum diinjeksi pada browser |
| VIEW-10: Rekap Alat | 23 kolom Selesai, kerusakan utuh, No berlanjut, sort wilayah numerik | PASS layanan/browser: lima baris tanggal8, teks kerusakan utuh, pagination No 3 pada halaman2, CRO2 sebelum10 | Keterbacaan PDF/Print dan Excel belum dibuat |
| VIEW-11: Rekap BBM F1 | Empat kelompok, termasuk nol; nama dari input terbaru, tie ID | PASS layanan: 16/0/20/5, nama R2, Progres/master/update diabaikan, tie ID menaik | Semua variasi perubahan kelompok melalui UPDATE/Hapus belum diuji tersendiri |
| VIEW-12: Dashboard BBM | Liter Jenis=Rincian=total; kontribusi positif; tren bersyarat | PASS layanan/browser: 41 total, 4 kontribusi tanggal8; Juni51/6; Kuartal3bulan, Tahun12bulan; date menutup tren | Perbandingan file keluaran belum tersedia |
| VIEW-02/03 dan hierarki | Filter per halaman, default sesuai halaman; konflik ditolak/diselaraskan | PASS browser default Executive hari12 dan BBM bulan/kuartal; layanan tolak hierarki/tanggal/field/klasifikasi palsu | Seluruh kombinasi cascade/refresh preferensi belum diuji browser |
| Kategori dinamis/sort | Seluruh Rincian termasuk nol dan kategori24 pada urutan Jenis; CRO numerik | PASS layanan kategori24 sebelum Alat Berat; nol tetap; CRO2 sebelum10 pada dua Rekap | Bukan pengujian 100.000 laporan |
| Hasil terverifikasi | Descriptor satu sesi, halaman konsisten; stale/hilang/expired meminta reload | PASS layanan cross-session, revisi berubah, cache hilang, sesi habis; browser respons reload lama diabaikan | Cache eviction Google dan semua interleaving belum diuji |
| Gagal bukan nol | Data cacat/angka tidak aman/read gagal ditolak | PASS layanan overflow/Nonaktif/empty valid; browser read error menutup KPI lalu reload berhasil | Injeksi lokal, bukan kegagalan Sheets nyata |
| Akses dan nonmutasi | User ditolak nasional; Viewer baca-saja; baca tidak mengubah sheet | PASS layanan seluruh view/detail/references dan sumber sebelum/sesudah baca identik; browser Viewer mobile dan User router terpisah | Tidak menyatakan seluruh fitur pengelolaan Admin tersedia |
| Ekspor | Hanya hasil sah, tidak ada sukses palsu | Tombol Excel/PDF/Print nonaktif | BELUM DIIMPLEMENTASIKAN — Tahap8 |

Bukti: HASIL_REGRESI.txt, monitoring.test.cjs, browser.cjs, bukti-browser/HASIL.json dan build/BUILD_CHECK.json. Fixture hulu tetap data sintetis; tanggal terkontrol lokal bukan tanggal Google yang boleh dipaksakan ke server nyata.


## Audit tambahan pada source terbaru

[Hasil tambahan dan batas](../audit-tahap-7/README.md) membuktikan pergantian hari, perubahan anggota/nama BBM, Detail terbaru/hilang, stale palet dan isolasi descriptor sesi secara lokal; seluruh Kondisi termasuk nol diuji browser. Source sudah mencakup Tahap 8. Angka/status pada tabel historis di atas tidak ditulis ulang sebagai hasil build lama. Variasi Google tetap belum diuji dan Tahap 7 belum ditutup.
