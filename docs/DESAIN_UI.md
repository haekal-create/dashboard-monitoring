# Pedoman UI — Monitoring Alat Berat v2.8

Ketentuan visual wajib PRD v2.8 Bagian 13.1–13.1.2, dipindahkan secara editorial dari PRD awal. Ketentuan produk lain tetap mengikuti PRD.

### 13.1 UI / UX dan Aturan Warna

Desain wajib mencerminkan gaya **corporate premium, modern, elegan, profesional, bersih, dan minimalis**. Komponen minimum: Sidebar, Topbar, Bottom Navigation (mobile, Bagian 6.1), Dashboard, Card, Table, Modal, Toast Notification, Loading Screen, Progress Bar, Sticky Header, Sticky Sidebar, Hover Effect, Material Symbols, dan Google Font **Poppins**.

> **Penegasan v2.7 (keputusan #30, diperjelas #164).** Tipografi wajib **Poppins** untuk seluruh teks, termasuk angka. Font `Plus Jakarta Sans` yang dipakai pada mockup **tidak dipakai**. Palet di bawah merupakan acuan resmi **warna dasar antarmuka**; warna semantik Kondisi/Status mengikuti 13.1.1, sedangkan warna kategori Rincian berasal dari Master Rincian Alat sesuai 10.5.3. Berkas `DESIGN.md` pada paket mockup (yang menetapkan `primary: #00450d`, `background: #f9f9ff`, dan turunan Material tone lainnya) **dibatalkan dan tidak boleh diimpor ke konfigurasi Tailwind maupun CSS**.

Palet dasar antarmuka:

| Peran | Warna |
|---|---|
| Primary | `#1B5E20` |
| Secondary | `#2E7D32` |
| Accent | `#66BB6A` |
| Background | `#F4F8F4` |
| White | `#FFFFFF` |

#### 13.1.1 Token Turunan Wajib (baru v2.7)

Agar mockup dapat dikonversi tanpa ambiguitas, token **antarmuka dan semantik** berikut ditetapkan resmi dan wajib diikuti implementasi Tailwind/CSS. **Warna kategori Rincian Alat tidak dibatasi pada daftar token ini**: gunakan nilai HEX sah dari Master Rincian Alat yang dikelola Admin menurut 10.5.3. Warna kategori tidak menggantikan warna semantik Kondisi atau Status Penginput (#164).

| Token | HEX | Penggunaan |
|---|---|---|
| `primary` | `#1B5E20` | Aksi utama, state navigasi aktif, penekanan KPI, tab bottom-nav aktif |
| `primary-hover` | `#2E7D32` | Hover tombol primary |
| `primary-active` | `#144617` | State ditekan |
| `secondary` | `#2E7D32` | Aksi sekunder, filter interaktif, aksen header tabel |
| `accent` | `#66BB6A` | Indikator positif, badge tren, penanda ringan |
| `background` | `#F4F8F4` | Kanvas halaman |
| `surface` | `#FFFFFF` | Kartu, tabel, modal |
| `text-primary` | `#1E293B` | Nilai data, judul, teks tabel |
| `text-muted` | `#475569` | Label parameter, header kolom, teks bantu, tab bottom-nav non-aktif |
| `border` | `#E2E8F0` | Garis pemisah, batas kontainer |
| `border-strong` | `#CBD5E1` | Batas input, batas kartu terangkat |
| `placeholder` | `#94A3B8` | Teks placeholder |
| `danger` | `#DC2626` | Aksi destruktif sesuai RBAC; Hapus Permanen laporan operasional hanya oleh User Kebun untuk catatan Kebunnya di Data Monitoring, bukan Admin |

**Warna semantik status KONDISI** (4 nilai final, keputusan #28) — wajib seragam di seluruh badge, tabel, chart, dan ringkasan:

| Kondisi | Latar | Teks | Batas |
|---|---|---|---|
| Baik | `#E8F5E9` | `#1B5E20` | `#C8E6C9` |
| Rusak Ringan | `#FEF3C7` | `#92400E` | `#FDE68A` |
| Rusak Sedang | `#FFEDD5` | `#C2410C` | `#FED7AA` |
| Rusak Berat | `#FEE2E2` | `#B91C1C` | `#FECACA` |

**Warna semantik STATUS PENGINPUT:**

| Status | Latar | Teks |
|---|---|---|
| Selesai | `#E8F5E9` | `#1B5E20` |
| Progres | `#FEF3C7` | `#92400E` |

Elevasi: kartu memakai `0 1px 3px rgba(30,41,59,0.04), 0 1px 2px rgba(30,41,59,0.02)`; popover/hover `0 4px 12px rgba(30,41,59,0.08)`; modal `0 12px 28px rgba(30,41,59,0.12)` di atas backdrop `rgba(30,41,59,0.4)`. Radius: kartu & tabel `0.5rem`, tombol & input `0.375rem`, badge/pill `9999px`.

Warna semantik di atas **tidak boleh** digantikan oleh warna kategori/Rincian Alat, dan sebaliknya (lihat paragraf berikut).

Setiap Rincian Alat wajib memiliki **Warna Visual (HEX) yang unik antar-Rincian dan konsisten** pada Master Rincian Alat. **Admin boleh Ubah Warna** melalui pemilih warna/pratinjau/Simpan menurut #128/10.5.3; warna bukan palet yang selamanya tidak dapat diubah. Warna kategori digunakan secara seragam pada elemen Rincian di dashboard, tabel, filter, badge, chart dan ringkasan **yang memang telah disetujui**, bukan izin membuat ranking/analisis atau navigasi baru. Tampilan mengikuti setelah dimuat ulang; hasil ekspor menggunakan konteks/palet tampilan terverifikasi yang sama dan file terdahulu tidak berubah. Sistem tidak boleh memakai satu warna hijau yang sama untuk seluruh item. Palet per Rincian harus tetap terlihat corporate dan memiliki kontras yang cukup; contoh warna disertai nama/angka agar tidak menjadi satu-satunya pembeda. **Warna semantik Kondisi dan Status Penginput pada 13.1.1 tetap**, tidak diganti oleh warna Rincian.

#### 13.1.2 Logo Perusahaan — Keputusan #167

Pemilik menetapkan **logo_agrinas_palma_nusantara.jpeg** sebagai aset logo resmi untuk Sistem Dashboard Monitoring Operasional Kendaraan & Alat Berat PT Agrinas Palma Nusantara. Berkas sumber berada di root workspace v2.8; salinan untuk prototipe tersedia pada **ui/assets/logo_agrinas_palma_nusantara.jpeg**.

- Gunakan aset yang sama pada identitas halaman Login serta navigasi aplikasi sesuai layout desktop/mobile. Halaman Admin/Viewer yang dibuat kemudian mengikuti acuan logo yang sama.
- Pertahankan proporsi, warna, tulisan dan gambar utuh; jangan meregangkan, memotong, mewarnai ulang atau mengganti dengan ikon/logo generik. Ukuran tampilan boleh menyesuaikan ruang secara proporsional, misalnya memakai object-fit: contain.
- JPEG ini memiliki latar putih. Gunakan bidang putih agar logo tetap terbaca, termasuk ketika diletakkan pada latar hijau. Tidak menganggap berkas ini transparan atau menghapus latarnya secara otomatis.
- Berikan teks alternatif **Logo PT Agrinas Palma Nusantara**. Salinan aset untuk UI harus sama dengan sumber; berkas sumber tetap dipertahankan. Pengemasan aset untuk HtmlService ditentukan pada tahap implementasi terkait, dengan resource eksternal tetap mengikuti aturan persetujuan proyek.
- Warna di dalam logo tidak mengganti token antarmuka, warna semantik Kondisi/Status, atau warna Rincian master yang telah ditetapkan pada 13.1–13.1.1.

