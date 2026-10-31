# Tahap 4 — Lingkungan Percobaan dan Pembuktian Teknis

Disiapkan 27 Oktober 2026; pelaksanaan ditutup 28 Oktober pada lingkup pembuktian teknis awal. Delapan kelompok memiliki hasil aktual dengan batas fixture/fault injection yang dicatat di [HASIL_TEKNIS.md](HASIL_TEKNIS.md). Pilihan KDF/sumber random ditinjau pada [REVIEW_KRIPTO.md](REVIEW_KRIPTO.md); perubahan teknik dicatat sebagai DT-2. Tidak mengubah PRD atau memulai Tahap 5.

Acuan: [AGENTS](../../AGENTS.md) §2.6; [Pedoman](../../PANDUAN_PENGEMBANGAN.md) Tahap 4; [Desain Teknis](../../docs/DESAIN_TEKNIS.md) §2, 5–8, 10–12; [Checklist](../../docs/CHECKLIST_PENGUJIAN.md); [PRD](../../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md) §7.3–7.4, 9, 12–13.3.

## 1. Sasaran yang dimintakan persetujuan

| Resource baru | Nama usulan | Tujuan |
|---|---|---|
| Folder Drive privat | APN Monitoring v2.8 — UJI TAHAP 4 | Menampung database dan bukti keluaran dummy. |
| Spreadsheet privat | APN Monitoring v2.8 — DB UJI | Percobaan struktur, tipe sel, batch konsisten dan pembacaan. Locale Indonesia, timezone Asia/Jakarta. |
| Project Apps Script baru, terikat spreadsheet tersebut | APN Monitoring v2.8 — LAB TEKNIS | Menjalankan harness privat dan halaman HtmlService uji. |
| Akses web app percobaan terbatas pemilik | LAB TEKNIS — UJI PEMILIK | Membuktikan HtmlService/RPC dan keluaran melalui runtime Google. Tidak dibuka untuk publik. |

Pemilik telah menyetujui pelaksanaan Tahap 4 dengan akun **fikrinurhaekal@gmail.com** pada 27 Oktober 2026. Persetujuan mencakup sasaran dan tindakan dalam dokumen ini; tidak perlu diminta ulang untuk cakupan yang sama. Sebelum pembuatan, verifikasi akun yang benar-benar aktif. Konektor Drive yang diperiksa sebelumnya menggunakan akun lain dan tidak boleh dipakai untuk membuat resource sasaran ini. Jika akun browser berbeda dari akun yang disetujui, hentikan tindakan tulis sampai sasaran benar.

Izin pelaksanaan yang diminta mencakup: membuat resource di atas, mengunggah kode percobaan dari workspace ini, mengatur Script Properties nonpublik ke ID resource baru, mengaktifkan layanan Sheets API yang diperlukan di project uji, menjalankan serta mengulang percobaan pada data dummy, dan menyimpan contoh XLSX/PDF serta bukti aman di lingkungan tersebut. Otorisasi Google dilakukan pemilik melalui layar resmi Google; jangan memberikan password atau token melalui chat.

Rute awal tanpa pemasangan alat: konektor Drive/Sheets untuk operasi yang didukung dan editor Apps Script melalui browser untuk project/kode. Kemampuan akun, izin organisasi dan akses web app belum dibuktikan. Jika memerlukan pemasangan clasp, project Cloud terpisah, layanan berbayar, akses publik, atau cakupan izin tambahan, jelaskan perubahan sasaran sebelum melakukannya.

## 2. Pembatasan lingkungan

- Semua fixture ditandai DUMMY. Tidak menggunakan kode wilayah sebagai data resmi, laporan nyata, kredensial atau konfigurasi proyek lama.
- Simpan sumber harness baru di folder tahap ini; UI Tahap 3 tetap memakai adapter dummy sampai tahap integrasi diizinkan.
- Identitas lingkungan, Script ID dan Spreadsheet ID harus cocok dengan manifest yang dicatat setelah resource benar-benar dibuat. Jangan mengarang ID atau URL.
- Setiap jalur tulis memeriksa lingkungan UJI, ID target dan penanda META_SISTEM yang sesuai. Ketidakcocokan menghentikan penulisan. Uji penolakan memakai ID palsu/target dummy, bukan mengakses database lama.
- Struktur mengikuti Desain Teknis: laporan 29 kolom, relasi tepat dua kolom, metadata/bukti/audit terpisah dalam satu spreadsheet. Tabel akses belum berisi akun operasional; penanda kesiapan percobaan tidak dianggap READY aplikasi.
- Pengelola teknis menjalankan harness privat dengan kewenangan editor Google. Ini bukan pemberian hak Admin aplikasi untuk mengubah laporan User.
- Percobaan boleh membuat, mengedit dan menghapus laporan dummy sasaran; tidak menghapus spreadsheet/project atau bukti secara menyeluruh tanpa kebutuhan yang ditinjau. Receipt dan audit terkait tetap dipertahankan sesuai skenario.
- Tidak membuat akun aplikasi atau bootstrap Admin operasional pada tahap ini. Penyiapan akses, Master dan bootstrap lengkap mengikuti Tahap 5.
- Tidak memasukkan password, token, hash kredensial, salt atau kunci ke sumber/log/bukti. Pengujian primitif kriptografi menggunakan test vector publik nonkredensial; bukti cukup menyatakan kecocokan dan waktu, tanpa material rahasia.

## 3. Urutan percobaan dan bukti kelulusan

Tabel berikut menetapkan target pembuktian. Status aktual parsial dan kegagalan dicatat di HASIL_TEKNIS.md; target di tabel bukan klaim lulus. Rujukan Checklist berarti cakupan pembuktian teknis parsial, bukan seluruh kasus penerimaan otomatis lulus.

