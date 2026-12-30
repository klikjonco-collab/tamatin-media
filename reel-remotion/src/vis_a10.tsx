import React from 'react';
import {Img, staticFile} from 'remotion';
import {Ic, Phone, Screen, Cover, ez, pop, E_IO, E_OUT, E_BACK, rnd, SANS, SERIF, VProps, W} from './lib';

/* A10 (w2c) · BOFU · hard selling anti-langganan, bayar sekali */

/* adegan 1: notifikasi tagihan langganan menumpuk, lalu dicoret bersih */
const NOTIF = ['Langganan aplikasi A diperpanjang', 'Langganan aplikasi B diperpanjang', 'Tagihan langganan bulan ini', 'Langganan aplikasi C diperpanjang', 'Pembayaran otomatis berhasil'];
export const W2cBills: React.FC<VProps> = ({t, T, p, L}) => {
  const clr = L(p.clear);
  const out = ez(t, clr + 0.05, clr + 0.7, E_IO);
  const big = pop(t, clr, 0.55);
  return (
    <>
      {NOTIF.map((s, i) => {
        const at = 1.0 + i * 0.5, q = pop(t, at, 0.5), o = ez(t, at, at + 0.18);
        const rot = (i % 2 ? 1 : -1) * (0.6 + (i % 3) * 0.4);
        return (
          <div key={i} style={{position: 'absolute', left: 90, top: 620 + i * 168, width: 900, height: 140, borderRadius: 38, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 24px 44px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', boxSizing: 'border-box', color: T.ink,
            opacity: o * (1 - out), translate: `${(1 - q) * (i % 2 ? 280 : -280)}px ${-30 * out}px`, rotate: `${rot * (1 - out)}deg`, scale: String((0.9 + 0.1 * q) * (1 - 0.1 * out))}}>
            <div style={{width: 74, height: 74, borderRadius: 22, background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}><Ic n="repeat" s={42} w={2.4} /></div>
            <div style={{flex: 1}}>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 38, lineHeight: 1.15}}>{s}</div>
              <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 28, color: T.ink2, marginTop: 6}}>baru saja</div>
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 340, top: 840, width: 400, height: 400, borderRadius: 200, background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(big), opacity: ez(t, clr, clr + 0.15), boxShadow: '0 40px 80px rgba(0,0,0,0.3)'}}>
        <Ic n="x" s={220} w={2.6} />
      </div>
    </>
  );
};

/* adegan 2: logo dan nama Tamatin muncul saat disebut */
export const W2cLogo: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.at), q = pop(t, a, 0.7), glow = ez(t, a, a + 1.0);
  const sweep = ez(t, a + 0.5, a + 1.3, E_OUT);
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 640, width: 800, height: 800, borderRadius: 400, background: `radial-gradient(circle, ${T.accent}55, transparent 66%)`, opacity: glow}} />
      <Img src={staticFile(`aset/logo-${T.dark ? 'putih' : 'gelap'}.png`)} style={{position: 'absolute', left: 150, top: 840, width: 780, height: 780 * 238 / 1126, opacity: ez(t, a, a + 0.2), scale: String(0.7 + 0.3 * q), translate: `0 ${(1 - q) * 40}px`}} />
      <div style={{position: 'absolute', left: 190, top: 1090, width: 700 * sweep, height: 10, borderRadius: 5, background: T.accent}} />
    </>
  );
};

