# Penilaian kriptografi percobaan — 28 Oktober 2026

Acuan DT-1 §5/12 dan [DT-2](../../docs/ADENDUM_TEKNIS_TAHAP_4.md). Seluruh vector publik; tidak membuat akun, password, salt kredensial atau kunci aplikasi. Ini penilaian implementasi, tanpa perubahan PRD.

## 1. Pilihan adapter KDF untuk implementasi berikutnya

| Kandidat | Bukti Google | Keputusan |
|---|---|---|
| Utilities HMAC tiap iterasi | 416.768 iterasi / 180.007 ms, dihentikan anggaran | Tidak digunakan untuk PBKDF2 per iterasi. |
| CryptoJS 4.2.0 terpin | Empat vector cocok, 600.000 iterasi / 10.381 ms | Dipertahankan sebagai pembanding LAB; tidak dipilih untuk fondasi. Upstream berhenti maintenance. |
| noble-hashes 2.4.0 terpin | Enam vector PBKDF2 dan HMAC cocok; 600.000 iterasi / 3.770 ms | Dipilih sebagai basis adapter PBKDF2-HMAC-SHA256 untuk implementasi fondasi, dengan parameter eksplisit 600.000 iterasi, dkLen 32 byte. |

[Upstream noble-hashes](https://github.com/paulmillr/noble-hashes) dan [rilis 2.4.0](https://github.com/paulmillr/noble-hashes/releases/tag/2.4.0) diperiksa. Rilis menyertakan perbaikan validasi options dan zeroization. Tidak mengklaim seluruh patch/adapter ini sudah diaudit independen. Tag/sumber, ukuran, SHA-256 dan lisensi terdapat di vendor/noble-hashes-2.4.0/MANIFEST.json.

Pemeriksaan kode meliputi impor enam modul, jalur HMAC/PBKDF2, validasi biaya/tipe, salinan/zeroization state dan sumber acak. Bundle memakai closure modul statis, tanpa eval, impor jarak jauh atau akses require OS. Fungsi acak library tidak diekspos adapter. Build memakai compiler TypeScript VS Code yang sudah ada; tidak memasang alat/dependency dari registry. Sumber upstream tetap utuh.

Adapter byte diuji tanpa TextEncoder/Web Crypto/require eksternal. Utilities UTF-8 cocok Node untuk ASCII, Unicode, password lebih dari satu blok HMAC dan salt mengandung byte nol. Enam vector memakai 1, 2, 4.096, 600.000 iterasi; satu HMAC RFC 4231 juga cocok. Implementasi fondasi harus tetap membatasi input lebih dahulu serta menetapkan biaya/algoritma di server; client tidak boleh memilih opsi tersebut.

Belum menjadi bukti login/throughput, pembandingan hash, penggantian kredensial, limiter, sesi atau RBAC. Uji fungsi aplikasi itu dilaksanakan pada Tahap 5 dan uji simultan pada tahap kapasitas. Waktu satu vector bukan jaminan latensi seluruh login.

## 2. Sumber entropy dan kandidat salt runtime

Calon sumber rahasia penyiapan: Node crypto.randomBytes pada alat teknis berwenang, berdasarkan [jaminan API resmi Node](https://nodejs.org/api/crypto.html#cryptorandombytessize-callback). Ketersediaan lokal telah diperiksa; sampel uji tidak ditampilkan/disimpan. Kunci penandatanganan token, MAC privat permintaan dan seed generator harus independen. Node tetap alat penyiapan lokal; backend tetap Apps Script.

Runtime Apps Script tidak menyediakan Web Crypto pada uji ini. Kandidat salt runtime: HMAC-DRBG SHA-256 standar dengan entropy 32 byte dan nonce 16 byte dari CSPRNG saat penyiapan privat berwenang. Salt kredensial dihasilkan baru per revisi, setidaknya 16 byte. Jangan memakai UUID, Math.random, waktu, password, atau vector publik sebagai seed. Detail ukuran ini merupakan parameter teknik yang memenuhi salt acak, bukan field/fitur baru.

RandomProbe.gs membuktikan algoritma terhadap contoh [NIST HMAC-DRBG](https://csrc.nist.gov/CSRC/media/Projects/Cryptographic-Standards-and-Guidelines/documents/examples/HMAC_DRBG.pdf) profil 128 bit: instantiate K/V dan dua generate cocok. Proof ini memeriksa transisi algoritma umum; validasi seed profil 256 bit belum diimplementasikan dan harus menjadi guard fondasi.

runLabRandomStateProbe memeriksa state publik di ScriptProperties Google di dalam ScriptLock: persist/readback, gagal sebelum tulis tidak menerbitkan keluaran, kehilangan respons setelah tulis membakar keluaran terdahulu, versi usang ditolak, state maju sebelum keluaran diserahkan, dan state hilang ditolak tanpa fallback/reset. Hasil 22:56:46–47 PASS / 836 ms. Properti fixture unik dibersihkan; tidak memuat rahasia atau mengubah sheet aplikasi.

Batas: harness satu eksekusi, fault injection sesudah provider mengonfirmasi tulis. Belum bukti timeout nyata, persistensi rahasia aplikasi, semua operasi reseed, atau konkurensi. Fondasi wajib menahan keluaran/aksi lanjutan bila penyimpanan state ambigu, memverifikasi state/versi dalam lock, tidak meregenerasi seed saat redeploy/state hilang, dan mematuhi batas penggunaan/reseed standar. Source proof tidak boleh langsung disalin menjadi generator produksi tanpa guard tersebut.

## 3. Hasil gerbang percobaan

Pilihan teknik sudah mempunyai sumber, parameter, hasil vector, biaya runtime dan proof persistensi publik. Tidak ada penurunan work factor, penggantian backend atau penyiapan kredensial diam-diam. Tahap 4 dapat ditutup pada lingkup pembuktian awal ini; implementasi kunci/seed/adapter/guard dan pengujian autentikasi lengkap tetap menjadi kewajiban Tahap 5 sebelum akun aplikasi dinyatakan siap.
