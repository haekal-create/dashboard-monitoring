# Hasil pemeriksaan Tahap 3 — prototipe inti

Tanggal: **27 Oktober 2026**. Lingkup: UI HTML/CSS/JavaScript dan adapter dummy dalam memori. Acuan: PRD v2.8, terutama 6–6.4, 7.4–7.5.1, 7.9–7.10, 13.1–13.2 dan Lampiran A.

**Status: selesai prototipe dan pemeriksaan lokal. Bukan implementasi autentikasi/penyimpanan nyata, bukan kelulusan 120 skenario penerimaan aplikasi. Tahap 4 belum dimulai.**

## Hasil aktual

- **12 kelompok pemeriksaan domain/adapter dummy lulus**, dijalankan dengan Node yang sudah tersedia.
- **20 kelompok pemeriksaan browser lulus**, dijalankan dengan Playwright yang sudah tersedia dan Chrome headless **156.0.8078.48**. Eksekusi akhir browser tercatat pada [hasil-browser.json](bukti/hasil-browser.json), selesai **14:57 WIB**.
- Lebar layar diperiksa: **1440, 1024, 768, 390 dan 320 piksel**. Tidak ditemukan overflow horizontal pada keseluruhan halaman yang diperiksa. Tabel lebar tetap dapat digeser di kontainernya. Sidebar/bottom navigation berganti pada batas 768 piksel.
- Tersedia **18 tangkapan layar**. Tampilan Login, Input, Monitoring, Rekap, konfirmasi dan pesan konflik diperiksa secara visual. Bukti memakai ukuran viewport agar posisi sticky/fixed serta dialog tidak mengalami artefak penggabungan screenshot panjang.
- Tidak ada JavaScript page error pada rangkaian browser akhir. Poppins termuat saat pengujian. Ini bukan pengujian seluruh browser/perangkat atau audit aksesibilitas menyeluruh.
- Syntax JavaScript diperiksa. PRD, Desain Teknis dan Checklist tidak diubah; hash dibandingkan dengan baseline sebelumnya.

## Data dan langkah yang digunakan

Seluruh fixture [ui/js/fixtures.js](../../ui/js/fixtures.js) sintetis. Acuan tanggal dummy 27 Oktober 2026. Pengujian membuat/mengedit/menghapus hanya salinan fixture di memori. Tidak ada password/token/akun nyata, file Google, spreadsheet, resource baru atau deployment.

Data awal Palma 01: 15 laporan, 14 pada periode Oktober dan satu pada September; kartu sebelum mutasi 10 Submit Hari Ini dan 15 Submit Bulan Ini. Palma 02 mempunyai satu laporan terpisah. Terdapat aset GENSET dengan tanggal Hapus 27 Oktober; pilihan historis tanggal 26 masih sah. Rincian tambahan MESIN PENCACAH memperlihatkan bahwa 23 Rincian bukan batas maksimum. Salah satu laporan memakai nama Kebun historis.

Browser menjalankan login simulasi, kesalahan angka, gagal simpan, Selesai dengan konfirmasi, Progres dengan respons putus, Edit, konflik, Hapus, filter/pagination, keadaan pemuatan, perubahan viewport, Logout, sesi habis dan pemisahan Kebun. Jumlah pada screenshot dapat berbeda dari fixture awal karena perubahan dummy yang disengaja sepanjang skenario.

## Pemeriksaan domain / adapter

Semua hasil tabel berikut **lulus pada model lokal**, tidak membuktikan validasi/keamanan/commit server.

| ID | Acuan PRD | Harapan dan hasil aktual |
|---|---|---|
| T3-D01 | 7.4–7.4.1 | 5,00 × 2,00 = 10,00; nol sah; kosong, negatif, titik, koma ganda, >2 desimal dan nonangka ditolak; tanpa satuan hasil belum final. |
| T3-D02 | 7.4.8 | 1,01 × 0,50 dibulatkan 0,51; hasil di luar ketelitian lokal ditolak. |
| T3-D03 | 7.4 / 7.4.8 | Tahun melebihi tahun operasional dan tanggal masa depan ditolak; operator/kegiatan opsional independen. |
| T3-D04 | 7.4 | Kondisi rusak memerlukan Keterangan Rusak; meter nol tetap sah. |
| T3-D05 | 7.4.8 / 10.2 | 100 codepoint diterima, 101 ditolak; Type historis sebelum H sah, saat H dan milik Kebun lain ditolak. |
| T3-D06 | 7.4.4 | Retry aksi sama tidak menambah baris; request sama dengan isi lain ditolak; entri baru berisi identik tetap diterima. |
| T3-D07 | 7.4.2 / 7.4.4 | Respons hilang setelah mutasi dummy dapat diperiksa melalui receipt; retry tetap satu baris. |
| T3-D08 | 7.4.5 / 7.9 | Edit tetap ID/timestamp input; versi Edit/Hapus lama ditolak. |
| T3-D09 | 7.9 | Hapus menghilangkan laporan; retry Hapus/Tambah lama tidak memulihkannya. |
| T3-D10 | 5.3 / 10.5 | Scope Kebun dummy dipisahkan; referensi 24 Rincian dapat dibaca. |
| T3-D11 | 7.10 | Filter tanggal operasional tidak mengubah kartu waktu submit; nama historis dipertahankan; urutan tanggal menaik. |
| T3-D12 | 6.3 / 7.4.2 | Gagal memuat berbeda dari hasil kosong; sesi dummy habis menolak akses adapter. |