/* adegan 3: tampilan app berganti mengikuti fitur, lalu semuanya berbaris di satu aplikasi */
const FEAT: {n: 'rak' | 'beranda' | 'statistik' | 'catatan'; ic: string; label: string; k: 'a' | 'b' | 'c' | 'd'}[] = [
  {n: 'rak', ic: 'book', label: 'Koleksi buku', k: 'a'}, {n: 'beranda', ic: 'spark', label: 'Target harian', k: 'b'},
  {n: 'statistik', ic: 'flame', label: 'Streak', k: 'c'}, {n: 'catatan', ic: 'note', label: 'Catatan bacaan', k: 'd'},
];
export const W2cFeatures: React.FC<VProps> = ({t, T, p, L}) => {
  const e = L(p.e), mv = ez(t, e, e + 0.7, E_IO);
  const times = FEAT.map((f) => L(p[f.k]));
  const px = 310 - 250 * mv, sc = 1 - 0.06 * mv;
  return (
    <>
      <Phone w={460} style={{left: px, top: 560, scale: String(sc), transformOrigin: '50% 0'}}>
        {FEAT.map((f, i) => {
          const a = times[i], nx = i < FEAT.length - 1 ? times[i + 1] : 1e9;
          const inn = ez(t, a, a + 0.4, E_OUT), outp = ez(t, nx, nx + 0.3);
          return <div key={i} style={{position: 'absolute', inset: 0, opacity: inn * (1 - outp), translate: `${(1 - inn) * 90}px 0`}}><Screen n={f.n} /></div>;
        })}
      </Phone>
      {FEAT.map((f, i) => {
        const a = times[i], nx = i < FEAT.length - 1 ? times[i + 1] : e - 0.1;
        const inn = pop(t, a, 0.4), outp = ez(t, nx, nx + 0.25);
        return (
          <div key={'c' + i} style={{position: 'absolute', left: 300, top: 400, display: 'flex', alignItems: 'center', gap: 16, padding: '20px 34px', borderRadius: 9999, background: T.ink, color: T.bg, fontFamily: SANS, fontWeight: 600, fontSize: 40, whiteSpace: 'nowrap', opacity: Math.min(1, inn * 2) * (1 - outp) * (1 - mv), scale: String(0.8 + 0.2 * inn)}}>
            <Ic n={f.ic} s={44} w={2.2} />{f.label}
          </div>
        );
      })}
      {FEAT.map((f, i) => {
        const a = e + 0.2 + i * 0.22, q = pop(t, a, 0.45);
        return (
          <div key={'l' + i} style={{position: 'absolute', left: 580, top: 690 + i * 150, width: 430, height: 118, borderRadius: 34, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 18px 36px rgba(0,0,0,0.16)', display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', boxSizing: 'border-box', color: T.ink, opacity: ez(t, a, a + 0.2), translate: `${(1 - q) * 160}px 0`}}>
            <Ic n={f.ic} s={46} w={2.2} c={T.accent} />
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36, flex: 1}}>{f.label}</div>
            <Ic n="check" s={40} w={3} c={T.accent} />
          </div>
        );
      })}
    </>
  );
};

/* adegan 4: ketik judul, data penulis dan sampul terisi sendiri */
export const W2cAutofill: React.FC<VProps> = ({t, T, p, L}) => {
  const ty = L(p.type), fl = L(p.fill), cd = L(p.card);
  const title = 'Laskar Pelangi';
  const n = Math.round(title.length * ez(t, ty, ty + 0.85, (x: number) => x));
  const caret = Math.floor(t * 3) % 2 === 0 && t < fl + 0.1;
  const f1 = ez(t, fl, fl + 0.5), f2 = pop(t, cd, 0.6);
  return (
    <>
      <div style={{position: 'absolute', left: 84, top: 600, width: 912, height: 130, borderRadius: 30, background: T.panel, border: `3px solid ${T.accent}`, boxShadow: '0 22px 44px rgba(0,0,0,0.16)', display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px', boxSizing: 'border-box', color: T.ink, opacity: ez(t, 0.05, 0.4), translate: `0 ${(1 - ez(t, 0.05, 0.5, E_OUT)) * 40}px`}}>
        <Ic n="search" s={52} w={2.2} c={T.accent} />
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 56, color: T.ink}}>{title.slice(0, n)}{caret ? '|' : ''}</div>
      </div>
      <div style={{position: 'absolute', left: 84, top: 800, width: 912, display: 'flex', gap: 34}}>
        <div style={{opacity: f2, scale: String(0.7 + 0.3 * f2), translate: `0 ${(1 - f2) * 60}px`, transformOrigin: '0 0'}}><Cover w={330} /></div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 26, paddingTop: 24}}>
          {[['Judul', 'Laskar Pelangi', 0], ['Penulis', 'Andrea Hirata', 0.25], ['Sampul', 'Terisi otomatis', 0.5]].map(([k, v, d], i) => {
            const a = fl + (d as number), q = ez(t, a, a + 0.45, E_OUT);
            return (
              <div key={i} style={{height: 150, borderRadius: 30, background: T.panel, border: `2px solid ${T.line}`, padding: '22px 28px', boxSizing: 'border-box', color: T.ink, opacity: q, translate: `${(1 - q) * 70}px 0`, position: 'relative', overflow: 'hidden'}}>
                <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 28, color: T.ink2}}>{k}</div>
                <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, marginTop: 8}}>{v}</div>
                <div style={{position: 'absolute', inset: 0, background: `${T.accent}33`, opacity: 1 - ez(t, a + 0.3, a + 0.9)}} />
                <div style={{position: 'absolute', right: 24, top: 22, opacity: ez(t, a + 0.35, a + 0.6)}}><Ic n="check" s={40} w={3.2} c={T.accent} /></div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 84, top: 1370, fontFamily: SANS, fontWeight: 600, fontSize: 40, color: T.ink2, opacity: f1}}>Tanpa mengetik data satu per satu.</div>
    </>
  );
};

