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

## Lampiran — Skenario Minimum dari PRD v2.8
Skenario di bawah dipertahankan dari PRD sebelum restrukturisasi. ID DOC merupakan indeks tambahan, terpisah dari 120 skenario CP-1; status awal bukan pernyataan hasil uji. Hasil nyata tetap dicatat pada bukti pelaksanaan.
<a id="skenario-prd-7-6-8"></a>
### Skenario PRD 7.6.8
| ID | Skenario | Hasil yang diwajibkan | Status awal |
|---|---|---|---|
| DOC-PRD-7.6.8-01 | Sumber berisi 50 Selesai dan 3 Progres sesuai periode/wilayah | Dashboard dan Rekap menghitung 50; Data Monitoring Status Semua memiliki 53 catatan dan pembagian administratif 50/3. | Belum diuji |
| DOC-PRD-7.6.8-02 | Matriks GENSET Rusak Berat = 1; terdapat pula 2 GENSET Rusak Berat berstatus Progres | Lihat Data membawa Status Selesai dan Kondisi Rusak Berat sehingga hasil 1 jika sumber belum berubah; bukan 3. | Belum diuji |
| DOC-PRD-7.6.8-03 | Dua laporan berbeda memiliki seluruh atribut sama | Tetap dua catatan/kontribusi sesuai Record ID; tidak disatukan atau dianggap satu aset teridentifikasi. | Belum diuji |
| DOC-PRD-7.6.8-04 | Meter 0, operator/tahun opsional kosong pada laporan Selesai | Tetap dihitung; kosong opsional bukan kesalahan dan 0 bukan kosong. | Belum diuji |
| DOC-PRD-7.6.8-05 | Laporan tanggal 1 disubmit tanggal 2 | Filter operasional tanggal 1 menemukan laporan; urutan Data Monitoring berdasarkan waktu submit sebenarnya. | Belum diuji |
| DOC-PRD-7.6.8-06 | User mengedit Selesai, memindah tanggal, mengubah ke Progres, atau menghapus | Pemuatan berikutnya mengikuti nilai/periode/status/keberadaan terbaru, tanpa duplikasi. Rekap historis dapat berubah; layar terbuka tidak dijanjikan push otomatis. | Belum diuji |
| DOC-PRD-7.6.8-07 | Hasil filter 100 catatan, satu halaman menampilkan 25 | Jumlah hasil/agregat berasal dari seluruh 100; ekspor Data Monitoring seluruh hasil berisi 100, bukan 25. | Belum diuji |
| DOC-PRD-7.6.8-08 | Setelah halaman 1 dimuat, User menambah/menghapus/mengedit laporan sebelum Admin/Viewer meminta halaman 2 | Jika hasil lama masih tersedia dan terverifikasi, halaman 2 serta jumlah hasil tetap memakai versi dan waktu data yang sama tanpa laporan berulang/terlewat. Jika tidak dapat dipastikan, halaman 2 pengganti tidak ditampilkan; beri pemberitahuan dan minta Muat Ulang. Setelah berhasil, kembali ke halaman 1 dengan filter tetap dan jumlah/baris terbaru; jangan mencampur dua versi. | Belum diuji |
| DOC-PRD-7.6.8-09 | Hasil pagination tidak tersedia atau tidak terverifikasi, lalu respons halaman lama tiba setelah Muat Ulang | Jangan menyatakan hasil 0 atau mengizinkan ekspor dari versi tidak terverifikasi. Respons lama diabaikan; hanya hasil pemuatan terbaru yang sah boleh mengganti daftar/jumlah/waktu data. | Belum diuji |
| DOC-PRD-7.6.8-10 | Filter berubah atau Muat Ulang berulang; respons lama tiba terakhir | Hanya respons terbaru diterapkan, tidak mencampur angka/baris/grafik/konteks/waktu. | Belum diuji |
| DOC-PRD-7.6.8-11 | Pemuatan gagal dibandingkan pembacaan sukses tanpa hasil | Gagal menampilkan kesalahan dan keluaran tidak tersedia; sukses kosong menampilkan 0/keadaan kosong dan keluaran kosong yang sah boleh dibuat. | Belum diuji |
| DOC-PRD-7.6.8-12 | Data berubah sebelum ekspor dan isi hasil lengkap lama tidak dapat diverifikasi lagi | Minta Muat Ulang; jangan ekspor nilai terbaru/halaman parsial sebagai hasil tampilan lama. | Belum diuji |
| DOC-PRD-7.6.8-13 | Filter Bulan/Kuartal aktif bersamaan, tanggal keluar periode, Regional/Rincian tidak cocok induk | Selaraskan pilihan sebelum pemuatan dan tolak parameter tidak sah di server; jangan memuat konteks campuran. | Belum diuji |
| DOC-PRD-7.6.8-14 | Buka Monitoring langsung, buka dari Lihat Data, lalu Muat Ulang | Langsung: bulan berjalan/Tanggal kosong; dari Dashboard: konteks dibawa dan Selesai; Muat Ulang mempertahankan filter. Executive tetap default hari ini. | Belum diuji |
| DOC-PRD-7.6.8-15 | Viewer meminta daftar/Detail/Excel/PDF/Print, lalu mencoba Edit atau akses Master/Log; User meminta nasional | Baca/keluaran Viewer yang sah diizinkan; aksi ubah/pengelolaan dan akses nasional User ditolak server. | Belum diuji |
| DOC-PRD-7.6.8-16 | Rekap Admin dibandingkan Rekap User dan laporan nasional lama | Admin/Viewer menampilkan individual Selesai dalam 23 kolom termasuk Keterangan Rusak; User tetap format 7.10 dan kedua status. Format agregat lama tidak dijalankan bersamaan. | Belum diuji |
| DOC-PRD-7.6.8-17 | Matriks GENSET berisi Baik 3, Ringan 2, Sedang 1, Berat 0 | Grafik GENSET satu batang horizontal bertumpuk total 6 dengan segmen 3/2/1/0, bukan 6 aset atau grafik 100%; grafik/matriks/keluaran sama. | Belum diuji |
| DOC-PRD-7.6.8-18 | Data Monitoring ditampilkan dengan 11 kolom termasuk tombol Detail | Excel/PDF/Print berisi 10 kolom informasi tanpa tombol/kolom Detail, meliputi seluruh hasil filter terverifikasi. | Belum diuji |
| DOC-PRD-7.6.8-19 | Laporan Selesai Rusak Berat memiliki Keterangan Rusak panjang | Rekap layar dan Excel/PDF/Print memuat keterangannya pada kolom setelah Kondisi, tidak hanya di Detail atau dipotong diam-diam. | Belum diuji |
| DOC-PRD-7.6.8-20 | Type/No Mesin bernilai teks dengan nol awal, isian opsional kosong, dan Liter 0 | Keluaran menjaga teks/nol awal, kosong tetap kosong, Liter tetap angka 0,00; teks pengguna tidak menjadi rumus. | Belum diuji |
| DOC-PRD-7.6.8-21 | Laporan operasional tanggal 1 disimpan tanggal 2, Progres kemudian menjadi Selesai | Tanggal Input Rekap Admin/Viewer tetap tanggal 1; setelah pemuatan baru tampil sebagai satu baris pada Record ID yang sama, bukan dua atau tanggal 2. | Belum diuji |
| DOC-PRD-7.6.8-22 | CP1 memiliki 4 GENSET, CP2 memiliki 3 GENSET di master berlaku | Filter CP1: 4 aset GENSET; Regional yang memuat keduanya: 7 ditambah Kebun lain yang sesuai. Mengubah periode laporan tidak mengubah aset posisi hari ini. Matriks Kondisi tetap menghitung laporan, bukan angka 4/7. | Belum diuji |
| DOC-PRD-7.6.8-23 | Laporan KM, HM, JAM berada pada hasil yang sama | Tidak ada total meter campuran/faktor rata-rata langsung atau klaim konsumsi aktual/RFU/aset unik. | Belum diuji |

