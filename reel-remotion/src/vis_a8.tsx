import React from 'react';
import {Ic, Phone, Screen, ez, pop, rnd, E_IO, E_OUT, E_BACK, SANS, SERIF, HAND, VProps, W} from './lib';

/* A8 · tsundoku · visual baru: kartu kamus, tas belanja, menara buku, cap, rasa penasaran, tarik satu buku, penanda halaman */
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const COL = ['#1F4E5F', '#7A2B36', '#3B2C63', '#B9833C', '#35563F', '#1F2F56', '#8A4B5E'];
const card = (T: VProps['T']): React.CSSProperties => ({position: 'absolute', borderRadius: 48, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 34px 64px rgba(13,27,42,0.18)', boxSizing: 'border-box', color: T.ink, fontFamily: SANS});

/* buku rebah */
const Flat: React.FC<{w: number; h?: number; i: number; style?: React.CSSProperties; label?: string}> = ({w, h = 86, i, style, label}) => (
  <div style={{position: 'absolute', width: w, height: h, borderRadius: 12, background: COL[i % COL.length], boxShadow: '0 14px 24px rgba(13,27,42,0.22)', ...style}}>
    <div style={{position: 'absolute', right: 0, top: 9, bottom: 9, width: 34, background: 'repeating-linear-gradient(#F7F1DF 0 4px,#D9D0B4 4px 6px)', borderRadius: '3px 8px 8px 3px'}} />
    <div style={{position: 'absolute', left: 36, top: 0, bottom: 0, width: 8, background: 'rgba(255,255,255,0.35)'}} />
    {label ? <div style={{position: 'absolute', left: 70, top: 0, lineHeight: `${h}px`, color: '#F7F1DF', fontFamily: SERIF, fontWeight: 600, fontSize: 38}}>{label}</div> : null}
  </div>
);
const STACK = [
  {w: 560, dx: 0, l: 'Negeri 5 Menara'}, {w: 500, dx: 34, l: 'Sang Pemimpi'}, {w: 540, dx: -22, l: 'Gadis Kretek'},
  {w: 470, dx: 18, l: 'Perahu Kertas'}, {w: 520, dx: -30, l: 'Cantik Itu Luka'}, {w: 440, dx: 12, l: 'Hujan'},
];
const stackPos = (i: number, base: number) => ({left: (W - STACK[i].w) / 2 + STACK[i].dx, top: base - (i + 1) * 92});

export const Lexicon: React.FC<VProps> = ({t, T, p, L}) => {
  const a = pop(t, 0.05, 0.6), w = L(p.word), u = ez(t, w, w + 0.6, E_IO);
  return (
    <>
      <div style={{...card(T), left: 110, top: 640, width: 860, height: 700, padding: 64, opacity: c01(a * 2), scale: String(0.9 + 0.1 * a), rotate: `${-2 * (1 - a) - 1}deg`}}>
        <div style={{fontWeight: 600, fontSize: 34, color: T.ink2, letterSpacing: '0.18em'}}>KAMUS KECIL</div>
        <div style={{height: 2, background: T.line, margin: '28px 0 46px'}} />
        <div style={{position: 'relative', display: 'inline-block'}}>
          <div style={{position: 'absolute', left: -8, bottom: 16, height: 40, width: `${u * 104}%`, background: '#E9D48B', borderRadius: 8}} />
          <div style={{position: 'relative', fontFamily: SERIF, fontWeight: 600, fontSize: 138, lineHeight: 1.05}}>tsundoku</div>
        </div>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 46, color: T.ink2, marginTop: 12}}>tsun·do·ku</div>
        {[0.92, 0.8, 0.55].map((x, i) => <div key={i} style={{height: 26, borderRadius: 13, background: T.pill, width: `${x * 100 * ez(t, 0.4 + i * 0.12, 1.1 + i * 0.12)}%`, marginTop: i ? 24 : 56}} />)}
      </div>
      <div style={{position: 'absolute', left: 800, top: 540, fontFamily: HAND, fontSize: 250, color: T.accent, opacity: c01(pop(t, w, 0.5)), scale: String(pop(t, w, 0.5)), rotate: `${12 + 5 * Math.sin(t * 4)}deg`}}>?</div>
    </>
  );
};

