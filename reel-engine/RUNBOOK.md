# Render otomatis reel Tamatin (kartu masuk kolom "process"), MESIN REMOTION

Perintah Kanu (25 Des 2026): SEMUA reel Tamatin yang masuk process harus dirender dengan Remotion memakai skill `remotion:remotion-markup`, hasilnya seperti A3, A4, R2, R3 (animasi beragam per adegan, bukan template monoton). Mesin lama (`stage.html`, `render.cjs`, spec JSON, file `RUNBOOK-lama-stage-html.md`) DILARANG dipakai lagi, termasuk untuk render ulang.

Mesin baru ada di folder `reel-remotion/` repo ini (Remotion 4, React, 1080x1920, 30 fps). Isi: `src/Reel.tsx` (mesin adegan, jangan diubah kecuali memperbaiki bug), `src/lib.tsx` (tema, teks, komponen dasar), `src/vis_<kode>.tsx` (visual per reel), `src/visuals.tsx` (daftar semua visual), `src/plans.ts` (rencana adegan per reel), `build.sh` (render + deteksi frame glitch + mix SFX/BGM/VO), `public/aset` dan `public/fonts` (aset design system Tamatin). SFX dan BGM disintesis oleh `../reel-engine/mix2.py`.

## Aturan keras (dari Kanu)
1. Render HANYA kalau VO sudah diunggah (`voMeta` ada di kartu). Tanpa VO: jangan render, jangan buat preview, jangan ubah apa pun.
2. Tidak ada harga di mana pun. Tidak ada logo Tamatin di video. Tanpa "aku/saya/gue"; boleh "kamu", "kita", orang ketiga.
3. Bahasa teks layar santai (udah, nggak, aja, nyatet), tanda baca tetap rapi (PUEBI). Teks layar mengikuti kata-kata VO (boleh dilonggarkan, jangan diganti artinya). Jangan menulis ulang `voScript`: itu rekaman Kanu.
4. Funnel dan ajakan (CTA):
   - tofu: ajakan HANYA komentar, simpan, dan bagikan. Tidak ada ajakan ke produk, tidak ada "Cek link-nya di bio", tidak ada pil alamat link. Produk boleh disebut sekilas di tengah, bukan sebagai ajakan.
   - mofu: produk boleh disebut/ditampilkan di akhir, tanpa hard sell. Ajakan akhir: cek link di bio.
   - bofu: hard selling penuh. Tampilkan pil "tamatin-buku.pages.dev" dan penutup "Cek link-nya di bio, sekarang!".
5. Teks layar: transisi bergantian fade dan per kata (jangan mengetik/typewriter), tidak terlalu cepat, posisi teks bervariasi antar adegan (tengah, kiri atas, kanan atas, kanan bawah, kiri bawah), kata penting dibedakan lewat tebal/tipis/reguler/miring (`*kata*` di `s`), bayangan gelap lembut mengikuti bentuk huruf.
6. Transisi antar adegan hanya geser kartu singkat atau fade (`enter`). Adegan tidak panjang dan tidak monoton.
7. Visual tiap adegan HARUS sesuai makna kalimat VO pada detik itu dan konteks, bukan objek acak. Antar video harus beragam: jangan mengulang visual, susunan, atau urutan objek reel sebelumnya. Tiap reel baru membuat komponen visual baru di `src/vis_<kode>.tsx`; boleh memakai ulang komponen dasar di `lib.tsx` (teks, tema, buku, HP, ikon), bukan adegan jadi dari reel lain.
8. Design system Tamatin hanya acuan font, warna (`desain.tema` + `desain.nada`), bentuk, dan objek. Animasi dibuat dengan Remotion.
9. Jangan mengubah: `reelA.voScript`, `reelA.caption`, `voMeta`, `col`, `jadwal`, `jenis`, `funnel`, `koreksiVisual`, `renderReq`. Kartu tetap di kolom process; Kanu yang memindahkan.
10. Render tidak boleh mengulang kalau sudah selesai untuk VO yang sama (penanda `renderAuto`).

