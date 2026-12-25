# Preview video mingguan (Senin 05.39 WIB)

Preview animatik untuk SEMUA kartu pekan berjalan di artifact "Kalender Konten Video", diterbitkan ke artifact itu. Lapor singkat. Jangan mengunduh dari internet dan jangan cari jalur lain kalau ditolak.

ID: kalender slug 10efebea-6a5c-46b3-9409-21042f353866; kit generator (privat) slug 2588f24b-8476-469f-b8d5-e582d22c3ddd. Alat mcp__claude-artifacts__ (read_file, db_list, get_artifact, publish_files).

1. MON = Senin pekan ini (Asia/Bangkok): `TZ=Asia/Bangkok date +%F`, mundur ke Senin.
2. Ambil kit: read_file kit dua kali TERPISAH (a) ["kit.json","bundle-1.mp3"], (b) ["bundle-2.mp3"]; salin ke /home/claude/kit_src/. Pasang kit dengan skrip python: baca kit.json, tulis k['files'] ke /home/claude/kit, potong k['mp3'] dari bundle (offset/size), cek sha256 tiap potongan. sha256 salah != 0: berhenti dan lapor.
3. db_list kalender collection "cal" (ikuti nextCursor). Dokumen "meta": data.start (default 2026-11-30). Dokumen lain yang punya data.e: docs[id] = {"e": data.e}. Tulis /home/claude/cal.json = {"start", "docs"}.
4. read_file kalender ["previews/pv.js"] -> /home/claude/pv_existing.js.
5. `bash /home/claude/kit/run_week.sh MON /home/claude/cal.json /home/claude/pv_existing.js /home/claude/work` (python3, numpy, scipy, Pillow, ffmpeg). D1-D3 dikunci. "0 kartu": lapor "tidak ada kartu pekan ini" dan berhenti. Hasil: work/out/<ID>.mp4 dan work/pv.js.
6. ffprobe tiap mp4: durasi 12-40 dtk, video 540x960 dan audio; yang gagal jangan diterbitkan.
7. Salin ke /home/claude/pubweek/previews/<ID>.mp4 dan pv.js; get_artifact kalender lalu publish_files mode "patch", base_version versi itu, tanpa shared_live, tanpa index.html; konflik versi: ulangi sekali.
8. Lapor (SendUserMessage): MON, kartu dengan preview baru, kegagalan, dan pengingat bahwa ini animatik (teks layar, deskripsi footage, SFX, musik), bukan edit footage asli. Jangan terbitkan kit, jangan buat artifact lain, jangan ubah index.html atau data db kalender.
