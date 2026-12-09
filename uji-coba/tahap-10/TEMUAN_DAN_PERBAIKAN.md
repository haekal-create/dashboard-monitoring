# Register temuan dan perbaikan — Tahap 10

**Tindak lanjut 30 November 2026.** T10-PREP-01: tiga menu Master Admin tampil di T5, dengan bukti pengujian lokal pada [paket UI Master Admin](../ui-master-admin/README.md). Variasi tugas Master tetap mengikuti bukti peserta. T10-PREP-02 sampai T10-PREP-05 mengikuti [matriks penutupan terbaru](MATRIKS_PENUTUPAN_T5.md) dan [gerbang operasional](PERSIAPAN_OPERASIONAL.md). T10-PREP-06: tiga sesi telah dilaporkan selesai dan aman. [Konfirmasi sesi](KONFIRMASI_SESI_PESERTA.json).

## Riwayat temuan persiapan

Tanggal 10 November 2026. **Belum ada sesi calon pengguna, temuan peserta atau perbaikan kode produk pada Tahap 10.** Baris berikut adalah hasil pemeriksaan persiapan dan batas bukti sebelumnya, bukan kutipan/pengalaman peserta. Penutupan temuan memerlukan perubahan/bukti aktual dan uji ulang sesuai dampak.

| ID / asal | Expected | Actual / bukti | Dampak / status | Tindakan yang diperlukan / perbaikan aktual |
|---|---|---|---|---|
| T10-PREP-01 / review sumber | PRD10 menyediakan UI Admin untuk Master Wilayah, Rincian dan Alat | `src/client/monitoring-app.js`, objek `names`/`shell`, hanya enam view pemantauan+Log+Pengaturan; adapter client tidak memanggil API pengelolaan Master | Tinggi, terbuka; Admin belum bisa mengerjakan pengelolaan wajib dari kandidat UI | Implementasikan/hubungkan UI Master sesuai PRD, uji hak/validasi/histori/versi dan Google, lalu tugas Admin diulang. **Belum diperbaiki pada T10**; backend/instrumen Master terdahulu bukan bukti UI tersedia |
| T10-PREP-02 / pemeriksaan kontrol saat ini | Lingkungan Google dapat diperiksa sebelum sesi | CUA getState: browsers=[]; browser access host unavailable | Penghalang pelaksanaan Google, terbuka | Pulihkan kontrol lalu verifikasi sasaran/akun/privat. Tidak mencoba mutasi Google pada T10 |
| T10-PREP-03 / diteruskan dari T9-CAP-01 | Batas kapasitas dinyatakan dari pengukuran yang selesai | T9:100/1000 lulus lokal, rangkaian10000 timeout30detik,100000 tidak dijalankan; sesi25 berurutan | Risiko kapasitas terbuka; tidak mendukung klaim pengguna simultan/nasional tanpa batas | Profilkan biaya, perbaiki bila penyebab terbukti, ukur ulang sesuai kebutuhan pilot yang ditetapkan. **Tidak ada optimasi/perubahan batas pada T10** |
| T10-PREP-04 / bukti T6–T9 | Fungsi dasar, RBAC, transaksi dan cleanup target nyata terverifikasi | Belum ada bukti Google kandidat terkini; pending commit null/unknown, source/privat belum diperiksa ulang | Prasyarat UAT penyimpanan nyata belum terpenuhi | Backup/bandingkan source; pasang hanya dalam sasaran/izin jelas; uji runtime terkait, sesi/fence/witness dan readback. Tidak diganti oleh134 tes lokal |
| T10-PREP-05 / bukti T8–T9 | XLSX dibuka pada Excel/pembaca lain, PDF Google/Print sesuai halaman | Pembaca lokal openpyxl dan PDF Chromium tersedia; Excel native terbaru/PDF Google belum terbukti; PDF benchmark T9 stub | Terbuka untuk penerimaan keluaran penuh | Jalankan tiap format×halaman×role dan pembaca sasaran, periksa teks/angka/urutan/keterbacaan, catat batas. Tidak mengklaim stub sebagai PDF |
| T10-PREP-06 / konfirmasi pemilik | Peserta, role dan jadwal sesi nyata disepakati | BH1 User Kebun, Riko Admin, Raja Viewer dikonfirmasi; jadwal menyusul | Menunggu jadwal; bukan cacat produk | Koordinasi waktu/fasilitator oleh pemilik; **tidak ada undangan dikirim** |

Perbaikan dokumentasi yang benar-benar dibuat: paket tugas/lembar hasil dimulai dari Belum diuji, panduan mengungkap Master yang belum tersedia, dan README memisahkan persiapan T10 dari kelulusan/penerimaan. Ini bukan perbaikan produk atau hasil UAT.

## Temuan teknis Print Google

| ID / tanggal | Kondisi uji | Hasil dan dampak | Status |
|---|---|---|---|
| T10-PRINT-01 / 20 November 2026 | Admin dan Viewer di T5 `/dev` Data Dummy. Rekap Alat, tanggal operasional 17 November 2026, cetak melalui Chrome pada A3 lanskap. | Satu laporan dengan teks panjang mencetak tiga salinan identik Uraian Pekerjaan pada halaman 10–12, satu untuk setiap halaman lanjutan Uraian Kegiatan. Ketiga teks sumber tetap utuh. Pengulangan membuat pembaca perlu membedakan isi yang diulang dari teks lanjutan. [Cetakan Admin](../print-google-akhir/ALAT_REKAP_ADMIN_LONG_PRINT_20261120.pdf), [cetakan Viewer](../print-google-akhir/ALAT_REKAP_VIEWER_LONG_PRINT_20261120.pdf). | **Ditutup untuk Print Rekap Alat.** Perbaikan lolos lokal dan uji ulang Admin/Viewer pada sumber T5 yang cocok melalui baca balik. Uraian Pekerjaan muncul sekali dan seluruh uraian serta identitas terjaga. [Bukti sesudah perbaikan](../print-google-akhir/README.md#pemasangan-t10-print-01-ke-t5). |

## Baris untuk temuan peserta mendatang

Gunakan salinan TEMPLATE_SESI.md dan tambahkan run ID/tugas/alias/build, langkah, expected/actual yang diamati, dampak, prioritas, bukti tersanitasi, keputusan, file/diff perbaikan, regresi dan uji ulang. Belum ada baris peserta diisi. Perbaikan usulan → dikerjakan → menunggu uji ulang → terverifikasi ditutup adalah keadaan berbeda.

R-LOGOUT-01 historis tetap mengikuti bukti/keputusan penutupan Tahap5 oleh pemilik. T10 tidak membuka kembali keputusan tersebut, tidak mengklaim penyebab historis diketahui, dan tetap mensyaratkan UI memperlakukan hasil Logout belum pasti secara benar.
