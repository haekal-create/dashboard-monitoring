# Tinjauan penerimaan UAT T5

**Keputusan 8 Desember 2026. Pengujian T5 Data Dummy selesai dan ditutup.** Pemilik menyampaikan persetujuan bersama mentor melalui percakapan. Cakupan penerimaan mengikuti hasil aktual. Skenario yang belum memiliki bukti tetap tercatat sebagai batas pembuktian dan dapat dipertimbangkan saat merencanakan pilot. Persetujuan deployment memiliki keputusan tersendiri.

## Bukti yang tersedia

| Area | Bukti aktual | Batas penerimaan |
|---|---|---|
| Print dasar | Enam halaman per role Admin/Viewer, 12 sampel dasar | Sampel fixture terbatas |
| Print tambahan Viewer | Executive nol; Data Progres kosong/Selesai; BBM tanggal, kuartal, tahun, nol | Total bersama sampel dasar: 19 sampel/111 halaman cetak diperiksa visual |
| Tindak lanjut Print, 20 November | Delapan sampel Admin/Viewer mencakup Progres berisi, Data Alat lintas halaman, Rekap Alat bertipe teks panjang, serta Rekap BBM dengan kelompok nol dan gabungan | Total terkini 27 sampel/157 halaman. Uraian Pekerjaan berulang di tiga halaman lanjutan pada kedua peran. [T10-PRINT-01](TEMUAN_DAN_PERBAIKAN.md#temuan-teknis-print-google) |
| Audit Print | Log 17 November: 10 PRINT berlabel Halaman cetak disiapkan; detail Executive stage HALAMAN_CETAK_DISIAPKAN | Batal/buka ulang dialog Chrome satu kejadian; retry tombol aplikasi belum diuji |
| Peserta | BH1/User Kebun, Riko/Admin, Raja/Viewer ditetapkan | Pemilik mengonfirmasi sesi real time ketiganya selesai dan aman; rincian per tugas belum tersedia |

Sumber hasil Print: [hasil teknis](../print-google-akhir/HASIL_TEKNIS_PRINT.json) dan [bukti serta batas](../print-google-akhir/README.md). Hasil teknis fasilitator tidak mengisi kelulusan peserta.

## Batas pembuktian dan catatan tindak lanjut

Status per keluaran, hasil inspeksi 30 November, dan putaran akses simultan ada pada [matriks penutupan T5](MATRIKS_PENUTUPAN_T5.md).

- Print: T10-PRINT-01 ditutup setelah uji ulang Admin dan Viewer di T5. Sampel mencakup halaman 64–69 yang memuat laporan bermasalah. Matriks variasi Print masih mengikuti bukti yang tercatat. [Uji ulang dan pemasangan](../print-google-akhir/README.md#pemasangan-t10-print-01-ke-t5).
- Audit: dua klik Print aplikasi pada hasil Rekap Alat yang sama masing-masing tercatat sebagai penyiapan halaman. Pengulangan ID permintaan yang sama baru terbukti secara lokal. Sumber T5 setelah pemasangan telah dicocokkan melalui baca balik. Pemilik mengonfirmasi penanda transaksi tidak ada saat pemeriksaan privat. Baca balik ketiga berkas sumber aktif cocok dengan kandidat.
- Keluaran lain: PDF Rekap Alat Viewer lolos pada sampel pascaperbaikan. PDF Executive Viewer lolos pada sampel nol laporan tanggal 21 November. Pemilik melaporkan sampel grafik kondisi bernilai nonnol sudah sesuai. Berkas sampel belum disertakan. Varian format, halaman, dan pembaca lainnya masih perlu diverifikasi. [Uji tombol PDF Google Viewer](../print-google-akhir/README.md#uji-tombol-pdf-google-viewer).
- XLSX Rekap Alat Viewer lulus untuk sampel November 2026. Hasil layar pukul 22:24:02 WIB pada 21 November menunjukkan 23 laporan. Microsoft Excel membuka berkas tanpa permintaan perbaikan, dengan 23 laporan dan 23 kolom. Sampel 17 November menampilkan tanggal 17/11/2026, meter 1, estimasi 5 liter, faktor 5, serta nomor mesin dan rangka bernol awal. Pemeriksaan struktur mengonfirmasi nilai numerik dengan format dua desimal serta nomor mesin dan rangka sebagai teks. [Bukti XLSX](../print-google-akhir/t10-print-01/XLSX_GOOGLE_REKAP_VIEWER_20261121.xlsx).
- Kapasitas: setelah optimasi, 10.000 laporan lulus lokal dalam tiga putaran (3,67 detik). Rangkaian 100.000 mencapai batas 30 detik, kemudian lulus tiga putaran dengan anggaran 60 detik: durasi total 40,705 detik, p95 gabungan 2.682,492 ms, maksimum 2.747,901 ms, dan RSS Node 875,28 MiB. Jumlah laporan dan estimasi BBM sesuai oracle. [Bukti 100.000 lokal](../tahap-9/HASIL_100000_ANGGARAN_60DETIK.json). Perubahan efisiensi terbaru dipasang ke T5 pada 23 November dengan persetujuan pemilik dan baca balik cocok; Executive dan Data Alat Admin/Viewer lulus uji singkat. Kedua peran membaca baris ke-26 pada halaman kedua. Sampel PDF Viewer dan Excel Admin memuat seluruh 26 laporan. Uji beban besar Google belum dijalankan. [Bukti pemasangan terbaru](../tahap-9/kandidat-efisiensi-lokal/HASIL_PEMASANGAN.json). Ambang historis 400 MiB tidak menjadi syarat penerimaan produk. Kebutuhan pilot dan pembuktian Google masih terbuka. Uji baca lima sesi Viewer kemudian lulus di T5. Uji volume Google, 10 dan 25 sesi, serta beban campuran belum dibuktikan. [Hasil optimasi dan usulan T5](../tahap-9/README.md#kapasitas-setelah-optimasi-lokal).
- Dokumentasi sesi peserta: lengkapi rincian tugas, bantuan, durasi dan bukti jika tersedia; sesi sudah dinyatakan selesai dan aman oleh pemilik. Konfirmasi umum tidak menetapkan seluruh variasi sebagai lulus.

## Riwayat keputusan penerimaan bersyarat

Tabel ini mencatat keputusan sebelumnya yang digantikan oleh penutupan pengujian 8 Desember.

| Isian | Keputusan aktual |
|---|---|
| Pemberi keputusan | Pemilik melalui percakapan; nama/tanda tangan formal tidak ditambahkan |
| Kandidat teknis / hash | Code.gs `65f65b065a55d12d60987c89f3dfe990f1353891b2c1ae21662c9bf3add280a6`, berdasarkan arsip baca balik 24 November 2026. Versi sesi setiap peserta belum tercatat. |
| Sesi BH1 / Riko / Raja yang ditinjau | Konfirmasi umum pemilik tersedia; bukti per tugas belum tersedia |
| Temuan yang wajib ditutup | Menunggu tinjauan |
| Batas kapasitas dan cakupan penggunaan | Belum ditetapkan |
| Keputusan | Diterima bersyarat untuk cakupan yang telah diuji |
| Syarat, penanggung jawab, tenggat | Pengujian teknis tersisa tetap ditindaklanjuti; penanggung jawab dan tenggat belum ditetapkan |

Keputusan UAT dan izin persiapan/deployment operasional dicatat terpisah. Tidak ada tanda tangan atau penerimaan yang diberikan atas nama peserta/pemilik.

## Konfirmasi sesi peserta dari pemilik

Pemilik menyatakan BH1, Riko dan Raja telah menjalankan uji coba real time dan semuanya aman. Dicatat sebagai hasil yang dilaporkan pemilik pada KONFIRMASI_SESI_PESERTA.json. Agen tidak mengamati sesi peserta tersebut; durasi, bantuan dan hasil setiap variasi belum diberikan. Tidak ada kendala yang dilaporkan. Keputusan penerimaan bersyarat selanjutnya diberikan pemilik sebagaimana dicatat di bawah. Batas teknis di atas tetap terbuka.

## Pernyataan penerimaan bersyarat sebelumnya

> Saya menerima hasil UAT secara bersyarat untuk cakupan yang telah diuji, dengan pengujian teknis tersisa tetap ditindaklanjuti

Penerimaan berlaku pada cakupan yang telah diuji di T5 DATA DUMMY. Tidak menetapkan seluruh72variasi lulus, kapasitas nasional terbukti, atau kesiapan operasional. Persetujuan deployment belum diberikan. Bukti sesi bersumber dari laporan pemilik; bukti Print teknis tetap pada paket terpisah.