| Urutan | Percobaan | Hasil yang harus dibuktikan | Rujukan |
|---|---|---|---|
| T4-01 | Sasaran, manifest, locale/timezone dan akses privat | Resource baru terverifikasi; sasaran salah ditolak sebelum tulis; batas akses akun dicatat. | BOOT-04–05; DT §11 |
| T4-02 | Angka koma dan tipe data | 5,00 × 2,00 = 10,00; 0 sah, kosong ditolak; pembulatan sesuai desain; hasil sel numerik dapat dijumlah. Tanggal operasional berbeda dari timestamp, teks 00123 tetap utuh. | PRD §7.4/13.3.4; DT §2.1 |
| T4-03 | Batch berhasil dan satu subrequest invalid | Laporan, relasi, versi, receipt, audit, versi sumber dan saksi commit tersimpan bersama; batch invalid tidak meninggalkan bagian sukses. Baca ulang semua komponen. | PRD §13.3.1; Checklist TX |
| T4-04 | Retry, konflik versi dan Hapus | Penanda sama tidak menggandakan; payload berbeda ditolak; versi usang tidak menimpa; retry setelah Hapus tidak menghidupkan data. | PRD §7.4.4–5/13.3.1; Checklist TX |
| T4-05 | Respons hilang dan penghalang tulis persisten | Writer menahan aksi saat hasil belum pasti; receipt/saksi menentukan kepastian; tidak mengulang batch karena receipt belum terlihat atau timeout saja. | TX-09–11; DT §7 |
| T4-06 | Hasil baca, pagination dan cache | Perubahan sumber atau hilangnya paket/chunk menghasilkan Muat Ulang, tanpa campuran versi atau keluaran parsial. | RESULT-04; PRD §13.3.2 |
| T4-07 | Contoh Rekap 23 kolom | XLSX angka/tanggal/teks bertipe tepat, nol awal dan teks menyerupai formula tetap literal; PDF/Print mempertahankan seluruh kolom/teks panjang dan identitas saat dipecah halaman. | EXPORT-04/07/08; DT §10 |
| T4-08 | KDF, sumber random dan biaya runtime | Kandidat hash cocok test vector dan terukur di Apps Script; sumber random dinilai berdasarkan jaminan yang terdokumentasi, bukan hanya keluaran tampak berbeda. Tidak menurunkan perlindungan diam-diam demi kecepatan. | BOOT-09; DT §5/12 |

T4-05 harus membedakan fault injection yang sengaja dibuat dengan timeout/provider commit terlambat yang benar-benar teramati. Simulasi tidak membuktikan semua perilaku jaringan Google. Catat keterbatasan dan pertahankan protokol konservatif ketika belum pasti.

Untuk T4-07, gunakan satu model hasil dummy yang sama pada Excel/PDF/Print, dengan label dummy, filter, tanggal operasional dan waktu hasil. Skenario menyertakan Keterangan Rusak 2.000 karakter, Uraian Kegiatan 3.000 karakter, tahun opsional kosong dan teks literal berawalan =. Periksa semua halaman PDF; gunakan blok beridentitas berulang jika 23 kolom tidak terbaca pada satu lembar. Membuka XLSX melalui satu pembaca saja belum memenuhi EXPORT-07.

Sebelum menulis harness, periksa ulang dokumentasi resmi runtime, Sheets batch, kuota dan konversi. Parameter DT merupakan kandidat, bukan kapasitas yang dijamin. Mulai volume kecil; naikkan bertahap bila diperlukan untuk mengukur, tanpa load test besar pada tahap ini.

## 4. Catatan hasil aktual

Sesudah pelaksanaan, buat HASIL_TEKNIS.md dan bukti terkait dalam folder ini. Setiap hasil memuat:

1. ID uji, PRD/Checklist terkait dan versi kode.
2. Resource/lingkungan, waktu Asia/Jakarta, fixture dan prasyarat.
3. Langkah, harapan, hasil aktual, durasi/ukuran/jumlah baris relevan.
4. Status Lulus, Gagal, Belum diuji atau Terbatas; tautan bukti aman.
5. Penyebab kegagalan, perbaikan serta pengujian ulang yang diperlukan.

Pemeriksaan lokal, eksekusi Apps Script, pembacaan hasil spreadsheet dan inspeksi visual keluaran dicatat terpisah. Hasil browser dummy Tahap 3 tidak diganti namanya menjadi hasil backend.

## 5. Gerbang penutupan

Tahap 4 belum selesai hanya karena resource berhasil dibuat. Risiko integritas/keamanan dan keluaran lebar perlu bukti aktual; yang gagal atau belum dapat diuji tetap dinyatakan terbuka. Perubahan teknik dicatat sebagai revisi Desain Teknis berikutnya dengan alasan dan bukti, tanpa mengubah PRD diam-diam. Jangan mengklaim seluruh 120 kasus penerimaan lulus dari harness terbatas.

Setelah hasil dan keterbatasan dilaporkan, tunggu instruksi Tahap 5.

## 6. Keadaan saat dokumen dibuat — histori 27 Oktober

- Workspace, pedoman, desain teknis dan checklist diperiksa.
- Profil Drive dibaca untuk membantu pemilihan pemilik lingkungan.
- Belum membuat folder Google, spreadsheet, project Apps Script, konfigurasi koneksi, deployment, akun maupun file keluaran Google.
- Belum menjalankan pembuktian Apps Script. Persetujuan sasaran dan tindakan eksternal telah diberikan untuk akun di atas; akses teknis akun tersebut masih diperlukan. Pemeriksaan Chrome menemui izin Accessibility/Screen Recording Computer Use yang masih menunggu pengguna.
