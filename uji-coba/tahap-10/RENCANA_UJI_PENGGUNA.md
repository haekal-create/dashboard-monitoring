# Rencana uji calon pengguna — DATA DUMMY

Acuan: PRD v2.8 Bagian 5–12, 13.3.4; Pedoman Tahap 10; CP-1 dan bukti Tahap 9. Tujuan: mengetahui apakah calon pengguna dapat menyelesaikan tugas sesuai perannya, memahami status/angka/hasil belum pasti, dan menemukan hambatan. Uji kegunaan tidak menggantikan pengujian server, integritas atau kapasitas.

## Peserta dan pelaksana

| Penanda | Alias dari pemilik | Peran disepakati | Jadwal | Status |
|---|---|---|---|---|
| A | BH1 | User Kebun | Menyusul | Belum diuji |
| B | Riko | Admin | Menyusul | Belum diuji |
| C | Raja | Viewer | Menyusul | Belum diuji |

Fasilitator dan pengelola teknis ditunjuk pemilik sebelum sesi; belum ditetapkan pada paket ini. Bukan role aplikasi tambahan. Peserta bukan otomatis pemilik keputusan rilis. Satu User Kebun memakai satu akses Kebun dummy; tab kedua menguji konflik akses yang sama. Pemeriksaan isolasi terhadap Kebun dummy kedua dilakukan pengelola teknis tanpa membuat akun organisasi atau meminta peserta bertukar password. Peserta Admin/Viewer memakai akses dummy yang disediakan secara privat; tidak dibuat akun global tambahan per orang.

Usulan durasi satu sesi inti: pengarahan 5 menit, tugas 30–45 menit, diskusi 10 menit dan cleanup teknis setelahnya; konfirmasi jadwal sebenarnya dengan peserta. Seluruh 18 kombinasi keluaran per role dan pengelolaan Admin dijadwalkan pada slot lanjutan, tidak dipaksakan selesai dalam satu sesi inti. Sesi individual/bergiliran lebih mudah diamati. Bukan uji pengguna simultan; tiga peserta tidak cukup untuk klaim statistik seluruh organisasi.

## Gerbang sebelum sesi Google

Pengelola teknis mencatat bukti per baris, bukan mencentang dari rencana:

| Pemeriksaan | Keadaan sekarang | Bukti yang diperlukan |
|---|---|---|
| Kontrol browser tersedia | Terblokir: browser host unavailable | Pemeriksaan kontrol berhasil pada waktu sesi |
| Pemilik/project/spreadsheet uji tepat, TEST_DUMMY, akses privat | Belum diverifikasi ulang | Verifikasi sasaran melalui catatan privat; cukup alias lingkungan di hasil |
| Backup sumber sebelum perubahan, kandidat vs sumber terpasang dipahami | Belum dilaksanakan T10 | Hash/baca balik terpisah; jangan menimpa perbedaan tanpa inspeksi |
| Fungsi dasar Google dan integritas/role untuk tugas yang akan diuji lulus | Runtime Tahap6–9 tertunda | Variasi Google terkait, bukan hanya134 tes lokal |
| UI Master untuk jalur pengelolaan Admin | Belum tersedia pada kandidat | Perbaikan UI, regresi, readback serta bukti tugas Admin sebelum mengklaim UAT lengkap |
| Sesi awal/commit/fence/witness diketahui | Belum diverifikasi Google | Tidak ada commit belum pasti; jangan menghapus fence untuk memaksa siap |
| Fixture/oracle/run ID, perangkat dan peserta/jadwal siap | Peserta/peran ada, jadwal/fixture baru belum ada | Daftar dummy dan expected yang disahkan fasilitator untuk run tersebut |

Jika satu prasyarat untuk tugas tidak terpenuhi, hentikan tugas terkait dan catat Terblokir beserta dependensinya. Hasil kelompok lain tidak otomatis menutup seluruh tahap. Seluruh paket tidak dinyatakan siap operasional selama masalah akses/integritas/kelengkapan kritis terbuka.

## Data dan urutan

Gunakan lingkungan percobaan yang telah disetujui, tanpa data operasional. Tidak membuat deployment/resource/akun/scope baru dari dokumen ini. Gunakan aset dummy khusus sesi yang sudah disiapkan melalui jalur sah setelah sasaran terverifikasi. Penyiapan bukan tugas User. Jika perlu resource/akses baru, jelaskan sasaran dan minta persetujuan terpisah sebelum tindakan itu.