export const BagBuy: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a);
  return (
    <>
      {[0, 1, 2].map((i) => {
        const s = a + i * 0.45, u = ez(t, s, s + 0.55, E_IO);
        return <div key={i} style={{position: 'absolute', left: 250 + i * 190, top: 520 + 520 * u, width: 200, height: 290, borderRadius: 14, background: COL[[0, 1, 3][i]], rotate: `${(i - 1) * 16 * (1 - u * 0.6)}deg`, opacity: ez(t, s - 0.2, s), boxShadow: '0 24px 40px rgba(13,27,42,0.25)'}}>
          <div style={{position: 'absolute', left: 30, right: 30, top: 46, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.75)'}} />
          <div style={{position: 'absolute', left: 30, right: 70, top: 78, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.45)'}} />
        </div>;
      })}
      <svg width={700} height={620} viewBox="0 0 700 620" style={{position: 'absolute', left: 190, top: 860, scale: String(1 + 0.03 * Math.sin(c01((t - a - 1.2) / 0.4) * Math.PI))}}>
        <path d="M250 170 V120 a100 100 0 0 1 200 0 V170" fill="none" stroke={T.ink} strokeWidth={22} strokeLinecap="round" />
        <path d="M80 160 H620 L660 590 H40 Z" fill="#D4C4A8" />
        <path d="M80 160 H620 L626 225 H74 Z" fill="#C3B08F" />
        <text x="350" y="420" textAnchor="middle" fontFamily="Literata, serif" fontWeight="600" fontSize="62" fill={T.ink}>toko buku</text>
      </svg>
    </>
  );
};

export const Tower: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), tag = pop(t, L(p.tag), 0.5);
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 1420, width: 800, height: 22, borderRadius: 11, background: T.ink}} />
      {STACK.map((b, i) => {
        const s = a + i * 0.17, u = ez(t, s, s + 0.36, E_BACK);
        const {left, top} = stackPos(i, 1420);
        return <Flat key={i} i={i} w={b.w} label={b.l} style={{left, top: top - 620 * (1 - u), opacity: ez(t, s, s + 0.1)}} />;
      })}
      <div style={{position: 'absolute', left: 640, top: 690, rotate: `${9 + 3 * Math.sin(t * 3)}deg`, scale: String(tag), opacity: c01(tag), padding: '26px 40px', borderRadius: 20, background: '#E9D48B', color: '#0D1B2A', fontFamily: HAND, fontSize: 68, boxShadow: '0 20px 36px rgba(13,27,42,0.22)'}}>belum dibaca</div>
    </>
  );
};

