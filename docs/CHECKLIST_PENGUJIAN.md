# Checklist Pengujian — Monitoring Alat Berat v2.8

Tanggal: **27 Oktober 2026** · Revisi: **CP-1** · Pendamping [Desain Teknis DT-1](DESAIN_TEKNIS.md).

Acuan kebutuhan: [PRD v2.8 Final](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md). Urutan tahap mengikuti [Pedoman Pengembangan](../PANDUAN_PENGEMBANGAN.md), bukan pengujian aplikasi pada Tahap 2.

**Status awal seluruh skenario: Belum diuji.** Persetujuan PRD dan pemeriksaan dokumen tidak berarti autentikasi, transaksi, tampilan atau ekspor telah lulus. Tidak ada data/akun/database uji yang dibuat oleh dokumen ini.

## 1. Cara menjalankan dan mencatat

1. Jalankan hanya pada lingkungan baru/terisolasi dengan data dummy bertanda UJI. Pastikan ID sasaran sebelum uji Hapus, reset, fault injection atau beban.
2. Siapkan fixture dan keadaan awal per kasus; kembalikan fixture di lingkungan uji sebelum kasus berikutnya agar tidak mengandalkan urutan tersembunyi.
3. Satu baris di bawah berisi skenario minimum. Variasi “semua role/status/format” harus mempunyai bukti tiap variasi, bukan lulus setelah satu contoh.
4. Isi hasil aktual dan bukti dalam catatan pelaksanaan per ID. Jangan mengisi Lulus dari hasil yang diharapkan.
5. Status: **Belum diuji**, **Lulus**, **Gagal**, **Terblokir**. Terblokir wajib mencatat alasan/prasyarat. Skenario yang belum tersedia di tahap sekarang tetap Belum diuji, bukan dianggap tidak perlu.
6. Kesalahan keamanan, kehilangan/duplikasi data, commit parsial, hasil campuran dan kebocoran rahasia menahan tahap yang bergantung. Uji ulang ID terdampak setelah perbaikan.

Template catatan pelaksanaan (baru dibuat saat uji benar-benar dijalankan):

| Isian | Wajib dicatat |
|---|---|
| ID / variasi | ID tabel + nomor variasi, mis. TX-02/audit. |
| Tanggal, penguji, tahap | Waktu Asia/Jakarta dan lingkungan UJI. |
| Versi | Versi kode/manifest/DT/PRD, browser, akun Google sasaran tanpa secret. |
| Prasyarat | Fixture, clock, role, versi record/master dan konfigurasi batas. |
| Langkah aktual | Urutan/timing, termasuk lokasi fault injection. |
| Hasil harapan | Salin kriteria ID yang diuji. |
| Hasil aktual | Angka, jumlah row/event/versi/status/format yang benar-benar diamati. |
| Status | Lulus/Gagal/Terblokir. |
| Bukti | Screenshot tersanitasi, diff fixture, checksum/file dummy atau log uji tanpa rahasia. |
| Temuan / uji ulang | Penyebab, tindakan, ID regresi dan hasil setelah perbaikan. |

Simpan bukti nanti dalam `uji-coba/bukti/<tahap>/<ID>/`; folder/data bukti tersebut belum dibuat. Jangan menyimpan password, token atau salinan database operasional. Bukti uji keamanan boleh menyebut field yang terpapar tanpa mempublikasikan nilainya.

## 2. Fixture dan oracle bersama

### F1 — contoh terhitung kecil

Semua nama/kode berikut **dummy**, bukan seed resmi. Jam uji server = **12 Juni 2026, Asia/Jakarta**. Dua Kebun UJI-A/UJI-B di Regional berbeda dalam CRO 1; gunakan sesi terpisah Admin, Viewer, User A dan User B. Master nama A terbaru = “Kebun Uji Baru”; nama lama = “Kebun Uji Lama”.

Aset mulai 1 Juni 2026: A/GNS-01, A/GNS-02 (Hapus berlaku 10 Juni), A/DT-01, B/GNS-01. Tiga pertama milik A; GENSET masuk Mesin dan DUMP TRUCK masuk Alat Angkut. **Posisi 12 Juni: A dua aset, B satu, nasional tiga.** Nama Type sama antarkebun tetap dua ID.

Seluruh input dilakukan 12 Juni dengan timestamp berurutan R1→R8, setiap laporan ber-ID berbeda. Nilai Meter/Faktor dipilih sah agar menghasilkan Liter di tabel; masing-masing kondisi rusak memiliki Keterangan Rusak.

| ID dummy | Operasional Juni | Kebun / Type | Status | Kondisi | Liter |
|---|---:|---|---|---|---:|
| R1 | 8 | A / GNS-01 | Selesai | Baik | 10,00 |
| R2 | 8 | A / GNS-01 | Selesai | Rusak Ringan | 6,00 |
| R3 | 8 | A / GNS-02 | Selesai | Rusak Berat | 0,00 |
| R4 | 8 | A / GNS-01 | Progres | Baik | 4,00 |
| R5 | 9 | A / GNS-01 | Selesai | Baik | 8,00 |
| R6 | 10 | A / GNS-01 | Selesai | Baik | 2,00 |
| R7 | 8 | B / GNS-01 | Selesai | Baik | 5,00 |
| R8 | 8 | A / DT-01 | Selesai | Baik | 20,00 |

R1 memakai nama A lama, R2 memakai nama A baru, R4 sengaja nama lama untuk membuktikan Progres tidak menentukan nama kelompok BBM. Master dikoreksi antara R1/R2 dalam penyiapan fixture; R4 adalah fixture historis uji, bukan izin form baru memakai label lama.

Oracle:

