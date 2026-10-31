# Prototipe UI inti — Tahap 3

Prototipe **Login → Input Harian → Monitoring → Rekap Kebun**, berdasarkan [PRD v2.8](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md). Aturan kerja mengikuti [AGENTS.md](../AGENTS.md) dan [Pedoman Pengembangan](../PANDUAN_PENGEMBANGAN.md).

**Seluruh data dummy. Login, simpan, Edit dan Hapus hanya disimulasikan di memori tab. Belum ada backend, akun, database, sesi server atau deployment.**

## Membuka dan mencoba

1. Buka [index.html](index.html) langsung di Chrome melalui Open File / Finder. Tidak perlu build, Node, instalasi dependensi atau spreadsheet.
2. Pilih **Regional Demo Barat → Kebun Demo Palma 01 → Masuk simulasi**. Password sengaja dinonaktifkan agar tidak mengumpulkan kredensial nyata. Remember Login hanya pratinjau kontrol.
3. Pada Input Harian, coba tanggal **26 Oktober 2026**, Rincian **GENSET**, Type **GNS-DEMO-01**, Meter **5,00**, Satuan **JAM**, Faktor **2,00**, Kondisi **Baik**, Status Operasional **OPERASI**, Status Penginput **Progres/Selesai**. Liter otomatis **10,00**. Field opsional boleh kosong.
4. Selesai memerlukan konfirmasi; Progres langsung menjalankan simulasi simpan. Berhasil tetap di Input dengan tanggal dipertahankan dan isian alat dikosongkan.
5. Buka Monitoring untuk Edit lengkap atau Hapus Permanen dengan konfirmasi. Rekap Kebun membaca baris dummy yang sama, termasuk Progres/Selesai.
6. Buka **Panel uji prototipe** di bawah banner untuk memilih keadaan memuat lambat, kosong, gagal, penolakan simpan, respons terputus, benturan Edit/Hapus, atau sesi berakhir. Panel ini khusus pengembangan, bukan navigasi/fitur produk.

Tanggal acuan dummy sengaja dibekukan **27 Oktober 2026** agar contoh bisa diulang. Data awal mempunyai 24 Rincian (23 awal + MESIN PENCACAH sebagai contoh master dinamis), tiga Kebun sintetis, serta 16 laporan total. Kebun Palma 01 memiliki 15 laporan, 14 di Oktober dan satu di September; Palma 02 memiliki satu laporan. GNS-DEMO-02 berlaku sebelum 27 Oktober dan tidak tersedia untuk laporan tanggal 27; masih dapat dipilih untuk tanggal 26. Nama Kebun lama pada salah satu baris memperlihatkan histori yang dipertahankan.

Poppins dan Material Symbols dimuat dari Google Fonts sesuai PRD. Membuka UI membutuhkan koneksi untuk font/ikon tersebut; file data dan logika tidak melakukan panggilan Google. Logo resmi menggunakan [assets/logo_agrinas_palma_nusantara.jpeg](assets/logo_agrinas_palma_nusantara.jpeg), salinan identik dari [berkas sumber pemilik](../logo_agrinas_palma_nusantara.jpeg), sesuai PRD 13.1.2/#167. Logo tampil utuh pada Login, sidebar desktop/tablet dan topbar mobile, dengan rasio/warna asli serta bidang putih. Pengemasan aset untuk HtmlService dilakukan pada tahap implementasi terkait.

## Struktur dan tanggung jawab

| Berkas | Tanggung jawab |
|---|---|
| [index.html](index.html) | Shell HTML, metadata viewport dan pemuatan font/modul. |
| [styles.css](styles.css) | Token PRD 13.1.1, layout responsif, sticky navigation/header, form, tabel, modal dan status. |
| [assets/logo_agrinas_palma_nusantara.jpeg](assets/logo_agrinas_palma_nusantara.jpeg) | Logo resmi yang diberikan pemilik; salinan untuk UI, tidak diubah atau digambar ulang. |
| [js/components.js](js/components.js) | Field, tombol, ikon, pill, kategori, kartu, pagination, keadaan layar, modal dan toast bersama; escaping teks. |
| [js/domain.js](js/domain.js) | Validasi presentasi: koma, tahun, teks Unicode, rentang aset, kondisi dan hasil perkalian. Desimal memakai bilangan bulat berskala dan pembulatan dua digit. |
| [js/fixtures.js](js/fixtures.js) | Referensi dan laporan sintetis; seluruh identitas ditandai dummy/demo. |
| [js/dummy-adapter.js](js/dummy-adapter.js) | Operasi data async dalam memori, scope Kebun dummy, versi/receipt ilustratif, query/sort/filter dan injeksi gangguan. Tidak ada akses sheet. |
| [js/app.js](js/app.js) | Navigasi, state halaman/form, pemanggilan adapter, penanganan respons lama, konfirmasi dan rendering. |