<a id="skenario-prd-8-7"></a>
### Skenario PRD 8.7
| ID | Skenario | Hasil yang diwajibkan | Status awal |
|---|---|---|---|
| DOC-PRD-8.7-01 | Filter satu Tanggal operasional; laporan tanggal itu disubmit belakangan | Laporan Selesai tetap masuk tanggal operasional tersebut, bukan tanggal submit. | Belum diuji |
| DOC-PRD-8.7-02 | Tanggal keluar dari Tahun/Bulan/Kuartal aktif | Selaraskan pilihan atau tolak kombinasi; jangan menghitung konteks campuran. | Belum diuji |
| DOC-PRD-8.7-03 | Jenis = Mesin, tanpa filter Rincian | Semua Rincian kategori Mesin yang sesuai konteks masuk; kategori lain tidak ikut. | Belum diuji |
| DOC-PRD-8.7-04 | Dua Selesai sama tanggal/Kebun/Rincian/Type: 10,00 dan 4,00 Liter | Satu baris Rekap 14,00 Liter, dua laporan berkontribusi; dua Record ID/pasangan sumber tetap. | Belum diuji |
| DOC-PRD-8.7-05 | Tambahan Progres 20,00 Liter pada kelompok yang sama | Tidak mengubah total 14,00 atau jumlah dua laporan berkontribusi. | Belum diuji |
| DOC-PRD-8.7-06 | Type sama pada Kebun berbeda atau tanggal operasional berbeda | Baris/kelompok terpisah. | Belum diuji |
| DOC-PRD-8.7-07 | Satu laporan Selesai 0,00 Liter | Kelompok tetap sah bernilai 0,00; tidak menambah Jumlah Laporan Berkontribusi positif. | Belum diuji |
| DOC-PRD-8.7-08 | Satu aset dilaporkan 30 hari dengan Liter positif | Dapat menghasilkan 30 laporan berkontribusi dan 30 kelompok tanggal; bukan 30 aset master. | Belum diuji |
| DOC-PRD-8.7-09 | Penjumlahan seluruh baris Rekap dibandingkan Dashboard | Sama untuk filter/status sumber/hasil pemuatan yang sama; bukan jumlah halaman terlihat saja. | Belum diuji |
| DOC-PRD-8.7-10 | Jenis = Semua dan sumber sukses | Dua grafik batang biasa per Jenis/per Rincian; setiap penjumlahan grafik sama dengan total estimasi Liter, bukan jumlah aset/laporan. | Belum diuji |
| DOC-PRD-8.7-11 | Jenis = Mesin | Pada data awal grafik memuat lima Rincian Mesin; sesudah Admin menambah Rincian Mesin, seluruh tambahan ikut menurut urutan master. Tanpa dropdown filter Rincian tambahan. | Belum diuji |
| DOC-PRD-8.7-12 | Tanggal = 22 Oktober 2026 | Total dan komposisi hanya untuk tanggal itu; tren bulanan tidak ditampilkan meskipun Bulan/Kuartal juga menjadi konteks filter. | Belum diuji |
| DOC-PRD-8.7-13 | Tanggal kosong, Kuartal II aktif | Grafik garis mengikuti April–Mei–Juni dan jumlah ketiga bulan sama dengan total periode. | Belum diuji |
| DOC-PRD-8.7-14 | Tanggal/Bulan/Kuartal kosong dan Tahun dipilih | Grafik garis Januari–Desember dalam Tahun itu; tidak memakai data dari luar Tahun. | Belum diuji |
| DOC-PRD-8.7-15 | Satu Bulan dipilih tanpa Tanggal | Total/komposisi untuk bulan tersebut; tidak menambah tren harian yang belum disetujui. | Belum diuji |
| DOC-PRD-8.7-16 | Kedua halaman BBM dibuka pertama kali | Tahun/Bulan berjalan server Asia/Jakarta; Tanggal/Kuartal kosong; CRO/Regional/Kebun/Jenis Semua. | Belum diuji |
| DOC-PRD-8.7-17 | Dua laporan Selesai positif digabung satu kelompok Rekap | Informasi bawah total menyebut dua laporan berkontribusi, bukan satu kelompok/aset. | Belum diuji |
| DOC-PRD-8.7-18 | Ada laporan Selesai tetapi seluruh Liter 0,00 | Total 0,00 dan kontribusi positif 0; kelompok nol tetap terlihat, bukan dianggap tidak ada laporan. | Belum diuji |
| DOC-PRD-8.7-19 | Dua laporan 10,00 dan 4,00 berada pada bagian sumber berbeda | Kelompokkan seluruh sumber terfilter lebih dulu: satu baris 14,00 sebelum pagination, bukan dua kelompok parsial. | Belum diuji |
| DOC-PRD-8.7-20 | Muat Ulang pada halaman Rekap selain pertama | Filter tetap, sumber terbaru, kembali halaman pertama setelah sukses. | Belum diuji |
| DOC-PRD-8.7-21 | Sumber berubah saat berpindah pagination atau ekspor | Pakai hasil terverifikasi yang sama; jika tidak tersedia, minta Muat Ulang tanpa mencampur versi/mengganti hasil diam-diam. | Belum diuji |
| DOC-PRD-8.7-22 | Dua permintaan selesai terbalik atau respons tiba sesudah logout | Hanya respons terbaru yang sesuai sesi/halaman/filter diterapkan; akses tidak dibuka kembali. | Belum diuji |
| DOC-PRD-8.7-23 | Muat gagal ketika filter berubah | Tampilkan gagal/coba lagi, bukan 0; keluaran tidak tersedia sampai hasil sesuai konteks berhasil. | Belum diuji |
| DOC-PRD-8.7-24 | Ekspor Dashboard ketika filter Tanggal diisi | Total/tabel komposisi/angka grafik hanya tanggal itu; tidak menambahkan tren bulanan tersembunyi. | Belum diuji |
| DOC-PRD-8.7-25 | Lima kategori Jenis dan seluruh Rincian terdaftar, termasuk tambahan, memiliki total Liter sama | Kesamaan total nilai Liter dianggap sah; jumlah batang tidak dipaksa sama atau dibatasi 23. | Belum diuji |

