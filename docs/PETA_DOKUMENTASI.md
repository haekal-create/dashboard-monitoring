# Peta Dokumentasi — Monitoring Alat Berat v2.8

Pembaruan editorial 31 Oktober 2026. PRD v2.8 tetap acuan kebutuhan aktif; tidak ada perubahan keputusan produk.

| Acuan | Tanggung jawab |
|---|---|
| [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) | Kebutuhan aktif, akses, alur, skema dan perilaku |
| [Pedoman UI](DESAIN_UI.md) | Ketentuan visual wajib PRD 13.1–13.1.2 |
| [Desain Teknis](DESAIN_TEKNIS.md) dan adendum DT-2/DT-3/[DT-4](ADENDUM_TEKNIS_TAHAP_6.md)/[DT-5](ADENDUM_TEKNIS_TAHAP_7.md)/[DT-6](ADENDUM_TEKNIS_TAHAP_8.md) | Rancangan dan hasil teknis sesuai revisinya |
| [Checklist](CHECKLIST_PENGUJIAN.md) | Skenario dan pembuktian, termasuk skenario minimum asli PRD |
| [Peta blok PRD](PETA_BLOK_PRD.md) | Penelusuran setiap blok baseline ke lokasi setelah restrukturisasi |
| [Pedoman Pengembangan](../PANDUAN_PENGEMBANGAN.md) | Urutan dan batas tahap |
| [README](../README.md) | Status aktual |
| [UI Master Admin](ADENDUM_UI_MASTER_ADMIN.md) dan [bukti lokal](../uji-coba/ui-master-admin/README.md) | Pelaksanaan PRD Bagian 10, integrasi endpoint existing, hasil lokal dan batas Google/UAT |
| [Bukti Tahap 9](../uji-coba/tahap-9/README.md) dan [matriks](../uji-coba/tahap-9/MATRIKS_PENERIMAAN.md) | Hasil aktual lintas fitur/kapasitas lokal, inventaris CP-1 dan gerbang Google yang belum terpenuhi |
| [Paket Tahap 10](../uji-coba/tahap-10/README.md) | Rencana UAT, peserta/peran, panduan, lembar hasil kosong, temuan persiapan dan gerbang persetujuan operasional terpisah |
| [AGENTS](../AGENTS.md) | Aturan kerja lokal |
| [Riwayat](RIWAYAT_KEPUTUSAN.md) | Lampiran B asli dan keputusan #1–#167, bersifat historis |
| [PRD sebelum restrukturisasi](arsip/PRD_v2_8_sebelum_restrukturisasi.md) | Salinan identik untuk menelusuri audit historis |

## Pemetaan perubahan

