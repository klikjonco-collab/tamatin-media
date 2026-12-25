# Render otomatis reel Tamatin (kartu masuk kolom "process")

Mesin: `stage.html` (animasi berbasis waktu), `render.cjs` (Playwright, simpan JPEG per frame), `mix2.py` (SFX + BGM sintetis + VO), `aset/`, `fonts/`.
Contoh spec yang sudah jadi dan disetujui Kanu: `contoh/r1-tofu-7-adegan.json` (TOFU, 25,6 dtk) dan `contoh/a9-mofu-9-adegan.json` (MOFU, 38,4 dtk). Tiru gaya dan kerapiannya.

## Aturan keras (dari Kanu)
1. Render HANYA kalau VO sudah diunggah (`voMeta` ada di kartu). Tanpa VO: jangan render, jangan buat preview, jangan ubah apa pun.
2. Tidak ada harga di mana pun. Tidak ada logo Tamatin di video. Tanpa "aku/saya/gue"; boleh "kamu", "kita", orang ketiga.
3. Bahasa teks layar dan caption kecil santai (udah, nggak, aja, nyatet), tetap rapi tanda bacanya. Teks layar mengikuti kata-kata VO (boleh dilonggarkan, jangan diganti artinya). Jangan menulis ulang `voScript`: itu rekaman Kanu.
4. Funnel (`funnel` di kartu) dan ajakan (CTA):
   - tofu: ajakan HANYA komentar, simpan (save), dan bagikan (share). Tidak ada ajakan ke produk dan tidak ada "Cek link-nya di bio" di video maupun caption. Jangan pakai objek `hp` dengan `pil` (alamat link). Produk boleh disebut sekilas di tengah, bukan sebagai ajakan.
   - mofu: produk boleh disebut/ditampilkan di akhir video, tanpa hard sell. Ajakan akhir: cek link di bio (video dan caption).
   - bofu: hard selling penuh untuk Tamatin. Tampilkan `hp` dengan `pil` "tamatin-buku.pages.dev" dan penutup "Cek link-nya di bio, sekarang!" (video dan caption).
5. Mode teks adegan: pakai `kata` dan `fade` bergantian (jangan `huruf`/mengetik). Kata penting diberi `*miring*`.
6. Jangan mengubah: `reelA.voScript`, `reelA.caption`, `voMeta`, `col`, `jadwal`, `jenis`, `funnel`. Kartu tetap di kolom process; Kanu yang memindahkan.
7. Render tidak boleh mengulang kalau sudah selesai untuk VO yang sama (lihat penanda `renderAuto`).

## Menemukan kartu
`db_query` koleksi `cards`, where `{"akun":"tamatin","col":"process","vo":true}`. Untuk tiap kartu:
- lewati jika `voMeta` tidak ada, atau `renderAuto.voAt == voMeta.at` dan `renderAuto.status == "selesai"`, atau `renderAuto.voAt == voMeta.at` dan `renderAuto.tries >= 2`, atau `renderAuto.status == "berjalan"` dengan `at` kurang dari 40 menit lalu (tugas lain sedang merendernya).
- Ada 4 tugas dengan jam digeser (tiap 15 menit), jadi SEGERA setelah memilih kartu, tandai dulu dengan `db_write` merge `renderAuto: {"status":"berjalan","voAt":<voMeta.at>,"at":<ms sekarang>,"tries":<tries lama+1>}` (pakai `ifVersion`; kalau 409, baca ulang: bila sudah "berjalan" oleh tugas lain, lewati kartu itu).
- Alur Kanu: VO ditambahkan saat kartu di validasi, lalu kartu dipindah ke process. Jadi kartu yang masuk process sudah punya VO dan harus langsung dirender di jalan berikutnya.
- hanya kartu reel (`jenis` memuat "A"). Kartu bertanda `manual` dilewati.
## Render ulang karena koreksi visual (tombol "Render ulang" di papan)
- Kanu menulis koreksi di kolom "Koreksi visual" kartu (`koreksiVisual`) dan menekan tombol Render ulang. Papan menulis `renderReq: {at: <ms>, koreksi: "<teks>"}` di kartu.
- Kartu butuh render ulang bila `renderReq` ada dan `renderReq.at > (renderAuto.reqAt || 0)`. Ini berlaku juga untuk kartu yang `renderAuto.status` sudah "selesai" untuk VO yang sama. Tetap wajib `voMeta` ada. Kartu bertanda "berjalan" (kurang dari 40 menit) dilewati seperti biasa.
- Cara mengerjakan: JANGAN membuat spec dari nol. Ambil `reelA.spec` yang ada di kartu, terapkan koreksi per adegan/detik dari `renderReq.koreksi` (contoh: "adegan 2, rak dibuat lebih besar" -> ubah `sf`/`B`/`y0` objek adegan itu; "12-20 dtk layar app lebih besar" -> ubah objek `hp` yang mencakup rentang itu; teks diganti -> ubah `lines`/`cap`). Perubahan harus mengikuti aturan keras di atas (santai, tanpa harga, aturan funnel). Kalau koreksi kosong, render ulang apa adanya (hasil harus sama).
- Cek visual (stills) di titik yang diubah, render, mix dengan VO yang sama, encode, push ke folder BARU (hapus folder lama kartu itu), upload blob baru, lalu tulis kartu: `previews[0]` baru (label sebut "koreksi: <ringkas>"), `reelA.videoUrl`, `reelA.spec`, `reelA.footage/scenes` bila teks berubah, `renderAuto: {"status":"selesai","voAt":<voMeta.at>,"reqAt":<renderReq.at>,"at":<ms>,"dur":<dtk>,"tries":<n>}`. Jangan menghapus `koreksiVisual` atau `renderReq`.
- Saat render pertama (bukan ulang), isi juga `renderAuto.reqAt = renderReq.at` bila ada `renderReq` (supaya tidak dirender dua kali), jika tidak ada biarkan 0.
- Gagal: `renderAuto: {"status":"gagal","voAt":..,"reqAt":<renderReq.at>,"msg":..,"tries":..}`. Permintaan yang gagal tidak diulang otomatis (reqAt sudah sama dengan permintaan itu); papan menampilkan alasannya dan Kanu menekan Render ulang lagi.
- Saat menandai "berjalan", tulis juga `reqAt` = `renderReq.at` kalau ada.