<a id="skenario-prd-10-2-6"></a>
### Skenario PRD 10.2.6
| ID | Skenario | Hasil yang diwajibkan | Status awal |
|---|---|---|---|
| DOC-PRD-10.2.6-01 | Tiga aset GENSET berlaku di CP2, satu belum berlaku | Daftar tetap memuat tanggalnya; footer menghitung **3 aset GENSET di Kebun CP2**, bukan empat catatan atau jumlah halaman terlihat. | Belum diuji |
| DOC-PRD-10.2.6-02 | Admin salah menambah pendaftaran aset yang tanggal mulainya belum tiba | Tidak tersedia pembatalan pendaftaran tersimpan/Undo Tambah khusus; tanggung jawab pendataan Admin menurut #108. Edit/jadwal yang sudah ada tetap mengikuti validasi; jangan menyamakan H dengan mulai, menulis tanggal H hari ini/mundur, atau menghapus laporan untuk mengakalinya. | Belum diuji |
| DOC-PRD-10.2.6-03 | Admin mendaftarkan Type sama pada CP1 dan CP2 | Sah dan terpisah. User masing-masing hanya mendapat pilihan Kebun sesinya. | Belum diuji |
| DOC-PRD-10.2.6-04 | Type sama ditambahkan lagi pada Kebun + Rincian sama, termasuk beda kapital/spasi pinggir/tanggal mulai | Ditolak sebagai duplikasi master; Admin memberi pembeda untuk aset yang benar-benar lain. Isian tidak dibuang karena validasi gagal. | Belum diuji |
| DOC-PRD-10.2.6-05 | Respons Tambah master hilang, lalu retry aksi sama | Satu aset saja, bukan dua; hasil sebelumnya dikembalikan setelah diverifikasi. | Belum diuji |
| DOC-PRD-10.2.6-06 | User mengganti Rincian/tanggal sehingga Type lama tidak sah | Pilihan direset/dimuat ulang; isian lain dipertahankan; server menolak ID master lintas Kebun/Rincian atau belum berlaku. | Belum diuji |
| DOC-PRD-10.2.6-07 | User mengirim banyak laporan pada aset yang sama, kemudian Hapus satu laporan | Jumlah laporan mengikuti Record ID/status, jumlah aset tetap. Tidak mengaktifkan larangan laporan ganda/kelengkapan otomatis. | Belum diuji |
| DOC-PRD-10.2.6-08 | Aset belum berlaku hari ini; hari server mencapai Berlaku Mulai | Masuk hitungan aset pada pemuatan baru; cache memperhitungkan tanggal server, bukan bergantung pada laporan baru. | Belum diuji |
| DOC-PRD-10.2.6-09 | User/Viewer memanggil jalur tambah master langsung | Ditolak server; dropdown/hitungan bukan izin menulis master. | Belum diuji |
| DOC-PRD-10.2.6-10 | Admin menetapkan penghapusan tanggal 10 sebelum tanggal itu | Sampai 9 aset tetap aktif/dihitung; pada pemuatan tanggal 10 aset keluar dari daftar aktif/hitungan. Tidak perlu menekan Hapus lagi. | Belum diuji |
| DOC-PRD-10.2.6-11 | Laporan tanggal 8 tersimpan, lalu penghapusan aset berlaku tanggal 10 | Laporan tanggal 8 tetap di Data Monitoring/Rekap dan tetap masuk perhitungan Selesai sesuai filter. Asetnya tidak masuk jumlah aset posisi tanggal 10. | Belum diuji |
| DOC-PRD-10.2.6-12 | User memilih tanggal operasional 8 dibanding 10 untuk aset yang keluar tanggal 10 | Tanggal 8 tetap dalam rentang berlaku untuk Input/Edit sesuai hak User semula; tanggal 10 tidak menjadi pilihan sah. Pemeriksaan memakai tanggal operasional, bukan hari submit. | Belum diuji |
| DOC-PRD-10.2.6-13 | Sudah ada laporan tanggal 12 untuk suatu aset; Admin mengajukan Hapus mulai tanggal 10 | Tolak penetapan; master/laporan/relasi tidak berubah. Berlaku untuk laporan Progres maupun Selesai. | Belum diuji |
| DOC-PRD-10.2.6-14 | Laporan aset bertanggal tepat sama dengan Tanggal Penghapusan yang diajukan | Tolak, karena tanggal penghapusan merupakan batas akhir eksklusif. | Belum diuji |
| DOC-PRD-10.2.6-15 | Hanya ada laporan tanggal 8; Admin mengajukan Hapus mulai tanggal 10 | Laporan tanggal 8 bukan benturan. Penetapan tetap memerlukan seluruh validasi Hapus; jika sah, laporan/relasi historis dipertahankan. | Belum diuji |
| DOC-PRD-10.2.6-16 | Type bernama sama ada pada aset Kebun lain | Pemeriksaan benturan berdasarkan ID master/penghubung; laporan aset Kebun lain tidak menghalangi penetapan ini. | Belum diuji |
| DOC-PRD-10.2.6-17 | Input/Edit laporan dan penetapan Hapus pada aset sama berjalan bersamaan | Periksa keadaan terbaru dalam lock bersama. Jika laporan pada/setelah H tersimpan lebih dulu, penetapan H ditolak; jika H tersimpan lebih dulu, Input/Edit pada/setelah H ditolak. Jangan menghasilkan kombinasi laporan dan rentang aset yang bertabrakan. | Belum diuji |
| DOC-PRD-10.2.6-18 | Tanggal 9 Juni, jadwal Hapus 10 Juni diubah menjadi 16 Juni | Jika versi/validasi sah, ID aset tetap; berlaku sampai 15 Juni, mulai 16 keluar. Laporan/relasi tidak berubah. | Belum diuji |
| DOC-PRD-10.2.6-19 | Tanggal 9 Juni, jadwal Hapus 10 Juni dibatalkan dengan konfirmasi | Kosongkan tanggal Hapus pada aset yang sama; tetap ikuti Berlaku Mulai, tanpa membuat aset/laporan baru. | Belum diuji |
| DOC-PRD-10.2.6-20 | Dialog Ubah/Batalkan Jadwal dibuka 9 Juni, tetapi disimpan ketika hari server sudah 10 Juni | Tolak aksi baru karena jadwal sudah berlaku. Membuka dialog sebelum tengah malam bukan izin melewati batas waktu. | Belum diuji |
| DOC-PRD-10.2.6-21 | Dua tab Admin mengubah/membatalkan jadwal aset yang sama | Aksi dari versi master lama ditolak; muat ulang dan konfirmasi kembali. Retry aksi yang sudah berhasil tidak dijalankan ulang. | Belum diuji |
| DOC-PRD-10.2.6-22 | Dialog penetapan Hapus baru terbuka, lalu tab Admin lain lebih dulu menetapkan jadwal aset yang sama | Penetapan dari konteks/versi lama ditolak; jangan menimpa jadwal atau melewati alur koreksi/batal yang berwenang. | Belum diuji |
| DOC-PRD-10.2.6-23 | Ubah Jadwal berhasil, kemudian jadwal dibatalkan; retry aksi Ubah lama datang belakangan | Kembalikan kepastian aksi lama tanpa menulis ulang; jadwal tetap batal dan tampilan membaca master terkini. | Belum diuji |
| DOC-PRD-10.2.6-24 | Hari server sudah mencapai/melewati tanggal Hapus; Admin mencoba Batalkan Jadwal | Tolak melalui jalur #93; tidak mengaktifkan kembali aset atau membuka periode historis otomatis. Mekanisme lanjutan tetap 10.2.5. | Belum diuji |
| DOC-PRD-10.2.6-25 | Berlaku Mulai 10 November; Admin menetapkan Hapus 10 November atau sebelumnya | Tolak H ≤ Berlaku Mulai di server; jangan membuat rentang kosong, menghapus master permanen, atau membuat laporan otomatis. | Belum diuji |
| DOC-PRD-10.2.6-26 | Jadwal Hapus mendatang diubah menjadi tanggal yang sama dengan Berlaku Mulai | Tolak meskipun H_baru masih > hari ini dan tidak ada benturan laporan; tetap wajib H_baru > Berlaku Mulai. | Belum diuji |
| DOC-PRD-10.2.6-27 | Berlaku Mulai dikoreksi menjadi tanggal Hapus tersimpan atau sesudahnya | Tolak koreksi; versi/master/laporan/relasi tetap. | Belum diuji |
| DOC-PRD-10.2.6-28 | Berlaku Mulai 10 November dan Hapus 11 November, seluruh validasi lain terpenuhi | Rentang memuat satu hari operasional, 10 November; mulai 11 keluar. Ini tidak mengizinkan tanggal mundur atau pemulihan setelah H yang tidak disediakan menurut #107. | Belum diuji |
| DOC-PRD-10.2.6-29 | Jadwal Hapus mendatang tersimpan; Admin melihat daftar, mengubah, atau membatalkan jadwal | Teks jadwal terlihat di Aksi tanpa kolom baru; tanggal/penanda diperbarui atau hilang sesudah mutasi berhasil dan pemuatan sukses, bukan karena dialog dibatalkan. | Belum diuji |
| DOC-PRD-10.2.6-30 | Hari server 9 Juni; penetapan awal H diajukan 8, 9, atau 10 Juni | 8/9 ditolak meskipun tidak ada laporan berbenturan; 10 baru boleh jika H > Berlaku Mulai dan seluruh validasi lain terpenuhi. | Belum diuji |
| DOC-PRD-10.2.6-31 | Dialog penetapan H 10 Juni dibuka 9 Juni, tetapi commit baru terjadi saat server sudah 10 Juni | Tolak aksi baru karena H tidak lagi mendatang; versi/konfirmasi lama tidak memberi pengecualian. | Belum diuji |
| DOC-PRD-10.2.6-32 | Penetapan H 10 Juni berhasil pada 9 Juni, respons hilang dan retry aksi sama datang 10 Juni | Pastikan hasil aksi lama lalu kembalikan kepastiannya tanpa penetapan ulang, perubahan tanggal, atau audit keberhasilan kedua. Bukan izin aksi baru H hari ini. | Belum diuji |
| DOC-PRD-10.2.6-33 | H 10 Juni sudah berlaku; Admin pada 12 Juni baru menyadari seharusnya memilih 20 Juni | Koreksi/pembatalan/pemulihan tidak tersedia melalui aplikasi; kesalahan ini keterbatasan #107. H/ID master tetap, laporan sebelum H tidak dihapus, tidak membuat laporan tanggal ≥ H otomatis. | Belum diuji |
| DOC-PRD-10.2.6-34 | Hapus asal CP1 H = 10 Juni dan Tambah penerima CP2 S = 10 Juni dijadwalkan sebelum tanggal 10 | Pada pemuatan tanggal 9 hanya asal berlaku; mulai 10 hanya penerima berlaku, sepanjang rentang lain valid. ID/laporan asal tetap CP1 dan penerima memakai ID baru; bukan fitur mutasi. | Belum diuji |

