# Hasil runtime audit T5 — 7 November 2026

Status: **lulus sebagian; gerbang fondasi tetap terbuka**. AppBundle perbaikan sudah dikembalikan dan cocok melalui baca balik. Data seluruh pengujian adalah TEST_DUMMY.

## Bukti dan hasil

[Unduhan hasil Google dan pencabutan sesi](HASIL_RUNTIME_DAN_LOGOUT.json) berisi penanda aktual dari tab instrumen. [Status per kasus](RUN_STATUS.json) mencatat batas yang belum dibuktikan. Password dimasukkan dan dikirim pemilik melalui form; agen tidak membaca nilainya.

| Kasus | Hasil aktual Google |
|---|---|
| Login Admin, User Kebun, Viewer dan batas role | PASS |
| F-01 validasi Ditolak, jumlah Rincian tetap, replay audit/receipt tunggal | PASS |
| F-02 reset Kebun dummy oleh pemilik, aktor Admin dan sasaran benar, replay tunggal | PASS; pemeriksaan sesi lama tidak menghentikan handler dan User login ulang |
| F-04 koreksi Type/tanggal serta before/after audit | PASS untuk asersi instrumen |
| Tetapkan, ubah, batalkan jadwal Hapus dan replay masing-masing | PASS |
| Retry jadwal lama setelah pembatalan dan versi usang | Belum terbukti; tidak ada penanda penerimaan tersendiri sebelum kegagalan |
| F-03 audit identitas/isolasi Logout dan replay | Belum terbukti penuh; bagian suite ini tidak mencapai penanda PASS |
| Cabut sesi yang masih dipegang tab dan penolakan apiSession sesudahnya | PASS |

Suite berhenti dengan `INTERNAL_ERROR` sesudah `ASSET_CANCEL_DELETE audit dan retry` PASS. Mutasi suite tidak diulang dan tidak dibuat request pengganti. Penyebab/lokasi RPC belum terisolasi; jangan menyimpulkan kegagalan commit atau menutup semua temuan. Instrumen hanya mengekspor nama kasus/status, sehingga nilai rinci before/after Google tidak tersedia dalam unduhan; PASS dibatasi pada asersi Client.js yang dipasang.

Diagnostik owner/TEST_DUMMY baca-saja sempat menampilkan READY, pending=false, reportCount=0, aset run ID `67af5ba7-2360-434c-b4e9-01142f3c9fa0`, versi 5, dan tanggal Hapus null. Ini membuktikan pembatalan tetap tersimpan pada saat pemeriksaan, bukan kelulusan retry lama. Ringkasan lengkap tidak berhasil diarsipkan; percobaan tampilan lanjutan kosong/tidak terbaca melalui kontrol Chrome. Locale comparison hanya hipotesis diagnostik; hasilnya tidak terbaca dan bukan penyebab yang sudah terbukti.

## Penutupan

Sesi yang masih dipegang tab dicabut lewat capability; pemeriksaan apiSession atas setiap sesi tersebut ditolak. Bukti unduhan mencatat `Sesi tab uji dicabut` PASS. Ini tidak membuktikan audit identitas/isolasi F-03 atau pencabutan sesi dari tab lain yang pengenalnya tidak lagi dipegang.

[Verifikasi akhir](FINAL_READBACK_CHECK.json): hanya Code.gs dan appsscript.json; source byte-identik dengan build/app perbaikan, SHA-256 `73da4421a8a37abf6dc4f17aaf3442ed585fd97ed85d3a4b840e0565c425c205`. Manifest cocok semantik dengan MYSELF/USER_DEPLOYING. Diagnostik, HTML instrumen dan bootstrap tidak ada pada source HEAD. Tidak membuat deployment/resource/scope baru. Indikator pending=false diamati sebelum pencabutan; pemeriksaan diagnostik khusus setelah pencabutan tidak berhasil dijalankan. Respons pencabutan terkonfirmasi tanpa error commit.

Empat uji lokal instrumen terbaru lulus setelah penambahan diagnostik baca-saja; provider tiruan. Pemeriksaan baru mencakup guard, whitelist field, tidak menulis sheet, dan tidak membocorkan rahasia fixture. Satu asersi tes awal mengira seluruh audit berjumlah lima; diperbaiki untuk membedakan lima keberhasilan dan satu penolakan versi usang pada fixture lokal.

## Tindak lanjut terbatas T5

Isolasi RPC yang menghasilkan INTERNAL_ERROR dengan diagnostik tersanitasi per langkah, lalu buktikan retry jadwal lama, versi usang, F-03 serta keadaan penutupan akhir. Gunakan build perbaikan yang diverifikasi dan login privat ulang; jangan jalankan ulang suite penuh secara buta atau menimpa keadaan run sebelumnya. F-01/F-02 diterima untuk variasi Google yang tercatat; F-04 diterima sebagian; F-03 dan gerbang T5 tetap terbuka. Seluruh CP-1 dan kesiapan produksi belum terbukti. Tahap 6 belum dimulai.