## Antrean: satu per satu, berurutan
- Satu kartu dikerjakan sampai tuntas (selesai atau gagal) sebelum kartu berikutnya dimulai. Jangan paralel.
- Kalau ada kartu lain yang berstatus `renderAuto.status == "berjalan"` dengan `at` kurang dari 40 menit lalu, tugas ini BERHENTI (kartu itu sedang dikerjakan tugas lain, yang akan melanjutkan antrean).
- Urutan antrean: kartu di kolom process diurut menurut `order` naik (yang paling atas dulu).
- Setelah satu kartu tuntas, ulangi `db_query` (kartu baru mungkin masuk) dan lanjutkan ke kartu berikutnya yang memenuhi syarat. Berhenti hanya kalau tidak ada lagi. Perbarui `renderAuto.at` kartu yang sedang berjalan di tiap tahap panjang (setelah ambil VO, setelah render frame) supaya tidak dianggap macet.

## Mengambil VO
Dokumen `vo/<idKartu>` berisi `data` (base64 mp3, bagian pertama), `n` (jumlah bagian), `size`. Kalau `n > 1`, ambil juga `vo/<idKartu>__p1` ... `__p<n-1>` (tiap satu berisi `data`) dan sambung berurutan. Pakai `db_get` dengan `as_file`, decode base64, tulis ke `vo.mp3`. Cek: ukuran byte harus sama dengan `voMeta.size`, dan `ffprobe` memberi durasi wajar (sekitar 15-45 dtk). Kalau tidak cocok, tandai gagal (jangan menebak).

## Membuat spec dari VO + naskah
1. Durasi VO `D` (ffprobe). Video: `dur = D + 0.4 + ~1.0` (VO mulai di detik 0,4; `mix2.py` menaruhnya di sana).
2. Waktu kalimat: `ffmpeg -i vo.mp3 -af silencedetect=noise=-38dB:d=0.18 -f null -`. Pecah `voScript` per tanda baca (titik, koma, tanda tanya) jadi frasa; cocokkan urutan frasa dengan segmen bicara di antara jeda. Kalau jumlahnya beda, gabungkan/pisahkan frasa pendek sesuai perkiraan jumlah suku kata. Waktu video = waktu VO + 0,4.
3. Bagi jadi 6-9 adegan (tiap adegan 2-5 dtk, 2-3 baris teks). Setiap baris `at` = awal frasa yang bersangkutan.
4. Tema dari kartu: `desain.tema` + `desain.nada` -> `tema` (huruf besar di depan, contoh "Hutan") dan `nada` ("terang"/"gelap"/"warna"). Tema yang ada: Hitam, Dreamy, Hutan, Amber, Delima, Lavender, Fancy, Samudra, Pasir. Kalau kombinasinya tidak ada, pakai Amber warna.
5. Format spec (lihat contoh): `{tema,nada,dur,fps:30,scenes:[{t0,t1,icon,mode,icAt,capAt,cap,fs,lines:[{s,at}],trOut?}],objs:[...]}`.
   - ikon: kalender, bukucek, cek, catatan, kilau, bagikan, mata, simpan, rak, buku, riwayat, target.
   - `fs`: 86 untuk 2 baris; 74-80 untuk 3 baris atau baris panjang. Satu baris maksimal ±22 huruf pada fs 86.
   - `cap`: caption kecil di bawah teks, santai, 1 kalimat pendek, muncul di `capAt`.
   - Objek (`objs`, tiap adegan maksimal satu, `scene` = indeks adegan, `t0` = awal adegan + 0,3 s, `t1` = akhir adegan):
     - `tumpukan` {y0:868}: buku rebah jatuh + kertas "hal. 40" (hook rak penuh).
     - `rak` {y0:820,B:706,sf:.97,cues:{beli,mulai,tamat,tamatIdx:[1,8],leanIdx:[0,2,4,6,7]}}: rak buku, cue dalam detik video.
     - `kalender` {c0,c1,ring}: kalender Desember dicoret.
     - `catatan` {notes:[{s,x,y,w,h,r,at,from:-1|1,fs?,strike?,tr?}]}: catatan tempel (teks pendek, `\n` untuk baris baru).
     - `stempel` {stampAt}: sampul dicap TAMAT + konfeti.
     - `angka` {cues:[a,b,c]}: angka berputar naik dan buku tamat.
     - `kartu` {}: tiga kartu siap unggah.
     - `target` {y0:860,to:10,fillAt,labelAt,label}: angka target dan bar.
     - `hp` {y0:860,layar:"beranda|catatan|rak|statistik",H:1000, pil?, pilAt?, chips?:[{s,x,y,at}]}: HP layar app. `pil` HANYA untuk bofu.
     - `isian` {dashAt,hwAt,pillAt}: teks tetap "Tahun ini kamu tamat..." (jangan dipakai kecuali cocok).
   - Pilih objek yang cocok dengan isi kalimat, bukan acak. Jangan memakai objek yang sama berturut-turut.