<a id="skenario-prd-10-5-6"></a>
### Skenario PRD 10.5.6
| ID | Skenario | Hasil yang diwajibkan | Status awal |
|---|---|---|---|
| DOC-PRD-10.5.6-01 | Admin menambah MESIN PENCACAH ke MESIN | Satu klasifikasi baru di akhir kelompok MESIN; urutan relatif data awal tetap. Tidak ada aset, Type atau laporan yang otomatis dibuat. | Belum diuji |
| DOC-PRD-10.5.6-02 | Dua tab mencoba Nama yang sama atau warna sama untuk Rincian berbeda | Validasi dalam penguncian mencegah duplikasi; penolakan tidak meninggalkan perubahan parsial atau audit keberhasilan palsu. | Belum diuji |
| DOC-PRD-10.5.6-03 | Rincian baru sudah ada, tetapi Kebun belum mempunyai aset dengan Rincian itu | Tidak ada Type sah untuk dipilih/disimpan pada konteks tersebut; tidak membuka Type bebas atau membuat aset otomatis. | Belum diuji |
| DOC-PRD-10.5.6-04 | Admin mendaftarkan aset Rincian baru untuk CP1 dengan tanggal mulai yang sah | User CP1 memperoleh Type sesuai tanggal; CP2 tidak memperoleh aset CP1. Laporan harian berikutnya tetap boleh memakai Type yang sama. | Belum diuji |
| DOC-PRD-10.5.6-05 | Admin mengubah warna GENSET | Warna kategori mengikuti setelah Muat Ulang; jumlah aset, laporan dan Liter tetap, empat warna Kondisi/dua Status Penginput tidak berubah. | Belum diuji |
| DOC-PRD-10.5.6-06 | Tab lama hendak menyimpan warna setelah diubah tab lain | Tolak versi lama dan tampilkan keadaan terbaru; tidak menimpa diam-diam. | Belum diuji |
| DOC-PRD-10.5.6-07 | Palet berubah setelah dashboard dimuat, kemudian pengguna mengekspor | Hasil yang masih sah memakai palet/konteks tampilannya atau meminta Muat Ulang, bukan mencampur palet baru hanya pada keluaran. File terdahulu tetap. | Belum diuji |
| DOC-PRD-10.5.6-08 | Jumlah Rincian lebih dari 23 dan ada laporan pada Rincian tambahan | Semua halaman/keluaran terkait mencakupnya; total per Rincian = total per Jenis menurut ukuran yang sama, urutan/pagination stabil dan tidak terpotong. | Belum diuji |
| DOC-PRD-10.5.6-09 | Permintaan langsung User/Viewer mengelola master atau Admin menghapus/mengubah Jenis Rincian | Ditolak server; tidak ada perubahan referensi, aset, laporan atau hubungan historis. | Belum diuji |
| DOC-PRD-10.5.6-10 | Tab Dropdown Sistem tidak ditampilkan | Dropdown dan validasi Kondisi/Satuan/Status/Type tetap berfungsi; SIO/SIM dan Uraian Pekerjaan tetap teks opsional. | Belum diuji |