/* adegan 5: ISBN dipindai lalu dicoret, tidak diperlukan */
export const W2cBarcode: React.FC<VProps> = ({t, T, p, L}) => {
  const sc = L(p.scan), x = L(p.x);
  const card = pop(t, 0.1, 0.55);
  const bars = Array.from({length: 46}, (_, i) => 3 + Math.floor(rnd('w2c' + i) * 9));
  let acc = 0;
  const beam = ((t - sc) / 0.55) % 2, bpos = beam < 1 ? beam : 2 - beam;
  const beamOn = t > sc && t < x ? 1 : 0;
  const strike = ez(t, x, x + 0.45, E_OUT), stamp = pop(t, x + 0.1, 0.5);
  const dim = 1 - 0.55 * ez(t, x + 0.15, x + 0.6);
  return (
    <>
      <div style={{position: 'absolute', left: 130, top: 660, width: 820, height: 560, borderRadius: 44, background: '#FFFFFF', boxShadow: '0 40px 80px rgba(0,0,0,0.25)', scale: String(0.85 + 0.15 * card), opacity: card * dim, overflow: 'hidden', padding: '56px 60px', boxSizing: 'border-box'}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, color: '#2b2b2b'}}>ISBN</div>
        <div style={{display: 'flex', height: 270, marginTop: 24, alignItems: 'stretch'}}>
          {bars.map((w, i) => { acc += w; return <div key={i} style={{width: w, marginRight: 3 + (i % 3), background: i % 2 ? 'transparent' : '#111'}} />; })}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, color: '#444', letterSpacing: 6, marginTop: 18}}>978 602 0000 000</div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 130 + bpos * 330, height: 8, borderRadius: 4, background: '#E62662', boxShadow: '0 0 30px #E62662', opacity: beamOn}} />
      </div>
      <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}} viewBox={`0 0 ${W} 1920`}>
        <line x1={170} y1={700} x2={170 + 740 * strike} y2={700 + 480 * strike} stroke={T.accent} strokeWidth={26} strokeLinecap="round" />
        <line x1={910} y1={700} x2={910 - 740 * strike} y2={700 + 480 * strike} stroke={T.accent} strokeWidth={26} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: 340, top: 1300, width: 400, height: 110, borderRadius: 9999, background: T.ink, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: SANS, fontWeight: 700, fontSize: 44, scale: String(stamp), opacity: ez(t, x + 0.1, x + 0.25)}}>
        <Ic n="check" s={48} w={3} />Nggak perlu
      </div>
    </>
  );
};