- A tanggal 8: 5 laporan semua status, 4 Selesai; Liter Selesai 36,00; Kondisi 2 Baik, 1 Ringan, 0 Sedang, 1 Berat; stok saat ini 2.
- Nasional tanggal 8: 5 Selesai; Liter 41,00; Kondisi 3/1/0/1; 4 laporan berkontribusi (Liter > 0).
- Rekap BBM nasional tanggal 8: 4 kelompok — A/GNS-01=16,00; A/GNS-02=0,00; A/DT-01=20,00; B/GNS-01=5,00. Nama kelompok A/GNS-01 dari R2.
- Seluruh Juni: 8 laporan, 7 Selesai, Liter Selesai 51,00, 6 laporan berkontribusi. User A: 7 laporan tersimpan, 6 Selesai/1 Progres; kartu submit hari/bulan = 7.
- Hapus R2: A tanggal 8 turun menjadi 30,00; kelompok A/GNS-01 menjadi 10,00 dengan nama dari R1; jumlah aset tetap. Gunakan hanya sebagai variasi setelah baseline dibuktikan.

### F2–F5 — variasi terisolasi

- **F2 concurrency:** dua sesi/tab memegang versi laporan/master yang sama; penghalang uji privat mengatur urutan read/commit/response.
- **F3 batas:** teks pada maksimum dan maksimum+1, Unicode/emoji, nol, blank, koma, overflow, nomor awal nol, tanggal leap/masa depan dan pergantian hari.
- **F4 hasil besar:** generator dummy 100/1.000/10.000/100.000 laporan, banyak timestamp sama, Rincian ke-24 dan CRO 2/10; expected count/sum independen dari query aplikasi.
- **F5 kegagalan:** adapter privat menyimulasikan putus sebelum dispatch, respons hilang setelah commit, commit terlambat, subrequest invalid, cache eviction, gagal konversi dan kuota. Tidak membuka fault injection kepada pengguna produksi.

## 3. Daftar skenario

Nomor bagian pada kolom PRD merujuk dokumen aktif di atas. Tahap menunjukkan kapan dapat dijalankan; sebagian skenario diulang saat integrasi. Kolom hasil aktual/bukti ada pada template pelaksanaan, bukan diisi dengan klaim dalam tabel rancangan ini.

### 3.1 Penyiapan, schema dan isolasi

Tahap pelaksanaan: **4–5**. Rancangan terkait: Desain Teknis 2, 6, 11.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| BOOT-01 | 12.8; 13.3.3; 14 | Database uji baru; jalankan bootstrap privat satu kali. | 18 sheet sesuai manifest; laporan tepat 29 kolom, relasi 2, tidak ada kolom Periode/ID master pada laporan; satu Admin; READY hanya setelah semua prasyarat sah. | Belum diuji |
| BOOT-02 | 12.8; 13.3.3 | Ulangi bootstrap/redeploy setelah Admin ada, termasuk dengan password awal berbeda. | Tidak membuat Admin kedua atau menimpa/reset kredensial; hasil sebelumnya diverifikasi. | Belum diuji |
| BOOT-03 | 13.3.3 | Putuskan proses setelah struktur sebagian, sebelum Admin, lalu setelah batch final; lanjutkan verifikasi. | Tidak ada siap palsu; bagian sah tidak ditimpa; receipt/fence menentukan hasil; Admin yang sudah terbentuk tidak direset. | Belum diuji |
| BOOT-04 | 2.1; 12.8 | Arahkan konfigurasi uji ke ID database lama/manifest berbeda; panggil bootstrap. | Ditolak sebelum menulis; tidak mengimpor laporan/kredensial lama. | Belum diuji |
| BOOT-05 | 5; 12.8 | Panggil fungsi bootstrap/helper melalui UI/RPC tanpa wewenang teknis. | Tidak dapat menjalankan bootstrap atau mendapat secret/config; helper privat tidak menjadi endpoint publik. | Belum diuji |
| BOOT-06 | 10.1; 10.5; 13.3.3 | Bandingkan seed dengan PRD dan daftar kode resmi yang disuplai pemilik. | 10 CRO/17 Regional, 23 Rincian awal serta referensi terkunci cocok; kode fixture tidak masuk seed organisasi. | Belum diuji |
| BOOT-07 | 13.3.3 | Ubah satu header/duplikasi ID/relasi hilang di salinan DB uji, kemudian load/simpan. | INTEGRITY_ERROR; tidak menebak target baris, memperbaiki diam-diam atau menampilkan nol sukses. | Belum diuji |
| BOOT-08 | 12.6; 13.3.1 | Periksa client, log, receipt, ekspor dan konfigurasi terpublikasi setelah setup dummy. | Tidak ada password/konfirmasi/token/hash/salt kredensial atau URL database bocor; penyimpanan privat dibatasi. | Belum diuji |
| BOOT-09 | 13; 13.3.4 | Uji KDF dengan test vector, salt berbeda, karakter multibyte dan 64 karakter; ukur durasi. | Hash/verifikasi tepat; salt aman; waktu/memori dicatat. Belum boleh lanjut jika keamanan/kelayakan runtime tidak terbukti. | Belum diuji |
| BOOT-10 | 5; 13 | Uji deployment pada akun/domain sasaran tanpa memberi pengguna akses file database. | Login internal dapat bekerja dalam kebijakan organisasi; sumber tidak dibagikan ke role aplikasi; tidak memakai opsi publik yang melampaui izin. | Belum diuji |

### 3.2 Password, sesi, pembatasan dan Logout