Tampilan tidak membaca DummyFixtures langsung. Controller menerima referensi/hasil melalui adapter. Model presentasi memakai nama field ringkas; adapter produksi nantinya memetakan kontrak [Desain Teknis §4](../docs/DESAIN_TEKNIS.md) ke model tampilan, tanpa menambah kolom bisnis. Fixture/adapter dummy tidak boleh masuk bundle produksi.

## Cakupan PRD yang diperlihatkan

| Bagian | Perilaku prototipe |
|---|---|
| 6 / 6.1 / Lampiran A35 | Tiga menu User pada desktop; mobile <768px bottom navigation tiga tab + aksi Logout, dengan safe area. |
| 7.4–7.5.1 / A11–A14, A20, A77 | Form tiga bagian bersama Input/Edit; Type dropdown, Jenis otomatis, meter/faktor/satuan wajib, nol sah, desimal koma, tahun/operator/uraian opsional. |
| 7.4.2–7.4.6 / A21–A24 | Gagal mempertahankan form aktif; konfirmasi setiap target Selesai; Progres tanpa konfirmasi; sukses reset isian alat saja; konflik tidak menimpa. |
| 7.9 / A15–A19, A36, A81 | Monitoring tepat lima kolom dan tiga filter; Edit modal lengkap, Hapus konfirmasi; tanpa Input Baru/Search/Export/Print. |
| 7.10 / A17, A70 | Rekap tepat dua kartu submit, tiga filter, 12 kolom baca-saja; nama historis; sort seluruh hasil sebelum pagination. |
| 13.1–13.2 / A4–A5, A64, A98 | Poppins, Material Symbols, token resmi; warna Rincian terpisah dari warna Kondisi/Status; komponen bersama, data terpisah. |

Hasil pemuatan hanya diterapkan jika masih milik halaman/permintaan terkini. Filter diingat terpisah selama navigasi simulasi. Halaman memakai delapan baris per halaman sebagai ukuran prototipe, bukan ketentuan kapasitas produksi. Tabel lebar digeser di dalam kontainernya, tanpa membuat keseluruhan layar melebar.

## Batas simulasi yang disengaja

- Refresh menutup konteks simulasi, membuang isian/preferensi dan mengembalikan fixture awal. Pada aplikasi nyata, laporan tersimpan tidak hilang dan filter pada sesi sah dipulihkan sesuai PRD 6.4. Tahap ini belum memiliki sesi sah untuk menguji ketentuan refresh tersebut.
- Tidak ada validasi password, rate limit, sesi 30 menit/Remember Login nyata, RBAC server, pencabutan lintas tab, LockService, commit Sheets, audit persisten atau verifikasi server. Panel sesi berakhir hanya memperlihatkan respons UI.
- Receipt/versi dan pemeriksaan hasil dalam adapter hanya ilustrasi lokal. Belum menjadi bukti idempotensi/atomicity/server concurrency. Tab berbeda mempunyai memori dummy sendiri.
- Batas ketelitian angka lokal mencegah representasi integer berskala yang tidak aman; ini batas teknis prototipe, bukan penambahan maksimum bisnis. Representasi penyimpanan aktual harus dibuktikan pada tahap backend.
- Akses Global hanya memperlihatkan jalur Admin/Viewer. Dashboard keduanya dan komponen khusus navigasi Admin tidak dibuat pada Tahap 3.
- Tidak ada data operasional, resource Google baru, pemasangan alat, koneksi database atau deployment. Situs font eksternal hanya menyediakan tipografi/ikon.

## Pemeriksaan

Lihat [hasil Tahap 3](../uji-coba/tahap-3/HASIL_UI.md), [tes domain/adapter](../uji-coba/tahap-3/domain-adapter.test.cjs), [tes browser](../uji-coba/tahap-3/browser.test.cjs), dan [bukti gambar/JSON](../uji-coba/tahap-3/bukti/).

Pengujian UI dummy tidak mengubah 120 skenario penerimaan aplikasi menjadi lulus. Tahap 4 dan tindakan eksternal tetap menunggu instruksi/persetujuan pemilik.