/* adegan 6: data tersimpan di perangkat dan Google Drive */
export const W2cStorage: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), b = L(p.b), c = L(p.chk);
  const lf = pop(t, a, 0.55), rt = pop(t, b, 0.55), ck = pop(t, c, 0.5);
  const dots = Array.from({length: 7}, (_, i) => ({i, ph: ((t - b - 0.3) * 0.9 + i / 7) % 1}));
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 700, opacity: lf, scale: String(0.8 + 0.2 * lf), transformOrigin: '50% 50%'}}>
        <Phone w={250} style={{position: 'relative'}}><Screen n="rak" /></Phone>
      </div>
      <div style={{position: 'absolute', left: 90, top: 1280, width: 250, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 36, color: T.ink, opacity: lf}}>Perangkatmu</div>
      <div style={{position: 'absolute', left: 700, top: 760, width: 300, height: 300, borderRadius: 80, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.accent, opacity: rt, scale: String(0.8 + 0.2 * rt)}}>
        <svg width={190} height={190} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7z" /></svg>
      </div>
      <div style={{position: 'absolute', left: 700, top: 1100, width: 300, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 36, color: T.ink, opacity: rt}}>Google Drive</div>
      <div style={{position: 'absolute', left: 380, top: 905, width: 280, height: 0, borderTop: `6px dashed ${T.line}`, opacity: rt}} />
      {dots.map(({i, ph}) => (
        <div key={i} style={{position: 'absolute', left: 380 + 260 * ph, top: 893, width: 26, height: 26, borderRadius: 13, background: T.accent, opacity: ez(t, b + 0.3, b + 0.5) * Math.sin(Math.PI * ph) * (1 - ez(t, c + 0.6, c + 0.9))}} />
      ))}
      <div style={{position: 'absolute', left: 340, top: 1320, width: 400, height: 120, borderRadius: 9999, background: T.ink, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, fontFamily: SANS, fontWeight: 700, fontSize: 46, scale: String(ck), opacity: ez(t, c, c + 0.15)}}>
        <Ic n="check" s={52} w={3.2} />Data aman
      </div>
    </>
  );
};

/* adegan 7: bayar sekali, dua belas bulan tanpa tagihan */
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export const W2cPayOnce: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), b = L(p.b), q = pop(t, a, 0.6);
  return (
    <>
      <div style={{position: 'absolute', left: 340, top: 600, width: 400, height: 400, borderRadius: 200, background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 210, letterSpacing: '-0.04em', scale: String(q), opacity: ez(t, a, a + 0.15), boxShadow: '0 40px 80px rgba(0,0,0,0.25)'}}>1×</div>
      {BULAN.map((m, i) => {
        const at = b + i * 0.06, k = pop(t, at, 0.4), x = ez(t, at + 0.35, at + 0.7, E_OUT);
        return (
          <div key={i} style={{position: 'absolute', left: 84 + (i % 4) * 232, top: 1100 + Math.floor(i / 4) * 150, width: 208, height: 124, borderRadius: 30, background: T.panel, border: `2px solid ${T.line}`, color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: SANS, fontWeight: 700, fontSize: 40, opacity: ez(t, at, at + 0.2), scale: String(0.8 + 0.2 * k), position: 'absolute', overflow: 'hidden'}}>
            <Ic n="repeat" s={38} w={2.2} c={T.ink2} />{m}
            <div style={{position: 'absolute', left: 14, right: 14, top: '50%', height: 8, borderRadius: 4, background: T.accent, scale: `${x} 1`, transformOrigin: '0 50%'}} />
          </div>
        );
      })}
    </>
  );
};

