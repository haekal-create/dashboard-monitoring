# Rujukan benchmark CryptoJS 4.2.0

Empat modul dari tag resmi https://github.com/brix/crypto-js/tree/4.2.0, diambil 28 Oktober 2026. LICENSE MIT dipertahankan; MANIFEST.json mencatat URL dan SHA-256 setiap berkas.

Ini hanya pembanding performa PBKDF2-HMAC-SHA256 600.000 iterasi di LAB. Proyek upstream menyatakan pengembangan/maintenance dihentikan. **Belum dipilih sebagai dependency keamanan produksi.** Tidak memakai default iterasi, SHA-1 atau generator random fallback. Kode tidak menerima kredensial nyata.

Pemeriksaan lokal memakai sandbox tanpa filesystem/network/require dan membandingkan SHA-256 serta PBKDF2 dengan node:crypto. Lulus test vector bukan audit keamanan produksi atau bukti CSPRNG tersedia di Apps Script.