export const StampNo: React.FC<VProps> = ({t, T, p, L}) => {
  const h = L(p.hit), x = L(p.cross);
  const s = ez(t, h, h + 0.22, E_IO), u = ez(t, x, x + 0.45, E_OUT);
  const shake = t > h + 0.2 && t < h + 0.45 ? Math.sin(t * 90) * 7 : 0;
  return (
    <div style={{position: 'absolute', inset: 0, translate: `${shake}px 0`}}>
      {STACK.map((b, i) => { const {left, top} = stackPos(i, 1400); return <Flat key={i} i={i} w={b.w} label={b.l} style={{left, top, opacity: 0.55}} />; })}
      <div style={{position: 'absolute', left: 230, top: 900, width: 620, height: 220, border: '16px solid #9B2C2C', borderRadius: 30, color: '#9B2C2C', background: 'rgba(255,253,245,0.93)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 130, letterSpacing: '0.08em', rotate: '-9deg', opacity: s, scale: String(2 - s)}}>GAGAL</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d="M 210 1170 L 870 850" stroke={T.ink} strokeWidth={34} strokeLinecap="round" fill="none" strokeDasharray={760} strokeDashoffset={760 * (1 - u)} opacity={u > 0.01 ? 1 : 0} />
      </svg>
    </div>
  );
};

export const Curious: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), g = ez(t, a, a + 0.9);
  const ic = ['search', 'lamp', 'heart', 'spark', 'book', 'lamp', 'search', 'spark'];
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 640, width: 800, height: 800, borderRadius: 400, background: 'radial-gradient(circle, rgba(233,212,139,0.85), transparent 66%)', opacity: g, scale: String(0.85 + 0.15 * g + 0.03 * Math.sin(t * 3))}} />
      {STACK.slice(0, 4).map((b, i) => { const {left, top} = stackPos(i, 1440); return <Flat key={i} i={i} w={b.w} label={b.l} style={{left, top}} />; })}
      {ic.map((n, i) => {
        const s = a + i * 0.16, u = ez(t, s, s + 1.6, E_OUT), side = i % 2 ? 1 : -1;
        return <div key={i} style={{position: 'absolute', left: 500 + side * (90 + rnd('x' + i) * 300) * u, top: 1040 - (180 + rnd('y' + i) * 420) * u + 12 * Math.sin(t * 2 + i), width: 108, height: 108, borderRadius: 54, background: T.panel, border: `3px solid ${T.accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.accent, opacity: ez(t, s, s + 0.25), boxShadow: '0 16px 30px rgba(13,27,42,0.16)'}}><Ic n={n} s={58} w={2.2} /></div>;
      })}
    </>
  );
};

export const PullOne: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), u = ez(t, a, a + 0.6, E_IO), v = ez(t, a + 0.65, a + 1.2, E_BACK);
  return (
    <>
      {STACK.map((b, i) => {
        if (i === 2) return null;
        const {left, top} = stackPos(i, 1480);
        return <Flat key={i} i={i} w={b.w} label={b.l} style={{left, top: top + (i > 2 ? 92 * ez(t, a + 0.5, a + 0.9, E_IO) : 0), opacity: 1 - 0.45 * u}} />;
      })}
      {(() => { const {left, top} = stackPos(2, 1480); return <Flat i={2} w={STACK[2].w} label={STACK[2].l} style={{left: left + 170 * u * (1 - v), top: top - 420 * v, scale: String(1 + 0.3 * v), rotate: `${-5 * v}deg`, outline: u > 0.1 ? '10px solid #E9D48B' : 'none'}} />; })()}
      <div style={{position: 'absolute', left: 750, top: 640, width: 150, height: 150, borderRadius: 75, background: T.ink, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 84, scale: String(pop(t, a + 1.1, 0.45)), opacity: c01(pop(t, a + 1.1, 0.45))}}>1</div>
    </>
  );
};

export const PageMark: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), c = L(p.note), open = pop(t, 0.05, 0.55);
  const day = Math.min(4, Math.max(0, Math.floor((t - a) / 0.42)));
  const flip = ((t - a) / 0.42) % 1, flipping = t > a && day < 4;
  const page = 12 + day * 8, mk = ez(t, c, c + 0.5, E_OUT);
  const lines = (x: number) => Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: x, top: 70 + i * 52, width: i % 4 === 3 ? 220 : 330, height: 16, borderRadius: 8, background: '#D9D0B4'}} />);
  return (
    <>
      <div style={{position: 'absolute', left: 100, top: 660, width: 880, height: 570, borderRadius: 30, background: T.ink, padding: 18, boxSizing: 'border-box', opacity: c01(open * 2), scale: String(0.88 + 0.12 * open), boxShadow: '0 40px 70px rgba(13,27,42,0.28)'}}>
        <div style={{position: 'relative', width: '100%', height: '100%', background: '#FFFDF5', borderRadius: 18}}>
          {lines(50)}{lines(464)}
          <div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: 4, background: '#D9D0B4'}} />
          {flipping ? <div style={{position: 'absolute', left: flip < 0.5 ? '50%' : `${50 - 100 * (flip - 0.5)}%`, top: 0, bottom: 0, width: `${50 * Math.abs(1 - 2 * flip)}%`, background: '#F1EAD2', boxShadow: '0 0 30px rgba(13,27,42,0.18)'}} /> : null}
        </div>
      </div>
      <div style={{position: 'absolute', left: 740, top: 650, width: 90, height: 330 * mk, background: '#9B2C2C', clipPath: 'polygon(0 0,100% 0,100% 100%,50% 84%,0 100%)'}} />
      <div style={{...card(T), left: 300, top: 1290, width: 480, height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontWeight: 700, fontSize: 66, scale: String(1 + 0.1 * Math.sin(c01((t - c) / 0.4) * Math.PI)), borderColor: t > c ? T.accent : T.line}}>
        <Ic n="pen" s={60} c={T.accent} />hlm. {page}
      </div>
    </>
  );
};

export const AppIn: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), u = ez(t, a, a + 0.7, E_BACK);
  return (
    <>
      <div style={{position: 'absolute', left: 130, top: 560, width: 820, height: 820, borderRadius: 410, border: `3px dashed ${T.accent}`, rotate: `${t * 14}deg`, opacity: 0.6 * u}} />
      <Phone w={520} style={{left: 280, top: 620 + 900 * (1 - u), rotate: `${6 * (1 - u)}deg`}}><Screen n="beranda" /></Phone>
    </>
  );
};

export const RackTarget: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), g = L(p.target), z = ez(t, a, a + 1.6, E_IO), c = pop(t, g, 0.55), ring = ez(t, g + 0.3, g + 1.4, E_IO);
  const R = 74, C = 2 * Math.PI * R;
  return (
    <>
      <Phone w={520} style={{left: 280, top: 560 - 40 * z, scale: String(1 + 0.05 * z)}}><Screen n="rak" /></Phone>
      <div style={{...card(T), left: 130, top: 1290, width: 820, height: 250, display: 'flex', alignItems: 'center', gap: 46, padding: '0 54px', opacity: c01(c), translate: `0 ${(1 - c) * 160}px`}}>
        <svg width={180} height={180} viewBox="0 0 180 180">
          <circle cx={90} cy={90} r={R} fill="none" stroke={T.line} strokeWidth={20} />
          <circle cx={90} cy={90} r={R} fill="none" stroke={T.accent} strokeWidth={20} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 90 90)" />
        </svg>
        <div><div style={{fontWeight: 700, fontSize: 56}}>Target harian</div><div style={{fontWeight: 500, fontSize: 40, color: T.ink2, marginTop: 8}}>sedikit, tiap hari</div></div>
      </div>
    </>
  );
};

export const ToFinished: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a);
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 940, width: 900, height: 24, borderRadius: 12, background: T.ink}} />
      {[0, 1, 2, 3, 4].map((i) => {
        const s = a + i * 0.42, u = ez(t, s, s + 0.6, E_IO);
        const fx = 270 + (i % 2) * 30, fy = 1460 - i * 74, tx = 150 + i * 160, ty = 620;
        const chk = pop(t, s + 0.55, 0.4);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: fx + (tx - fx) * u, top: fy + (ty - fy) * u - 120 * Math.sin(u * Math.PI), width: 520 + (130 - 520) * u, height: 66 + (320 - 66) * u, borderRadius: 14, background: COL[i], boxShadow: '0 18px 30px rgba(13,27,42,0.24)'}} />
            <div style={{position: 'absolute', left: tx + 25, top: 1000, width: 80, height: 80, borderRadius: 40, background: T.accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(chk), opacity: c01(chk)}}><Ic n="check" s={52} w={3.2} /></div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export const BioTap: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.tap), card0 = pop(t, 0.05, 0.5), ring = ez(t, a, a + 0.6), fin = 1 - ez(t, a, a + 0.6);
  return (
    <>
      <div style={{...card(T), left: 110, top: 700, width: 860, height: 640, padding: 56, opacity: c01(card0 * 2), scale: String(0.9 + 0.1 * card0)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <div style={{width: 170, height: 170, borderRadius: 85, background: T.ink, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic n="book" s={88} /></div>
          <div><div style={{fontWeight: 700, fontSize: 50}}>tamatinbooks</div><div style={{height: 22, width: 300, borderRadius: 11, background: T.pill, marginTop: 22}} /></div>
        </div>
        <div style={{height: 24, width: '92%', borderRadius: 12, background: T.pill, marginTop: 56}} />
        <div style={{height: 24, width: '70%', borderRadius: 12, background: T.pill, marginTop: 24}} />
        <div style={{marginTop: 56, height: 130, borderRadius: 65, background: T.ink, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, fontWeight: 700, fontSize: 48, scale: String(1 - 0.05 * Math.sin(c01((t - a) / 0.3) * Math.PI))}}><Ic n="link" s={52} w={2.4} />Link di bio</div>
      </div>
      <div style={{position: 'absolute', left: 540 - 110, top: 1178 - 110, width: 220, height: 220, borderRadius: 110, border: '8px solid #E9D48B', scale: String(0.4 + 1.4 * ring), opacity: t > a ? fin : 0}} />
    </>
  );
};

export const VIS_A8: Record<string, any> = {Lexicon, BagBuy, Tower, StampNo, Curious, PullOne, PageMark, AppIn, RackTarget, ToFinished, BioTap};
