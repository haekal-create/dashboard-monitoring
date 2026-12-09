# Perbaikan review kandidat — 11 November 2026

Paket pertama sebelum UI Master/UAT. P1 dependensi route: seluruh modul server dan client aplikasi harus masuk perubahan Git. P1 HTML: perintah kanonik `node tools/build.cjs` membangun Code.gs, UserApp.html dan appsscript.json pada build/app, beserta build/BUILD_CHECK.json. Jangan deploy src/server atau bundle lama tanpa HTML. Paket ini tidak memasang/deploy source Google atau membuat resource.

Builder memverifikasi hash vendor noble-hashes 2.4.0 lalu mengompilasinya dari source. Tidak bergantung pada bundle historis T5 atau hasil pengujian untracked. Prasyarat lokal: Node serta TypeScript yang sudah tersedia pada instalasi VS Code; instalasi lain dapat menyediakan path modul TypeScript lewat APN_TYPESCRIPT_PATH. Tidak menginstal paket otomatis. tools/build-stage8.cjs tetap tersedia untuk keluaran terpisah; perintah kanonik tidak menimpa bukti Tahap 5–9. Build aplikasi tidak menyertakan bootstrap/instrumen.

P2 apiMasterMutate: INTERNAL_ERROR setelah route dimulai menghasilkan UNKNOWN/VERIFY_ONLY. Penolakan validasi yang pasti tetap NOT_COMMITTED. Regresi memeriksa exception sebelum callback dan sesudah callback commit, hasil receipt, replay request sama, satu perubahan dan satu audit. Receipt tidak ditemukan tetap UNRESOLVED, bukan bukti gagal; tes retry adalah tindakan eksplisit fixture, bukan pengiriman ulang otomatis client.

Verifikasi salinan bersih: `node uji-coba/review-kandidat/clean-build.cjs`. Skrip menyalin hanya path yang terlihat oleh Git dengan isi working tree saat ini, tanpa .git, node_modules atau build historis. Ini menguji kandidat perubahan, bukan HEAD lama. Build dua kali harus identik; VM memeriksa factory dependensi dan doGet/UserApp, manifest privat serta pemisahan bootstrap. Tiga tes Master dijalankan pada salinan tersebut. Sumber yang belum terlihat Git membuat pemeriksaan gagal.

Bukti aktual dicatat pada CLEAN_BUILD_CHECK.json dan HASIL_MASTER.txt setelah pemeriksaan dijalankan. Uji runtime Google dan UI Master tidak termasuk penutupan tiga komentar review ini; tidak mengubah status kapasitas/UAT. Tidak ada klaim seluruh CP-1 lulus.


## Hasil aktual

CLEAN_BUILD_CHECK.json membuktikan build dari 63 berkas yang terlihat Git, tanpa build historis atau node_modules proyek: factory server tersedia, doGet menemukan UserApp.html, manifest privat dan dua build identik. Pemeriksaan awal sempat gagal karena whitelist penyalinan tes belum menyertakan seed dummy yang sudah tracked; whitelist ditambahkan tanpa menambah dependency produksi. Tiga regresi Master pada salinan bersih lulus. HASIL_REGRESI.txt mencatat 82 tes gabungan fondasi, Tahap 6–9 dan regresi review lulus, 0 gagal; ini bukan seluruh CP-1 atau seluruh suite historis.

Berbagai file produksi baru didaftarkan dengan Git intent-to-add agar tampil pada git diff; tidak membuat commit, menimpa perubahan existing atau memasukkan semua artefak untracked secara massal. Hasil pemeriksaan ini tidak berarti HEAD lama sudah berisi kandidat: commit/review masih diperlukan sebelum checkout commit baru memiliki perubahan. Paket ini menyelesaikan implementasi tiga komentar review dalam batas lokal; UI Master, kapasitas, Google/UAT dan operasional tetap mengikuti paket berikutnya.