## Menemukan kartu
`db_query` koleksi `cards`, where `{"akun":"tamatin","col":"process","vo":true}`. Untuk tiap kartu:
- lewati jika `voMeta` tidak ada, atau `renderAuto.voAt == voMeta.at` dan `renderAuto.status == "selesai"` DAN (tidak ada `renderReq` atau `renderReq.at <= renderAuto.reqAt`), atau `renderAuto.voAt == voMeta.at` dan `renderAuto.tries >= 2` (kecuali ada `renderReq` baru), atau `renderAuto.status == "berjalan"` dengan `at` kurang dari 60 menit lalu.
- Kartu yang renderAuto-nya selesai tetapi `renderAuto.engine` BUKAN `"remotion"` (dirender mesin lama) dianggap BELUM dirender: render ulang dengan Remotion, tanpa perlu `renderReq`.
- hanya kartu reel (`jenis` memuat "A"). Kartu `manual` dilewati.
- Ada dua tugas dengan jam digeser. SEGERA setelah memilih kartu, tandai `db_write` merge `renderAuto: {"status":"berjalan","engine":"remotion","voAt":<voMeta.at>,"reqAt":<renderReq.at atau 0>,"at":<ms>,"tries":<tries lama+1>}` (pakai `ifVersion`; 409: baca ulang, kalau sudah "berjalan" oleh tugas lain, lewati).
- Antrean satu per satu menurut `order` naik. Selesaikan satu kartu sampai tuntas sebelum kartu berikutnya. Perbarui `renderAuto.at` di tiap tahap panjang.

## Kode dan id rencana
Kode reel = angka di id kartu (`n-231223-h5-...` -> A5, `n-241224-kanvas-r2-...` -> R2) atau kode di judul/`bankRef`. Id rencana (`PLANS[id]`) = kode huruf kecil (`a5`). Kalau `src/plans.ts` sudah punya id itu, itulah rencana kartu (dipakai untuk render ulang). Kalau belum, buat baru.

## Mengambil VO
Dokumen `vo/<idKartu>` berisi `data` (base64 mp3, bagian pertama), `n` (jumlah bagian), `size`. Kalau `n > 1`, ambil juga `vo/<idKartu>__p1` ... `__p<n-1>` dan sambung berurutan. `db_get` dengan `as_file`, decode base64, tulis ke `reel-remotion/vo/<id>.mp3`. Cek: ukuran byte sama dengan `voMeta.size`, `ffprobe` memberi durasi wajar (15-45 dtk). Kalau tidak cocok, tandai gagal, jangan menebak.

## Membuat rencana adegan (render pertama)
1. Muat skill `remotion:remotion-markup` dengan tool Skill sebelum menulis komponen (dan `remotion:remotion-best-practices` bila perlu). Kalau skill tidak ada di sesi, tetap ikuti prinsipnya: animasi lewat `useCurrentFrame()` dan `interpolate()`, tanpa CSS transition/animation, `scale`/`translate`/`rotate` sebagai properti terpisah.
2. Durasi VO `D` (ffprobe). `dur = D + 0.4 + ~1.0` (VO mulai di detik 0,4; `mix2.py` menaruhnya di sana).
3. Waktu frasa: `ffmpeg -i vo.mp3 -af silencedetect=noise=-38dB:d=0.18 -f null -`. Pecah `voScript` per tanda baca jadi frasa, cocokkan dengan segmen bicara. Waktu video = waktu VO + 0,4.
4. Bagi jadi 6-9 adegan (2-5 dtk), 2-3 baris teks. `at` teks = awal frasa. Teks pada y yang sama dengan teks berikutnya otomatis menghilang sebelum teks baru muncul.
5. Tulis entri di `src/plans.ts` dengan tipe `Plan` (lihat `a3..r3` sebagai contoh bentuk, BUKAN isi): `{id, tema, nada, dur, scenes:[{t0,t1,enter,tone,v,vp,texts:[{s,at,y,size,x,w,align,mode,weight,hide}],cap,sfx:[{t,k,g}]}]}`. `tema`/`nada` dari `desain.tema`/`desain.nada` (huruf kecil; tema: hitam, dreamy, hutan, amber, delima, lavender, fancy, samudra, pasir; nada: terang, gelap, warna). SFX `k`: tick, pop, chime, thud, swish. `vp` = waktu cue di dalam visual (detik absolut video).
6. Tulis `src/vis_<kode>.tsx` (komponen visual tiap adegan, ekspor `VIS_<KODE>`) dan daftarkan di `src/visuals.tsx`. Visual dirancang dari makna kalimat (mis. "catatan nyebar di chat" -> layar chat penuh pesan ke diri sendiri; "tutup bukumu" -> buku menutup). Gunakan font, warna, dan aset dari `public/` (`staticFile`) dan `lib.tsx`. Hindari `preserve-3d`/`backfaceVisibility` (menyebabkan kedip); untuk flip pakai dua sisi bergantian berdasarkan progres.
7. Cek visual: `npx esbuild src/plans.ts --bundle --format=esm --outfile=out/plans.mjs --log-level=error && node render.mjs <id> out/<id>_stills 1.0,3.2,...` (detik video, min. 8 titik: tengah tiap adegan dan sesudah teks muncul; hasil `out/<id>_stills/*.png`). Buka gambarnya, pastikan tidak ada teks bertumpuk/terpotong/keluar kartu dan visual cocok dengan VO. Perbaiki sampai rapi.