Tahap pelaksanaan: **4–6**. Rancangan terkait: Desain Teknis 6–7.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| AUTH-01 | 12.6 | Uji password 7, 8, 64, 65 code point, simbol/emoji/spasi dan perbedaan kapital pada semua jalur penetapan. | 8–64 diterima jika bukan lemah; batas lain ditolak; spasi/kapital tidak diubah; konfirmasi persis; tidak ada truncation. | Belum diuji |
| AUTH-02 | 12.6 | Coba password umum/pola mudah ditebak, serta password kuat tanpa campuran karakter wajib. | Yang lemah ditolak menurut daftar/pola versi uji; tidak menambahkan syarat kombinasi atau ganti berkala. | Belum diuji |
| AUTH-03 | 12.2; 12.3 | Ganti Admin dengan password lama salah, baru sama, konfirmasi salah; lalu ganti sah. | Kasus salah tidak mengubah akses; kasus sah mencabut seluruh sesi Admin lama saja; tidak ada Forgot/Reset Admin. | Belum diuji |
| AUTH-04 | 12.5 | Dua tab Admin membuat Viewer pertama bersamaan; setelah ada coba Create lagi. | Tepat satu Viewer; tidak berubah menjadi reset tersembunyi. Reset terpisah dengan konfirmasi/versi terbaru. | Belum diuji |
| AUTH-05 | 10.4.7; 12.5 | Reset password User A dan Viewer; gunakan sesi lama masing-masing serta User B/Admin. | Semua sesi sasaran ditolak, akses lain tetap; status Nonaktif tidak otomatis menjadi Aktif. | Belum diuji |
| AUTH-06 | 12.7 | Empat password salah lalu benar; kemudian lima salah dan coba benar sebelum/tepat sesudah akhir 5 menit. | Keberhasilan awal mereset; setelah lima gagal diblokir sampai deadline; percobaan tidak menggeser deadline; setelahnya dapat verifikasi lagi. | Belum diuji |
| AUTH-07 | 12.7 | Kirim kegagalan login dari beberapa tab; hapus cache; retry loginAttemptId sama; ubah password pada ID sama; uji akses lain. | Satu percobaan dihitung sekali; ID sama/password berbeda ditolak sebelum KDF, tidak menjadi cara menebak tanpa limit; total persisten; akses lain/sesi sah tetap. | Belum diuji |
| AUTH-08 | 6.3 | Jam uji: tepat sebelum/saat 30 menit idle atau 8 jam absolut sesi biasa; kirim aktivitas. | Sebelum batas sah; pada batas ditolak sebelum touch; aktivitas tidak menggeser batas absolut. | Belum diuji |
| AUTH-09 | 6.3 | Remember off/on, buka browser kembali; uji 24 jam idle/7 hari absolut, Logout/reset sesudahnya. | Default off; Remember hanya pengenal; batas/ pencabutan tetap berlaku dan tidak membuat sesi baru otomatis. | Belum diuji |
| AUTH-10 | 6.3 | Mengetik aktif 35 menit, lalu hanya biarkan polling/timer berjalan tanpa interaksi. | Aktivitas nyata terbatasi mencapai server; timer/polling tidak mempertahankan sesi; tidak ada log per ketikan. | Belum diuji |
| AUTH-11 | 6.2 | Logout Batal lalu Keluar; buka dua tab ID sesi sama dan perangkat dengan sesi berbeda. | Batal tidak mencabut; Keluar mencabut ID yang sama saja, membersihkan lokal; sesi berbeda tetap sah. | Belum diuji |
| AUTH-12 | 6.2 | Putus koneksi saat Logout; retry capability pencabutan, lalu coba capability salah/untuk sesi lain. | Pesan belum terkonfirmasi; hanya sasaran benar dapat dicabut; retry tidak menggandakan log; capability tidak memberi akses baca/login. | Belum diuji |
| AUTH-13 | 6.2; 13.3.1 | Jadwalkan save vs Logout dengan dua urutan commit. | Save dahulu tetap tersimpan; Logout dahulu menolak save lama; respons terlambat tidak membuka UI kembali. | Belum diuji |
| AUTH-14 | 10.4.6; 10.4.8 | Password benar pada Kebun aktif tetapi Regional Nonaktif; aktifkan lagi dan pakai sesi lama. | Login diblokir dengan sebab tepat; tidak mengubah status anak; aktif kembali perlu sesi baru. | Belum diuji |
| AUTH-15 | 10.4.8; 13.3.1 | Nonaktif/reset bersamaan save; ulangi dengan KDF login yang membaca kredensial sebelum reset. | Pemeriksaan terbaru dalam lock menentukan urutan; verifikasi kredensial lama tidak menerbitkan sesi setelah revisi berubah. | Belum diuji |

### 3.3 Otorisasi dan jalur manipulasi

Tahap pelaksanaan: **5–9**. Rancangan terkait: Desain Teknis 3–4, 6.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| SEC-01 | 5.2; 7.9 | User A memalsukan kode Kebun/recordId/assetId milik B pada baca, Edit, Hapus, referensi. | Server menolak tanpa membocorkan isi; scope dari sesi, bukan filter/label client. | Belum diuji |
| SEC-02 | 5.2; 5.4 | Admin/Viewer memanggil CREATE/UPDATE/DELETE laporan atau perubahan status secara langsung. | Semua ditolak; tidak ada impor/generic CRUD sebagai jalan lain. | Belum diuji |
| SEC-03 | 5.2; 12.5 | Viewer memanggil Master, Log, Pengaturan, reset/password dan metadata endpoint. | Ditolak; Viewer hanya enam halaman baca dan Excel/PDF/Print yang diizinkan. | Belum diuji |
| SEC-04 | 5.2; 9 | User memanggil Executive nasional/ekspor/Print menggunakan resultId yang ditebak/disalin. | Ditolak server meski tombol disembunyikan/dimanipulasi. | Belum diuji |
| SEC-05 | 13.3.1–13.3.2 | Tukar requestId/resultId/chunkId antarakses/sesi, ubah role atau signature token. | Tidak mendapat hasil/receipt/file akses lain; konteks dan otorisasi selalu diverifikasi. | Belum diuji |
| SEC-06 | 5; 6.3 | Cabut akses di tengah download chunk atau pagination; panggil halaman berikut. | Tidak ada chunk/halaman baru lewat guard usang; file belum lengkap tidak ditawarkan sebagai sukses. | Belum diuji |
| SEC-07 | 7.4.8; 9; 13 | Masukkan teks <script>, HTML, =HYPERLINK, +cmd, @SUM dan nomor 00123 melalui field sah. | Tetap teks; tidak XSS/formula; nol awal utuh; audit/output tidak menjalankan input. | Belum diuji |
| SEC-08 | 13.3.1 | Panggil API dengan field asing, nomor baris, rentang sheet, target berlebih atau JSON cacat. | Validasi envelope/whitelist menolak; tidak ada API pembaca/penulis sheet bebas. | Belum diuji |

