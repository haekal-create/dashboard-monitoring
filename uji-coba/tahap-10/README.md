# Tahap 10 — Uji pengguna dan persiapan operasional

**Status terbaru — 8 Desember 2026: pengujian T5 Data Dummy ditutup.** Pemilik menyampaikan persetujuan dirinya dan mentor untuk menerima hasil yang tercatat. Pekerjaan operasional dan persetujuan deployment tetap dicatat pada gerbang operasional. [Keputusan dan batas](TINJAUAN_PENERIMAAN.md), [konfirmasi sesi](KONFIRMASI_SESI_PESERTA.json).

## Pemeriksaan paket lokal

Jalankan `node uji-coba/tahap-10/periksa-paket.cjs` untuk memeriksa konsistensi status dan konfirmasi pemilik, struktur 21 tugas dan 72 variasi, tautan lokal, serta hash build arsip Tahap 9. Pemeriksa mencatat selisih sumber aktif terhadap manifest Tahap 9 sebagai informasi versi.

[Hasil pemeriksaan](HASIL_PEMERIKSAAN.json) memuat ringkasan terkini dan arsip hasil 10 November. Jumlah sesi yang dilaporkan pemilik, jumlah variasi dengan hasil peserta yang terdokumentasi, dan keputusan penerimaan ditampilkan terpisah. Jumlah variasi yang benar-benar dijalankan tetap `null` selama belum diketahui. Pemeriksa hanya membaca catatan Google yang tersedia secara lokal. Pengujian teknis Print memiliki [paket dan pemeriksaan tersendiri](../print-google-akhir/README.md).

## Riwayat persiapan — 10 November 2026

**10 November 2026, Asia/Jakarta: persiapan dokumen tersedia; sesi calon pengguna belum berlangsung. Aplikasi belum dinyatakan siap operasional.** Instruksi pemilik memulai persiapan Tahap 10, tidak menutup gerbang Tahap 6–9 atau mengizinkan deployment operasional.

Peserta/peran telah dikonfirmasi pemilik: **Peserta A/BH1 — User Kebun; Peserta B/Riko — Admin; Peserta C/Raja — Viewer. Jadwal menyusul.** Alias ini hanya penanda peserta, bukan akun aplikasi baru. Peran Admin/Viewer tetap masing-masing satu akses global menurut PRD. Tidak mengirim undangan atau membuat akun/resource baru.

## Paket yang disiapkan

| Berkas | Penggunaan |
|---|---|
| [Rencana pelaksanaan](RENCANA_UJI_PENGGUNA.md) | Prasyarat lingkungan, peran peserta/fasilitator, fixture, urutan sesi, pengamatan dan penutupan |
| [Panduan pengguna](PANDUAN_PENGGUNA.md) | Alur UI yang tersedia, batas hak, angka/tanggal, konfirmasi dan penanganan kegagalan |
| [Daftar tugas dan lembar hasil](SKENARIO_UAT.json) | Tugas per peran dengan expected, variasi dan status awal Belum diuji; actual/bukti masih kosong |
| [Template catatan sesi](TEMPLATE_SESI.md) | Perangkat, build, pengamatan, bantuan, temuan, metrik dan cleanup setiap sesi nyata |
| [Temuan dan tindak lanjut](TEMUAN_DAN_PERBAIKAN.md) | Temuan persiapan aktual dipisahkan dari temuan peserta yang belum ada |
| [Gerbang operasional](PERSIAPAN_OPERASIONAL.md) | Pemeriksaan sebelum pilot/operasional dan format keputusan terpisah pemilik |
| [Status](STATUS.json) | Status terkini, sumber bukti, keputusan penerimaan dan riwayat persiapan |

## Bukti terbaru — 30 November 2026

- **135 tes regresi lokal lulus.** Bukti 100.000 laporan lokal tetap berlaku untuk kandidat yang diukur. Volume Google masih terbuka. Lima sesi Viewer lulus uji baca simultan di T5 pada 8 Desember.
- Tiga berkas kandidat lokal cocok dengan arsip baca balik Google. Pemilik mengonfirmasi penanda transaksi tidak ada pada 24 November. Tiga menu Master Admin terlihat di T5 pada 30 November. Uji historis isolasi Kebun Google mencatat 15 pemeriksaan lulus. [Isolasi Kebun](../isolasi-kebun-google/README.md).
- Bukti PDF baru dan status Print/PDF/Excel per halaman tercatat pada [matriks penutupan](MATRIKS_PENUTUPAN_T5.md).
- Pemilik melaporkan ketiga sesi selesai. Bukti variasi belum tersedia untuk BH1 (9 tugas, 12 variasi), Riko (7 tugas, 33 variasi), dan Raja (5 tugas, 27 variasi). Pertahankan hasil umum yang dilaporkan dan cocokkan catatan yang tersedia dengan ID pada [lembar hasil](SKENARIO_UAT.json). Isi hasil, waktu, bantuan, durasi, dan tautan bukti jika dapat dikonfirmasi. Ulangi hanya variasi yang masih memerlukan bukti.
- Keputusan penutupan pengujian T5 tercatat. Target pilot, batas operasional, dan persetujuan deployment masih terbuka. [Kesiapan operasional](PERSIAPAN_OPERASIONAL.md).

## Riwayat percobaan Print — 16 November 2026

[Paket pengujian akhir Print](../print-google-akhir/README.md) menyediakan 12 variasi terhubung UAT-A02/UAT-V02 dan lembar hasil terpisah. Percobaan akses T5 mencapai tab Admin/Data Dummy, kemudian pembacaan layar gagal ScreenCaptureKit. Tidak ada Print/pratinjau atau sesi peserta yang dijalankan. Lembar induk dan status historis tidak diisi Lulus. UI Master serta isolasi lintas Kebun sudah memiliki bukti lanjutan pada paket masing-masing; temuan persiapan di atas mencatat keadaan 10 November, bukan keadaan kandidat terbaru.
