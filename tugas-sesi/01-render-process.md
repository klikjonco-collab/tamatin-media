# Render reel di kolom process (Remotion saja)

Aturan lengkap ada di reel-engine/RUNBOOK.md. Ringkas:
- Query cards where {"akun":"tamatin","col":"process","vo":true}. Kartu tanpa voMeta tidak disentuh.
- Jika ada kartu renderAuto.status "berjalan" dengan at kurang dari 60 menit lalu, jangan mulai kartu lain.
- Pilih kartu pertama (order naik) dengan voMeta dan salah satu: (a) belum dirender untuk VO yang sama (renderAuto.voAt != voMeta.at), (b) status "selesai" tapi renderAuto.engine bukan "remotion", (c) renderReq.at > renderAuto.reqAt. Percobaan kurang dari 2x, bukan kartu manual.
- Tandai "berjalan" (engine "remotion", voAt, reqAt) sebelum kerja. Satu kartu sampai tuntas, lalu kartu berikutnya.
- Mesin: reel-remotion/ di repo klikjonco-collab/tamatin-media (working copy lokal /home/claude/tamatin-media). Rencana di src/plans.ts, visual di src/vis_<kode>.tsx, build: ./build.sh <id> vo/<id>.mp3, cek stills dengan node render.mjs, hasil harus "glitch []". Skill remotion:remotion-markup dimuat sebelum menulis visual.
- Aturan tetap: tanpa harga, tanpa logo Tamatin di video, tanpa aku/saya/gue, bahasa santai, jangan render sebelum VO ada, funnel (TOFU tanpa CTA produk; MOFU produk di akhir + cek link di bio; BOFU hard sell + URL tamatin-buku.pages.dev + "Cek link-nya di bio, sekarang!"), caption diakhiri #Tamatin #BacaBuku #BukuTamat, transisi teks bergantian fade/per kata, visual sesuai makna VO dan beragam antar video.
- Simpan: mp4 ke repo folder reel-<kode>-<slug>-remotion-<tanggal>/, raw URL (cek 206), upload_asset ke slug papan -> previews[0].url, db_write merge (reelA.videoUrl, footage, scenes, renderAuto selesai engine remotion, job, produksi). Jangan ubah voScript, caption, voMeta, col, jadwal, funnel, koreksiVisual, renderReq.
- Kirim mp4 ke Kanu dengan SendUserFile. Setelah render selesai dan terkirim, PINDAHKAN kartu ke kolom "final" (merge col "final", finalAt sekarang). Jangan jadwalkan Repliz dari langkah ini, jangan pindahkan ke Scheduling (itu dikerjakan Kanu). Tanpa maskot.