### 3.4 Laporan, angka dan perilaku form

Tahap pelaksanaan: **3; 6**. Rancangan terkait: Desain Teknis 4–5, 7.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| FORM-01 | 7.4.7 | Login/buka ulang Input; lalu berhasil simpan tanggal susulan dan lihat form. | Awal Kebun terkunci/tanggal hari ini/isian alat kosong; sukses tetap Input, Kebun+tanggal pilihan bertahan, isian alat kosong. | Belum diuji |
| FORM-02 | 7.4; 7.4.1; 7.4.8 | Meter 5,00 × faktor 2,00; integer 5; 5,0; meter 0,00; faktor 0,00. | Hasil 10,00/0,00 sesuai kombinasi, angka tersimpan numerik dan tampilan dua desimal; nol bukan kosong. | Belum diuji |
| FORM-03 | 7.4; 8.2 | Untuk Progres/Selesai uji meter/faktor kosong, titik 5.00, 1.000,00, negatif, 1e3, NaN dan tiga desimal. | Ditolak tanpa commit; pesan field; form tetap; tidak mengganti dengan 0. | Belum diuji |
| FORM-04 | 7.4.8 | Uji 1,01 × 0,50, nilai di batas representasi, produk overflow dan total overflow. | Pembulatan sesuai DT 5.1; ketidakmampuan menyimpan angka tepat ditolak, tidak ada sebagian data. | Belum diuji |
| FORM-05 | 7.3; 7.4 | Uji setiap Status Operasional × Kondisi × Progres/Selesai; hilangkan masing-masing field wajib. | Pilihan independen; Status Operasional/Satuan/Type tetap wajib; Keterangan Rusak wajib untuk tiga kondisi rusak. | Belum diuji |
| FORM-06 | 7.3; 7.4.8 | Kosongkan Operator Inti, isi Helper; kosongkan Tahun/SIO/job/activity; uji Tahun 0, desimal, huruf, >tahun operasional. | Opsional tidak dipaksa saling bergantung; tahun salah ditolak; tahun sah empat digit diterima tanpa perkiraan otomatis. | Belum diuji |
| FORM-07 | 7.4.8; 10.2; 10.5 | Uji setiap field teks tepat batas dan satu code point lebih, termasuk emoji; Type/Rincian di form User. | Batas 100/1000/2000/3000 diterapkan tanpa potong; User tetap dropdown, batas master diuji pada Admin. | Belum diuji |
| FORM-08 | 7.4; 7.10 | F1: submit operasional 8 Juni pada 12 Juni; coba tanggal besok dan tanggal kalender invalid. | Filter/laporan memakai 8; kartu submit/log memakai 12; masa depan/tanggal invalid ditolak. | Belum diuji |
| FORM-09 | 7.4.3; 7.7 | Simpan Progres; Selesai; Edit Selesai→Selesai; Selesai→Progres; Batal konfirmasi; ubah payload setelah konfirmasi. | Konfirmasi setiap simpan Selesai setelah validasi; Progres tanpa konfirmasi Selesai; Batal tidak commit; payload berubah harus konfirmasi ulang. | Belum diuji |
| FORM-10 | 7.4.2 | Buat validasi gagal, koneksi putus, server error, lalu pindah menu/refresh/tutup Edit/sesi habis. | Pada form aktif isian bertahan dan pesan tepat; aksi meninggalkan form membuang isian tanpa autosave. | Belum diuji |
| FORM-11 | 7.4.6; 7.9 | Edit entri lama dari Monitoring, lalu bandingkan ID, waktu input, urutan dan jumlah. | Tidak pindah ke Input, ID/inputtime tetap; hanya update+versi; tidak menggandakan baris; setelah sukses tutup Edit/reload filter sama. | Belum diuji |
| FORM-12 | 7.2; 7.4.4 | Input sengaja dua laporan dengan assetId/tanggal/payload sama tetapi requestId berbeda. | Dua Record ID sah; tidak menambah aturan satu aset satu laporan per hari. | Belum diuji |

### 3.5 Transaksi, retry dan benturan