<a id="skenario-prd-11-4"></a>
### Skenario PRD 11.4
| ID | Skenario | Hasil yang diwajibkan | Status awal |
|---|---|---|---|
| DOC-PRD-11.4-01 | Laporan tanggal 20 Oktober diedit pada 23 Oktober | Log berada pada kejadian 23 Oktober, bukan dipindahkan ke tanggal operasional laporan. | Belum diuji |
| DOC-PRD-11.4-02 | Admin mereset password CP1, lalu filter Kebun CP1 | Kejadian muncul dengan aktor Admin dan sasaran CP1, tanpa isi password. | Belum diuji |
| DOC-PRD-11.4-03 | Login gagal dengan mengaku Admin/CP1 | Tetap kejadian gagal yang dapat ditelusuri, bukan bukti identitas terautentikasi atau role baru. | Belum diuji |
| DOC-PRD-11.4-04 | User Hapus Permanen laporan | Laporan/pasangan hilang sesuai aturan; jejak Hapus tetap tanpa aksi pemulihan. | Belum diuji |
| DOC-PRD-11.4-05 | Retry setelah respons sukses mutasi terputus | Tidak mengulang mutasi atau menggandakan log keberhasilan aksi yang sama. | Belum diuji |
| DOC-PRD-11.4-06 | Permintaan Print atau file berhasil dibuat | Log menyatakan kejadian yang dapat dipastikan, bukan bukti kertas tercetak/unduhan selesai. | Belum diuji |
| DOC-PRD-11.4-07 | Sumber bertambah saat pagination/Muat Ulang gagal | Tidak mencampur versi/urutan; kegagalan bukan riwayat kosong, minta pemuatan ulang bila diperlukan. | Belum diuji |
| DOC-PRD-11.4-08 | User/Viewer meminta daftar/Detail log atau Admin mencoba Edit/Hapus log | Ditolak server, tidak mengubah jejak. | Belum diuji |

