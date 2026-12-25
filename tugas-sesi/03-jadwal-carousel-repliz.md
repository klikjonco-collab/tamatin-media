# Jadwalkan carousel kolom Scheduling ke Repliz

Perintah Kanu 24 Des 2026 (diubah 25 Des 2026): carousel di kolom Scheduling dijadwalkan ke Repliz HANYA setelah Kanu menekan tombol "Konfirmasi jadwal" di kartu. Tanpa bertanya, singkat.

1. db_query cards where {"col":"jadwal","akun":"tamatin"} as_file. Pilih kartu: jenis memuat "C"; carousel.slides minimal 2; manual bukan true; carousel.jadwal.status "antri" dan confirmed true. Kartu tanpa konfirmasi JANGAN disentuh. Lewati "terjadwal"/"terposting" dan "proses" yang startedAt kurang dari 15 menit. Tidak ada: berhenti satu baris.
2. Jam tayang: PAKAI persis carousel.jadwal.at pilihan Kanu (usulan biasa: satu carousel per hari, 17.00 WIB). Bila at kurang dari 20 menit lagi atau lewat: jangan jadwalkan; merge jadwal {status "gagal", confirmed false, error "Waktu tayang sudah lewat, pilih jadwal baru dan konfirmasi lagi"} dan lapor. scheduleAt UTC ISO.
3. Cegah ganda: description jadwal pending sama persis dengan caption kartu berarti tautkan saja.
4. Kunci kartu (merge carousel.jadwal {status "proses", startedAt, error "", at}).
5. Gambar: bila carousel.gambar berisi tautan raw.githubusercontent.com yang valid (jumlah = jumlah slide), PAKAI itu tanpa render ulang. Bila kosong, render dan unggah: add_repo klikjonco-collab/tamatin-media (push) atau pakai clone lokal /home/claude/tamatin-media. Tulis /tmp/data.json = {id, kind "carousel", tema, nada (dari card.desain bila ada, kalau tidak hilangkan), slides apa adanya; desain kartu catatan, kanvas 1080x1440}. cd renderer && npm install --silent && node render.js /tmp/data.json <clone>/<folder>. Folder: <slug>-<YYYY-MM-DD tayang WIB> (slug dari id tanpa awalan "n-1214-"/"n-" dan akhiran "-tamatin-c"/"-tamatin"; huruf kecil a-z0-9 dan "-"; bila ada tambahkan -2). Pastikan jumlah PNG = jumlah slide (1080x1440, desain kartu catatan), git add folder itu saja, commit "Tambah slide carousel <judul> (Tamatin)", push.
6. Repliz: repliz_create_schedule accountId 6b28a986cb2cc1a6506e700e, type "album", description = carousel.caption persis, scheduleAt, medias [{type "image", url https://raw.githubusercontent.com/klikjonco-collab/tamatin-media/main/<folder>/<nn>.png}] berurutan. Sukses: merge {tayangTgl, updatedAt, carousel.jadwal {status "terjadwal", at, scheduleId, error "", startedAt 0}}.
7. Gagal: merge carousel.jadwal {status "gagal", error, startedAt 0}.
8. Lapor SendUserMessage hanya bila ada yang diproses.
Batas: hanya carousel Tamatin di kolom Scheduling. Jangan sentuh reel, kartu manual, kolom lain, jadwal Repliz yang ada. Tanpa harga, tanpa posting langsung.


Desain carousel (25 Des 2026): renderer/render-kartu.js, kanvas renderer/aset/kanvas-putih.png dan kanvas-krem.png (bergantian per slide). Judul/hook Caveat 700 60-70px; sub judul, nomor, dan penanda poin Plus Jakarta Sans 800; isi Plus Jakarta Sans 700 25-35px; rata kiri atau tengah (field slide.rata, otomatis bila kosong). Gambar opsional lewat slide.gambar: {jenis produk|buku|berita|foto}. Detail di renderer/README-kartu.md. Carousel lama (1080x1350) tetap bisa dirender dengan data "desainLama": true.
