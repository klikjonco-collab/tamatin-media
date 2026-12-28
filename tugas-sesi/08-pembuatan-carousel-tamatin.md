# Alur pembuatan carousel Tamatin (perintah Kanu, 25 Des 2026)

Urutan wajib untuk SEMUA carousel Tamatin:
1. DEEP RESEARCH materi (skill deep-research: peneliti paralel, laporan). Utamakan data dan penelitian Indonesia. Tiap klaim punya sumber dan tingkat kepastian; jangan menulis korelasi sebagai sebab-akibat.
2. Teks diolah skill anti-ai-writing (lalu dumbify bila edukasi): tanpa "bukan X, tapi Y" hampa, tanpa kata promosi, kalimat pendek dan konkret, santai, PUEBI, tanpa aku/saya/gue.
3. Buat carousel (skill ig-carousel): 7-10 slide, satu ide per slide. Render dengan renderer/render-kartu.js (desain kartu catatan, 1080x1440, ukuran font tetap: cover 96, judul 64 bold, poin bold 48 dengan nomor lingkaran merah, isi regular 48). Kirim preview semua slide dan satu zip bernama "<tanggal> <judul>".
4. Caption TERAKHIR (skill ig-caption): hook di 125 karakter pertama, satu ajakan, 3 tagar (#Tamatin #BacaBuku #BukuTamat), tanpa tautan. Kartu: carousel.caption.
Sumber berita: gambar berita asli (screenshot) lewat gambar.src; bila belum ada file, pakai kartu kliping (judul persis, media, tanggal) dan minta Kanu mengirim screenshot-nya. Server tidak bisa mengakses situs berita dan browser tidak bisa menyimpan screenshot ke berkas.


## Perubahan 25 Des 2026 (malam): maskot dan alur kolom
- TANPA MASKOT di semua carousel dan reels (carousel.maskot selalu false).
- Isi slide lebih ringkas tapi komprehensif; slide CTA selling = "Cek link di bio" + visual aplikasi Tamatin; carousel edukasi = ajakan komentar/simpan/bagikan.
- Carousel di kolom PROCESS: render PNG (renderer/render-kartu.js) ke folder <slug>-<tanggal tayang>-v4 di repo, git push, isi carousel.gambar (raw URL), unggah juga PNG/JPEG ke aset papan (upload_asset) dan pakai url /_blob/... di carousel.gambar agar pratinjau tampil di kartu. Kirim preview semua slide + zip "<tanggal> <judul>". Lalu pindahkan kartu ke kolom FINAL.
- Kartu dari Final ke Scheduling dipindahkan Kanu sendiri. Penjadwalan Repliz hanya setelah tombol "Konfirmasi jadwal" ditekan (lihat 02 dan 03).

## Slide CTA terpisah (perintah Kanu 28 Des 2026)
Berlaku untuk carousel BARU dan yang belum masuk Scheduling. Carousel yang sudah dijadwalkan atau tayang JANGAN diubah atau dirender ulang.
- Penutup materi dan CTA adalah DUA slide berbeda. Penutup materi (ringkasan, ajakan komentar/simpan/bagikan) tetap di slide sebelum CTA; CTA selalu slide paling akhir.
- Slide CTA (renderer: slide {"cta": true}) isinya tetap:
  judul "Tamatin bukunya, *Pamerin kartunya.*"
  isi "Nyatat buku udah gak perlu langganan bulanan lagi."
  cukup "Cukup:" dan poin 1 "Tulis judul bukunya", 2 "Catat sesinya", 3 "Progres bacamu kelihatan"
  aksi "Mau coba Tamatin? *Cek link-nya di bio.*"
  visual: laptop + HP bergaya Samsung S23 Ultra (bodi rasio 19,3:9, sudut kecil, kamera lubang di tengah atas, tombol di sisi kanan), HP menampilkan UI depan Tamatin (Beranda, aset/hp-beranda.webp), laptop menampilkan Rak buku versi DESKTOP asli (aset/laptop-rak.webp, tangkapan layar demo https://tamatin-buku.pages.dev/coba/ di browser 1440x900 mode terang, tanpa bilah demo; ambil ulang bila UI berubah). Bukan layar catatan. Layar laptop memakai tangkapan layar HP (aset/hp-*.webp) yang diregangkan; ganti dengan tangkapan layar desktop asli bila Kanu menyediakan (field "laptop" dan "hp" menerima nama berkas di renderer/aset).
- Jumlah slide tetap 7 sampai 10 termasuk slide CTA.
- Aturan penerapan di tahap Process: kartu dengan carousel.ctaTerpisah true (semua carousel yang belum masuk Scheduling per 28 Des 2026). Bila slide terakhir berisi `aksi` yang mengarah ke produk (memuat "bio"/"tautan"/"link" atau menyebut Tamatin sebagai ajakan beli), anggap itu slide CTA lama: GANTI dengan slide CTA baru. Selain itu (aksi komentar/simpan/bagikan): hapus `aksi` dari slide penutup, pertahankan teks penutup dan pertanyaannya, lalu TAMBAHKAN slide CTA baru di paling akhir. Pastikan total 7 sampai 10 slide.
- Tanpa harga di slide mana pun. Ada draf bofu lama yang menyebut harga sekali bayar (mis. bank-bofu-33); hapus saat render, karena slide CTA lama diganti.
- Logo di pojok kiri atas semua slide: ICON SAJA, tanpa teks "Tamatin" (perintah Kanu 28 Des 2026). Ikon ada di kanvas; teks HTML .brand sudah dihapus dari renderer (slide biasa dan slide CTA).
- Perintah Kanu 28 Des 2026: tampilan carousel dan slide CTA di atas berlaku SEMENTARA sebagai standar semua carousel yang belum terjadwal. Kanu akan memberikan footage asli HP dan laptop; saat diterima, ganti renderer/aset/hp-beranda.webp (HP, rasio sekitar 19,3:9) dan renderer/aset/laptop-rak.webp (laptop, landscape 16:10 atau 16:9, tanpa bilah browser), lalu commit. Jangan mengubah carousel yang sudah terjadwal atau tayang.

## Carousel di kolom Process (job status "antre")
Papan tidak lagi merender carousel sendiri (desain lama). Kartu carousel di kolom process dengan job `status:"antre"` dikerjakan di pengecekan tiap jam:
1. Susun deck dari `carousel.slides` kartu sesuai aturan `ctaTerpisah` (buang `aksi` penutup bila mengarah ke produk, tambah slide CTA di paling akhir; total 7-10 slide; tanpa harga; tanpa "aku/saya").
2. Render dengan `node renderer/render.js deck.json outdir`, push PNG ke folder baru di repo, konversi JPEG, `upload_asset` ke papan.
3. `db_write` merge `carousel.gambar` (url /_blob), `carousel.slides` (termasuk CTA), `carousel.status:"jadi"`, job selesai; pindahkan kartu ke "final" dengan `finalAt`.
4. Kirim preview semua slide + zip "<tanggal> <judul>" ke Kanu.
Carousel yang sudah terjadwal atau tayang tidak disentuh.

## Gaya teks isi slide (28 Des 2026, permintaan Kanu)
Bahasa informal, santai, to the point; satu slide satu ide, maksimal 1-2 kalimat pendek + poin bila perlu. Judul langkah pendek ("1. Pilih satu buku aja"). Tanpa pembukaan/penutup bertele-tele. Caption singkat, diakhiri 3 tagar #Tamatin #BacaBuku #BukuTamat.
