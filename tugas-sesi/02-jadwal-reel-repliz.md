# Jadwalkan reel kolom Scheduling ke Repliz

Perintah Kanu 24 Des 2026: reel di kolom Scheduling dijadwalkan otomatis, satu reel per hari, jam 19.00 WIB, mulai besok. Tanpa bertanya, singkat.

1. db_query cards where {"col":"jadwal","akun":"tamatin"} as_file. Pilih kartu: reelA.videoUrl tautan https publik mp4; reelA.caption tidak kosong; manual bukan true; reelA.jadwal.status "antri"/"gagal"/kosong. Lewati "terjadwal"/"terposting"; lewati "proses" dengan startedAt kurang dari 15 menit. Tidak ada kartu: berhenti satu baris, tanpa pesan.
2. Jam tayang: reelA.jadwal.at bila ada dan lebih dari 20 menit lagi; selain itu slot 19.00 WIB (12.00 UTC) pada hari paling awal mulai besok yang belum dipakai reel lain. Hari terpakai dari repliz_list_schedules (accountIds [6b28a986cb2cc1a6506e700e], status pending, hanya type "video") dan kartu lain berstatus antri/terjadwal. Beberapa kartu: urut createdAt. Carousel punya slot 17.00 sendiri.
3. Cegah ganda: bila sudah ada jadwal video dengan description sama persis dengan reelA.caption, tautkan scheduleId itu saja.
4. Kunci kartu (db_write merge reelA.jadwal {status "proses", startedAt, error "", at}), lalu repliz_create_schedule: accountId 6b28a986cb2cc1a6506e700e, type "video", description = reelA.caption persis, scheduleAt UTC ISO, medias [{type "video", url reelA.videoUrl}]. Tanpa firstComment atau musik.
5. Sukses: merge {tayangTgl "YYYY-MM-DD (WIB)", updatedAt, uji.rencanaTayang "<hari>, <tanggal> 2026, 19.00 WIB", reelA.jadwal {status "terjadwal", at, scheduleId, error "", startedAt 0}}.
6. Gagal: merge reelA.jadwal {status "gagal", error (maks 200 karakter), startedAt 0}; coba lagi jam berikutnya; lapor hanya bila error berbeda dari yang tercatat.
7. Lapor ke Kanu (SendUserMessage) hanya bila ada kartu diproses: judul, jam tayang WIB, kegagalan. Jangan klaim sudah tayang.
Batas: hanya reel akun Tamatin di kolom Scheduling. Jangan sentuh carousel, kartu manual, kolom lain, jadwal Repliz yang ada, akun lain (@ekaagn_). Jangan memposting langsung, tanpa harga.
