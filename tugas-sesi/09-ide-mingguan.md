# Ide konten mingguan Tamatin (Minggu 10.00 WIB, mulai 3 Januari 2027)

Perintah Kanu 25 Des 2026: pembuatan ide diotomasi 1x seminggu, 7 ide carousel + 7 ide reels, mulai 3 Jan 2027 pukul 10.00 WIB, hanya setelah semua ide yang ada sudah habis. Menggantikan ide harian (05, dinonaktifkan). Dijalankan di sesi utama lewat pengingat send_later; dilarang membuat scheduled task atau sesi baru.

LANGKAH PERTAMA tiap kali: pasang pengingat yang sama untuk Minggu berikutnya 10.00 WIB (send_later, salin teks pengingat).

Syarat jalan: db_query cards where {"akun":"tamatin","col":"idea"}. Bila masih ada kartu Tamatin di kolom Idea (ide bank "n-251225-bank-*" atau lainnya belum dipakai semua), LEWATI minggu ini: satu baris laporan, tanpa pesan ke Kanu. "Habis" = kolom Idea Tamatin kosong (kartu sudah dipindah, dipakai, atau dihapus Kanu).

Isi (14 kartu, col "idea", akun "tamatin"):
- 7 carousel (jenis ["C"]) dan 7 reels (jenis ["A"], vo true).
- Bauran funnel per format (asumsi, ubah bila Kanu minta): 3 TOFU, 2 MOFU, 2 BOFU. Prinsip bank ide Kanu: TOFU menjual perhatian (isu viral, literasi, ekonomi, tren membaca; tanpa produk), MOFU menjual pemahaman dan kepercayaan (tips membaca, reading habit, jurnal, TBR, target; Tamatin boleh muncul sebagai salah satu cara), BOFU menjual solusi produk (demo fitur nyata, before-after, FAQ, manfaat). Satu topik boleh lintas funnel dengan angle berbeda.
- Cek duplikasi: db_list cards dan arsip, topik atau angle sama dalam 30 hari dilewati.
- Bahan: WebSearch media Indonesia (7 hari terakhir; verifikasi, tandai "cuplikan" bila tak bisa dibuka penuh), data dan sumber Indonesia diutamakan. Fakta produk HANYA dari https://tamatin-buku.pages.dev/ (baca ulang). Nama fitur harus yang ada di app. TANPA harga dan promo.
- Skema kartu: tiru n-251225-bank-tofu-01-tamatin (title, col idea, akun tamatin, origin "berita" atau "bank", pilar p1/p2/p3, funnel, jenis, vo, isNew true, order, createdAt/updatedAt, angle {pov,tipe,topikId}, kur {alasan,kreator,status,tgl}, source {name,url,date,facts}, process {topic,cekFakta}, post {notes}). Catatan funnel di post.notes: TOFU tanpa ajakan produk (komentar/simpan/bagikan), MOFU produk di akhir + "Cek link-nya di bio, sekarang!", BOFU hard selling + "Cek link-nya di bio, sekarang!".
- Tanpa maskot. Tidak ada lagi carousel kutipan manual. Gaya: kamu/kita/orang ketiga, PUEBI, santai, tanpa "aku/saya/gue".
- Satu db_write per panggilan (maks 25 op).

Laporan: SendUserMessage singkat berisi 14 judul + funnel + format. Jangan posting, jangan jadwalkan, jangan sentuh kolom lain.
