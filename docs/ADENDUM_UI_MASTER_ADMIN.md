# UI Master Admin — PRD v2.8

Acuan: PRD Bagian 6, 10.1, 10.2.1/7–9, 10.4–10.5 dan 12–13. Implementasi lokal, tanpa perubahan kebutuhan, endpoint server, skema atau hak laporan operasional.

## Halaman

- Master Alat Kebun: Regional → Kebun → Rincian, Jenis otomatis. Enam kolom data dan Aksi paling kiri; Tambah/koreksi hanya Type/Berlaku Mulai. Hapus menetapkan tanggal mendatang; Ubah/Batalkan Jadwal sebelum berlaku, penanda di sel Aksi. Footer menghitung aset seluruh konteks posisi hari server, bukan jumlah baris/halaman.
- Master CRO, Regional & Kebun: tiga tab internal, navigasi keyboard, filter induk dan Lihat Anak. CRO hanya Tambah/Lihat Regional. Regional/Kebun: Tambah, koreksi nama, status wilayah. Kebun membuat satu akses dalam form yang sama; dua default Aktif terlihat. Status akses/reset password terpisah dari identitas.
- Master Rincian Alat: Nama/Jenis/Warna dan Ubah Warna dengan pratinjau/HEX; lima Jenis tetap, urutan server, daftar dinamis. Tidak ada Edit klasifikasi bebas, Hapus, Dropdown Sistem, Search atau ekspor Master.

Menu dan mount hanya Admin; endpoint tetap memeriksa Admin. User/Viewer tidak memperoleh hak dari JavaScript. Menu Admin dapat digulir; drawer mobile tetap tersedia.

## Integrasi dan konsistensi

`master-app.js` memakai adapter `masterRead(domain, filters, page)` dan `masterMutate(action, payload, targetId, expectedVersion, requestId)` untuk apiMasterRead/apiMasterMutate yang sudah ada. Tidak ada endpoint/DTO server baru. ApiMutationStatus digunakan melalui adapter status existing.

Daftar server dibaca per 100 baris tanpa pemotongan jumlah master, ditampilkan per 25 baris UI. Domain master dibaca berkelompok tanpa memuat laporan nasional pada client. Revisi sumber/hari server diperiksa antarpanggilan/halaman; gagal muat tidak dianggap nol. Ini bukan bukti kapasitas nasional. Filter CRO Wilayah tidak membatasi Regional secara tersembunyi pada Master Alat.

Aksi baris membaca ulang sasaran/versi sebelum form. Konfirmasi memuat konteks terkunci dan nilai perubahan; digest mengikuti identitas server dengan field rahasia dikecualikan. Status wilayah memakai versi master; status/reset akses memakai ID/versi akses. Server menentukan seluruh validasi saat commit, termasuk tanggal server, duplikasi, laporan terkait dan password.

COMMITTED memuat ulang keadaan terbaru; bukti aksi lama tidak dianggap keadaan terkini. UNKNOWN menahan request ID di memori sesi dan mengunci seluruh mutasi Master, termasuk setelah berpindah halaman. Periksa Status tidak mengirim ulang mutasi; UNRESOLVED tetap terkunci. Penolakan pasti melepas aksi sesudah penjelasan; sukses memuat ulang. Penanda client dibuang ketika sesi berakhir, tanpa mengubah receipt/fence server. Sesudah reload/login ulang, hasil lama tetap perlu diverifikasi sebelum membuat pengganti; tidak ada retry/pemulihan otomatis.

Generasi pembacaan melindungi halaman dari respons terlambat; epoch sesi melindungi sesi baru dari hasil mutasi lama. Password tersamarkan, tidak diautosave, tidak ditampilkan pada ringkasan, dan dibersihkan saat batal/konfirmasi/pengiriman/sesi berakhir. Salinan payload adapter dibersihkan setelah pemanggilan selesai. Source, bukti dan log tidak menerima rahasia nyata.

## Build dan pembuktian

Builder kanonik memasukkan modul Master sebelum monitoring. Bundel hanya Code.gs, UserApp.html dan manifest; tanpa harness/fixture/fault panel. Token UI bersama dipertahankan.

[Bukti dan perintah uji](../uji-coba/ui-master-admin/README.md) membedakan hasil lokal dari Google/UAT. Paket ini tidak memasang source, membuat resource/deployment atau mengubah sharing. Sebelum uji Google, backup/baca balik T5 dan ajukan pemasangan konkret sesuai AGENTS.md 2.6; jangan menjalankan bootstrap ulang atau menyalin rahasia ke bundle.