1. Catat run ID, build/hash, waktu server WIB, alias Kebun/aset dummy dan jumlah awal per status. Identitas internal yang dibutuhkan untuk korelasi boleh dicatat tersanitasi; jangan mencatat token/session ID/capability, password/hash/salt atau konfigurasi privat.
2. Tanggal Google = hari operasional sah menurut server. Input susulan memakai tanggal yang masih dalam rentang aset; pilih contoh batas tanggal dari fixture nyata, tanpa memindahkan clock Google. F1 Juni2026 tetap oracle lokal historis, bukan tanggal yang dipaksakan pada Google.
3. Urutan fixture UAT: buat satu Progres bernilai0; satu Selesai Meter1,01×Faktor0,50=Liter0,51; simpan jumlah awal/selisih expected; Edit satu Record ID; batalkan lalu lakukan Hapus hanya pada catatan run ini. Dua catatan sengaja identik dengan request berbeda tetap sah. Catatan dummy/audit yang sudah dihasilkan tidak dibersihkan dengan Hapus massal.
4. BH1 mengerjakan User dahulu; catat checkpoint sesudah setiap tugas. Riko/Raja membaca checkpoint yang sama dengan filter dan waktu yang dicatat. Pada sela perubahan, muat ulang untuk checkpoint baru. Jangan memakai total F1 41/51 untuk fixture UAT yang berbeda; fasilitator menghitung expected mandiri dari daftar dummy.
5. Tugas ekspor dipisahkan per enam halaman×tiga format×role Admin/Viewer. Status tiap variasi sendiri. Hasil terlalu besar harus ditolak utuh, bukan dianggap file lengkap. Penolakan terarah boleh lulus sebagai kasus negatif, tetapi tidak menggantikan pembuktian keluaran sukses.
6. Pengujian respons hilang/clock/fault yang memerlukan instrumen hanya oleh teknis secara privat setelah persiapan terpisah. Jangan memasang panel gangguan pada UI peserta, memutus respons pada mutasi yang statusnya belum pasti, atau menganggap penjelasan hipotetis sebagai uji runtime.

## Moderasi dan pengamatan

Pembuka: “Yang diuji adalah aplikasi, bukan kemampuan Anda. Gunakan data dummy. Ceritakan apa yang Anda harapkan ketika menjalankan tugas.” Jelaskan pencatatan dan minta kesediaan peserta; tanpa perekaman kamera/layar secara otomatis. Password selalu diisi/dikirim peserta/pemilik secara privat; jeda observasi/rekaman saat kredensial diisi. Jangan mengirim password ke chat.

Bacakan tujuan tugas pada SKENARIO_UAT.json tanpa langsung menunjukkan tombol. Biarkan peserta mencoba; catat jalur, keraguan, salah tafsir, pesan dan bantuan yang benar-benar diberikan. Panduan pengguna boleh dipakai setelah percobaan pertama; tandai tugas sebagai selesai dengan bantuan, bukan berhasil mandiri. Pertanyaan netral: “Apa arti angka ini?”, “Apa yang Anda harapkan setelah menekan ini?”, “Apa yang akan Anda lakukan bila hasil belum pasti?”

Per tugas catat waktu mulai/selesai, selesai mandiri/dengan bantuan/tidak selesai, kode bantuan, error yang diamati, status verifikasi data dan rating kemudahan opsional1–5. Waktu tidak diisi dari benchmark lokal. Rasio keberhasilan hanya dihitung dari tugas yang benar-benar dicoba, sertakan pembilang/penyebut dan pisahkan mandiri/dibantu. Belum diuji/Terblokir bukan keberhasilan atau skor0. Jangan memakai jumlah tes otomatis atau sisa konteks percakapan sebagai skor pemahaman.

Pertanyaan akhir: tugas tersulit; makna Progres/Selesai, estimasi Liter vs konsumsi aktual dan stok vs jumlah laporan; pemahaman Hapus permanen; tindakan saat save/Logout belum pasti; kebutuhan panduan. Kutipan ditulis hanya bila benar-benar diucapkan dan boleh dicatat, memakai alias peserta.

## Henti, temuan, uji ulang dan cleanup

Hentikan mutasi bila commit/transport belum pasti, data lintas Kebun terlihat, ada duplikasi/parsial, atau lingkungan salah. Pertahankan aksi yang sama; teknis memeriksa receipt/audit/versi/fence/witness secara baca-saja, tanpa request pengganti atau menghapus fence. Jangan menekan Simpan lagi sebagai laporan baru untuk “mencoba”. Aplikasi menutup data terlindungi pada sesi berakhir/Logout; hasil belum pasti bukan bukti pencabutan server berhasil.

Catat temuan ke register: run/tugas/role, langkah, expected/actual, dampak, severity, bukti aman dan build. Akses/integritas = blocker; alur wajib tak tersedia = tinggi; gangguan kegunaan tanpa pelanggaran data = sedang/rendah sesuai dampak. Prioritas bukan perubahan PRD. Perbaikan yang dibuat harus punya diff, regresi teknis dan uji ulang peserta terkait; “diperbaiki” tidak otomatis “lulus uji ulang”. Saat ini belum ada temuan peserta atau perbaikan produk T10.

Sesudah sesi, Logout seluruh tab/sesi yang dibuat untuk uji dan teknis memverifikasi pencabutan, isolasi sesi pembanding dan pending commit. Bila instrumen privat dipasang, kembalikan AppBundle kandidat tanpa instrumen/bootstrap, tarik readback terpisah dan verifikasi manifest privat. Catat yang tak dapat diverifikasi sebagai terbuka. Jangan menghapus audit/receipt atau melakukan reset/bootstrap ulang. Isi ringkasan sesi, temuan, hasil uji ulang dan keputusan pemilik setelah bukti tersedia.
