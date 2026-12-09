# Aturan Proyek — Monitoring Alat Berat v2.8

Ketentuan dari pemilik proyek, ditetapkan 27 Oktober 2026. Berlaku untuk pekerjaan dalam root workspace ini beserta seluruh subfoldernya. Baca aturan ini sebelum melanjutkan pekerjaan.

## 1. Workspace dan acuan

Workspace aktif:

```text
/Users/haekal/Documents/Magang/Project/Fix Version 2.8
```

Acuan kebutuhan utama:

```text
/Users/haekal/Documents/Magang/Project/Fix Version 2.8/PRD_Dashboard_Monitoring_AlatBerat_v2_8.md
```

- Gunakan [PRD v2.8 Final](PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) sebagai acuan kebutuhan.
- Baca Bagian 3, ketentuan aktif Bagian 5–17, serta Lampiran A. Sebelum mengerjakan suatu fitur, rujuk kembali bagian detail yang mengaturnya.
- Lampiran B merujuk [riwayat keputusan](docs/RIWAYAT_KEPUTUSAN.md); aturan yang sudah digantikan tidak diterapkan bersamaan dengan ketentuan aktif. Pemetaan dokumen tersedia pada [Peta Dokumentasi](docs/PETA_DOKUMENTASI.md).
- Ikuti [Pedoman Pengembangan](PANDUAN_PENGEMBANGAN.md) untuk urutan tahap; [Desain Teknis](docs/DESAIN_TEKNIS.md) untuk cara implementasi; [Checklist Pengujian](docs/CHECKLIST_PENGUJIAN.md) untuk pembuktian.
- PRD menetapkan kebutuhan produk. AGENTS.md menetapkan aturan kerja lokal. Dokumen teknis dan checklist menjelaskan pelaksanaan/pengujian, tidak mengganti kebutuhan PRD.

## 2. Aturan wajib pelaksanaan

1. **Pertahankan PRD final.** Jangan mengubah PRD, menambah/mengurangi fitur, atau membuka kembali keputusan bisnis tanpa persetujuan pemilik. Pilihan implementasi yang memenuhi PRD dapat dikerjakan dalam tahap yang diminta dan dicatat pada dokumen teknis.
2. **Periksa acuan lama.** Skill, mockup, contoh kode dan panduan lama dapat memuat ketentuan yang sudah diganti. Bila bertentangan, gunakan ketentuan terbaru PRD v2.8. Jangan mengubah skill global/plugin atau folder versi lama secara otomatis.
3. **Jaga workspace.** Tempatkan seluruh berkas pengembangan baru di workspace v2.8. Periksa kondisi berkas sebelum mengedit; pertahankan perubahan yang sudah ada. Folder versi 2.7 tetap arsip/referensi. Path lama yang benar-benar ditemukan adalah ../Version 2.7; jangan menganggapnya workspace aktif.
4. **Pertahankan platform.** Aplikasi memakai Google Apps Script HtmlService + Google Sheets, dengan HTML/CSS/JavaScript untuk UI. Node.js, jika diperlukan untuk alat seperti clasp, tidak mengganti backend Apps Script.
5. **Mulai lingkungan baru.** Jangan memakai ulang konfigurasi deployment, database, akun atau kredensial proyek lama. Jangan mengimpor laporan lama.
6. **Persetujuan tindakan eksternal.** Pada tahap persiapan dokumen/UI, jangan membuat resource Google, menghubungkan database, memasang alat atau melakukan deployment. Sebelum tindakan tersebut pada tahap yang membutuhkannya, jelaskan sasaran dan minta persetujuan pemilik. Persetujuan PRD/rancangan/UI atau pencantuman langkah dalam dokumen tidak menjadi izin pelaksanaan tindakan tersebut.
7. **Gunakan dummy.** Tandai data prototipe dengan jelas sebagai Data Dummy / Simulasi. Jangan menggunakan data operasional nyata atau menyimpan password/token dalam kode, dokumentasi, log maupun bukti pengujian. Rahasia awal nanti diterima secara privat pada penyiapan yang disetujui.
8. **Satu tahap setiap waktu.** Kerjakan tahap yang diminta. Setelah selesai, laporkan hasil dan tunggu instruksi pemilik sebelum melanjutkan. Penetapan aturan ini tidak memulai Tahap 3.
9. **Laporkan bukti aktual.** Bedakan selesai dokumentasi, selesai prototipe, terimplementasi dan lulus uji. Jangan mengklaim pengujian aplikasi berhasil jika belum dijalankan. Gunakan status README untuk kemajuan aktual; catatan keadaan pada PRD saat finalisasi/Tahap 1 tetap historis.

