# Isolasi INTERNAL_ERROR T5 — hasil 7 November 2026

**Hasil: variasi Google tertunda lulus; akar penyebab INTERNAL_ERROR historis belum teridentifikasi.** Tidak ada perubahan backend aplikasi berdasarkan dugaan. Gerbang penyelesaian permintaan ini tetap terbuka untuk kriteria penyebab yang terbukti. Tahap 6 belum dimulai.

## Keadaan awal dan pengamanan

Sumber Google dicadangkan ke google/readback-backup dan cocok byte dengan AppBundle perbaikan sebelumnya (SHA-256 73da4421a8a37abf6dc4f17aaf3442ed585fd97ed85d3a4b840e0565c425c205); manifest cocok semantik, MYSELF/USER_DEPLOYING. Profil clasp akun pemilik yang tercatat diverifikasi. Form /dev lolos guard pemilik/TEST_DUMMY. Project dan DB T5 yang sama digunakan, tanpa resource/deployment/scope baru.

Instrumen baru dipisahkan dari paket audit sebelumnya. Builder menolak AppBundle yang tidak cocok dengan modul src/server. Diagnostik ownerRecoveryEvidence ber-envelope kosong, hanya untuk pemilik/TEST_DUMMY dan satu ID aset run terdahulu. Diagnostik membaca receipt/audit/versi/fence; tidak mengembalikan password/token/hash/salt/config/stack. Envelope replay yang direkonstruksi hanya memuat tindakan/payload jadwal asli dan identitas receipt publik; tidak memberi hak mutasi baru. Kewenangan tetap diperiksa facade aplikasi dengan sesi Admin.

## Isolasi dan hasil Google

[Bukti awal](google/HASIL_ISOLASI_AWAL.json) dan [bukti akhir termasuk cleanup](google/HASIL_RUNTIME_FINAL.json) adalah unduhan tersanitasi dari form yang benar-benar berjalan pada Google. Password login dimasukkan/dikirim pemilik sendiri. Terdapat satu LOGIN_FAILED sebelum login User sukses; ini dicatat sebagai hasil negatif, bukan INTERNAL_ERROR.

| Langkah | Bukti aktual |
|---|---|
| Parse receipt jadwal asli | PASS |
| Pengurutan dan pemetaan aset dengan data Google | PASS; dugaan kegagalan localeCompare tidak terbukti |
| Keadaan sebelum replay | Versi 5, tanggal Hapus null, pending=false |
| OLD_SCHEDULE_REPLAY | PASS; requestId, payload, target, base version dan confirmation digest berasal dari receipt/audit kiriman asli |
| VERIFY_OLD_REPLAY | PASS; versi tetap 5, jadwal tetap null, audit/receipt jadwal masing-masing satu |
| ASSET_READ | PASS melalui apiMasterRead aplikasi yang sama |
| STALE_VERSION + replay identik | PASS; VERSION_CONFLICT pada keduanya, tidak diterima sebagai koreksi |
| STALE_EVIDENCE | PASS; satu audit penolakan, versi 5 dan jadwal null tetap |
| LOGOUT_CAPABILITY + replay | PASS |
| LOGOUT_AUDIT | PASS; satu audit, aktor terverifikasi User Kebun, Kebun benar, ACCESS_ID aktor sama dengan pemilik sesi |
| LOGOUT_ISOLATION | PASS; sesi User ditolak, sesi Admin dan Viewer tetap sah |
| FINAL_STATE dan cleanup | PASS; sesi tersisa dicabut, apiSession ditolak, pending=false |

Tidak membuat aset baru atau menulis ulang jadwal. Replay memakai kiriman lama yang hasilnya sudah dipastikan. Penolakan versi memakai bukti penolakan lama bila tersedia; bila belum ada, satu request penolakan baru kemudian replay identik. Laporan operasional tidak ditulis; reportCount tetap nol.

**Batas atribusi penyebab:** run lama berhenti sesudah penanda pembatalan jadwal, tetapi tidak menyimpan nama RPC berikutnya atau penanda antar-langkah. Kelanjutan terarah pada source aplikasi yang sama kini melewati replay, baca, versi usang dan logout tanpa INTERNAL_ERROR. Bukti ini tidak dapat menentukan RPC historis yang gagal atau membuktikan gangguan Google/kuota/jaringan sebagai penyebab. Tidak ada dasar untuk mengubah aturan/API/backend. Perubahan instrumen memperbaiki kurangnya penanda lokasi kegagalan; ini bukan klaim telah memperbaiki penyebab error historis.

## Regresi dan penutupan

[Suite gabungan](HASIL_LOKAL.txt): **60 lulus, 0 gagal**, provider tiruan. Lima uji baru mencakup guard sebelum provider, whitelist, diagnostik tanpa tulis/rahasia, rekonstruksi replay asli tanpa audit ganda, rangkaian terarah, injeksi INTERNAL_ERROR saat baca aset yang menyimpan phase ASSET_READ dan menghentikan langkah berikutnya, serta penghentian aksi pengganti pada transport tidak pasti. Injeksi ini menguji penanganan/pelacakan, bukan reproduksi akar penyebab Google historis.