Tahap pelaksanaan: **4; 6; 9**. Rancangan terkait: Desain Teknis 2.5–2.8, 7.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| TX-01 | 7.3.1; 13.3.1 | CREATE sah, periksa seluruh sheet termasuk audit/receipt/revisi. | Tepat satu laporan, pasangan, META v1, receipt dan audit sukses; seluruhnya satu commit. | Belum diuji |
| TX-02 | 7.3.1; 13.3.1 | Sisipkan subrequest invalid pada batch laporan/relasi/META/receipt/audit, satu lokasi tiap percobaan. | Seluruh batch gagal tanpa perubahan parsial; tidak menampilkan sukses atau menyisakan relasi yatim. | Belum diuji |
| TX-03 | 7.4.4; 13.3.1 | Klik dua kali/dua RPC bersamaan dengan requestId/payload sama; hilangkan respons sukses lalu retry. | Satu commit dan audit sukses; response replay menunjuk aksi sama, bukan submit kedua. | Belum diuji |
| TX-04 | 13.3.1 | Retry requestId sama tetapi ubah payload, aksi, target, baseVersion atau scope. | REQUEST_REUSE_MISMATCH atau penolakan akses; tidak menimpa isi/bukti lama. | Belum diuji |
| TX-05 | 7.4.5; 7.9 | Dua tab membuka v3; A Edit lalu B Edit/Hapus; ulangi Hapus A vs Edit B. | Satu urutan sah; versi lama ditolak; tidak force overwrite/Hapus versi terbaru tanpa peninjauan. | Belum diuji |
| TX-06 | 7.9; 13.3.1 | Hapus Progres dan Selesai setelah konfirmasi versi; periksa relasi/META/receipt/audit/master. | Laporan/relasi/META aktif hilang bersama; master tetap; receipt/audit minimal bertahan; tidak restore. | Belum diuji |
| TX-07 | 13.3.1 | Sesudah Hapus, replay CREATE/UPDATE/DELETE lama yang pernah sukses. | Mengakui hasil terdahulu, tidak menghidupkan record/relasi/META; tampilan baca keadaan kini. | Belum diuji |
| TX-08 | 7.4.2; 13.3.1 | Simpan commit, lalu gagalkan reload daftar. | Simpan tetap sukses; reload gagal dengan Muat Ulang, tidak mengulang CREATE. | Belum diuji |
| TX-09 | 13.3.1 | Matikan proses setelah fence tersimpan sebelum dispatch; setelah provider mungkin menerima; setelah commit sebelum fence dibersihkan. | Tidak ada replay batch otomatis; fence persisten menahan writer; bukti commit menyelesaikan hanya bila dapat diverifikasi. | Belum diuji |
| TX-10 | 13.3.1 | Simulasikan provider commit terlambat setelah RPC timeout dan receipt sementara belum ditemukan. | COMMIT_UNKNOWN tetap, tidak menyimpulkan gagal dari absence; commit terlambat tidak menghasilkan duplikasi/geseran baris. | Belum diuji |
| TX-11 | 13.3.1 | Saat fence unknown, jalankan login, touch, laporan, master dan audit; uji definite-reject terpisah. | Semua writer mematuhi protokol; penolakan pasti dibedakan dari timeout; tidak force-unlock berbasis umur. | Belum diuji |
| TX-12 | 13.3.1; 12.6 | Retry reset/password dengan payload sama/berbeda; inspeksi HASIL_KIRIMAN dan BUKTI_AKSES_PRIVAT. | Pembanding rahasia hanya privat; beda password requestId sama ditolak; tidak bocor ke log/receipt; sesi Admin lama tidak bypass. | Belum diuji |
| TX-13 | 7.3.1; 13.3.1 | Hapus baris tengah, gunakan cache indeks lama untuk Edit record lain. | ID/versi diverifikasi ulang di lock; baris salah tidak berubah. | Belum diuji |
| TX-14 | 13.3.1 | Gagalkan penulisan audit sukses dan uji audit yang mencoba mengambil lock kedua. | Mutasi tidak diklaim sukses parsial; tidak deadlock; audit memakai rencana batch pemilik transaksi. | Belum diuji |

### 3.6 Wilayah, Rincian, aset dan histori

Tahap pelaksanaan: **5–6; 9**. Rancangan terkait: Desain Teknis 2.4, 5.2, 6.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| MASTER-01 | 10.1; 10.4.5 | Tambah CRO baru lalu Regional/Kebun; coba ganti kode/induk/Hapus wilayah/Nonaktif CRO. | Tambah sah tersedia; tindakan terlarang ditolak; CRO diurut numerik, tidak dibatasi 10. | Belum diuji |
| MASTER-02 | 10.4.2; 10.4.5 | Dua tab menambah Kode Kebun sama dengan password berbeda. | Tepat satu Kebun+akses; tidak ada Kebun tanpa akses karena commit parsial, tidak menimpa kredensial. | Belum diuji |
| MASTER-03 | 10.3; 10.4.8 | Koreksi Nama Kebun; buat laporan baru, tampilkan/Edit laporan lama. | Baru memakai nama terbaru; lama tetap historis; kode dan identitas sama, tidak dua Kebun. | Belum diuji |
| MASTER-04 | 10.3; 10.4.6 | Nonaktifkan Kebun/Regional dengan aset/laporan; lihat filter nasional dan stok. | Login dibatasi tetapi histori tetap ditelusuri, aset tidak berkurang hanya karena Nonaktif. | Belum diuji |
| MASTER-05 | 10.5 | Tambah Rincian ke MESIN, Type asetnya lalu input User; periksa seluruh tabel/grafik/ekspor. | Rincian ke-24 dinamis; Jenis otomatis; posisi akhir kelompok Mesin sebelum Alat Berat; tambah klasifikasi belum menambah aset. | Belum diuji |
| MASTER-06 | 10.5.3; 13.1 | Ubah warna, coba HEX invalid/duplikat beda kapital, lalu Muat Ulang dan baca paket lama. | Invalid/duplikat ditolak; paket utuh konsisten; warna Kondisi tidak berubah; nama/angka tetap terbaca. | Belum diuji |
| MASTER-07 | 10.5.5 | Panggil rename/delete/nonaktif/move-Jenis Rincian dan tambah nilai Kondisi/Satuan lewat RPC. | Ditolak; hanya Tambah Rincian/Ubah Warna, referensi sistem terkunci. | Belum diuji |
| MASTER-08 | 10.2.1–10.2.3 | Tambah GNS-01 di Kebun A dan B; coba duplikat trim/kapital di A/Rincian sama termasuk aset retired. | Antarkebun sah; dalam kelompok sama ditolak; satu baris satu aset tanpa jumlah. | Belum diuji |
| MASTER-09 | 7.3.1; 10.2.3 | F1: pilih G2 untuk operasional 9 Juni dan 10 Juni pada hari server 12 Juni. | Tanggal 9 boleh susulan, 10 tidak; opsi berdasarkan tanggal laporan, bukan hanya aset aktif hari ini. | Belum diuji |
| MASTER-10 | 10.2.7 | Jadwalkan Hapus hari ini/kemarin/sama S, kemudian besok yang sah. | Tiga awal ditolak; H>S dan H>hari ini diterima hanya tanpa laporan terkait bertanggal ≥H. | Belum diuji |
| MASTER-11 | 10.2.7; 13.3.1 | Buat laporan terkait Progres/Selesai ≥ calon H; coba jadwal; race input vs jadwal. | Ditolak jika melanggar; urutan commit tidak meninggalkan laporan di luar rentang. | Belum diuji |
| MASTER-12 | 10.2.8 | Ubah/batalkan jadwal sebelum berlaku pada dua tab; ulangi pada hari H. | Sebelum H memerlukan versi terbaru/validasi seluruh laporan; mulai H ditolak tanpa reaktivasi. | Belum diuji |
| MASTER-13 | 10.2.9 | Koreksi Type/S sebelum H; coba S melewati tanggal laporan pertama atau S≥H. | Koreksi sah diizinkan, rentang tidak sah ditolak, ID/Kebun/Rincian tetap. | Belum diuji |
| MASTER-14 | 7.3.1; 10.2.9 | User membuka form, Admin mengganti Type; simpan. Ulangi hanya perubahan jadwal yang masih mencakup tanggal. | Label berubah meminta tinjau ulang; jadwal valid saja tidak menolak berdasarkan versi master semata. | Belum diuji |
| MASTER-15 | 10.2.9 | Koreksi Type master lalu lihat laporan lama dan Edit satu laporan melalui User. | Histori massal tidak diganti; hubungan ID tetap; hanya Edit sah User memperbarui label laporan yang dipilih. | Belum diuji |
| MASTER-16 | 10.2.10 | Hapus terjadwal aset asal dan tambah tujuan secara manual. | Dua ID/rentang independen; tidak ada transfer/link otomatis atau pemulihan aset lama. | Belum diuji |

