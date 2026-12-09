# Pencatat sementara lima sesi Viewer di T5

Build lokal berbasis tiga berkas arsip baca balik T5. Perubahan hanya berada di salinan UserApp.html. Code.gs dan manifest disalin utuh. Uji ini mencakup lima pembacaan Rekap BBM dari login Viewer terpisah pada satu profil Chrome.

1. Buat build dengan `node uji-coba/tahap-10/pencatat-simultan/build.cjs <direktori-baru>`. Bandingkan ketiga berkas sumber aktif dengan arsip yang dipakai build dan cadangkan sumber aktif sebelum memasang salinan uji pada T5 Data Dummy.
2. Pada lima tab Viewer, konfirmasi login terpisah dengan Remember Login mati. Gunakan Rekap BBM November 2026, seluruh cakupan. Konfirmasi pembanding saat uji. Nilai di pencatat mengikuti pembanding terakhir, 21 kelompok dan 311,00 liter.
3. Tekan Siapkan tab pada setiap tab, lalu Jalankan lima pembacaan dari salah satunya. Kelima tab menerima jadwal yang sama pada jam komputer. Setiap sesi memanggil jalur baca aplikasi dan mencatat awal serta akhir panggilan dari browser. Alias SHA-256 memakai pengenal sesi dan ID putaran sehingga dapat mendeteksi dua tab yang memakai sesi sama.
4. Simpan JSON dari tab pemulai, lalu jalankan `node uji-coba/tahap-10/periksa-akses-simultan.cjs hasil-putaran.json`. Kelulusan memerlukan lima alias unik, hasil cocok, dan irisan waktu positif. Bukti ini terbatas pada pembacaan Viewer.
5. Setelah selesai, pulihkan UserApp.html asli dan verifikasi kecocokan sumber aktif. Arsipkan hasil waktu, angka, status dan alias per putaran.

Build dan simulasi lokal berhasil. Simulasi lima tab menghasilkan lima alias berbeda dan irisan sintetis 100 ms yang diterima pemeriksa. Pemeriksaan awal mendapati clasp belum login. Autentikasi kemudian dipulihkan untuk pemasangan dan uji T5 di bawah.

## Pemasangan uji

OAuth privat berhasil. Ketiga berkas aktif Google dibaca balik, cocok dengan arsip awal dan dicadangkan sebelum pemasangan. Paket sementara dipasang pada T5 Data Dummy yang sama. Baca balik pascapemasangan cocok pada ketiga berkas. SHA-256 UserApp.html sementara adalah `bbbc549e6f1a5832b7a1454336bf5882469fb0d88d66cc164efb5599d1229318`. Panel pencatat terlihat di tab Viewer. Sumber asli dipulihkan pukul 08.24.14 WIB dan ketiga berkas cocok kembali melalui baca balik.

## Hasil T5 — 8 Desember 2026

Lima alias Viewer unik tercatat pada satu putaran. Seluruh pembacaan Rekap BBM November 2026, semua wilayah, menghasilkan 21 kelompok dan 311,00 liter. Rentang mulai 6 ms, irisan kelima panggilan 2.333 ms dan durasi tiap panggilan 2.338–6.394 ms. Interval diukur pada browser sejak pemanggilan hingga respons diterima. Pemeriksa mengembalikan RECORDS_MATCH. [Bukti hasil](HASIL_T5_20261208.json).