<a id="skenario-prd-12-4"></a>
### Skenario PRD 12.4
| ID | Skenario | Hasil yang diwajibkan | Status awal |
|---|---|---|---|
| DOC-PRD-12.4-01 | Admin menonaktifkan/menghapus akses Admin sendiri atau mengganti Role melalui permintaan langsung | Tolak di server; akses Admin aktif tetap, tidak ada perubahan laporan atau sesi User/Viewer. | Belum diuji |
| DOC-PRD-12.4-02 | Password Lama salah, isian kosong, konfirmasi baru tidak sama, atau password baru sama dengan yang lama | Tolak dengan pesan terkait; kredensial tidak berubah dan sesi tidak dicabut akibat validasi gagal. | Belum diuji |
| DOC-PRD-12.4-03 | Admin membatalkan form/konfirmasi | Tidak ada perubahan kredensial atau sesi. | Belum diuji |
| DOC-PRD-12.4-04 | Ganti password berhasil | Password baru berlaku; password/sesi Admin lama tidak dapat digunakan lagi; login ulang diperlukan. User/Viewer dan datanya tetap. | Belum diuji |
| DOC-PRD-12.4-05 | Dua tab Admin mencoba mengganti password menggunakan sesi lama yang sama | Setelah perubahan pertama berhasil, permintaan tab lain ditolak; tidak menimpa password yang baru atau membuka reset. | Belum diuji |
| DOC-PRD-12.4-06 | Respons simpan terputus setelah kemungkinan commit | Status belum pasti diberitahukan; periksa melalui login normal, tanpa janji password lama tetap berlaku atau pengulangan tulis tanpa otorisasi. | Belum diuji |
| DOC-PRD-12.4-07 | Admin lupa password dan sesi sudah habis | Tidak tersedia reset/pemulihan; pengelolaan Admin tidak dapat diakses, tetapi laporan tersimpan dan akses User/Viewer yang valid tidak dihapus/dicabut. | Belum diuji |
| DOC-PRD-12.4-08 | Reset password Kebun/Viewer sebagai aksi Admin terpisah | Tetap diperbolehkan sesuai hak; tidak mengganti kredensial Admin dan tidak menyediakan reset Admin. | Belum diuji |
| DOC-PRD-12.4-09 | Audit/peringatan/hasil aksi dibaca | Tidak mengandung password, hash, salt, token sesi, atau payload rahasia. | Belum diuji |

