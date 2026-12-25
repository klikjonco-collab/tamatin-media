# Desain carousel Tamatin: kartu catatan (25 Des 2026)

Kanvas 1080x1440 dari Kanu: `aset/kanvas-putih.png`, `aset/kanvas-krem.png` (sudah memuat ikon Tamatin dan segel mawar; kata "Tamatin" ditulis oleh renderer). Slide bergantian putih dan krem; slide pertama ditentukan `mulai` ("putih"|"krem") atau id kartu.

Font: Caveat 700 (judul/hook, tanya), Plus Jakarta Sans (sub judul, teks poin, nomor, penanda: bold 700; isi materi: regular 400), Literata 700 (judul buku dan berita).
Ukuran tetap (aturan Kanu 25 Des 2026, 19:43): cover hook 96px; judul slide 64px bold; poin bold 48px dengan nomor di lingkaran merah; sub judul bold; isi materi regular 48px (Plus Jakarta Sans). Tidak turun otomatis; teks yang meluap dilaporkan. Warna: tinta #1E2A4F, isi #2B2F45, aksen merah segel #B3202F (kata di antara *bintang*).

slides[i]: judul, sub, isi[], poin[], tanya, aksi, rata ("kiri"|"tengah"), kanvas ("putih"|"krem"), gambar.
Rata otomatis: slide pertama dan terakhir tengah; slide berpoin atau isi 3+ paragraf kiri; sisanya bergantian.
gambar: {jenis:"produk", file:"hp-rak.webp"|"kartu-tamat.webp"|...} | {jenis:"buku", judul, penulis, warna, teks} | {jenis:"berita", sumber, tanggal, judul, src?} | {jenis:"foto", src, cap?}.
Slide terakhir dengan `aksi` otomatis memakai tampilan produk Tamatin bila `gambar` kosong. Gambar dilewati (dengan peringatan) bila tidak muat.
Pemakaian: node render.js data.json folder-keluaran. Data lama: tambahkan "desainLama": true.
