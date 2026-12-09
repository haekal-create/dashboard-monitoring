# Uji lanjutan Logout T5 — 7 November 2026

**Status penyebab: BELUM TERBUKTI.** INTERNAL_ERROR historis tidak terulang pada Google. Seluruh variasi Google paket ini lulus; 69 tes lokal lulus. Run sudah ditutup secara teknis: empat sesi uji dicabut, pending=false, AppBundle akhir cocok baca balik tanpa instrumen. Risiko historis diserahkan kepada pemilik untuk keputusan penutupan Tahap 5. Tahap 6 belum dimulai.

## Lingkungan dan diagnostik

Project/DB T5 dan TEST_DUMMY yang sama dipakai. Source terbaru dicadangkan ke google/readback-backup dan cocok AppBundle perbaikan sebelumnya. Manifest tetap MYSELF/USER_DEPLOYING. Form /dev lolos guard pemilik dan TEST_DUMMY. Tidak membuat resource/deployment/scope baru atau mengubah kredensial. Password dimasukkan/dikirim pemilik sendiri; satu LOGIN_FAILED sebelum login User berhasil dicatat pada bukti.

Detail eksekusi apiCompleteLogout historis pukul 18.05.36 WIB diperiksa kembali dan muat ulang log diminta; tidak ada log detail tersedia. [Catatan pemeriksaan](google/HISTORICAL_LOG_CHECK.json). Status eksekusi Google Selesai bukan bukti aplikasi mengembalikan ok=true.

Instrumen baru terpisah dari paket historis. tools/trace-logout.cjs memasang callback tahap hanya pada salinan AppCore di build instrumen; src/server dan AppBundle akhir tidak diubah. Tahap yang diamati mencakup lock, pemuatan state, verifikasi capability, resolusi aktor, pemeriksaan replay, rencana pencabutan/audit, batch, witness dan pembersihan fence. Pembungkus provider menandai kategori aman tanpa pesan asli atau stack. Semua penanda bersifat sementara dalam respons; tidak menulis log diagnostik/properti baru.

ownerLogoutDiagnostic memeriksa pemilik/TEST_DUMMY serta scope sesi Admin/Viewer atau User DUMMY-T5-K1, lalu menjalankan logika Logout aplikasi yang sama. ownerLogoutEvidence hanya membaca indikator sesi/audit/fence/witness untuk sesi sasaran; tidak menyelesaikan atau menghapus fence. Hasil tidak memuat password, capability, token, konfigurasi, hash/salt atau stack. [Baca balik instrumen](google/RUNTIME_READBACK_CHECK.json) cocok kode/HTML byte dan manifest semantik.

## Hasil Google aktual

[Bukti variasi](google/HASIL_VARIASI.json) dan [bukti akhir dengan cleanup](google/HASIL_FINAL.json) diunduh langsung dari form. Login User membuat dua sesi dummy baru untuk menguji isolasi sesi akun yang sama; Admin/Viewer masing-masing satu sesi.

| Variasi | Hasil dan batas |
|---|---|
| Pemanggilan pertama pada sesi aktif | PASS, OK, replayed=false, category=NONE, pending=false; trace mencapai FENCE_CLEAR |
| Aktor dan audit | PASS; aktor terverifikasi sama dengan pemilik sesi, Kebun sasaran benar, satu audit |
| Retry identik | PASS, replayed=true; berakhir pada CHECK_REPLAY tanpa batch baru |
| Capability dari sesi yang sudah dicabut | PASS, replayed=true; akses apiSession tetap ditolak, audit tetap satu |
| Sesi lain pada akun User yang sama | PASS; tetap sah setelah sesi pertama dicabut |
| Sesi Admin/Viewer | PASS; tetap sah setelah Logout User |
| Respons Logout sengaja diabaikan pada client | PASS; server tetap dihubungi normal, lalu aksi yang sama diverifikasi baca-saja sebagai revoked=true/auditCount=1/pending=false |
| Retry capability yang sama setelah verifikasi respons diabaikan | PASS, replayed=true; tidak menggandakan audit dan tidak membuka sesi |
| Cleanup | PASS; empat sesi diverifikasi dicabut, apiSession ditolak, audit masing-masing satu, pending=false |

Tidak memutus jaringan atau menyuntikkan kegagalan Sheets/lock pada Google. Respons diabaikan adalah simulasi client yang disengaja, bukan bukti gangguan jaringan nyata. Pemeriksaan apiSession membuktikan keadaan server saat pemeriksaan; tidak membuktikan seluruh tab/perangkat lain di luar sesi yang dibuat paket ini.

## Pengujian lokal

[Hasil lengkap](HASIL_LOKAL_LENGKAP.txt): **69 lulus, 0 gagal**, provider tiruan. Sembilan tes Logout mencakup batas owner/environment/envelope dan kerahasiaan; Logout/retry/sesi dicabut/isolasi; kegagalan baca sebelum commit; kegagalan provider sebelum batch diterapkan; kegagalan sesudah batch diterapkan; witness read terputus; respons sukses diabaikan; capability setelah reset; client menghentikan aksi pengganti ketika transport belum pasti; serta exception pada keluarnya lock setelah callback commit.