<a id="skenario-prd-13-3-4"></a>
### Skenario PRD 13.3.4
| ID | Skenario minimum | Hasil yang harus dibuktikan | Status awal |
|---|---|---|---|
| DOC-PRD-13.3.4-01 | Meter 5,00 × Faktor 2,00; Meter 0,00 dengan Faktor/Satuan sah | Liter 10,00 / 0,00 otomatis, tersimpan sebagai angka; kosong tetap ditolak. | Belum diuji |
| DOC-PRD-13.3.4-02 | Input operasional tanggal 25 disimpan tanggal 26 | Laporan/filter/keluaran mengikuti 25; timestamp/kartu Submit/log mengikuti kejadian 26. | Belum diuji |
| DOC-PRD-13.3.4-03 | Klik Simpan berulang atau respons hilang setelah kemungkinan commit | Satu kiriman tidak membuat dua laporan/pasangan/metadata/audit keberhasilan; hasil diperiksa sebelum retry. | Belum diuji |
| DOC-PRD-13.3.4-04 | Dua tab Edit/Hapus atas versi yang sama | Aksi baru dari versi usang ditolak tanpa menimpa/menghapus versi terbaru; konfirmasi ulang mengikuti PRD. | Belum diuji |
| DOC-PRD-13.3.4-05 | Hapus laporan lalu retry kiriman Tambah/Edit/Hapus terdahulu | Laporan/pasangan/metadata aktif tidak hidup kembali; bukti hasil/audit tetap tanpa pemulihan. | Belum diuji |
| DOC-PRD-13.3.4-06 | Subrequest salah pada batch laporan/relasi/versi/hasil/audit | Tidak ada penulisan parsial atau keberhasilan palsu. | Belum diuji |
| DOC-PRD-13.3.4-07 | Aset Hapus berlaku tanggal 10 | Tanggal sebelum 10 tetap dapat ditelusuri/susulan sesuai rentang; tanggal operasional mulai 10 ditolak, stok baru mengecualikan aset. | Belum diuji |
| DOC-PRD-13.3.4-08 | Progres berubah Selesai atau sebaliknya | Record ID tetap; kontribusi laporan Admin/Viewer mengikuti status setelah pemuatan baru, bukan jumlah aset. | Belum diuji |
| DOC-PRD-13.3.4-09 | User/Viewer memanipulasi cakupan atau memanggil tindakan terlarang | Tolak server; metadata/penanda hasil tidak membuka akses nasional User atau hak ubah/pengelolaan Viewer. | Belum diuji |
| DOC-PRD-13.3.4-10 | Sesi habis, Nonaktif atau password berubah saat permintaan berjalan | Terapkan urutan commit, pemeriksaan akses dan cakupan pencabutan yang sudah disepakati; tidak menghapus data sah terdahulu. | Belum diuji |
| DOC-PRD-13.3.4-11 | Pagination/ekspor ketika sumber/palet/hari acuan berubah atau hasil sementara hilang | Tetap satu hasil terverifikasi atau minta Muat Ulang; tidak mencampur versi, memotong hasil atau mengganti kegagalan menjadi 0. | Belum diuji |
| DOC-PRD-13.3.4-12 | Cakupan ekspor lebih dari satu halaman | Seluruh hasil filter yang sah tercakup dalam kolom/urutan format halaman, bukan hanya halaman pertama. | Belum diuji |
| DOC-PRD-13.3.4-13 | Inisialisasi diulang/redeploy sesudah Admin ada | Tidak membuat Admin kedua, menimpa/reset kredensial, membuka endpoint publik atau mengimpor data lama. | Belum diuji |