## Pemeriksaan browser

| ID | Acuan PRD | Harapan dan hasil aktual |
|---|---|---|
| T3-U01–U02 | 5 / 6 / 12 | Dua jalur login terlihat, Regional menyaring Kebun; password tidak dikumpulkan; gagal simulasi mempertahankan pilihan. Global berhenti pada pratinjau, tidak membuka halaman Admin palsu. |
| T3-U03 | 6 / 7.4.7 / 13.1 | Awal Input hari ini dummy, dropdown kosong, Liter belum final, tiga menu, font Poppins termuat. |
| T3-U04 | 7.4 / 10.2 / 10.5 | Dropdown dinamis, tanggal mengubah pilihan Type, pilihan tidak sah dikosongkan; master kosong memberi petunjuk menghubungi Admin. |
| T3-U05 | 7.4.1–7.4.2 | Angka salah ditandai/fokus, helper tetap; normalisasi 5 menjadi 5,00; rusak wajib keterangan; hasil nol sah. |
| T3-U06 | 7.4.2 | Penolakan simpan tidak mereset form. |
| T3-U07 | 7.4.3 / 7.4.6 | Selesai mengonfirmasi ringkasan; Batal mempertahankan isian; berhasil tetap Input, tanggal dipertahankan, isian alat dikosongkan. |
| T3-U08 | 7.4.4 | Progres tanpa dialog; respons putus ditampilkan dan keberhasilan dummy diverifikasi sebelum reset. |
| T3-U09 | 7.9 | Monitoring lima kolom, tiga filter, pagination delapan baris; tidak ada Search atau Input Baru. |
| T3-U10 | 7.9 | Form Edit lengkap di Monitoring, ID/posisi dan jumlah laporan tetap. Teks khusus tidak menjadi markup aktif. |
| T3-U11 | 7.4.5 / 7.9 | Pesan konflik Edit mempertahankan meter lokal; konfirmasi Hapus usang dinonaktifkan, laporan tetap. |
| T3-U12 | 7.9 | Batal Hapus mempertahankan baris; konfirmasi sah mengurangi tepat satu baris. |
| T3-U13 | 6.4 / 7.10 | Filter diingat per halaman; Rekap dua kartu dan 12 kolom; tanggal operasional tidak mengubah kartu; tanggal/bulan diselaraskan. |
| T3-U14 | 7.4.2 / 7.9 | Memuat, kosong, gagal, Muat Ulang dan berhasil berbeda; gagal tidak ditampilkan sebagai nol. |
| T3-U15 | 13.3.2 | Respons lambat lama tidak menimpa hasil filter terbaru. |
| T3-U16 | 6.1 / 13.1 | Lima lebar viewport tidak melebar; mobile tanpa sidebar, dengan bottom navigation; kolom akhir Rekap dapat digeser dan terlihat. |
| T3-U17 | 7.4.2 | Form ditinggalkan dibuang; dialog mobile dapat ditinjau; fokus Tab tetap dalam dialog dan Escape kembali ke form. |
| T3-U18 | 6.2–6.3 | Batal Logout menjaga form; Logout/sesi habis membuang konteks dummy dan menampilkan login. |
| T3-U19 | 5.3 / batas prototipe | Kebun lain hanya satu baris miliknya; refresh kembali ke login/fixture awal sesuai batas dummy yang dinyatakan. |
| T3-U20 | 13.2 | Tidak ada JavaScript page error selama rangkaian browser. |

## Bukti visual utama

- [Login desktop](bukti/01-login-desktop.png) dan [Login mobile](bukti/16-login-mobile.png).
- [Input desktop](bukti/02-input-desktop.png), [Input mobile](bukti/14-input-mobile.png), [gagal simpan](bukti/03-input-gagal.png).
- [Konfirmasi Selesai](bukti/04-konfirmasi-selesai.png) dan [konfirmasi mobile](bukti/15-konfirmasi-mobile.png).
- [Monitoring desktop](bukti/05-monitoring-desktop.png), [mobile](bukti/12-monitoring-mobile.png), [baris mobile](bukti/17-monitoring-mobile-data.png).
- [Edit konflik](bukti/06-edit-konflik.png) dan [konfirmasi Hapus](bukti/07-hapus-konfirmasi.png).
- [Rekap desktop](bukti/08-rekap-desktop.png), [Rekap mobile](bukti/13-rekap-mobile.png), [kolom akhir mobile](bukti/18-rekap-mobile-kolom-akhir.png).
- [Memuat](bukti/09-memuat.png), [kosong](bukti/10-kosong.png), [gagal memuat](bukti/11-gagal-muat.png).

