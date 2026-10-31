# Langkah privat pemilik — T5

Gunakan hanya [project T5 baru](https://script.google.com/u/0/home/projects/1rfa2YHWkuXAzzs-PnrzEpxmBTjpv6zJzEvCfOcVkLI1zuQAhheoFU_Gq/edit) pada fikrinurhaekal@gmail.com. Jangan lakukan pada LAB atau versi lama.

Setelah kode/manifest siap, pemilik melakukan langkah rahasia sendiri:

1. Buka berkas `/Users/haekal/.apn-private/tahap-5-1793323794683.json` secara privat memakai TextEdit. Tutup seluruh file privat di VS Code sebelum membalas chat, karena active selection dari IDE dapat ikut terkirim. Jangan mengirim isi, foto, atau kunci ke chat.
2. Pada Setelan Project → Properti skrip, buat `APN_PRIVATE_CONFIG` dengan seluruh isi JSON sebagai nilainya. Simpan sendiri.
3. Tambahkan properti `BOOTSTRAP_ALLOWED` bernilai `OWNER_ONLY`. Jangan mengganti kunci/state yang sudah dipakai.
4. Tutup berkas konfigurasi dan keluar dari tampilan nilai properti sebelum memberi tahu agen untuk melanjutkan. Cukup beri tahu bahwa properti tersimpan, tanpa nilainya.
5. Setelah URL form privat diverifikasi, pilih `uji-coba/tahap-5/seed/SEED_DUMMY.json`; isi dan konfirmasi password Admin 8–64 karakter yang tidak umum, lalu tekan tombol penyiapan sendiri. Jangan menggunakan password yang pernah ditulis di percakapan lama.

Tidak ada password bawaan atau pemulihan Admin. Agen tidak mengisi credential melalui kontrol komputer; aturan kontrol komputer mengharuskan pemilik melakukan entry, confirmation dan submission sendiri. Langkah ini merupakan handoff privat, bukan permintaan persetujuan resource ulang.


Pembaruan 30 Oktober 2026: konfigurasi awal ikut terbawa oleh konteks IDE di percakapan. Kunci pengganti dibuat sebelum penyiapan akun; berkas awal tidak dipakai untuk melanjutkan bootstrap. Pergantian ini khusus tahap sebelum inisialisasi: database masih menampilkan Sheet1 tanpa sheet akun, dan nama properti RNG/state/fence tidak teramati. Jangan menerapkan prosedur penggantian seed/kunci ini pada aplikasi yang sudah memiliki state/sesi/data.

Nilai APN_PRIVATE_CONFIG harus seluruh isi JSON, bukan path berkas. BOOTSTRAP_ALLOWED dibuat sebagai entri properti terpisah. Setelah menyalin, simpan sendiri, tutup TextEdit dan halaman nilai properti, lalu kembali ke Editor sebelum melapor selesai.