## Bukti pelaksanaan User Tahap 6 — 10 November 2026

[Matriks per variasi](../uji-coba/tahap-6/MATRIKS_PENERIMAAN.md) memetakan bukti domain/layanan/adapter/browser lokal ke FORM/TX/MASTER/VIEW. Status awal pada tabel CP-1 dipertahankan; kelulusan subset lokal tidak diartikan kelulusan skenario lengkap pada Google atau seluruh 120 skenario. Build T6 belum diuji pada Google karena kontrol browser terhalang.

## Bukti pelaksanaan pemantauan Tahap 7 — 10 November 2026

[Matriks Tahap 7](../uji-coba/tahap-7/MATRIKS_PENERIMAAN.md) mencatat variasi VIEW-06–12, role, kategori dinamis, filter dan konsistensi hasil yang benar-benar diuji pada provider tiruan/browser lokal. Bukti Google dan keluaran belum tersedia; ini tidak menaikkan seluruh CP-1 menjadi Lulus.

## Bukti pelaksanaan keluaran dan pelengkap Tahap 8 — 10 November 2026

[Matriks Tahap 8](../uji-coba/tahap-8/MATRIKS_PENERIMAAN.md) membatasi bukti per variasi ekspor, typed cells, PDF/Print, audit, chunk, Log dan Pengaturan. Seluruh sumber/renderer diuji lokal; PDF Google, workbook Excel native/Sheets baru dan printer fisik belum dibuktikan pada paket ini. Status awal seluruh CP-1 tidak diubah menjadi Lulus.

## Bukti pelaksanaan lintas fitur dan kapasitas Tahap 9 — 10 November 2026

[Matriks Tahap 9](../uji-coba/tahap-9/MATRIKS_PENERIMAAN.md) mencatat 134 tes regresi (termasuk 10 integrasi baru), 27 kelompok browser lokal, volume 100/1.000, timeout rangkaian 10.000, batas ekspor, dan sesi berurutan 1/5/10/25. [Inventaris 120 ID](../uji-coba/tahap-9/CAKUPAN_CP1.json) tidak mengubah status skenario lengkap menjadi Lulus dari subset lokal. CAP-02 simultan Google terblokir; CAP-03 terpisah, seluruh variasi CAP-05, Excel native dan konversi PDF Google belum dibuktikan. Tahap 9 belum ditutup/pilot; bukti historis tetap dipertahankan.

## Persiapan uji calon pengguna Tahap 10 — 10 November 2026

[Paket Tahap 10](../uji-coba/tahap-10/README.md) menyediakan 21 tugas/72 variasi, peserta/peran yang dikonfirmasi pemilik, panduan dan template hasil. Seluruh variasi masih Belum diuji; belum ada sesi peserta. Pemeriksaan dokumen/hash bukan bukti penerimaan pengguna atau runtime Google. Temuan persiapan UI Master Admin, kontrol Google dan batas kapasitas/keluaran tetap terbuka. Tidak ada status CP-1 dinaikkan atau deployment operasional disetujui dari paket ini.


## Tindak lanjut bukti T5 — 30 November 2026

Regresi lokal lulus 135 tes. Pemeriksaan per sampel PDF Admin dan Viewer, Excel, Print dan sesi Google tercatat pada [matriks penutupan T5](../uji-coba/tahap-10/MATRIKS_PENUTUPAN_T5.md). Tiga menu Master tampil pada Admin T5. Uji historis isolasi Kebun Google lulus 15 pemeriksaan. [Bukti isolasi](../uji-coba/isolasi-kebun-google/README.md).

CAP-01 memiliki bukti lokal sampai 100.000 laporan, dengan volume Google masih terbuka. CAP-02 masih memerlukan bukti permintaan simultan. CAP-06 menunggu penetapan kebutuhan pilot, hasil teknis tersisa, dan keputusan pemilik. Status penerimaan peserta per variasi mengikuti bukti masing-masing sesi.