| Lokasi awal | Lokasi kini | Tindakan |
|---|---|---|
| Lampiran B, termasuk B.1 dan B.2 | [Riwayat](RIWAYAT_KEPUTUSAN.md) | Dipindahkan utuh; PRD menyimpan pengantar dan tautan |
| 13.1–13.1.2 | PRD dan [Pedoman UI](DESAIN_UI.md) | Dipindahkan utuh ke Pedoman UI; PRD menyimpan ringkasan dan rujukan |
| 7.6.8, 8.7, 10.2.6, 10.5.6, 11.4, 12.4 dan tabel 13.3.4 | [Checklist](CHECKLIST_PENGUJIAN.md#lampiran--skenario-minimum-dari-prd-v28) | Baris skenario dan hasil utuh; ID dan status awal ditambahkan; PRD menyimpan ringkasan |
| 13.3.1–13.3.3 | [Desain Teknis](DESAIN_TEKNIS.md#lampiran--ketentuan-teknis-prd-v28) | Ketentuan yang telah disetujui dipindahkan utuh sebagai lampiran wajib; PRD menyimpan ringkasan |
| Bagian 16 | [Pedoman Pengembangan](../PANDUAN_PENGEMBANGAN.md#lampiran--fase-pengembangan-prd-v28) | Tabel dan catatan fase dipindahkan utuh; PRD mempertahankan ringkasan |
| Bagian 17 | PRD | Status aktual ditautkan ke README; catatan finalisasi ditandai historis |
| Bagian lain dan Lampiran A | PRD | Dipertahankan |

Hash SHA-256 PRD sebelum restrukturisasi: `0a28fd5eec26ef6eb9d90ad02670e83450217635e42b242f8f52a294c69d489b`. Hash dan nomor baris pada bukti audit historis merujuk salinan arsip, bukan PRD yang direstrukturisasi.

Skenario minimum asli ditambahkan terpisah dari 120 skenario CP-1, dengan ID DOC dan status awal Belum diuji; status historis tidak berubah. Tidak ditemukan baris CP-1 yang memuat redaksi lengkap skenario sekaligus hasil yang sama; kemiripan atau cakupan parsial bukan bukti kesetaraan kasus. Ketentuan teknis PRD yang dipindahkan tetap wajib dan lebih tinggi daripada pilihan implementasi DT. Peta setiap blok baseline tersedia pada [Peta Blok PRD](PETA_BLOK_PRD.md). Referensi nomor bagian PRD tetap berlaku.

## Indeks lokasi bagian awal

Setiap heading di bawah merujuk lokasi ketentuan sesudah perapihan; isi yang masih di PRD dipertahankan pada heading yang sama.

| Heading awal | Lokasi |
|---|---|
| Daftar Isi | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 1. Latar Belakang & Tujuan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 2. Ruang Lingkup | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| Termasuk dalam lingkup (in-scope) dokumen ini | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| Tidak termasuk (out-of-scope) pada dokumen versi ini | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 2.1 Keputusan Arsitektur: Database Tetap Google Sheets | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 3. Ringkasan Keputusan Aktif | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 4. Definisi & Istilah | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 5. Peran Pengguna & Hak Akses (RBAC) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 5.1 Ringkasan 3 Peran | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 5.2 Matriks Hak Akses Detail | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 5.3 Struktur Akses: Kebun (login) vs. Regional (struktur & filter) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 5.4 Batas Admin pada Laporan Operasional (revisi 19 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 6. Arsitektur Informasi — Sidebar Navigasi | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 6.1 Navigasi Mobile (baru v2.7) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 6.2 Logout — Cakupan Sesi dan Konsistensi Aksi | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 6.3 Parameter Sesi dan Remember Login | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 6.4 Keadaan Filter Saat Berpindah Halaman — Keputusan #144 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7. Modul 1 — Monitoring Alat Berat | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.1 Tujuan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.2 Prinsip Data: Catatan Operasional Harian | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.3 Struktur Data — Tabel `DATA_MONITORING_ALAT_BERAT` (29 kolom) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.3.1 Penyimpanan Relasi Laporan–Aset — Sheet Penghubung Final (#89) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.4 Validasi Form | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.4.1 Format Angka Indonesia | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.4.2 Mempertahankan Isian & Penanganan Kegagalan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.4.3 Konfirmasi Simpan Progres/Selesai | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.4.4 Pencegahan Kiriman Ganda — Poin F | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.4.5 Perlindungan Edit dari Form Lama / Dua Tab | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.4.6 Perilaku Setelah Simpan Berhasil | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.4.7 Keadaan Awal Input Harian — Keputusan #143 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.4.8 Batas Tahun, Teks dan Hasil Perhitungan — Keputusan #149–#151 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.5 Aturan Bisnis — Auto-Mapping Rincian → Jenis Alat (Master Dinamis, #127) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.5.1 Pengisian Identitas Alat & Estimasi Kebutuhan BBM | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.6 Executive Dashboard — Ringkasan Aset Saat Ini & Laporan Periode (revisi 22 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.6.1 Aturan Global Filter & Periode Data Harian (revisi 18 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.6.2 Tanpa Search dalam Lingkup Saat Ini | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.6.3 Dashboard Monitoring Alat Admin/Viewer — Matriks Rincian & Kondisi (disepakati 19 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.6.4 Data Monitoring Alat Admin/Viewer — Catatan Individual & Detail (disepakati 19 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.6.5 Rekap Monitoring Alat Admin/Viewer — Laporan Individual Lengkap Selesai (revisi 22 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.6.6 Filter & Default Monitoring Alat Admin/Viewer (disepakati 19 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.6.7 Batas Data, Pemuatan, Pagination & Keluaran Monitoring (disepakati 19 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.6.8 Skenario Verifikasi Monitoring Alat Admin/Viewer | [Checklist](CHECKLIST_PENGUJIAN.md#skenario-prd-7-6-8) dan ringkasan PRD |
| 7.7 Logika Status Penginput Alat Berat (Selesai/Progres) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.8 Alur Data (End-to-End) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.9 Data Monitoring User Kebun — Filter, Edit & Hapus Permanen (revisi 18 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 7.10 Rekap Monitoring User Kebun — Tampilan & Urutan Final (revisi 18 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8. Modul 2 — Monitoring BBM Alat Berat (penajaman #109–#111, 22 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.1 Prinsip | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.2 Perhitungan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.3 Dua Submenu dan Batas Fungsinya | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.4 Filter dan Default Dashboard BBM/Rekap BBM — Keputusan #109 & #111 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.5 Rekap BBM — Enam Kolom dan Agregasi Harian per Type | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.5.1 Pemilihan Nama Kebun pada Kelompok Rekap BBM — #137 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.6 Grafik Dashboard BBM — Disetujui #110 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.7 Skenario Verifikasi Minimum untuk #109–#111 | [Checklist](CHECKLIST_PENGUJIAN.md#skenario-prd-8-7) dan ringkasan PRD |
| 8.8 Penyajian Awal, Penghitung dan Header — Persetujuan #111 A/B | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.9 Pemuatan, Pengurutan dan Pagination — Persetujuan #111 C/D | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.10 Excel, PDF dan Print — Persetujuan #111 E | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 8.11 Status Persetujuan BBM dan Pekerjaan Implementasi | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 9. Keluaran Laporan — Tanpa Navigasi Terpisah | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 9.1 Penghapusan Modul Laporan & Analisis — Keputusan #113 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 9.2 Keluaran Tetap pada Halaman Masing-Masing | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 9.3 Hak Akses dan Konsistensi Keluaran Tetap | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10. Modul 4 — Master Data | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.1 Master CRO — Data Awal Resmi dan Penambahan CRO | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2 Master Alat Kebun — Satu Baris per Aset (revisi 22 Oktober 2026) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2.1 Bentuk halaman & tambah aset oleh Admin | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2.2 Identitas, pembeda, dan penyimpanan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2.3 Hubungan dengan User Kebun | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2.4 Jumlah aset pada halaman Admin/Viewer | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2.5 Batas Proyek & Pekerjaan Teknis Sebelum Implementasi | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2.6 Skenario verifikasi minimum Master & dropdown | [Checklist](CHECKLIST_PENGUJIAN.md#skenario-prd-10-2-6) dan ringkasan PRD |
| 10.2.7 Hapus Aset pada Tanggal Berlaku — Keputusan #86 & #90 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2.8 Ubah/Batalkan Jadwal Hapus Sebelum Berlaku — Keputusan #93 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2.9 Koreksi Terbatas Master Alat — Keputusan #94 (Admin A) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.2.10 Perpindahan Melalui Dua Aksi Manual — Keputusan #106 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.3 Perlindungan Histori Master Wilayah — Keputusan #95 (Admin B) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.4 Master Wilayah dan Akses User Kebun Terpadu | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.4.1 Bentuk Halaman Disetujui — Keputusan #114 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.4.2 Tambah Kebun dan Password dalam Satu Form — Keputusan #115 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.4.3 Pemisahan Data, Keamanan dan Batas Penggabungan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.4.4 Batas Keputusan dan Pembahasan Berikutnya | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.4.5 Kode dan Tindakan Wilayah — Persetujuan A/B (#117–#118) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.4.6 Status Wilayah, Status Akses dan Dampak Induk — Persetujuan C (#119) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.4.7 Reset Password User Kebun — Persetujuan D (#120) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.4.8 Penegasan Review Kode, Nama dan Urutan Penyimpanan — #122–#124 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.5 Master Rincian Alat — Tambah Rincian dan Ubah Warna | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.5.1 Navigasi dan Isi Halaman | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.5.2 Tambah Rincian Alat dan Hubungannya dengan Aset | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.5.3 Ubah Warna, Pratinjau dan Konsistensi Tampilan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.5.4 Urutan Rincian Dinamis pada Seluruh Pemakai Referensi | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.5.5 Batas Tindakan dan Referensi Dropdown Internal | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 10.5.6 Skenario Verifikasi Minimum | [Checklist](CHECKLIST_PENGUJIAN.md#skenario-prd-10-5-6) dan ringkasan PRD |
| 11. Modul 5 — Log Aktivitas | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 11.1 Halaman, Filter dan Pemuatan Log | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 11.2 Makna Aktor, Hasil dan Jejak Penghapusan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 11.3 Batas Keluaran, Penyimpanan dan Implementasi | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 11.4 Skenario Verifikasi Minimum Log | [Checklist](CHECKLIST_PENGUJIAN.md#skenario-prd-11-4) dan ringkasan PRD |
| 12. Modul 6 — Pengaturan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 12.1 Perlindungan Akses Admin Aktif — Keputusan #96 (Admin C) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 12.2 Ganti Password Admin — Keputusan #97 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 12.3 Tanpa Pemulihan Password Admin & Dampaknya — Keputusan #97 | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 12.4 Skenario Verifikasi Minimum Akses/Password Admin | [Checklist](CHECKLIST_PENGUJIAN.md#skenario-prd-12-4) dan ringkasan PRD |
| 12.5 Buat Akses dan Reset Password Viewer di Pengaturan | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 12.6 Ketentuan Password | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 12.7 Pembatasan Percobaan Login | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 12.8 Penyiapan Awal Database Baru dan Admin Pertama | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 13. Kebutuhan Non-Fungsional, UI/UX & Standar Teknis | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 13.1 UI / UX dan Aturan Warna | [Pedoman UI](DESAIN_UI.md) dan ringkasan PRD |
| 13.1.1 Token Turunan Wajib (baru v2.7) | [Pedoman UI](DESAIN_UI.md) dan ringkasan PRD |
| 13.1.2 Logo Perusahaan — Keputusan #167 | [Pedoman UI](DESAIN_UI.md) dan ringkasan PRD |
| 13.2 Standar Clean Code | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 13.3 Landasan Teknis Implementasi dan Pengujian Bertahap | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 13.3.1 Metadata Terpisah dan Commit Konsisten | [Desain Teknis](DESAIN_TEKNIS.md#ketentuan-prd-13-3-1) dan ringkasan PRD |
| 13.3.2 Paket Hasil dan Verifikasi Layar, Pagination dan Ekspor | [Desain Teknis](DESAIN_TEKNIS.md#ketentuan-prd-13-3-2) dan ringkasan PRD |
| 13.3.3 Penyiapan Database dan Admin Awal Satu Kali | [Desain Teknis](DESAIN_TEKNIS.md#ketentuan-prd-13-3-3) dan ringkasan PRD |
| 13.3.4 Checklist Pengujian per Tahap | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) dan [tabel skenario](CHECKLIST_PENGUJIAN.md#skenario-prd-13-3-4) |
| 14. Model Data (Ringkasan Entitas) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 15. Aturan Bisnis Kunci (Rangkuman) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| 16. Usulan Fase Pengembangan | [Pedoman Pengembangan](../PANDUAN_PENGEMBANGAN.md#lampiran--fase-pengembangan-prd-v28) dan ringkasan PRD |
| 17. Status Akhir Dokumen | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| Lampiran A — Peta Koreksi Mockup UI (baru v2.7) | [PRD](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) |
| Lampiran B — Riwayat Revisi dan Jejak Keputusan | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| B.1 Riwayat Revisi | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| B.2 Jejak Keputusan #1–#167 | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Dari revisi v2.1 (final, tidak berubah) | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Baru pada v2.2 | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Baru pada v2.3 (Final) | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Baru pada v2.4 (Final) | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Baru pada v2.5 (Final) | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Baru pada v2.6 (Final) | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Baru pada v2.7 (Final — resolusi konflik PRD vs mockup UI) | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Revisi 17 Oktober 2026 — Input Identitas Alat Langsung | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Revisi 18 Oktober 2026 — Data Monitoring User Kebun | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Revisi 19 Oktober 2026 — Batas Admin & Export Laporan | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
| Revisi 21 Oktober 2026 — Konsistensi Pagination Data Monitoring | [Riwayat](RIWAYAT_KEPUTUSAN.md) |
