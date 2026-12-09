# Matriks Tahap 8 — 10 November 2026

Semua PASS berikut hanya untuk variasi lokal yang dijalankan. Google: **BELUM DIUJI**. Rujukan CP-1 bukan penutupan seluruh skenario.

| Variasi | Expected | Actual lokal | Batas |
|---|---|---|---|
| Seluruh hasil filter | Tidak berhenti pada halaman terlihat | PASS: 56 hasil Data diekspor ketika pageSize 10; XLSX 56 baris/10 kolom | Bukan uji 1.000/100.000 baris |
| Kolom per view | Executive/matriks/ringkasan sesuai sumber; Data10, Rekap23, BBM6 | PASS source/OOXML/openpyxl dan tujuh PDF | Tidak menganggap Detail29 sebagai kolom Data |
| Angka/tanggal/teks | Tipe, koma dua desimal, nol, tanggal, leading zero dan teks '=' utuh | PASS openpyxl/XML tanpa formula; tanggal numerik; `00123` literal; penanda akhir uraian ada | Excel native/Sheets baru belum dibuka |
| Snapshot lama | Sumber berubah tidak mengganti angka/nama/waktu hasil yang dipilih | PASS BBM16/nama R2 tetap setelah source berubah, snapshot hilang menolak | Render melewati tengah malam ditolak; Cache Google belum diuji |
| Retry/audit | Satu artifact/hasil per upaya, satu audit, commit ambigu diverifikasi | PASS response loss audit dan browser retry requestId sama | Fault injection lokal |
| Chunk | Semua bagian, ukuran/checksum dan sesi sebelum unduh | PASS akses silang, invalid index, tampering/missing/expired; bytes sebelum receipt/audit commit ditolak; browser tidak mengunduh bagian rusak | Jaringan/CacheService nyata belum diuji |
| Kegagalan pasti | Tidak ada sukses palsu atau isi parsial | PASS render gagal/ukuran ditolak dengan satu audit gagal/ditolak; invalid XML ditolak tanpa mengubah sumber | Batas provider lokal |
| Print/PDF panjang | Urutan/23 kolom/identitas ulang dan isi akhir terbaca | PASS tujuh PDF/56 halaman Chromium; A3 landscape, semua halaman dirender, teks tidak keluar bidang dan marker akhir ada | Google converter, printer fisik dan semua pola whitespace/font belum dibuktikan |
| Log | Admin-only, filter kejadian, actor/target tepat, pagination/Detail aman, tanpa ekspor | PASS layanan/browser; gagal login Belum terverifikasi, Viewer/User ditolak, Log tidak membuat audit pembacaan; waktu log cacat gagal, bukan nol | Semua kombinasi target/volume log belum diuji tersendiri |
| Ringkasan audit laporan | Hapus tetap dapat ditelusuri tanpa pemulihan | PASS before/after minimal dan versi; laporan aktif tetap hilang | Log historis tidak ditulis ulang |
| Viewer pertama/reset | Satu akses, konfirmasi/Batal, sesi sasaran saja | PASS browser buat pertama→Reset, Reset Viewer mencabut Viewer tanpa mematikan User/Admin | Dua tab pembuatan serentak masih bukti fondasi layanan, bukan Google baru |
| Admin password unknown | Jangan klaim lama/baru pasti berlaku, tanpa retry tulis/bypass | PASS browser respons hilang setelah commit, local auth dibuang, login normal baru sah, User tetap | Kredensial sintetis; bukan uji Google |

Bukti: HASIL_REGRESI.txt, HASIL_BROWSER.txt, exports.test.cjs, browser.cjs, artifacts/MANIFEST.json dan qa/HASIL.json. Tahap 8 belum menjadi kelulusan seluruh CP-1/produksi.
