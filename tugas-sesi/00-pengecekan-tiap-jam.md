# Pengecekan tiap jam (06.00-23.00 WIB), dijalankan di sesi utama

Perintah Kanu 25 Des 2026: semua tugas rutin dijalankan di SATU sesi ini lewat pengingat send_later. Dilarang membuat scheduled task baru atau sesi baru.

Tiap pengingat jam berisi tiga hal, urut:
1. Render kartu kolom process (reel: 01-render-process.md; carousel: 08-pembuatan-carousel-tamatin.md). Selesai render, kartu otomatis pindah ke kolom FINAL. Kanu sendiri yang memindahkan kartu dari Final ke Scheduling.
2. Jadwalkan reel di kolom Scheduling ke Repliz (02-jadwal-reel-repliz.md), HANYA kartu yang sudah dikonfirmasi Kanu lewat tombol "Konfirmasi jadwal" (jadwal.confirmed true).
3. Jadwalkan carousel di kolom Scheduling ke Repliz (03-jadwal-carousel-repliz.md), dengan syarat konfirmasi yang sama.

Aturan pengingat:
- Setelah selesai, pasang pengingat berikutnya dengan send_later (delay 60 menit; di luar 06.00-23.00 WIB, lompat ke 06.00 WIB berikutnya). Satu pengingat jam aktif pada satu waktu.
- Kalau tidak ada yang perlu dikerjakan, cukup satu baris laporan, tanpa SendUserMessage.
- Pengingat hanya berjalan selama sesi ini hidup. Kalau Kanu membuka sesi ini lagi dan pengingat belum terpasang, pasang ulang.
- Pengingat harian dan mingguan lain: 04-rangkuman-buku-harian.md (10.07 WIB), 05-ide-harian.md (DINONAKTIFKAN 25 Des 2026, diganti 09-ide-mingguan.md: Minggu 10.00 WIB mulai 3 Jan 2027), 06-materi-mingguan.md (Minggu 18.32 WIB), 07-preview-video-mingguan.md (Senin 05.39 WIB). Setelah dijalankan, pasang pengingat untuk jadwal berikutnya.
- Papan Konten Eka: slug a6f8bf9d-cb72-4f20-8223-7f9edaa7b69f. Repliz Tamatin: accountId 6b28a986cb2cc1a6506e700e (@tamatinbooks).

- Perintah Kanu 25 Des 2026 (alur baru): tanpa maskot di carousel/reels; selesai render masuk Final; di Scheduling jadwal baru dikerjakan setelah Kanu menekan tombol Konfirmasi jadwal pada kartu (boleh mengubah waktu). Papan tidak lagi memesan slot otomatis.
