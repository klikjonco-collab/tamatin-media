# Jadwalkan reel kolom Scheduling ke Repliz

Perintah Kanu 24 Des 2026 (diubah 25 Des 2026): reel di kolom Scheduling dijadwalkan ke Repliz HANYA setelah Kanu menekan tombol "Konfirmasi jadwal" di kartu. Usulan biasa: satu reel per hari, jam 19.00 WIB. Tanpa bertanya, singkat.

1. db_query cards where {"col":"jadwal","akun":"tamatin"} as_file. Pilih kartu: reelA.videoUrl tautan https publik mp4; reelA.caption tidak kosong; manual bukan true; reelA.jadwal atau rjadwal berstatus "antri" dengan confirmed true (Kanu sudah mengonfirmasi; bila ada keduanya, rjadwal yang dipakai). Kartu tanpa konfirmasi (kosong/gagal/belum confirmed) JANGAN disentuh. Lewati "terjadwal"/"terposting"; lewati "proses" dengan startedAt kurang dari 15 menit. Tidak ada kartu: berhenti satu baris, tanpa pesan.
2. Jam tayang: PAKAI persis jadwal.at pilihan Kanu (jangan memilih slot sendiri). Bila at kurang dari 20 menit lagi atau sudah lewat: jangan jadwalkan; merge jadwal {status "gagal", confirmed false, error "Waktu tayang sudah lewat, pilih jadwal baru dan konfirmasi lagi"} dan lapor.
3. Cegah ganda: bila sudah ada jadwal video dengan description sama persis dengan reelA.caption, tautkan scheduleId itu saja.
4. Kunci kartu (db_write merge reelA.jadwal {status "proses", startedAt, error "", at}), lalu repliz_create_schedule: accountId 6b28a986cb2cc1a6506e700e, type "video", description = reelA.caption persis, scheduleAt UTC ISO, medias [{type "video", url reelA.videoUrl}]. Tanpa firstComment atau musik.
5. Sukses: merge {tayangTgl "YYYY-MM-DD (WIB)", updatedAt, uji.rencanaTayang "<hari>, <tanggal> 2026, 19.00 WIB", reelA.jadwal {status "terjadwal", at, scheduleId, error "", startedAt 0}}.
6. Gagal: merge reelA.jadwal {status "gagal", error (maks 200 karakter), startedAt 0}; coba lagi jam berikutnya; lapor hanya bila error berbeda dari yang tercatat.
7. Lapor ke Kanu (SendUserMessage) hanya bila ada kartu diproses: judul, jam tayang WIB, kegagalan. Jangan klaim sudah tayang.
Batas: hanya reel akun Tamatin di kolom Scheduling. Jangan sentuh carousel, kartu manual, kolom lain, jadwal Repliz yang ada, akun lain (@ekaagn_). Jangan memposting langsung, tanpa harga.
