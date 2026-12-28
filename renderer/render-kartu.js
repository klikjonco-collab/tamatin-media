// Desain carousel Tamatin "kartu catatan" (25 Des 2026): kanvas 1080x1440 dari Kanu.
// Dipanggil dari render.js untuk kind "carousel" (kecuali data memuat "desainLama": true).
// slides[i]: {judul, sub, isi:[], poin:[], tanya, aksi, rata:"kiri"|"tengah", gambar:{...}}
//  gambar: {jenis:"produk", file:"hp-rak.webp"} | {jenis:"buku", judul, penulis, warna, teks}
//        | {jenis:"berita", sumber, tanggal, judul, src?} | {jenis:"foto", src, cap?}
const fs = require('fs'), path = require('path');
function load() { for (const p of ['playwright', '/opt/npm-tools/node_modules/playwright']) try { return require(p) } catch (e) {} throw new Error('playwright tidak ditemukan') }
const { chromium } = load();
const FD = 'node_modules/@fontsource/';
const W = 1080, H = 1440;
const REG = { x: 130, y: 340, w: 820, h: 990 };     // area tulis di dalam kartu kanvas
const C = { ink: '#1E2A4F', body: '#2B2F45', acc: '#B3202F', meta: '#7A6A52', soft: 'rgba(30,42,79,.12)' };
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = s => esc(s).replace(/\*([^*]+)\*/g, '<b class="k">$1</b>').replace(/\n/g, '<br>');
const CSS = `
@font-face{font-family:Caveat;font-weight:700;src:url(${FD}caveat/files/caveat-latin-700-normal.woff2)}
@font-face{font-family:Literata;font-weight:700;src:url(${FD}literata/files/literata-latin-700-normal.woff2)}
${[400, 500, 600, 700, 800].map(w => `@font-face{font-family:'Plus Jakarta Sans';font-weight:${w};src:url(${FD}plus-jakarta-sans/files/plus-jakarta-sans-latin-${w}-normal.woff2)}`).join('\n')}
*{box-sizing:border-box}body{margin:0}
.root{position:relative;width:${W}px;height:${H}px;overflow:hidden;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:${C.body}}
.bg{position:absolute;left:0;top:0;width:${W}px;height:${H}px}
.brand{position:absolute;left:160px;top:106px;font-weight:700;font-size:44px;line-height:52px;color:#1A1A1A;letter-spacing:-.01em}
.foot{position:absolute;left:0;right:0;top:1396px;text-align:center;font-weight:600;font-size:24px;color:${C.meta}}
.stage{justify-content:center;position:absolute;left:${REG.x}px;top:${REG.y}px;width:${REG.w}px;height:${REG.h}px;display:flex;flex-direction:column}
.stage.tengah{align-items:center;text-align:center}.stage.kiri{align-items:flex-start;text-align:left}
.txt{width:100%;display:flex;flex-direction:column;gap:26px}
.stage.tengah .txt{align-items:center}
h1{margin:0;font-family:Caveat,cursive;font-weight:700;line-height:1.08;color:${C.ink};letter-spacing:0;text-wrap:balance}
.k{font-weight:inherit;color:${C.acc}}
.sub{margin:0;font-weight:700;font-size:40px;line-height:1.3;color:${C.ink};text-wrap:pretty}
.isi{margin:0;font-weight:400;line-height:1.5;color:${C.body};text-wrap:pretty}
.isi .k{color:${C.acc};font-weight:700}
.tanya{margin:0;font-family:Caveat,cursive;font-weight:700;line-height:1.12;color:${C.ink};font-size:64px}
.poin{display:flex;flex-direction:column;gap:20px;width:100%}
.row{display:flex;gap:26px;align-items:flex-start;text-align:left}
.row .n{flex:none;width:64px;height:64px;border-radius:50%;background:${C.acc};color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:38px;margin-top:2px}
.row .t{font-weight:700;line-height:1.3;color:${C.body}}
.row .t .k{font-weight:700}
.aksi{display:inline-block;margin-top:6px;padding:20px 44px;border-radius:999px;background:${C.acc};color:#fff;font-weight:700;font-size:40px;line-height:1.25}
.aksi .k{color:#fff}
.vis{margin-top:auto;width:100%;display:none;align-items:center;justify-content:center;flex-direction:column}
.stage.nat .txt{margin-top:0}
.phone{padding:12px;border-radius:70px;background:#111;box-shadow:0 22px 40px rgba(0,0,0,.28)}.phone img{display:block;height:100%;width:auto;border-radius:58px}
.kartu img{display:block;height:100%;width:auto;border-radius:26px;box-shadow:0 22px 40px rgba(0,0,0,.22)}
.buku{display:flex;align-items:center;gap:28px;text-align:left;width:100%}
.buku .cv{flex:none;width:104px;height:156px;border-radius:6px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 8px 18px rgba(0,0,0,.25)}
.buku .cv i{flex:1;display:flex;align-items:center;justify-content:center}.buku .cv i b{width:54px;height:54px;border-radius:50%}
.buku .cv u{height:42px;background:#F6F2DF;text-decoration:none;padding:7px 8px;font-size:9px;font-weight:700;line-height:1.2;color:#1F3F4F}
.buku .jd{font-family:Literata,Georgia,serif;font-weight:700;font-size:40px;line-height:1.2;color:#1A1A1A}
.buku .pn{font-weight:400;font-size:30px;color:#6F6F6F;margin-top:6px}
.buku .tx{font-weight:600;font-size:26px;color:${C.body};margin-top:12px;line-height:1.4}
.berita{width:100%;background:#fff;border:2px solid ${C.soft};border-radius:26px;padding:30px 34px;text-align:left;box-shadow:0 14px 30px rgba(0,0,0,.10)}
.berita .sm{display:flex;justify-content:space-between;font-weight:800;font-size:22px;letter-spacing:.06em;text-transform:uppercase;color:${C.acc}}
.berita .sm span+span{color:${C.meta};letter-spacing:0;text-transform:none;font-weight:600}
.berita .hl{font-family:Literata,Georgia,serif;font-weight:700;font-size:36px;line-height:1.25;color:#1A1A1A;margin-top:14px}
.berita img{display:block;width:100%;height:240px;object-fit:cover;border-radius:16px;margin-bottom:20px}
.foto img{display:block;max-width:100%;max-height:100%;border-radius:22px;box-shadow:0 18px 36px rgba(0,0,0,.2)}
.foto .cp{font-weight:600;font-size:24px;color:${C.meta};margin-top:12px}

.stage.cta{left:100px;top:312px;width:880px;height:1050px;justify-content:flex-start;align-items:center;text-align:center}
.stage.cta .txt{align-items:center;gap:18px}
.stage.cta h1{font-size:64px}
.stage.cta .isi{font-size:40px;line-height:1.4}
.stage.cta .cukup{margin:6px 0 -4px;font-weight:700;font-size:40px;color:${C.ink}}
.stage.cta .poin{align-items:flex-start;width:auto;gap:12px}
.stage.cta .row .n{width:52px;height:52px;font-size:32px}
.stage.cta .row .t{font-size:40px}
.stage.cta .aksi{font-size:36px;padding:18px 40px;margin-top:8px}
.dev{position:relative;margin-top:auto;width:820px;height:380px;flex:none}
.lap{position:absolute;left:0;bottom:0;width:560px}
.lap .scr{width:560px;height:350px;border:12px solid #111;border-bottom-width:14px;border-radius:20px 20px 4px 4px;background:#f4f1e6;overflow:hidden;box-shadow:0 20px 36px rgba(0,0,0,.25)}
.lap .scr img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.lap .base{width:640px;height:18px;margin-left:-40px;background:linear-gradient(#cfd2d8,#9fa3ab);border-radius:2px 2px 18px 18px;box-shadow:0 8px 14px rgba(0,0,0,.2)}
.dev .s23{position:absolute;right:6px;bottom:6px;height:362px;width:173px;padding:7px 5px;border-radius:20px;background:linear-gradient(150deg,#3a3d43,#121316 55%,#2a2c31);border:1.5px solid #565a63;box-shadow:0 22px 38px rgba(0,0,0,.32),inset 0 0 0 1px rgba(255,255,255,.06)}
.dev .s23 .scn{position:relative;width:100%;height:100%;border-radius:15px;overflow:hidden;background:#000}
.dev .s23 .scn img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.dev .s23 .scn:after{content:'';position:absolute;left:50%;top:7px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:#0b0b0d;box-shadow:0 0 0 1.5px rgba(255,255,255,.12)}
.dev .s23 .pb{position:absolute;right:-4px;width:3px;border-radius:2px;background:linear-gradient(90deg,#565a63,#2a2c31)}
.dev .s23 .p1{top:96px;height:52px}.dev .s23 .p2{top:164px;height:34px}
`;
const COMP = [[/tamat|pamer|bukti|kartu/i, 'kartu-tamat.webp', 'kartu'], [/catat|poin|tulis|kalimat/i, 'hp-catatan.webp', 'phone'], [/rak|tumpuk|koleksi/i, 'hp-rak.webp', 'phone'], [/hari|target|streak|statistik|halaman/i, 'hp-statistik.webp', 'phone']];
function pickComp(sl) { const t = [sl.judul, sl.sub, (sl.isi || []).join(' '), (sl.poin || []).join(' '), sl.tanya, sl.aksi].join(' '); for (const [re, f, k] of COMP) if (re.test(t)) return [f, k]; return ['hp-beranda.webp', 'phone'] }
function visHtml(g) {
  if (!g) return '';
  const img = f => /^(https?:|file:|\/)/.test(f) ? f : `aset/${f}`;
  if (g.jenis === 'produk') { const k = /kartu/.test(g.file) ? 'kartu' : 'phone'; return `<div class="vis"><div class="${k}" data-h><img src="${img(g.file)}"></div></div>` }
  if (g.jenis === 'buku') { const w = g.warna || '#1F4E5F'; return `<div class="vis"><div class="buku"><div class="cv"><i style="background:${w}"><b style="background:${g.aksen || '#F2C14E'}"></b></i><u>${esc(g.judul)}</u></div><div><div class="jd">${esc(g.judul)}</div><div class="pn">${esc(g.penulis || '')}</div>${g.teks ? `<div class="tx">${rich(g.teks)}</div>` : ''}</div></div></div>` }
  if (g.jenis === 'berita') return `<div class="vis"><div class="berita">${g.src ? `<img src="${img(g.src)}">` : ''}<div class="sm"><span>${esc(g.sumber || '')}</span><span>${esc(g.tanggal || '')}</span></div><div class="hl">${rich(g.judul || '')}</div></div></div>`;
  if (g.jenis === 'foto') return `<div class="vis foto" data-h><img src="${img(g.src)}">${g.cap ? `<div class="cp">${esc(g.cap)}</div>` : ''}</div>`;
  return '';
}

