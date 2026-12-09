# Uji Coba Terisolasi

Folder ini disiapkan untuk data dummy, skenario percobaan dan bukti pengujian berdasarkan [PRD v2.8 Final](../PRD_Dashboard_Monitoring_AlatBerat_v2_8.md), terutama Bagian 13.3.4.

**Persiapan Tahap 10, 10 November 2026:** [paket calon pengguna](tahap-10/README.md) tersedia untuk BH1/User Kebun, Riko/Admin dan Raja/Viewer; jadwal menyusul. Belum ada sesi/hasil UAT, kesiapan operasional atau izin deployment. Panduan, tugas dan register mengungkap penghalang teknis aktual.

**Hasil Tahap 9, 10 November 2026:** [paket pengujian](tahap-9/README.md) mencatat 134 tes regresi dan 27 kelompok browser lokal; volume 100/1.000 lulus, rangkaian 10.000 timeout dan 100.000 belum dijalankan. Google serta uji pengguna simultan belum dibuktikan. Tahap 9 belum ditutup; catatan tahap lama di bawah tetap merupakan riwayat.

Ikuti [Pedoman Pengembangan](../PANDUAN_PENGEMBANGAN.md) untuk urutan tahap, pemisahan lingkungan dan kriteria bukti. Tahap 2 telah menyediakan [Desain Teknis](../docs/DESAIN_TEKNIS.md) dan [Checklist Pengujian](../docs/CHECKLIST_PENGUJIAN.md), termasuk fixture/oracle, 120 skenario dan format pencatatan bukti.

- Pisahkan percobaan dari database dan laporan operasional nyata.
- Jangan menyimpan password, token, konfigurasi akses atau data rahasia dalam data uji/bukti.
- Bedakan hasil tampilan prototipe dari hasil fungsi backend yang benar-benar diuji.
- Catat prasyarat, langkah, hasil yang diharapkan, hasil aktual, status dan bukti sebelum menyatakan pengujian lulus.

Tahap 3 telah menghasilkan [skrip dan hasil pemeriksaan prototipe](tahap-3/HASIL_UI.md), beserta bukti gambar/JSON. Fixture sintetis berada di [ui/js/fixtures.js](../ui/js/fixtures.js), bukan pada spreadsheet.

Spreadsheet percobaan dan project Apps Script baru tersedia. Sumber backend Tahap 5 dan build bootstrap Google sudah tersedia/terverifikasi; akun aplikasi dan pengujian runtime T5 belum dibuat/dilaksanakan. Seluruh 120 skenario pada Checklist tetap Belum diuji untuk implementasi server/aplikasi; hasil Tahap 3 dibatasi pada UI dan adapter dummy.

**Tahap 4 selesai pada lingkup pembuktian awal.** [Rencana](tahap-4/RENCANA_PELAKSANAAN.md), [resource](tahap-4/ENVIRONMENT.md), [hasil/batas aktual](tahap-4/HASIL_TEKNIS.md), [bukti keluaran](tahap-4/bukti/2026-10-28/README.md), [review kriptografi](tahap-4/REVIEW_KRIPTO.md) dan [DT-2](../docs/ADENDUM_TEKNIS_TAHAP_4.md) mencatat pelaksanaannya. Setup/angka/transaksi/cache/HtmlService/keluaran serta kandidat KDF/state publik berhasil pada fixture. Akun dan autentikasi aplikasi belum dibuat. Tahap 5 telah diminta: [fondasi lokal dan template](tahap-5/README.md) tersedia, dengan [23 kelompok uji lokal lulus](tahap-5/HASIL_TEKNIS.md); sasaran T5 dan clasp lokal telah disetujui, source Google terverifikasi, sedangkan konfigurasi privat/deployment/bootstrap/uji runtime masih berlangsung; seluruh 120 skenario penerimaan tetap mempunyai status implementasi/pengujian tersendiri.

Untuk menyusun kembali bundle LAB lengkap tanpa pemasangan alat:

```sh
node uji-coba/tahap-4/build-noble.cjs
node uji-coba/tahap-4/build-bundle.cjs --reference --artifacts --noble
```

Jalankan hanya pada workspace v2.8. Sumber dan bundlenya jangan dipasang bersamaan dalam project Google yang sama. File pembanding/harness bukan backend aplikasi produksi.