Bukti cleanup mencatat CLEANUP_SESSIONS_PENDING_FALSE PASS. Sesi yang dibuat dan masih dipegang tab dicabut; sesi User sasaran telah dicabut pada F-03. Pemeriksaan setelah cleanup memastikan tidak ada indikator pending. Tidak ada klaim pencabutan semua sesi di luar tab ini.

[Verifikasi baca balik akhir](google/FINAL_READBACK_CHECK.json): hanya Code.gs dan appsscript.json; cocok dengan build/app yang dipakai instrumen, SHA-256 73da4421a8a37abf6dc4f17aaf3442ed585fd97ed85d3a4b840e0565c425c205. Manifest MYSELF/USER_DEPLOYING cocok; ownerRecoveryEvidence, diagnostik lain, HTML instrumen dan bootstrap tidak tersisa pada source HEAD.

## Status penerimaan

F-03 dan variasi retry lama/versi usang yang tertunda kini lulus untuk run Google tercatat. Bukti F-01/F-02 dan koreksi/jadwal F-04 dari run sebelumnya tetap berlaku menurut batasnya. Seluruh 120 skenario, halaman produk/Log, kapasitas dan kesiapan produksi tidak dinyatakan lulus.

Kriteria “penyebab INTERNAL_ERROR teridentifikasi dan regresinya lulus” **belum terpenuhi**. Bukti historis tidak cukup untuk atribusi, dan reproduksi pada source/data yang sama tidak menghasilkan error. Bila error muncul lagi, instrumen baru akan menunjukkan phase dan kode aman; verifikasi kiriman yang sama sebelum mutasi berikutnya. Tidak ada pekerjaan Tahap 6 dimulai.


## Penelusuran riwayat eksekusi Google — tindak lanjut 7 November 2026

[Bukti urutan UI Google](google/penelusuran-eksekusi/URUTAN_EKSEKUSI_UI.json) mempersempit panggilan historis yang gagal:

| Waktu WIB | Fungsi | Arti berdasarkan urutan Client.js historis |
|---|---|---|
| 18.05.26 | ownerAuditEvidence | bukti pembatalan jadwal |
| 18.05.28 | apiMasterMutate | replay jadwal asli setelah pembatalan |
| 18.05.30 | apiMasterRead | baca aset |
| 18.05.32 | apiMasterMutate | penolakan versi usang |
| 18.05.36 | apiCompleteLogout | pemanggilan Logout capability pertama; panggilan terakhir sebelum suite berhenti |

Tidak ada panggilan replay Logout atau ownerAuditEvidence Logout sesudah 18.05.36 pada rangkaian tersebut; eksekusi berikutnya adalah doGet diagnostik 18.08.10. Berdasarkan urutan fungsi instrumen historis dan error yang diekspor, **panggilan penghasil INTERNAL_ERROR terisolasi pada apiCompleteLogout pertama**, bukan replay jadwal, baca aset, atau asersi versi usang. Ini menggantikan batas sebelumnya tentang RPC yang belum diketahui.

Eksekusi Google menandai fungsi tersebut Selesai, durasi 1,348 detik. Facade menangkap exception dan mengembalikan JSON error, sehingga status eksekusi Selesai tidak membuktikan respons aplikasi ok=true. Detail eksekusi menampilkan “Tidak ada log yang tersedia untuk eksekusi ini”. Jenis exception, titik internal, dan penyebabnya tetap belum diketahui; tidak ada dasar untuk menyimpulkan timeout, kuota, jaringan, atau bug identitas sebagai akar penyebab.

[Cadangan dan pemeriksaan sumber terbaru](google/penelusuran-eksekusi/SOURCE_CHECK.json) kembali cocok dengan AppBundle yang diuji dan manifest privat, tanpa instrumen. Tindak lanjut ini hanya baca-saja; tidak memasang source, membuat sesi aplikasi, atau mengulang mutasi/uji Google yang sudah lulus. Hasil 60 tes lokal dan kelulusan Google sebelumnya tetap menurut cakupannya. **Kriteria lokasi panggilan terpenuhi; kriteria akar penyebab dan regresi penyebab masih terbuka.** Tahap 6 belum dimulai.


## Uji Logout dengan tahap proses — 7 November 2026

[Hasil dan risiko R-LOGOUT-01](../logout-diagnostic-t5/README.md): seluruh variasi Google paket lanjutan lulus; suite lokal 69/69 lulus. Empat sesi uji dicabut dan pending=false; AppBundle dikembalikan/cocok baca balik, tanpa diagnostik/bootstrap, manifest privat. Error historis tidak terulang dan penyebabnya belum terbukti. Simulasi lokal menunjukkan kemungkinan exception setelah commit; tidak dianggap penyebab Google dan backend tidak diubah berdasarkan dugaan. Risiko diserahkan kepada pemilik untuk keputusan penutupan Tahap 5. Tahap 6 menunggu keputusan/instruksi berikutnya.
