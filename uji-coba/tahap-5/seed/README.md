# Template kode Regional resmi

Permintaan pemilik: kode resmi belum tersedia, siapkan template terlebih dahulu. Tidak ada kode ilustrasi yang ditetapkan sebagai kode perusahaan.

- `TEMPLATE_KODE_REGIONAL.csv`: 17 baris nama/induk CRO; isi kolom KODE_REGIONAL_RESMI secara manual menurut data resmi. Jangan mengubah nama/induk untuk membuat kode tampak cocok.
- `TEMPLATE_KODE_RESMI.json`: padanan seed dengan `code: null`. Setelah kode resmi tersedia, isi kode yang sama pada tiap Regional. Seed ini sengaja belum dapat dijalankan. Keunikan memakai pembandingan persis; tidak ada trim/kapitalisasi kode otomatis.
- `SEED_DUMMY.json`: kode DUMMY-R01–DUMMY-R17, hanya untuk TEST_DUMMY. Nama/induk mengikuti PRD agar relasi dapat diuji, tetapi kode ini bukan data organisasi resmi.

Jumlah awal: 10 CRO, 17 Regional, 23 Rincian. Tidak ada Kebun, aset, laporan atau akun User/Viewer awal. Admin mendaftarkannya setelah penyiapan.

Palet awal berisi 23 nilai HEX unik sebagai konfigurasi awal teknis; PRD tidak menetapkan kode warna per Rincian tertentu. Admin dapat mengubahnya melalui Ubah Warna. MESIN PENCACAH pada prototipe tidak ikut menjadi data awal: tambahan harus didaftarkan Admin. Tidak mengubah warna semantik Kondisi/Status.

CSV adalah lembar pengumpulan, bukan fitur import aplikasi. Bootstrap hanya menerima seed JSON tervalidasi pada jalur pemilik yang disetujui.