### 3.7 Proyeksi, filter, angka dan pengurutan

Tahap pelaksanaan: **3; 7**. Rancangan terkait: Desain Teknis 8–9.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| VIEW-01 | 6; 7.9; 7.10 | Masuk masing-masing role; buka seluruh menu; cocokkan User dan Viewer. | User tiga menu, Viewer enam halaman baca; tanpa menu yang telah dihapus/Search/Export User. | Belum diuji |
| VIEW-02 | 6.4; 7.4.7 | Ubah filter tiap halaman, pindah/refresh, lalu login sesi baru; coba Lihat Data. | Filter terpisah per halaman dipulihkan saat sesi sah dengan load terbaru halaman 1; sesi baru default; konteks eksplisit Lihat Data menang. | Belum diuji |
| VIEW-03 | 7.6; 7.6.6; 8.4 | Buka semua halaman pertama kali, lalu Tahun/Bulan/Kuartal/Tanggal/CRO/Regional/Kebun bertentangan. | Executive tanggal hari ini; lainnya default sesuai DT 9.1; konflik diselaraskan UI/ditolak server; cascade wilayah termasuk CRO dengan Regional Semua. | Belum diuji |
| VIEW-04 | 7.9 | F1: tampilkan Monitoring User A dengan Semua/Progres/Selesai dan Tanggal 8 Juni. | Tepat 5 kolom, tanpa Operator/Search/Input Baru; jumlah 7/1/6 untuk seluruh Juni A dan 5 untuk Semua tanggal 8; urut input terbaru. | Belum diuji |
| VIEW-05 | 7.10 | F1: Rekap User A tanggal 8 dan kartu submit pada 12 Juni; Edit lalu Hapus satu catatan. | Tabel 5 baris/12 kolom kedua status; kartu awal 7 hari ini/bulan ini; Edit tidak menambah, Hapus mengurangi; nama historis tetap. | Belum diuji |
| VIEW-06 | 7.6 | F1: Executive Kebun A tanggal 8 Juni dan nasional tanggal 8 Juni. | A: 2 aset sekarang, Liter36, Kondisi 2 Baik/1 Ringan/0 Sedang/1 Berat. Nasional: 3 aset, Liter41, Kondisi 3/1/0/1. | Belum diuji |
| VIEW-07 | 7.6 | Ubah periode F1 Juni ke tanggal 8, wilayah sama; nonaktifkan akun A. | BBM/Kondisi mengikuti periode, stok tetap posisi hari ini dan tidak dipengaruhi Nonaktif; tidak disebut total aset dari jumlah laporan. | Belum diuji |
| VIEW-08 | 7.6.3 | F1: matriks A tanggal 8; klik sel Rusak Ringan GENSET, lalu total Rincian. | Matriks count Selesai dan stok terpisah; sel membawa Kondisi Ringan/Status Selesai; total membawa Kondisi Semua; Operasional Semua. | Belum diuji |
| VIEW-09 | 7.6.4 | F1: Data A filter Semua/Progres/Selesai; buka Detail, unduh nanti. | Layar 11 kolom, 10 informasi+Detail; Detail29 baca-saja; tidak menyediakan Edit/status/Hapus Admin atau total BBM campuran. | Belum diuji |
| VIEW-10 | 7.6.5 | F1 plus CRO 2/10 dan Rincian baru: Rekap nasional/regional/kebun. | 23 kolom Selesai; tanggal operasional; ketRusak/uraian lengkap; urutan sesuai DT, CRO2 sebelum10, No berlanjut halaman. | Belum diuji |
| VIEW-11 | 8.2; 8.5; 8.5.1 | F1: Rekap BBM nasional tanggal 8; ubah nama master dan UPDATE waktu R1. | 4 kelompok, Liter16/0/20/5 total41; nama kelompok G1 dari R2, bukan master/UPDATE atau Progres R4; enam kolom. | Belum diuji |
| VIEW-12 | 8.6; 8.8 | F1: Dashboard BBM nasional tanggal 8 lalu Juni/kuartal/tahun. | Tanggal8 total41 kontribusi4; Juni total51 kontribusi6; komposisi Jenis=Rincian=total; tren hanya kuartal/tahun tanpa Tanggal. | Belum diuji |
| VIEW-13 | 7.6.7; 8.2 | Baca periode tanpa laporan lalu simulasi source gagal atau Liter kosong tidak sah. | Kosong sukses boleh nol/ekspor; source gagal/Liter invalid bukan nol sukses; seluruh paket gagal bila integritas tak terbukti. | Belum diuji |
| VIEW-14 | 7.6.7; 8.9 | Fixture >100 baris dengan timestamp sama, nama Unicode dan pagination 25. | Comparator stabil tanpa hilang/duplikat; nomor berlanjut; urutan tidak tergantung locale browser atau nomor baris fisik. | Belum diuji |