## Render
```
cd reel-remotion && npm ci          # sekali per sesi
./build.sh <id> vo/<id>.mp3          # -> out/<id>/final.mp4 (±5-8 menit)
```
Catatan: baris "pass N frame glitch" yang tetap sama di putaran 4-5 tetapi `glitch.py` akhirnya `[]` adalah pergantian adegan yang sah, abaikan.
`build.sh` merender JPEG per frame, mendeteksi lalu merender ulang frame glitch (sampai 5 putaran), menyusun video, mix SFX+BGM+VO, loudnorm, dan menjalankan `glitch.py`; keluaran `glitch [] ` berarti bersih. Kalau `glitch.py` masih menemukan frame, jalankan ulang `render2.mjs`; kalau tetap ada, tandai gagal dengan alasannya. Cek 3 frame mp4 hasil (`ffmpeg -ss`). Butuh ffmpeg, python3 dengan numpy dan scipy, Chrome di `/usr/bin/google-chrome` (atau env `CHROME`).

## Render ulang karena koreksi visual (tombol "Render ulang")
- `renderReq: {at, koreksi}` ditulis papan. Kartu butuh render ulang bila `renderReq.at > (renderAuto.reqAt || 0)`; `voMeta` wajib ada.
- JANGAN membuat dari nol dan JANGAN memakai mesin lama. Ambil rencana yang ada di `src/plans.ts` dan visual di `src/vis_<kode>.tsx`, terapkan koreksi per adegan/detik dari `renderReq.koreksi` (ubah teks, waktu, ukuran, posisi, atau komponen visual), tetap patuhi aturan keras. Koreksi kosong: render ulang apa adanya. Jangan merusak kartu lain: ubah hanya entri/komponen milik reel itu.
- Lanjut ke Render dan Menyimpan hasil, folder BARU.

## Menyimpan hasil
1. Commit perubahan sumber (`reel-remotion/src/...`) dan mp4 ke repo ini: folder baru `reel-<kode>-<slug>-remotion-<tgl>/<KODE>.mp4` (jalur baru tiap render ulang; hapus folder lama milik kartu itu dengan `git rm -r` bila ada). Push. URL: `https://raw.githubusercontent.com/klikjonco-collab/tamatin-media/main/<folder>/<KODE>.mp4`; `curl -r 0-50` harus 206.
2. `upload_asset` mp4 ke artifact papan (slug `a6f8bf9d-cb72-4f20-8223-7f9edaa7b69f`) -> `/_blob/<id>`.
3. `db_write` merge ke `cards/<id>` (pakai `ifVersion`; 409: baca ulang dan ulangi):
   - `previews`: `[{"label":"Reel Remotion (<tema nada>, <dur> dtk, dengan VO Kanu). <funnel>: <ringkasan CTA>.","url":"/_blob/<id>","vo":true}]` (setelah render ulang, sebut "koreksi: <ringkas>")
   - `reelA.videoUrl`, `reelA.footage` dan `reelA.scenes` (teks per adegan: "0-3,5 dtk | visual | Teks: ...").
   - `renderAuto`: `{"status":"selesai","engine":"remotion","voAt":<voMeta.at>,"reqAt":<renderReq.at atau 0>,"at":<ms>,"dur":<dtk>,"tries":<n>}`
   - `job`: `{"k":"produksi","status":"selesai","msg":"","at":<ms>}`, `produksi`: `{"status":"jadi","at":<ms>}`
4. Gagal: `renderAuto: {"status":"gagal","engine":"remotion","voAt":..,"reqAt":<renderReq.at atau 0>,"msg":"<alasan>","tries":<n>,"at":<ms>}` dan `job.msg` sama; jangan hapus preview lama kecuali VO belum ada.

## Laporan
Satu kalimat per kartu yang diproses (kode, durasi, sukses/gagal). Tidak ada kartu: "tidak ada kartu baru di process".