function ctaHtml(sl, i, n, cfg) {
  const kanvas = sl.kanvas || ((i + cfg.mulai) % 2 ? 'krem' : 'putih');
  const lap = sl.laptop || 'laptop-rak.webp', hp = sl.hp || 'hp-beranda.webp';
  let t = '';
  if (sl.judul) t += `<h1>${rich(sl.judul)}</h1>`;
  (sl.isi || []).forEach(x => t += `<p class="isi">${rich(x)}</p>`);
  if (sl.cukup) t += `<p class="cukup">${esc(sl.cukup)}</p>`;
  if (sl.poin && sl.poin.length) t += `<div class="poin">${sl.poin.map((x, k) => `<div class="row"><span class="n">${k + 1}</span><span class="t">${rich(x)}</span></div>`).join('')}</div>`;
  if (sl.aksi) t += `<div class="aksi">${rich(sl.aksi)}</div>`;
  return `<div class="root"><img class="bg" src="aset/kanvas-${kanvas}.png"><div class="brand">Tamatin</div>
<div class="stage cta" data-first="0"><div class="txt">${t}</div><div class="dev"><div class="lap"><div class="scr"><img src="aset/${lap}" style="object-position:50% ${sl.laptopY == null ? 0 : sl.laptopY}%"></div><div class="base"></div></div><div class="s23"><i class="pb p1"></i><i class="pb p2"></i><div class="scn"><img src="aset/${hp}"></div></div></div></div><div class="foot">@tamatinbooks · ${i + 1}/${n}</div></div>`;
}
function slideHtml(sl, i, n, cfg) {
  if (sl.cta) return ctaHtml(sl, i, n, cfg);
  const kanvas = sl.kanvas || ((i + cfg.mulai) % 2 ? 'krem' : 'putih');
  const last = i === n - 1 && n > 2, first = i === 0;
  const hasPoin = sl.poin && sl.poin.length;
  const rata = sl.rata ? (/te?ngah|center/i.test(sl.rata) ? 'tengah' : 'kiri') : (first || last ? 'tengah' : hasPoin || (sl.isi || []).length > 2 ? 'kiri' : (i % 2 ? 'tengah' : 'kiri'));
  let g = sl.gambar;
  if (!g && last && sl.aksi) { const [f, k] = pickComp(sl); g = { jenis: 'produk', file: f } }
  let t = '';
  const subH = sl.sub ? `<p class="sub">${rich(sl.sub)}</p>` : '';
  if (sl.subAtas) t += subH;
  if (sl.judul) t += `<h1 data-t>${rich(sl.judul)}</h1>`;
  if (!sl.subAtas) t += subH;
  (sl.isi || []).forEach(x => t += `<p class="isi" data-b>${rich(x)}</p>`);
  if (hasPoin) t += `<div class="poin">${sl.poin.map((x, k) => `<div class="row"><span class="n">${k + 1}</span><span class="t" data-b>${rich(x)}</span></div>`).join('')}</div>`;
  if (sl.tanya) t += `<p class="tanya" data-t>${rich(sl.tanya)}</p>`;
  if (sl.aksi) t += `<div class="aksi">${rich(sl.aksi)}</div>`;
  const vert = (first && !g) || (!g && !hasPoin && (sl.isi || []).join('').length < 260) ? 'center' : 'top';
  return `<div class="root"><img class="bg" src="aset/kanvas-${kanvas}.png"><div class="brand">Tamatin</div>
<div class="stage ${rata}" data-v="${vert}" data-first="${first ? 1 : 0}"><div class="txt">${t}</div>${visHtml(g)}</div><div class="foot">@tamatinbooks · ${i + 1}/${n}</div></div>`;
}
module.exports = async function (cfg0, inp, outDir) {
  const items = cfg0.slides || [];
  let seed = 0; String(cfg0.id || inp).split('').forEach(c => seed = (seed * 31 + c.charCodeAt(0)) >>> 0);
  const mulai = cfg0.mulai === 'krem' || cfg0.mulai === 'terang' ? 1 : cfg0.mulai === 'putih' || cfg0.mulai === 'gelap' ? 0 : seed % 2;
  const cfg = { mulai };
  const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => fs.existsSync(p));
  const b = await chromium.launch(Object.assign({ args: ['--no-sandbox', '--allow-file-access-from-files'] }, exe ? { executablePath: exe } : {}));
  const pg = await b.newPage({ viewport: { width: W, height: H } });
  const tmp = path.join(__dirname, '_k.html');
  for (let i = 0; i < items.length; i++) {
    fs.writeFileSync(tmp, `<!doctype html><meta charset=utf-8><style>${CSS}</style>${slideHtml(items[i], i, items.length, cfg)}`);
    await pg.goto('file://' + tmp); await pg.evaluate(() => document.fonts.ready);
    const info = await pg.evaluate((REGH) => {
      const st = document.querySelector('.stage'), tx = st.querySelector('.txt'), vis = st.querySelector('.vis');
      const first = st.dataset.first === '1';
      // ukuran tetap sesuai arahan Kanu (25 Des 2026): hook cover 96px, judul slide 64px bold, isi materi regular 48px,
      // poin bold 48px dengan nomor di lingkaran merah, sub judul 40px bold. Tidak diubah otomatis.
      const ts = first ? 96 : 64, bs = 48;
      if (st.classList.contains('cta')) return { ts: 64, bs: 40, th: tx.offsetHeight, shown: true, overflow: tx.offsetHeight + 380 + 30 > 1050 };
      st.querySelectorAll('[data-t]').forEach(e => e.style.fontSize = (e.classList.contains('tanya') ? 64 : ts) + 'px');
      st.querySelectorAll('[data-b]').forEach(e => e.style.fontSize = bs + 'px');
      const minVis = vis ? (vis.querySelector('.buku,.berita') ? 190 : 380) : 0, gap = 36;
      const th = tx.offsetHeight; let vh = 0, shown = false;
      if (vis) {
        const avail = REGH - th - gap;
        if (avail >= minVis) {
          vis.style.display = 'flex'; vh = Math.min(avail, vis.querySelector('.buku,.berita') ? 330 : 640);
          const d = vis.querySelector('[data-h]'); if (d) d.style.height = vh + 'px'; else if (vis.hasAttribute('data-h')) vis.style.height = vh + 'px';
          shown = true;
        }
      }
      const total = th + (shown ? gap + vh : 0);
      if (shown) { vis.style.marginTop = gap + 'px'; }
      return { ts, bs, th, shown, overflow: th > REGH };
    }, REG.h);
    await pg.screenshot({ path: path.join(outDir, String(i + 1).padStart(2, '0') + '.png'), clip: { x: 0, y: 0, width: W, height: H } });
    if (info.overflow) console.warn('slide', i + 1, 'teks melebihi kartu');
    if (items[i].gambar && !info.shown) console.warn('slide', i + 1, 'gambar tidak muat, dilewati');
    console.log('slide', i + 1, JSON.stringify(info));
  }
  fs.unlinkSync(tmp); await b.close(); console.log('carousel kartu-catatan jumlah', items.length);
};