/* adegan 8: satu lisensi untuk dua perangkat */
export const W2cLicense: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), b = L(p.b), q = pop(t, a, 0.6), s = ez(t, b, b + 0.7, E_OUT), d1 = pop(t, b + 0.25, 0.5), d2 = pop(t, b + 0.5, 0.5);
  return (
    <>
      <div style={{position: 'absolute', left: 290, top: 580, width: 500, height: 280, borderRadius: 44, background: T.ink, color: T.bg, boxShadow: '0 40px 80px rgba(0,0,0,0.28)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 6, scale: String(q), opacity: ez(t, a, a + 0.15)}}>
        <Ic n="spark" s={72} w={2.2} c={T.bg} />
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 64}}>1 lisensi</div>
      </div>
      <svg width={W} height={1920} viewBox={`0 0 ${W} 1920`} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M 540 880 L 540 ${880 + 70 * s} L 280 ${950 + 70 * s} L 280 ${1010 + 100 * s}`} fill="none" stroke={T.line} strokeWidth={8} strokeLinecap="round" opacity={s > 0 ? 1 : 0} />
        <path d={`M 540 880 L 540 ${880 + 70 * s} L 800 ${950 + 70 * s} L 800 ${1010 + 100 * s}`} fill="none" stroke={T.line} strokeWidth={8} strokeLinecap="round" opacity={s > 0 ? 1 : 0} />
      </svg>
      <div style={{position: 'absolute', left: 130, top: 1150, width: 300, height: 400, opacity: d1, scale: String(0.7 + 0.3 * d1), transformOrigin: '50% 100%'}}>
        <Phone w={190} style={{position: 'relative', left: 55}}><Screen n="beranda" /></Phone>
      </div>
      <div style={{position: 'absolute', left: 560, top: 1190, width: 500, opacity: d2, scale: String(0.7 + 0.3 * d2), transformOrigin: '50% 100%'}}>
        <div style={{width: 440, height: 290, margin: '0 auto', borderRadius: 24, background: '#0c0c0e', padding: 14, boxSizing: 'border-box', boxShadow: '0 40px 70px rgba(0,0,0,0.3)'}}>
          <div style={{width: '100%', height: '100%', borderRadius: 12, overflow: 'hidden', position: 'relative', background: '#fff'}}><Screen n="rak" /></div>
        </div>
        <div style={{width: 520, height: 22, margin: '0 auto', marginLeft: -10, borderRadius: '0 0 26px 26px', background: '#2a2a2e'}} />
      </div>
      <div style={{position: 'absolute', left: 330, top: 1480, width: 70, height: 70, borderRadius: 35, background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(d1), opacity: ez(t, b + 0.4, b + 0.55)}}><Ic n="check" s={40} w={3.4} /></div>
      <div style={{position: 'absolute', left: 940, top: 1480, width: 70, height: 70, borderRadius: 35, background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(d2), opacity: ez(t, b + 0.65, b + 0.8)}}><Ic n="check" s={40} w={3.4} /></div>
    </>
  );
};

/* adegan 9: ajakan coba demo dan cek link di bio */
export const W2cCTA: React.FC<VProps> = ({t, T, p, L}) => {
  const btn = L(p.btn), pil = L(p.pill), a = pop(t, 0.1, 0.6);
  const pulse = 1 + 0.035 * Math.sin((t - btn) * 7) * ez(t, btn + 0.4, btn + 0.6);
  const bn = pop(t, btn, 0.5), pq = pop(t, pil, 0.55), bounce = Math.sin((t - pil) * 6) * 14 * ez(t, pil + 0.3, pil + 0.5);
  return (
    <>
      <Img src={staticFile(`aset/logo-${T.dark ? 'putih' : 'gelap'}.png`)} style={{position: 'absolute', left: 250, top: 640, width: 580, height: 580 * 238 / 1126, opacity: a, scale: String(0.8 + 0.2 * a)}} />
      <div style={{position: 'absolute', left: 190, top: 860, width: 700, height: 140, borderRadius: 9999, background: T.ink, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: SANS, fontWeight: 700, fontSize: 52, scale: String((0.7 + 0.3 * bn) * pulse), opacity: ez(t, btn, btn + 0.15)}}>
        <Ic n="spark" s={56} w={2.2} />Coba demo gratis
      </div>
      <div style={{position: 'absolute', left: 140, top: 1090, width: 800, height: 120, borderRadius: 9999, background: T.panel, border: `3px solid ${T.accent}`, color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, fontFamily: SANS, fontWeight: 700, fontSize: 46, scale: String(0.7 + 0.3 * pq), opacity: ez(t, pil, pil + 0.15), boxShadow: '0 24px 50px rgba(0,0,0,0.18)'}}>
        <Ic n="link" s={48} w={2.4} c={T.accent} />tamatin-buku.pages.dev
      </div>
      <div style={{position: 'absolute', left: 440, top: 1280 + bounce, width: 200, height: 200, borderRadius: 100, background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(pq), opacity: ez(t, pil + 0.2, pil + 0.4)}}>
        <Ic n="arrowUp" s={110} w={3} />
      </div>
    </>
  );
};

export const VIS_A10: Record<string, any> = {W2cBills, W2cLogo, W2cFeatures, W2cAutofill, W2cBarcode, W2cStorage, W2cPayOnce, W2cLicense, W2cCTA};
