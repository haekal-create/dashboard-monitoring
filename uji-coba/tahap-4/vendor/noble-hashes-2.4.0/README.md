# noble-hashes 2.4.0 — kandidat KDF Tahap 4

Sumber/lisensi dari tag resmi 2.4.0, rilis terbaru yang diperiksa 28 Oktober 2026. Enam modul dipatok melalui MANIFEST.json. Tidak menjalankan npm install atau lifecycle script.

build-noble.cjs memeriksa hash sumber, lalu compiler TypeScript yang sudah disertakan VS Code membentuk closure modul statis. Tidak memakai eval atau require sistem/jaringan saat runtime. Ekspor adapter hanya SHA-256, HMAC dan PBKDF2; randomBytes tidak diekspos. Input byte memakai UTF-8 Utilities, sehingga tidak bergantung TextEncoder Apps Script.

NobleBenchmark.gs memakai vector publik dan tidak membuat/memverifikasi kredensial asli. Enam vector PBKDF2 serta HMAC lulus di Google 28 Oktober 22:56:08–13 WIB, 600.000 iterasi 3.770 ms. Rincian pilihan, keterbatasan dan kewajiban implementasi terdapat pada REVIEW_KRIPTO.md.

Sumber upstream tetap utuh; LICENSE MIT disertakan pada sumber dan hasil bundle. Halaman upstream tentang audit bukan sertifikasi bundle/adapter atau aplikasi ini.
