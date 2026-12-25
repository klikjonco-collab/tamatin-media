import type {Plan, SceneSpec} from './Reel';
const k = (t: number, kk: string, g = 0.4) => ({t, k: kk, g});

/* A3 · tofu · Pasir gelap · "Catatan bacaanmu masih tersebar di chat sendiri?" */
const a3: Plan = {
  id: 'a3', tema: 'pasir', nada: 'gelap', dur: 27.0,
  scenes: [
    {t0: 0, t1: 3.2, v: 'ChatSelf', texts: [{s: 'Catatan bacaanmu masih *nyebar* di chat sendiri?', at: 0.5, y: 250, size: 94}],
      sfx: [0.75, 1.01, 1.27, 1.53, 1.79, 2.05, 2.31, 2.57].map((t) => k(t, 'tick', 0.22))},
    {t0: 3.2, t1: 7.2, enter: 'up', v: 'ThreeTiles', vp: {a: 3.39, b: 4.44, c: 5.62},
      texts: [{s: 'Satu di *notes*,', at: 3.5, y: 250, size: 84}, {s: 'satu di *galeri*,', at: 4.55, y: 346, size: 84}, {s: 'satu lagi di *kepala*.', at: 5.72, y: 442, size: 84}],
      sfx: [k(3.4, 'pop', 0.5), k(4.45, 'pop', 0.5), k(5.63, 'pop', 0.5)]},
    {t0: 7.2, t1: 9.7, enter: 'left', tone: 'alt', v: 'ReaderCheck', vp: {chk: 8.55},
      texts: [{s: 'Masalahnya bukan kamu *males* baca.', at: 7.45, y: 250, size: 98}], sfx: [k(8.56, 'chime', 0.6)]},
    {t0: 9.7, t1: 14.8, enter: 'fade', v: 'FadingProgress', vp: {b: 10.55, c: 13.1},
      texts: [{s: 'Progresmu nggak kelihatan,', at: 9.95, y: 250, size: 86, hide: 11.5}, {s: 'dan yang nggak kelihatan itu *gampang ditinggalin.*', at: 11.7, y: 250, size: 86}],
      sfx: [0, 1, 2, 3, 4, 5, 6].map((i) => k(13.35 + i * 0.22, 'thud', 0.25))},
    {t0: 14.8, t1: 19.85, enter: 'right', tone: 'alt', v: 'Converge', vp: {a: 15.55, b: 16.74, c: 17.76},
      texts: [{s: 'Tamatin nyatuin', at: 15.0, y: 250, size: 92}, {s: 'di *satu tempat.*', at: 17.7, y: 350, size: 92}],
      sfx: [k(15.0, 'pop', 0.5), k(15.56, 'pop', 0.5), k(16.75, 'pop', 0.5), k(17.77, 'pop', 0.5)]},
    {t0: 19.85, t1: 24.85, enter: 'up', v: 'PollQ', vp: {h1: 22.5, h2: 23.19, h3: 23.96},
      texts: [{s: 'Catatan bacaanmu *paling banyak* nyebar di mana?', at: 20.1, y: 250, size: 84}],
      sfx: [k(22.5, 'tick', 0.5), k(23.19, 'tick', 0.5), k(23.96, 'tick', 0.5)]},
    {t0: 24.85, t1: 27.0, enter: 'left', tone: 'alt', v: 'CommentCTA', vp: {a: 25.3},
      texts: [{s: 'Tulis di *komentar*, ya.', at: 25.05, y: 270, size: 84, x: 40, w: 1000, align: 'center'}],
      sfx: [k(25.3, 'pop', 0.5), k(25.8, 'pop', 0.5), k(26.3, 'chime', 0.6)]},
  ],
};