Sebelum batch diterapkan, fault injection menghasilkan COMMIT_UNKNOWN dengan fence tetap aktif, sesi belum dicabut dan tanpa audit. Tidak dibuat request pengganti. Sesudah batch diterapkan atau witness read gagal, verifikasi baca-saja menemukan commit witness cocok; retry capability yang sama menyelesaikan verifikasi dan mengembalikan replay tanpa audit kedua. Injeksi tersebut hanya lokal, bukan kejadian Google aktual.

## Risiko terbuka untuk keputusan pemilik

**R-LOGOUT-01 — penyebab INTERNAL_ERROR historis tidak diketahui.** Panggilan historis telah terisolasi ke apiCompleteLogout pertama; exception detail tidak tersimpan dan uji Google terbaru tidak mengulangnya. Probabilitas kejadian ulang tidak dapat ditaksir dari satu kegagalan dan paket uji ini.

Dampak yang relevan adalah ketidakpastian apakah pencabutan server sudah tersimpan ketika respons error diterima. Fault injection lokal pada keluarnya lock sesudah callback commit membuktikan bahwa INTERNAL_ERROR dapat terjadi meskipun sesi dan audit sudah tersimpan serta fence sudah bersih. Ini **kemungkinan mekanisme yang terbukti dalam simulasi**, bukan bukti bahwa releaseLock/lock adalah penyebab historis Google. Tidak dilakukan perubahan backend berdasarkan dugaan tersebut.

Pengendalian yang dibuktikan: pemeriksaan hasil aksi yang sama, retry capability yang sama secara idempoten setelah keadaan commit dipastikan, penolakan sesi tercabut, audit tunggal, isolasi sesi berbeda dan fence ketika hasil batch belum pasti. Batasnya: penanda diagnostik tidak berada pada AppBundle akhir; fault injection tidak membuktikan semua kegagalan provider nyata atau seluruh interleaving. UI produk Logout terintegrasi juga belum menjadi cakupan paket ini.

Pemilik dapat menerima risiko sisa yang terdokumentasi untuk penutupan fondasi Tahap 5, atau meminta pembuktian tambahan. **Keputusan tersebut belum diberikan.** Kelulusan teknis variasi Logout tidak otomatis menutup risiko, menyatakan seluruh 120 skenario lulus, atau mengizinkan Tahap 6.

## Penutupan dan berkas

[Verifikasi akhir](google/FINAL_READBACK_CHECK.json): source akhir cocok build/app dasar yang digunakan instrumen, SHA-256 73da4421a8a37abf6dc4f17aaf3442ed585fd97ed85d3a4b840e0565c425c205. Hanya Code.gs dan appsscript.json; callback trace, endpoint diagnostik, HTML instrumen dan bootstrap tidak tertinggal. Manifest cocok dan tetap privat. Status pending=false diperiksa setelah cleanup sebelum pemulihan source; pemulihan hanya mengganti source.

Berkas baru utama: runtime/ (instrumen dan sembilan tes), build/ (app dasar dan instrumen terpisah), google/ (backup/baca balik/bukti), STATUS.json, hasil suite lokal, tools/trace-logout.cjs dan tools/build-logout-diagnostic.cjs. README root dan rujukan status proyek diperbarui. Bukti run sebelumnya dipertahankan. Pengujian produk lengkap/kapasitas/produksi belum dilakukan oleh paket ini.


## Koreksi status keputusan — 10 November 2026

Keputusan penerimaan R-LOGOUT-01 **menunggu pemilik**. Pernyataan sebelumnya bahwa risiko diterima/Tahap 5 ditutup tidak sesuai konfirmasi pemilik dan dikoreksi. Hasil historis di atas dipertahankan. [Perbaikan respons berikutnya](../perbaikan-respons-logout-t5/README.md) terpisah dari bukti 7 November. Tahap 6 menunggu keputusan dan instruksi berikutnya.

## Status terbaru — penutupan oleh pemilik

Pemilik mengonfirmasi penyelesaian uji dan penutupan Tahap 5 pada 10 November 2026 setelah batas bukti disampaikan. Penutupan berdasarkan keputusan pemilik; uji Google build perbaikan terbaru tetap belum dijalankan karena kontrol browser terhalang. Penyebab R-LOGOUT-01 tetap belum terbukti dan risiko sisa tetap tercatat. Ini bukan kelulusan seluruh CP-1 atau kesiapan produksi. Tahap 6 menunggu instruksi terpisah. [Catatan konfirmasi](../perbaikan-respons-logout-t5/README.md). Status menunggu keputusan sebelumnya dipertahankan sebagai riwayat.