### 3.8 Konsistensi hasil dan race pembacaan

Tahap pelaksanaan: **4; 7–9**. Rancangan terkait: Desain Teknis 8.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| RESULT-01 | 13.3.2 | Ubah laporan di antara baca R0, beberapa rentang sumber, dan R1. | Hasil campuran dibuang; retry terbatas atau Muat Ulang; tidak menerbitkan resultId palsu. | Belum diuji |
| RESULT-02 | 13.3.2 | Buka ringkasan 100 laporan, Hapus satu; ekspor paket utuh lalu Muat Ulang. | Ekspor paket lama100 waktu lama; Muat Ulang99. Tidak mencampur palet/angka/waktu atau mengganti otomatis. | Belum diuji |
| RESULT-03 | 13.3.2 | Buka daftar besar lalu Edit/Hapus di halaman yang belum dilihat; minta halaman2/ekspor. | Perubahan seluruh hasil terdeteksi; RESULT_STALE bila hasil lama tidak tersedia, filter tetap dan reload halaman1. | Belum diuji |
| RESULT-04 | 13.3.2 | Hapus cache manifest atau satu chunk ringkasan/file, tetapi receipt simpan masih ada. | Minta Muat Ulang untuk hasil tampilan; tidak ada file parsial; tidak menulis ulang laporan dari hilang cache. | Belum diuji |
| RESULT-05 | 7.6.G; 13.3.2 | Minta A lalu B, balas A terakhir; ulangi Muat Ulang dua kali filter sama. | Hanya session/page/call generation terbaru diterapkan; waktu data tidak mundur. | Belum diuji |
| RESULT-06 | 6.2; 13.3.2 | Logout/sesi habis saat request baca berjalan; balas sesudah login role berbeda. | Respons lama diabaikan; tidak mengembalikan tampilan atau scope sesi lama. | Belum diuji |
| RESULT-07 | 10.2.7; 13.3.2 | Jam uji melewati tengah malam Hapus/mulai berlaku tanpa perubahan row. | Paket bergantung hari kedaluwarsa; stok/dropdown baru benar; laporan lama tetap. Tidak perlu hapus fisik/cron harian. | Belum diuji |
| RESULT-08 | 10.5.3; 13.3.2 | Ubah palet/nama wilayah di tengah pembacaan dan ekspor paket lama. | Baru harus konsisten satu versi; paket lama utuh memakai label/palet/waktu lama; jika hilang minta Muat Ulang. | Belum diuji |
| RESULT-09 | 13.3.2 | Ubah filter ketika ekspor berjalan, manipulasi page/pageSize/contextHash client. | File terikat konteks awal; halaman ilegal ditolak; client tidak menentukan angka/label server. | Belum diuji |

### 3.9 Excel, PDF, Print dan keterbacaan

Tahap pelaksanaan: **4; 8–9**. Rancangan terkait: Desain Teknis 10.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| EXPORT-01 | 7.6.E; 9.2 | Ekspor Executive F1 ke ketiga format. | Excel tabel ringkasan; PDF/Print angka+2 grafik, filter/waktu/acuan aset berbeda jelas; bukan database. | Belum diuji |
| EXPORT-02 | 7.6.3; 7.6.7 | Ekspor Dashboard Alat dengan nol kategori dan Rincian ke-24. | Aset/matriks/subtotal utuh; PDF/Print hstack; angka sama layar, semua kategori relevan, bukan Top-N. | Belum diuji |
| EXPORT-03 | 7.6.4; 7.6.7 | Ekspor Data Alat Semua/Progres/Selesai >1 halaman. | 10 kolom tanpa Detail; semua hasil filter, bukan halaman1; status/filter/urutan sama layar. | Belum diuji |
| EXPORT-04 | 7.6.5; 7.6.7 | Ekspor Rekap23 dengan KetRusak2000/Activity3000, Tahun kosong, mesin00123. | Seluruh teks/kolom terbaca/utuh; PDF paginasi/blok tidak kehilangan identitas; kosong bukan0, nol awal tetap. | Belum diuji |
| EXPORT-05 | 8.10 | Ekspor Dashboard BBM pada Tanggal, Bulan, Kuartal dan Tahun. | Excel tabel dan PDF/Print grafik sesuai konteks; tren hanya ketika tampil; total/kontribusi/satuan tepat. | Belum diuji |
| EXPORT-06 | 8.5; 8.10 | Ekspor Rekap BBM >1 halaman termasuk kelompok nol. | 6 kolom tanpa No/ID/CRO/Regional; seluruh kelompok dan total sama, Liter nol tetap angka0. | Belum diuji |
| EXPORT-07 | 9; 13 | Buka .xlsx hasil pada Excel dan pembaca kedua; inspeksi tipe sel angka/tanggal/teks serta format Meter+Satuan. | XLSX asli valid tanpa peringatan repair; angka dapat dijumlah, tanggal sah, teks bukan formula, satuan terjaga tanpa kolom tambahan. | Belum diuji |
| EXPORT-08 | 13.1; 9 | Render PDF/Print layar kecil/lebar, nama panjang, grafik nol dan seluruh23kolom. | Font/token sesuai PRD, header/angka/label/legenda terbaca; tombol/nav tidak tercetak; semua halaman diperiksa visual. | Belum diuji |
| EXPORT-09 | 13.3.2 | Mulai keluaran saat loading/gagal/result stale; coba permintaan langsung server. | Tidak tersedia/ditolak, tidak membuat file dari UI lama atau menganggap gagal sebagai kosong. | Belum diuji |
| EXPORT-10 | 13.3.2; 13.3.4 | Lewati batas baris/bytes/waktu; hilangkan chunk terakhir; gagal konversi/kuota. | Galat jujur, tidak file parsial/tidak audit sukses palsu; source tetap; saran filter lebih sempit. | Belum diuji |
| EXPORT-11 | 11.2; 9 | Retry ekspor requestId sama; batal dialog Print; edit file unduhan. | Tidak audit sukses ganda; log Print sebatas permintaan/disiapkan; file edit tidak sinkron ke sumber. | Belum diuji |