## Menjalankan ulang

Dari root workspace v2.8, menggunakan alat yang sudah tersedia:

~~~sh
node uji-coba/tahap-3/domain-adapter.test.cjs
~~~

Tes browser membutuhkan Playwright dan Chrome yang sudah terpasang. Pada lingkungan pemeriksaan ini:

~~~sh
PLAYWRIGHT_MODULE=/Users/haekal/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright node uji-coba/tahap-3/browser.test.cjs
~~~

Script browser membuka index.html lokal, menggunakan profil browser pengujian terpisah, lalu memperbarui PNG/JSON di folder bukti ini. Tidak menginstal dependensi. Jika alat tidak tersedia di lingkungan lain, jangan memasangnya otomatis; ikuti aturan persetujuan proyek. Peluncuran Chrome/localhost di lingkungan sandbox dapat memerlukan izin sistem.

## Temuan yang diperbaiki selama pengerjaan

- Penutup fungsi pagination diperbaiki setelah pemeriksaan syntax awal; pemeriksaan akhir lolos.
- Pesan gagal/konflik simpan pada form Edit panjang kini dibawa ke area terlihat, sambil mempertahankan isian.
- Fokus setelah berpindah halaman/pagination/filter diperbaiki agar navigasi keyboard tidak jatuh ke elemen yang sudah dihapus.
- Rekap mengosongkan Tanggal saat memilih Semua Bulan, sehingga kombinasi periode tidak bertentangan.
- Screenshot full-page awal menimbulkan artefak posisi sticky/native dialog; bukti akhir diganti viewport dan gambar tambahan tabel yang digeser.

## Batas hasil dan integritas dokumen

Pemeriksaan ini belum membuktikan autentikasi nyata, sesi lintas refresh/tab, otorisasi server, atomic commit, receipt persisten, audit, Google Sheets, ekspor, deployment, kapasitas atau seluruh perangkat. Simulasi global tidak mempunyai dashboard Admin/Viewer. Penjelasan rinci batas dan integrasi adapter terdapat pada [README UI](../../ui/README.md).

120 skenario CP-1 tetap berstatus **Belum diuji** untuk penerimaan implementasi aplikasi. Bukti UI di atas dapat menjadi referensi parsial tahap implementasi, tidak boleh digunakan untuk menandai uji server lulus.

SHA-256 pada penutupan awal Tahap 3, sebelum penetapan logo #167:

| Dokumen | SHA-256 |
|---|---|
| PRD v2.8 | 7160c92b81056497aac6b790bf883e62fe32be358246a658c35174d3b15e6535 |
| DESAIN_TEKNIS.md | c3e12abe3a94ff34c4c5eb2f03f813b5eb959d53afe20f0996094c6a12572ce5 |
| CHECKLIST_PENGUJIAN.md | fc8d4c44bd1bf6065896fe83ca513b43fb1b46ec1e45617cfa7e0265455a83c2 |

Tahap ini berhenti pada prototipe. Persetujuan UI tidak menjadi izin otomatis untuk membuat database, akun, memasang alat atau deployment.

## Pembaruan logo atas permintaan pemilik — 27 Oktober 2026

Logo perusahaan ditetapkan pada PRD 13.1.2/#167. Sumber logo_agrinas_palma_nusantara.jpeg di root dipertahankan, salinan di ui/assets identik (SHA-256 keduanya ce48effe6db9b469f83c46aace6f0f44da870527e75a65f4415181b45c026ebd). Logo diterapkan pada Login, sidebar dan topbar mobile.

Pemeriksaan khusus logo di Chrome lulus pada lebar **1440, 768, 390 dan 320 piksel**: gambar termuat dengan dimensi sumber 1292×1292, logo navigasi sesuai breakpoint, halaman tidak melebar dan tidak ada JavaScript page error. Bukti: [hasil-logo.json](bukti/logo/hasil-logo.json), [Login desktop](bukti/logo/login-1440.png), [Login mobile](bukti/logo/login-390.png), [navigasi desktop](bukti/logo/input-1440.png), [navigasi mobile](bukti/logo/input-390.png). Empat gambar tambahan ini mencatat tampilan logo; 18 gambar sebelumnya tetap bukti awal Tahap 3. Pengujian alur/data tidak diulang karena perubahan dibatasi identitas visual.

PRD diperbarui secara eksplisit sesuai permintaan logo pemilik; SHA-256 setelah #167 adalah **0a28fd5eec26ef6eb9d90ad02670e83450217635e42b242f8f52a294c69d489b**. Desain Teknis dan Checklist tetap memiliki hash pada tabel sebelumnya. Status backend/pengujian penerimaan aplikasi tetap sebagaimana batas hasil di atas.