/* A4 · mofu · Samudra terang · "Satu poin sebelum tidur" */
const a4: Plan = {
  id: 'a4', tema: 'samudra', nada: 'terang', dur: 32.6,
  scenes: [
    {t0: 0, t1: 5.3, tone: 'alt', v: 'NightRoom', vp: {lamp: 1.7},
      texts: [{s: 'Sebelum *tidur*,', at: 0.45, y: 260, size: 124, hide: 1.55}, {s: 'ada satu kebiasaan *kecil* yang bikin bacaan kita lebih *nempel*.', at: 1.7, y: 260, size: 88}],
      sfx: [k(1.65, 'tick', 0.6), k(1.75, 'chime', 0.35)]},
    {t0: 5.3, t1: 6.75, enter: 'up', v: 'BookClosing', vp: {c: 5.6}, texts: [{s: 'Tutup *bukumu*.', at: 5.55, y: 270, size: 124, align: 'center'}], sfx: [k(6.25, 'thud', 0.5)]},
    {t0: 6.75, t1: 11.9, enter: 'left', v: 'NotebookWrite', vp: {a: 9.1, b: 11.4},
      texts: [{s: 'Terus tulis *satu poin* aja,', at: 6.95, y: 250, size: 96}, {s: 'satu kalimat soal apa yang baru kamu dapet hari ini.', at: 8.8, y: 480, size: 54, weight: 500, color: 'ink2'}],
      sfx: [k(9.1, 'swish', 0.4), k(11.5, 'chime', 0.4)]},
    {t0: 11.9, t1: 14.4, enter: 'up', tone: 'alt', v: 'NoNeed', vp: {a: 12.75, b: 13.8},
      texts: [{s: 'Nggak perlu *rapi*,', at: 12.1, y: 250, size: 100}, {s: 'nggak perlu *panjang*.', at: 13.17, y: 360, size: 100}],
      sfx: [k(12.78, 'stamp', 0.5), k(13.83, 'stamp', 0.5)]},
    {t0: 14.4, t1: 18.75, enter: 'right', v: 'WeekNotes', vp: {cal: 14.7, list: 16.2, re: 17.7},
      texts: [{s: 'Seminggu kemudian,', at: 14.6, y: 250, size: 84}, {s: 'poin-poin itu jadi *catatan* yang bisa *dibaca ulang*.', at: 16.1, y: 360, size: 66, weight: 600}],
      sfx: [0, 1, 2, 3, 4, 5, 6].map((i) => k(14.75 + i * 0.14, 'tick', 0.22)).concat([k(16.25, 'swish', 0.35), k(17.75, 'pop', 0.5)])},
    {t0: 18.75, t1: 22.0, enter: 'fade', tone: 'alt', v: 'Recall', vp: {pop: 20.6},
      texts: [{s: 'Bacaan yang hampir *lupa*,', at: 18.95, y: 250, size: 92, hide: 20.4}, {s: 'muncul lagi di *kepala*.', at: 20.5, y: 250, size: 98}],
      sfx: [k(20.62, 'chime', 0.6), k(20.62, 'pop', 0.4)]},
    {t0: 22.0, t1: 26.7, enter: 'up', v: 'AppKilas', vp: {a: 24.6, k: 25.45},
      texts: [{s: 'Kalau mau nyimpen di *satu tempat*,', at: 22.2, y: 250, size: 84}],
      sfx: [k(22.4, 'pop', 0.4), k(24.62, 'pop', 0.5), k(25.47, 'chime', 0.5)]},
    {t0: 26.7, t1: 32.6, enter: 'left', tone: 'alt', v: 'LampOffCTA', vp: {off: 28.6, pill: 30.6},
      texts: [{s: 'Malam ini, *satu poin* dulu.', at: 26.95, y: 250, size: 112, hide: 29.0}, {s: 'Kalau mau nyimpen semuanya,', at: 29.15, y: 280, size: 80}],
      sfx: [k(28.62, 'thud', 0.4), k(30.65, 'pop', 0.6), k(30.8, 'chime', 0.5)]},
  ],
};

/* R2 · bofu · Dreamy warna · "Pamerin buktinya" */
const r2: Plan = {
  id: 'r2', tema: 'dreamy', nada: 'warna', dur: 28.5,
  scenes: [
    {t0: 0, t1: 2.95, v: 'CoverVsInside', vp: {open: 1.85},
      texts: [{s: 'Pamer *sampulnya*,', at: 0.5, y: 250, size: 112, hide: 1.75}, {s: 'atau *isinya*?', at: 1.9, y: 250, size: 124}], sfx: [k(1.9, 'swish', 0.5), k(2.5, 'pop', 0.5)]},
    {t0: 2.95, t1: 9.55, enter: 'up', v: 'KartuIsi', vp: {a: 6.43, b: 7.64, c: 8.45},
      texts: [{s: 'Kartu tamat keisi dari *catatan bacamu*:', at: 3.3, y: 250, size: 80}],
      sfx: [k(3.25, 'pop', 0.5), k(6.45, 'tick', 0.6), k(7.66, 'tick', 0.6), k(8.47, 'tick', 0.6), k(9.4, 'chime', 0.4)]},
    {t0: 9.55, t1: 14.9, enter: 'left', tone: 'alt', v: 'FotoVsBukti', vp: {x: 11.3, bukti: 13.4},
      texts: [{s: 'Yang kamu pamerin bukan *sekadar foto sampul*,', at: 9.95, y: 250, size: 78, hide: 12.9}, {s: 'tapi *bukti* kamu beneran baca.', at: 13.0, y: 250, size: 94}],
      sfx: [k(11.3, 'swish', 0.5), k(13.4, 'stamp', 0.7), k(13.7, 'chime', 0.5)]},
    {t0: 14.9, t1: 17.95, enter: 'up', v: 'TandaiTamat', vp: {tap: 15.75, fly: 16.5},
      texts: [{s: 'Tinggal *tandai tamat*,', at: 15.2, y: 250, size: 96, hide: 16.35}, {s: 'kartunya siap *diunggah*.', at: 16.45, y: 250, size: 96}],
      sfx: [k(15.78, 'tick', 0.7), k(16.5, 'swish', 0.6), k(17.3, 'chime', 0.5)]},
    {t0: 17.95, t1: 20.0, enter: 'right', tone: 'alt', v: 'NineThemes', vp: {a: 18.3},
      texts: [{s: 'Ada *sembilan* pilihan warna.', at: 18.1, y: 250, size: 92}],
      sfx: [0, 1, 2, 3, 4].map((i) => k(18.32 + i * 0.11, 'pop', 0.35))},
    {t0: 20.0, t1: 23.0, enter: 'up', v: 'BayarSekali', vp: {once: 20.5, no: 21.5},
      texts: [{s: 'Bayar *sekali* aja,', at: 20.15, y: 250, size: 100}, {s: 'tanpa *tagihan bulanan*.', at: 21.45, y: 365, size: 92}],
      sfx: [k(20.52, 'pop', 0.7), k(20.55, 'chime', 0.4)].concat([0, 1, 2, 3, 4, 5].map((i) => k(21.55 + i * 0.14, 'tick', 0.3)))},
    {t0: 23.0, t1: 28.5, enter: 'fade', tone: 'alt', v: 'TaglineCTA', vp: {fan: 23.3, cta: 25.85, url: 26.95},
      texts: [{s: 'Tamatin *bukunya*.', at: 23.2, y: 250, size: 92}, {s: 'Pamerin *buktinya*.', at: 24.4, y: 370, size: 92}],
      sfx: [k(23.3, 'pop', 0.5), k(23.45, 'pop', 0.5), k(23.6, 'pop', 0.5), k(25.9, 'pop', 0.7), k(27.0, 'chime', 0.5)]},
  ],
};

