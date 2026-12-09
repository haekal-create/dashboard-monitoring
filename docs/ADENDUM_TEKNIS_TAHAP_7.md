# DT-5 — Pemantauan Admin dan Viewer

10 November 2026. Pelaksanaan PRD v2.8 7.6–7.6.7 dan 8.1–8.10 untuk enam halaman baca-saja. Pengembangan dimulai atas instruksi eksplisit pemilik; pembuktian Google Tahap 6 masih tertunda dan tidak dinyatakan lulus. [Hasil aktual](../uji-coba/tahap-7/README.md).

## API dan akses

`apiLoadView` kini menerima EXECUTIVE, ALAT_DASHBOARD, ALAT_DATA, ALAT_REKAP, BBM_DASHBOARD dan BBM_REKAP, khusus Admin/Viewer. Dua view User tetap memakai layanan Reports dan scope Kebun. `apiPage` memilih descriptor berdasarkan resultId yang diterbitkan server; resultId monitoring berawalan monitor-. Setiap halaman memeriksa sesi, role dan pemilik descriptor, bukan mempercayai awalan sebagai otorisasi.

`apiMonitoringReferences` menerima payload kosong, mengembalikan tanggal server, CRO bernomor, Regional/Kebun terkait, Jenis/Kondisi dan Rincian beserta warna. Guard Admin/Viewer dilakukan sebelum pembacaan laporan nasional. `apiReportDetail` menerima `{recordId}` dan mengembalikan version/fetchedAt serta 29 field bertipe baca-saja; tidak menyediakan mutasi. User ditolak untuk kedua endpoint ini. Envelope versi 1 dan respons string JSON tetap.

Filter global wajib eksplisit: year (YYYY), month (MM atau kosong), quarter (1–4 atau kosong), date (YYYY-MM-DD atau kosong), cro/regional/kebun (kode atau kosong). Bulan/Kuartal saling eksklusif, tanggal berada dalam periode, hierarki harus konsisten. Tambahan ALAT_DASHBOARD/REKAP: kind/rincian. ALAT_DATA juga condition/operation/status (Semua, Progres, Selesai). BBM hanya kind; Executive tanpa tambahan alat. Field asing ditolak.

## Proyeksi

- Executive: SUM Liter Selesai; lima hitungan ID aset yang berlaku hari ini; empat hitungan Record ID Selesai per Kondisi. Dua batang horizontal membedakan satuan/tanggal aset dan laporan.
- Dashboard Alat: seluruh Rincian master sesuai filter, termasuk nol/tambahan. Stok hari ini terpisah dari matriks dan grafik empat segmen Kondisi. Subtotal Jenis dihitung untuk seluruh hasil. Lihat Data membawa periode/wilayah/Jenis/Rincian, Kondisi sel atau Semua, Status Selesai dan Operasional Semua.
- Data Alat: dua status sesuai filter, 10 informasi + Detail. Urutan input menurun lalu ID menaik; penghitung administratif mengikuti filter. Detail terbaru bisa berbeda dari daftar dan menjelaskan perubahan versi.
- Rekap Alat: satu laporan Selesai per baris, tepat 23 kolom termasuk Keterangan Rusak utuh. No dihitung setelah sort seluruh hasil, berlanjut antarhalaman. Urutan CRO numerik → Regional → Kebun → Jenis/Rincian → tanggal operasional → waktu input → ID.
- Dashboard BBM: SUM Liter tersimpan dalam sen integer, kontribusi hanya laporan Selesai Liter>0. Batang Jenis dan Rincian biasa, kategori nol tetap. Tren garis hanya saat Tanggal/Bulan kosong: tiga bulan Kuartal atau 12 bulan Tahun. Tidak menjumlah meter beda satuan atau faktor rata-rata.
- Rekap BBM: filter Selesai → kelompok tuple JSON tanggal/Kode Kebun/Rincian/Type historis → SUM Liter → sort → pagination. Enam kolom; kelompok nol tetap. Nama dari TIMESTAMP INPUT terbaru, tie ID menaik, bukan waktu update/master/Progres. Urutan wilayah numerik dan Type stabil.

Aset tidak dikeluarkan karena Nonaktif akun/wilayah, tidak mengikuti periode laporan, dan tidak digabung berdasarkan label Type lintas Kebun. Laporan lama tidak disaring berdasarkan status master hari ini. Guard integritas memeriksa relasi/META, referensi wilayah/aset/klasifikasi, tanggal, Kondisi/status, angka aman dan timestamp. Sumber gagal/cacat atau total overflow menghasilkan galat, bukan nol.

## Konsistensi hasil

Pembacaan global/proyeksi dilakukan di bawah ScriptLock dan fence/witness fondasi. Tidak menulis laporan/audit saat pemuatan. Descriptor kecil CacheService mengikat sesi/role, view/filter, pageSize, revisi, digest seluruh proyeksi, tanggal acuan dan waktu pengambilan. TTL maksimum 10 menit dibatasi sesi. Pagination memverifikasi ulang sumber dan digest; perubahan/hilang/kedaluwarsa meminta Muat Ulang, tanpa menyisipkan halaman versi baru. Referensi label/filter dikembalikan dalam paket hasil dari pembacaan yang sama. Daftar belum mengirim seluruh laporan nasional ke client.

Ringkasan/grafik seluruh kategori dan angka berasal dari paket yang sama. Perubahan sumber tidak memperbarui layar secara push. Ekspor belum tersedia: Tahap 8 harus mengikat keluaran ke hasil terverifikasi yang dipilih atau menolak jika hasil tidak tersedia, bukan membaca sumber baru secara diam-diam. Tidak mengklaim hasil agregat lama sudah tersimpan sebagai paket ekspor lengkap.

## UI dan batas

Portal login bersama memilih User atau Admin/Viewer dan memulihkan sesi sesuai role. Enam halaman global memakai sidebar desktop dan drawer mobile tanpa bottom-nav User. Filter per halaman terikat sesi; cascading dan periode diselaraskan sebelum load. Respons diberlakukan hanya pada generasi sesi/halaman/permintaan terbaru, termasuk Muat Ulang filter sama. Gagal memuat menutup angka/grafik, mempertahankan informasi waktu sukses sebelumnya tanpa menyatakannya sebagai hasil baru.

Grafik memakai HTML/SVG, Poppins, warna Rincian master dan empat warna Kondisi resmi; semua angka/label dapat dibaca tanpa hover. Tombol Excel/PDF/Print nonaktif karena keluaran menjadi Tahap 8. Tidak ada Search, Input/Edit/Hapus/ubah status laporan atau akses Log/Pengaturan melalui halaman Viewer. Master/Pengaturan/Log lengkap tidak ditambahkan oleh tahap ini.

Builder terbaru `node tools/build-stage7.cjs`; hasil di `uji-coba/tahap-7/build/app/`. Build aplikasi menyertakan UI User dan pemantauan, tanpa bootstrap/dummy adapter/fault panel. Paket/bukti Tahap 5/6 tidak dibangun ulang. Uji lokal dan batas Google tercatat terpisah; tidak ada klaim kapasitas 100.000 atau kelulusan seluruh CP-1. Tahap 8 belum dimulai.