## 3. Pengingat ketentuan aktif

Ringkasan ini membantu mencegah pemakaian aturan lama dan **bukan pengganti PRD**.

- Hanya ada **Admin, User Kebun dan Viewer**.
- User Kebun mengelola laporan **Kebun sesinya sendiri**, dengan pemeriksaan server.
- Admin **tidak menginput, mengedit, menghapus atau mengubah status laporan operasional User**. Hak mengelola Master terpisah dari hak atas laporan.
- Admin dan Viewer memiliki **Excel/PDF/Print sesuai halaman**; User Kebun tidak.
- DATA_MONITORING_ALAT_BERAT memiliki **tepat 29 kolom bisnis**.
- RELASI_LAPORAN_ASET memiliki **tepat dua kolom**: RECORD_ID dan ID_MASTER_ALAT.
- Versi dan bukti kiriman disimpan terpisah pada **META_LAPORAN/HASIL_KIRIMAN** sesuai PRD 13.3.1. Laporan, relasi, perubahan metadata, bukti keberhasilan dan audit keberhasilan terkait disimpan konsisten dalam batch yang sama.
- **Type Unit dipilih User dari Master Alat Kebun**, sesuai Kebun, Rincian dan tanggal operasional; bukan diketik bebas.
- **Liter = Nilai Meter × Faktor Konsumsi**, berlabel **Estimasi Kebutuhan BBM**.
- **Jumlah aset posisi hari ini berbeda dari jumlah laporan periode**. Jangan menyamakan atau menjumlahkan stok antarhari.
- **23 Rincian merupakan data awal**, bukan batas maksimum.
- **Logo resmi:** gunakan logo_agrinas_palma_nusantara.jpeg yang diberikan pemilik, sesuai PRD 13.1.2/#167. Sumber di root; salinan identik untuk UI di ui/assets. Pertahankan proporsi, warna dan gambar utuh, dengan latar putih; logo tidak mengganti token warna antarmuka.
- Jangan mengembalikan **Kode Unit, FISIK, snapshot laporan bulanan, Search**, atau navigasi yang sudah dihapus.

## 4. Status saat aturan ditetapkan

- PRD v2.8 final dan disetujui.
- Tahap 1 telah menghasilkan Pedoman Pengembangan.
- Tahap 2 telah menghasilkan Desain Teknis DT-1 dan Checklist CP-1; terdapat 120 skenario dengan status awal **Belum diuji**.
- Workspace berisi PRD, AGENTS.md, Pedoman, README, docs/, ui/ dan uji-coba/.
- Belum ada UI aplikasi, backend, database, akun, deployment atau hasil pengujian aplikasi yang dibuat pada workspace baru ini.
- Tahap 3 belum dimulai. Pekerjaan saat ini hanya menetapkan aturan proyek dan menyelaraskan rujukan lokal.

Untuk pekerjaan berikutnya, periksa kembali README dan kondisi berkas. Bagian status ini mencatat keadaan saat penetapan, bukan alasan menimpa atau mengulang pekerjaan yang sudah selesai.

## 5. Penyerahan pekerjaan

Saat tahap/tugas selesai, laporkan berkas yang dibuat/diubah, hasil pemeriksaan yang benar-benar dilakukan, serta pekerjaan yang masih belum dibuat/diuji. Berhenti pada batas tahap yang diminta dan tunggu instruksi berikutnya.

## 6. Pengecualian tugas UAT T5 yang disetujui pemilik

Pada 14 November 2026, pemilik secara eksplisit memilih folder ini untuk melanjutkan UAT kandidat T5 yang sudah berjalan. Pengecualian ini hanya mencakup peninjauan ulang kandidat, pembuktian lokal, dan pencatatan hasil untuk rangkaian UAT tersebut. Workspace resmi `/Users/haekal/Documents/Magang/Project/Fix Version 2.8` tetap proyek terpisah dan tidak diubah oleh pengecualian ini. Setiap pemasangan, mutasi, atau deployment Google tetap memerlukan persetujuan spesifik sesuai Bagian 2.6.