/* R3 · mofu · Hutan warna · "Biar isinya nempel" */
const r3: Plan = {
  id: 'r3', tema: 'hutan', nada: 'warna', dur: 27.4,
  scenes: [
    {t0: 0, t1: 3.5, v: 'BookFading', vp: {fade: 1.75},
      texts: [{s: 'Bukunya *tamat*,', at: 0.45, y: 250, size: 108, hide: 1.55}, {s: 'isinya jangan ikut *ilang*.', at: 1.7, y: 250, size: 108}], sfx: [k(1.1, 'chime', 0.5), k(1.8, 'swish', 0.4)]},
    {t0: 3.5, t1: 6.05, enter: 'up', tone: 'alt', v: 'Gampang', vp: {on: 3.75, a: 4.95, b: 5.75},
      texts: [{s: 'Caranya *gampang*:', at: 3.65, y: 250, size: 98}], sfx: [k(3.8, 'tick', 0.7), k(4.97, 'pop', 0.5), k(5.77, 'pop', 0.5)]},
    {t0: 6.05, t1: 11.0, enter: 'left', v: 'StickyWrite', vp: {c0: 6.4, c1: 7.4, w0: 7.55, w1: 8.5, un: 9.1, wig: 10.0},
      texts: [{s: 'Catat *nomor halaman*', at: 6.2, y: 250, size: 94, hide: 7.45}, {s: 'sama *satu kalimat* aja.', at: 7.55, y: 250, size: 94, hide: 8.95}, {s: 'Satu kalimat, nggak perlu *rapi*.', at: 9.0, y: 250, size: 94}],
      sfx: [0, 1, 2, 3, 4, 5].map((i) => k(6.45 + i * 0.16, 'tick', 0.25)).concat([k(7.6, 'swish', 0.4), k(9.15, 'pop', 0.5), k(10.02, 'tick', 0.5)])},
    {t0: 11.0, t1: 15.85, enter: 'up', tone: 'alt', v: 'PileToList', vp: {pile: 11.3, list: 13.7, read: 14.55},
      texts: [{s: 'Lama-lama, *numpuk*.', at: 11.2, y: 250, size: 104, hide: 13.55}, {s: 'Jadi *catatan* yang bisa *dibaca ulang*.', at: 13.7, y: 250, size: 84}],
      sfx: [0, 1, 2, 3, 4, 5].map((i) => k(11.4 + i * 0.2, 'thud', 0.3)).concat([k(13.7, 'swish', 0.6), k(14.55, 'tick', 0.5)])},
    {t0: 15.85, t1: 20.6, enter: 'right', v: 'DailyRecall', vp: {b0: 18.0},
      texts: [{s: 'Kalau mau nyimpen di *satu tempat*,', at: 16.05, y: 250, size: 80, hide: 17.5}, {s: 'Tamatin munculin lagi *satu poin lamamu* tiap hari.', at: 17.7, y: 250, size: 76}],
      sfx: [0, 1, 2, 3, 4].map((i) => k(18.02 + i * 0.52, 'pop', 0.45))},
    {t0: 20.6, t1: 24.0, enter: 'up', tone: 'alt', v: 'PageAsk', vp: {c0: 22.95},
      texts: [{s: 'Hari ini kamu sampai *halaman berapa*?', at: 20.8, y: 250, size: 88}],
      sfx: [0, 1, 2, 3, 4].map((i) => k(22.97 + i * 0.3, 'pop', 0.4))},
    {t0: 24.0, t1: 27.4, enter: 'left', v: 'BioCTA', vp: {a: 25.3},
      texts: [{s: 'Mau nyoba *Tamatin*?', at: 24.2, y: 270, size: 112, align: 'center'}], sfx: [k(25.32, 'pop', 0.7), k(25.4, 'chime', 0.5)]},
  ],
};
export const PLANS: Record<string, Plan> = {a3, a4, r2, r3};
