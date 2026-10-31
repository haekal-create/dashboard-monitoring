# DT-2 — Hasil pembuktian teknis Tahap 4

28 Oktober 2026. Adendum terhadap [DT-1](DESAIN_TEKNIS.md), berdasarkan [hasil aktual](../uji-coba/tahap-4/HASIL_TEKNIS.md). PRD v2.8 tetap utuh. Dokumen ini mencatat perubahan teknik dan batas bukti, tidak menetapkan fitur atau hak baru.

## 1. Perubahan yang sudah dibuktikan

| Bidang | Keputusan teknik percobaan dan bukti | Batas implementasi |
|---|---|---|
| Locale | Pakai in_ID pada Sheets API; id_ID terbukti ditolak. Timezone Asia/Jakarta. | Jangan mengubah aturan input angka koma. |
| Pembacaan | Kelompokkan header/tabel terkait dengan batchGet. Witness tetap dibaca ulang; sumber transaksi tidak di-cache. | Kuota baca sempat tercapai pada harness pertama. Belum bukti volume nasional. |
| Penulisan | Pertahankan ScriptLock + batch atomik + receipt + saksi/fence. Enam kelompok transaksi lulus. | Respons hilang diinjeksi sesudah commit; bukan bukti seluruh timeout/provider terlambat. Tidak membuka fence dari umur atau ketiadaan receipt. |
| Hasil/pagination | Manifest mengikat konteks, revisi, expiry dan hash tiap bagian; revisi dibaca sebelum/sesudah bagian. Dua halaman/3 baris fixture lulus pada CacheService Google. | Perubahan revisi/konteks/expiry diinjeksi. Alur UI/sesi/RBAC dan data nasional belum terintegrasi. |
| Transport file | Cache base64 48.000 karakter per chunk, TTL 600 detik, manifest berukuran/checksum; browser memeriksa seluruh bagian sebelum unduh. | Parameter LAB mengganti kandidat 80 KiB untuk percobaan ini, bukan batas produksi. Cache dapat hilang lebih awal. |
| File | XLSX OOXML enam bagian ZIP dibuka Excel dan Google Sheets mode .XLSX; angka/tanggal/teks dipertahankan. HTML→PDF Google menghasilkan 9 halaman yang diperiksa, Poppins tertanam. Print preview 9 halaman. | Hanya 2 laporan, uraian 2.000/3.000 karakter. Judul panjang masih membungkus; seluruh batas teks dan kapasitas belum dibuktikan. |
| Web | Deployment versi 2 execute-as pemilik Gmail, Hanya saya sendiri; guard active/effective owner + Script ID + DB ID; anonim diarahkan ke login Google. | Tidak menggantikan sesi atau RBAC aplikasi. Akun nonpemilik yang sudah login belum diuji langsung. |

Renderer mengambil satu model bertipe untuk seluruh format. Tidak mengubah jumlah atau urutan kolom PRD. Salinan XLSX yang diunggah untuk pembaca kedua adalah bukti dummy, bukan database tambahan atau navigasi Google Sheets produk.

## 2. KDF dan random — bukti serta gerbang yang tersisa

PBKDF2-HMAC-SHA256, 600.000 iterasi dan keluaran 32 byte tetap kandidat DT-1. Adapter satu Utilities HMAC per iterasi mencapai 416.768 iterasi dalam 180.007 ms dan dihentikan. Pembanding JavaScript terpin cocok pada empat test vector dan menyelesaikan 600.000 iterasi dalam 10.381 ms di Apps Script. Jangan memakai adapter Utilities yang terbukti terlalu lambat atau menurunkan work factor untuk menutup temuan.

CryptoJS 4.2.0 tetap pembanding benchmark. Pilihan/review berikutnya diselesaikan pada [REVIEW_KRIPTO.md](../uji-coba/tahap-4/REVIEW_KRIPTO.md): basis adapter fondasi adalah noble-hashes 2.4.0 terpin, SHA-256/600.000 iterasi/dkLen 32 byte. Enam vector PBKDF2 dan HMAC lulus pada Google 22:56:08–13; 600.000 iterasi 3.770 ms. Tidak memakai adapter Utilities per iterasi yang terbukti terlalu lambat.

Untuk rahasia penyiapan, Node crypto.randomBytes merupakan calon sumber CSPRNG lokal melalui alat pengelola yang sudah berwenang. API ini terdokumentasi menghasilkan data acak kuat secara kriptografis pada [dokumentasi Node](https://nodejs.org/api/crypto.html#cryptorandombytessize-callback). Kunci harus diterima konfigurasi privat melalui jalur berwenang; tidak melewati chat, source, log atau spreadsheet bersama. Belum membuat kunci/password aplikasi.

Apps Script pada uji ini tidak memiliki crypto.getRandomValues. UUID dan Math.random tidak digunakan sebagai pengganti entropy. RandomProbe.gs membuktikan transisi HMAC-DRBG SHA-256 terhadap contoh publik [NIST](https://csrc.nist.gov/CSRC/media/Projects/Cryptographic-Standards-and-Guidelines/documents/examples/HMAC_DRBG.pdf), profil 128 bit, instantiate dan dua generate; hasil Google cocok dalam 8 ms. Vector publik tidak membuktikan sumber entropy, sertifikasi, seed profil 256 bit, reseed atau penyimpanan state produksi.

Kandidat salt runtime memakai HMAC-DRBG SHA-256 dengan entropy 32 byte dan nonce 16 byte dari CSPRNG saat penyiapan privat berwenang; salt minimal 16 byte. Probe state publik persisten di ScriptProperties lulus pada Google / 836 ms (persist/readback, versi usang, respons hilang sesudah tulis, state hilang tanpa fallback). Sebelum generator aplikasi dipakai, implementasikan validasi kekuatan/ukuran seed, penyimpanan state privat dengan lock, kepastian state maju sebelum bytes dipakai, kegagalan simpan, pemakaian paralel, larangan rollback/reseed otomatis, dan penolakan saat seed/state tidak tersedia. Jangan memakai seed dari vector publik atau menyalin RandomProbe.gs menjadi generator produksi. Penilaian dan proof awal memenuhi T4-08. Implementasi secret/guard serta pengujian autentikasi lengkap tetap gerbang Tahap 5; tidak dianggap sudah ada dari harness ini.

## 3. Status dan keterlacakan

Lingkungan baru, tipe angka, transaksi, cache, jalur HtmlService/RPC dan contoh keluaran mempunyai bukti aktual terbatas. Tahap 4 ditutup pada lingkup pembuktian teknis awal setelah review KDF dan probe state publik diselesaikan. Akun aplikasi, bootstrap Admin dan Tahap 5 belum dikerjakan; implementasi lengkap tetap wajib memenuhi gerbang tahapnya. Tidak mengubah 120 skenario penerimaan aplikasi menjadi Lulus dari harness ini.

Rincian waktu/file/checksum/keterbatasan berada pada HASIL_TEKNIS.md. Parameter kapasitas DT-1 tetap kandidat hingga diuji pada tahap terkait.
