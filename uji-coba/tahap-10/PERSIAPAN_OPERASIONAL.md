# Gerbang pilot dan persetujuan operasional

**Keadaan saat ini: belum siap operasional; deployment operasional belum disetujui dan belum dilakukan.** Dokumen ini menyiapkan pemeriksaan/keputusan, bukan memberikan izin tindakan eksternal. Acuan: AGENTS.md2.6, PRD13.3.4/17, Pedoman Tahap10 dan CP-1 CAP-06.

## Status bukti sebelum pilot

| Gerbang | Bukti dan pekerjaan terbuka |
|---|---|
| Lingkungan dan sumber | T5 `/dev` Data Dummy. Tiga berkas kandidat cocok dengan arsip baca balik. Penanda transaksi dilaporkan tidak ada saat pemeriksaan privat 24 November. [Bukti pemasangan](../tahap-9/kandidat-efisiensi-lokal/HASIL_PEMASANGAN.json) |
| Fungsi dan akses | Tiga menu Master terlihat pada Admin di T5. Uji historis isolasi Kebun Google mencatat 15 pemeriksaan lulus. Hasil per variasi wajib tetap mengikuti checklist. [Isolasi Kebun](../isolasi-kebun-google/README.md) |
| Keluaran | Hasil tersedia per sampel dan peran. Selesaikan sel terbuka serta variasi wajib. [Matriks penutupan](MATRIKS_PENUTUPAN_T5.md) |
| Kapasitas | 100.000 laporan lulus lokal pada kandidat yang diukur. Lima sesi Viewer lulus uji baca simultan di T5. Pemilik menetapkan target penggunaan 25 sesi **User Kebun** bersamaan. Kapasitas User Kebun pada target ini, volume Google dan beban campuran belum terverifikasi. Jumlah laporan, perangkat sasaran, dan variasi aktivitas untuk pengukuran pilot belum ditetapkan. |
| Peserta | BH1, Riko dan Raja dilaporkan selesai dan aman. Catatan per tugas/variasi belum tersedia. [Konfirmasi sesi](KONFIRMASI_SESI_PESERTA.json) |

Jangan membuka berbagi publik atau memberi peserta akses spreadsheet sumber agar UAT dapat berjalan. Jika kebijakan privat saat ini tidak memungkinkan peserta mengakses URL uji, minta persetujuan pemilik atas perubahan sasaran/akses yang konkret sebelum mengubahnya. Persetujuan lingkungan T5 tidak otomatis menjadi persetujuan perubahan sharing atau resource baru.

## Urutan penyiapan akses awal

Pemilik menetapkan satu akses Admin awal, satu akses Viewer, dan akses User Kebun yang disiapkan oleh Admin setelah lingkungan operasional tersedia.

1. Pengelola yang berwenang menyiapkan database operasional baru dengan master wilayah awal berisi CRO dan Regional resmi, serta satu Admin awal secara privat sesuai PRD 13.3.3. Pendaftaran awal Kebun dilakukan oleh Admin setelah login.
2. Setelah berhasil masuk, Admin menambahkan Kebun pada Regional yang sesuai melalui **Master CRO, Regional & Kebun**. Saat menambahkan Kebun, Admin menyiapkan akses User Kebun terkait secara privat. Admin membuat satu akses Viewer melalui **Pengaturan → Akses Viewer** jika akses tersebut belum tersedia.
3. Konfirmasi akses awal dengan login Viewer dan login User Kebun. Periksa hak baca Viewer dan pastikan User Kebun melihat kebunnya sendiri.

