# Kode Regional dan data awal wilayah

Pemilik mendelegasikan penetapan kode operasional Regional untuk aplikasi. Kode REG-01 sampai REG-17 mengikuti urutan tabel PRD v2.8 Bagian 10.1 dan menjadi pengenal tetap. Kode ini disusun untuk aplikasi berdasarkan keputusan pemilik.

- `KODE_REGIONAL_OPERASIONAL.csv`: daftar 17 kode beserta nama Regional dan CRO induk.
- `SEED_WILAYAH_OPERASIONAL.json`: data awal dalam format bootstrap, memakai mode TEST_OFFICIAL yang telah tersedia. Simulasi lokal menghasilkan 10 CRO, 17 Regional dan 0 Kebun. Pemasangan menunggu target dan persetujuan operasional.

Template lama dan seed dummy tetap menjadi artefak pengujian Tahap 5.

- `TEMPLATE_KODE_REGIONAL.csv`: 17 baris nama/induk CRO; isi kolom KODE_REGIONAL_RESMI secara manual menurut data resmi. Jangan mengubah nama/induk untuk membuat kode tampak cocok.
- `TEMPLATE_KODE_RESMI.json`: padanan seed dengan `code: null`. Setelah kode resmi tersedia, isi kode yang sama pada tiap Regional. Seed ini sengaja belum dapat dijalankan. Keunikan memakai pembandingan persis; tidak ada trim/kapitalisasi kode otomatis.
- `SEED_DUMMY.json`: kode DUMMY-R01–DUMMY-R17, hanya untuk TEST_DUMMY. Nama/induk mengikuti PRD agar relasi dapat diuji, tetapi kode ini bukan data organisasi resmi.

Jumlah awal: 10 CRO, 17 Regional, 23 Rincian. Tidak ada Kebun, aset, laporan atau akun User/Viewer awal. Admin mendaftarkannya setelah penyiapan.

Palet awal berisi 23 nilai HEX unik sebagai konfigurasi awal teknis; PRD tidak menetapkan kode warna per Rincian tertentu. Admin dapat mengubahnya melalui Ubah Warna. MESIN PENCACAH pada prototipe tidak ikut menjadi data awal: tambahan harus didaftarkan Admin. Tidak mengubah warna semantik Kondisi/Status.

CSV adalah lembar pengumpulan, bukan fitur import aplikasi. Bootstrap hanya menerima seed JSON tervalidasi pada jalur pemilik yang disetujui.