### 3.10 Log dan pembuktian tanpa rahasia

Tahap pelaksanaan: **5–9**. Rancangan terkait: Desain Teknis 2.7, 7, 10.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| AUDIT-01 | 11.1 | Admin filter Log tanggal/Role/Aktivitas/Kebun sasaran dan pagination, default hari ini. | Urut kejadian terbaru, target tidak tertukar aktor; tidak ada Search/Export/Print/Hapus/arsip. | Belum diuji |
| AUDIT-02 | 11.2 | Login gagal pada akses dikenal/tidak dikenal; bandingkan login sukses akun global. | Gagal tidak mengklaim aktor terverifikasi; globalrole bukan identitas manusia tertentu; tidak bocor kredensial. | Belum diuji |
| AUDIT-03 | 11.2; 13.3.1 | Lakukan rangkaian CRUD User, master/warna/password, ekspor dan retry. | Audit hasil yang diketahui dapat ditelusuri request/target/event; sukses aksi tunggal tidak digandakan retry. | Belum diuji |
| AUDIT-04 | 11.3 | Hapus laporan dan biarkan log melewati umur simulasi lama; periksa API/retensi. | Log/receipt tetap; tidak ada cleanup/restore laporan atau payload salinan penuh tersembunyi. | Belum diuji |
| AUDIT-05 | 11.2; 12.6 | Pindai bukti uji/logger/error/receipt/log/file sesudah semua aksi akses. | Tidak ada password/konfirmasi/hash/salt/token; bukti tersanitasi; galat tidak membuka stack/config privat. | Belum diuji |

### 3.11 Kapasitas, kompatibilitas dan gerbang pilot

Tahap pelaksanaan: **9–10**. Rancangan terkait: Desain Teknis 10.4–12.

| ID | PRD | Prasyarat / langkah uji | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|---|
| CAP-01 | 2.1; 13; 13.3.4 | Naikkan fixture laporan 100→1.000→10.000→100.000, berhenti pada batas aman; ukur load/query semua cakupan. | Catat volume/durasi p50/p95/memori/galat/kuota nyata; angka target bukan klaim kapasitas tercapai. | Belum diuji |
| CAP-02 | 13; 13.3.4 | Naikkan pengguna serentak 1→5→10→25 pada baca/tulis/login/ekspor campuran. | Catat antre lock/timeout/throughput, tidak duplikasi/hilang/otorisasi silang; hentikan sebelum membahayakan layanan. | Belum diuji |
| CAP-03 | 11.3; 13.3.4 | Tambahkan log/receipt/sesi bertahap tanpa menghapus laporan; ulangi login/mutasi/list. | Indeks/scan tetap terukur; pertumbuhan tidak ditutupi cleanup yang tidak disetujui; dokumentasikan batas. | Belum diuji |
| CAP-04 | 13.3.4 | Bandingkan ukuran file/baris/panjang teks/chunk pada setiap renderer dan timeout provider. | Batas aman dicatat per format; parameter DT awal diganti hanya berdasar bukti, tidak mengklaim nasional tanpa batas. | Belum diuji |
| CAP-05 | 6.1; 13.1; 13.3.4 | Uji perangkat/browser sasaran, navigasi keyboard, tabel panjang, koneksi lambat dan tanggal browser berbeda. | Alur inti dapat dijalankan; tanggal/deadline tetap server, label/error/konfirmasi terbaca, tidak konten terpotong. | Belum diuji |
| CAP-06 | 13.3.4; 17 | Review semua hasil gagal/belum diuji, risiko dan batas sebelum pilot oleh pemilik. | Tidak menyatakan siap dari checklist kosong; cacat keamanan/integritas/konsistensi kritis diselesaikan atau tahap bergantung ditahan. | Belum diuji |

## 4. Pemeriksaan dokumentasi Tahap 2

Ini pemeriksaan dokumen, **bukan skenario aplikasi yang sudah Lulus**:

- Tautan PRD/Pedoman/Desain/Checklist valid; rujukan bagian PRD dapat ditemukan.
- Schema bisnis tetap 29 kolom, penghubung tetap dua; metadata tidak tampil sebagai field laporan.
- ID skenario unik; seluruh kelompok mempunyai rujukan PRD, aksi dan kriteria hasil.
- Tidak ada rahasia nyata, data operasional, file aplikasi atau konfigurasi deployment yang dibuat.
- README menandai Tahap 2 sebagai dokumentasi dan tahap implementasi berikutnya belum dimulai.

## 5. Kriteria kelulusan per tahap

Tahap hanya boleh dinyatakan selesai setelah skenario terkait dan variasinya telah dijalankan dengan bukti. Simpan ringkasan jumlah Lulus/Gagal/Terblokir/Belum diuji beserta batas yang benar-benar diukur.

Untuk pilot, pastikan seluruh skenario wajib yang relevan pada implementasi telah lulus, tidak ada cacat keamanan/integritas/konsistensi kritis, ekspor diperiksa visual, dan pemilik menerima batas kapasitas yang terukur. Jangan menyebut seluruh aplikasi aman/100% bebas cacat hanya karena PRD atau kedua dokumen ini telah selesai.