Urutan pembuatan akses sudah ditetapkan. Pemilik menyatakan dirinya sebagai pemegang akses Admin awal dalam kapasitas sebagai developer. Kebun ditambahkan sesuai kebutuhan setelah Admin memperoleh akses. Daftar dan hubungan 10 CRO dengan 17 Regional sudah ditetapkan dalam PRD v2.8 Bagian 10.1. [Daftar wilayah](../../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md#101-master-cro--data-awal-resmi-dan-penambahan-cro). Atas delegasi pemilik, 17 Regional telah diberi kode operasional aplikasi REG-01 sampai REG-17 menurut urutan PRD. Simulasi lokal inisialisasi menghasilkan 10 CRO, 17 Regional, dan 0 Kebun. [Daftar kode Regional](../tahap-5/seed/KODE_REGIONAL_OPERASIONAL.csv), [data awal wilayah](../tahap-5/seed/SEED_WILAYAH_OPERASIONAL.json). Pemilik menetapkan akun Google miliknya sebagai pemilik proyek Apps Script dan database Google Sheets operasional. ID proyek dan database operasional masih perlu ditetapkan.

## Pemeriksaan sebelum keputusan operasional

1. Tinjau hasil UAT nyata per variasi/role, hasil uji ulang dan temuan. Pisahkan bantuan fasilitator dari keberhasilan mandiri. Semua masalah kritis akses/integritas serta alur wajib yang tidak tersedia harus diselesaikan; penerimaan dokumen tidak melewati kegagalan tersebut.
2. Catat cakupan runtime Google/CP-1 yang terbukti dan kasus belum diuji. Tetapkan kebutuhan pilot dan batas terukur yang sesuai: baris, pengguna simultan, waktu, file, teks panjang, pertumbuhan log/receipt/sesi. Target100000 bukan angka wajib yang boleh diisi Lulus tanpa pengukuran, dan bukan jaminan produk. Hasil lokal tidak disalin menjadi kapasitas Google.
3. Tinjau Excel pada pembaca sasaran, PDF Google dan Print per halaman/role; seluruh hasil filter, urutan, tipe angka/tanggal/teks dan penjelas estimasi harus tepat. Keluaran terlalu besar ditolak utuh. Print membuktikan persiapan halaman, bukan kertas benar-benar tercetak.
4. Tetapkan pemilik teknis sumber/database, penerima dukungan dan prosedur insiden secara privat; jangan menganggap peserta Admin otomatis pemilik file/penanggung jawab operasional. Tidak menambahkan role aplikasi baru atau akun global tambahan.
5. Untuk lingkungan operasional yang akan diusulkan: jelaskan resource/identitas sasaran, pemilik, pembagian akses, manifest/scope, versi sumber, master/kode organisasi yang diverifikasi pemilik, prosedur penyiapan satu Admin privat dan satu Viewer. **Jangan menyalin kredensial, konfigurasi, laporan atau fixture T5 ke operasional.** Tidak melakukan inisialisasi target operasional dari paket ini.
6. Siapkan cadangan sumber dan rencana pemulihan source yang kompatibel sebelum perubahan yang disetujui. Jika commit ambigu, hentikan writer dan periksa aksi/fence/witness/receipt tanpa batch pengganti. Rollback source tidak berarti rollback data; tidak menghapus audit/receipt/fence, menjalankan bootstrap ulang, mereset Admin atau menghidupkan laporan yang sudah dihapus. Perubahan data memerlukan inspeksi/keputusan tersendiri dalam batas PRD.
7. Verifikasi sesi uji dicabut, tidak ada commit tertunda, instrumen/bootstrap/fault panel tidak tertinggal, sumber akhir cocok readback dan akses privat sesuai sasaran. Bila tidak diketahui, catat belum terverifikasi. Sumber lokal bersih tidak membuktikan keadaan Google.

## Persiapan pengukuran volume Google

1. Mulai dengan fixture T5 yang tersedia. Catat periode, cakupan, jumlah laporan dan estimasi liter dari layar. Angka keluaran November saat pemeriksaan terbaru mencakup 23 laporan Selesai dan 311,00 liter. Jalankan pembacaan enam tampilan serta halaman akhir Data Alat. Catat waktu permintaan, hasil, timeout dan galat kuota.
2. Setelah pemilik menetapkan kebutuhan pilot, bandingkan target dengan volume data dummy yang tersedia. Jika perlu penambahan, ajukan lingkup fixture Google terisolasi yang menyebut jumlah laporan, identitas data dummy, sumber pembanding, metode pemasangan, cadangan, serta metode pemulihan atau pembersihan yang disetujui. Pakai distribusi periode dan data yang dapat dihitung ulang. Hindari perubahan pada laporan T5 yang dipakai untuk UAT.
3. Setelah persetujuan spesifik, ukur volume bertahap hingga target pilot. Pertahankan filter dan kandidat dalam satu seri pengukuran, ukur tiga putaran per tingkat, dan hentikan kenaikan jika hasil menyimpang atau terjadi timeout/galat kuota. Laporkan tingkat tertinggi yang benar-benar lulus bersama batas sesi simultan.

## Dua keputusan yang harus dicatat terpisah

**A. Penilaian hasil UAT/pilot** — diisi pemilik setelah hasil tersedia:

| Isian | Keputusan aktual |
|---|---|
| Alias pemilik dan waktu WIB | Belum diberikan |
| Lingkungan/build/hash dan run UAT yang ditinjau | T5 Data Dummy. Bukti versi teknis tersedia pada matriks. Versi dan rincian masing-masing run peserta belum tercatat. |
| Hasil/batas/risiko yang ditinjau, termasuk temuan terbuka | Belum diputuskan |
| Keputusan | Pengujian T5 Data Dummy ditutup pada 8 Desember 2026 berdasarkan persetujuan pemilik dan mentor yang dilaporkan pemilik. |
| Lingkup/batas penerimaan dan tindak lanjut | Cakupan bukti aktual diterima. Target dan batas pilot tetap memerlukan keputusan sebelum penggunaan operasional. |

**B. Persetujuan deployment operasional** — baru diminta setelah sasaran dan perubahan konkret siap ditinjau:

| Isian | Keputusan aktual |
|---|---|
| Target project/database, pemilik dan kebijakan akses | Akun Google milik pengguna. Usulan proyek Apps Script dan database Google Sheets baru, terpisah dari T5. ID target dan kebijakan akses deployment masih perlu ditetapkan. |
| Versi kandidat, manifest/scope dan perubahan yang akan dipasang | Paket lokal saat ini menerima TEST_DUMMY dan TEST_OFFICIAL, dan layar kandidat UAT masih berlabel Data Dummy. Verifikasi konfigurasi dan tampilan operasional diperlukan sebelum mengajukan kandidat pemasangan. |
| Backup, urutan penerapan, penghentian/rollback source dan verifikasi akhir | Belum diajukan |
| Izin pemilik, waktu dan batas tindakan | **Belum diberikan** |

Instruksi menyiapkan Tahap10, konfirmasi peserta, jadwal sesi, persetujuan tampilan, penerimaan UAT atau penutupan Tahap5 **bukan** pengganti persetujuan B. Jangan menerbitkan, membuat resource atau mengubah akses operasional sebelum persetujuan konkret tersebut. Tidak ada kolom yang ditandatangani atas nama pemilik.