6. Cek visual: `node render.cjs spec.json out stills t1,t2,...` (min. 8 titik, di tengah tiap adegan dan sesudah teks muncul). Buka gambarnya (Read), pastikan tidak ada teks bertumpuk/terpotong, cap tidak menimpa objek. Perbaiki spec (turunkan `fs`, geser `y0`) sampai rapi.

## Render
```
cd reel-engine
node render.cjs spec.json fr all 2          # semua frame -> fr/f_00000.jpg + events.json (±40-60 dtk)
python3 mix2.py fr <dur> mix.wav vo.mp3     # butuh numpy+scipy
ffmpeg -y -framerate 30 -i fr/f_%05d.jpg -i mix.wav -t <dur> -c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -c:a aac -b:a 160k -af loudnorm=I=-17:TP=-1.5:LRA=9 -movflags +faststart out.mp4
```
Setup sesi baru: `cd renderer && npm ci` (kalau `playwright` belum ada), Chrome di `/usr/bin/google-chrome`. Cek 3 frame dari mp4 hasil (`ffmpeg -ss`) sebelum lanjut.

## Menyimpan hasil
1. Dorong mp4 ke repo ini: folder baru `reel-<kode>-<slug>-<tgl>/<kode>.mp4` (jalur baru tiap render ulang, hapus folder lama milik kartu itu). Commit + push. URL: `https://raw.githubusercontent.com/klikjonco-collab/tamatin-media/main/<folder>/<kode>.mp4`. Pastikan URL itu terbaca (curl -r 0-50 harus 206).
2. `upload_asset` mp4 ke artifact papan (slug `a6f8bf9d-cb72-4f20-8223-7f9edaa7b69f`) -> dapat `/_blob/<id>`.
3. `db_write` merge ke `cards/<id>` (pakai `ifVersion` terbaru; kalau 409, baca ulang dan ulangi):
   - `previews`: `[{"label":"Reel beranimasi sesuai desain Tamatin, tanpa logo (<tema nada>, <dur> dtk, dengan VO Kanu). <funnel>: <ringkasan aturan CTA>.","url":"/_blob/<id>","vo":true}]`
   - `reelA.videoUrl` (URL raw GitHub), `reelA.spec` (spec penuh), `reelA.footage` dan `reelA.scenes` (teks per adegan: "0-3,5 dtk | Motion/objek | Teks: ...").
   - `renderAuto`: `{"status":"selesai","voAt":<voMeta.at>,"at":<ms sekarang>,"dur":<dtk>,"tries":<n>}`
   - `job`: `{"k":"produksi","status":"selesai","msg":"","at":<ms>}`, `produksi`: `{"status":"jadi","at":<ms>}`
4. Kalau gagal di langkah mana pun: tulis `renderAuto: {"status":"gagal","voAt":<voMeta.at>,"msg":"<alasan singkat>","tries":<n+1>,"at":<ms>}` dan `job.msg` sama; jangan hapus preview lama kecuali VO memang belum ada.

## Laporan
Akhir jalan: satu kalimat per kartu yang diproses (kode, durasi, sukses/gagal). Kalau tidak ada kartu baru, cukup "tidak ada kartu baru di process".
