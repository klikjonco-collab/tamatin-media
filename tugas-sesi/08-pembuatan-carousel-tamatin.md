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
