import React from 'react';
import {Img, staticFile} from 'remotion';
import {Ic, Phone, Screen, Cover, Spine, SPINES, themeColors, THEME_IDS, ez, pop, E_IO, E_OUT, E_BACK, rnd, SANS, SERIF, VProps, W} from './lib';

const Pointer: React.FC<{c?: string}> = ({c = '#fff'}) => (
  <svg width={110} height={110} viewBox="0 0 24 24" style={{filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.4))'}}><path d="M5 3l14 8-6 1.8L10.5 19 5 3z" fill={c} stroke="#1a1a1a" strokeWidth={1.2} strokeLinejoin="round" /></svg>
);

/* A6 · adegan 1: rak sembilan buku, buku ke-10 jatuh, penghitung naik */
export const ShelfTen: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), drop = ez(t, a, a + 0.5, (x: number) => x * x), n = t > a + 0.5 ? 10 : 9, bump = pop(t, a + 0.5, 0.5);
  const sh = pop(t, 0.05, 0.5);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 640, width: W, display: 'flex', justifyContent: 'center', opacity: sh}}>
        <div style={{padding: '24px 60px', borderRadius: 999, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 24px 50px rgba(0,0,0,0.16)', display: 'flex', alignItems: 'baseline', gap: 22, fontFamily: SANS, color: T.ink, scale: String(1 + (bump > 0 ? 0.1 * Math.sin(bump * Math.PI) : 0))}}>
          <span style={{fontFamily: SERIF, fontWeight: 600, fontSize: 130, lineHeight: 1}}>{n}</span><span style={{fontWeight: 600, fontSize: 46, color: T.ink2}}>buku tamat</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 80, top: 1180, width: 920, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 10, opacity: sh}}>
        {Array.from({length: 9}).map((_, i) => { const s = SPINES[i % SPINES.length]; return <Spine key={i} w={72} h={250 + (i % 3) * 26} bg={s.bg} fg={s.fg} label={s.l.slice(0, 9)} />; })}
        <div style={{translate: `0 ${-(1 - drop) * 820}px`, opacity: ez(t, a - 0.2, a + 0.05), rotate: `${(1 - drop) * -14}deg`}}><Spine w={72} h={300} bg="#C8A24A" fg="#241a05" label="Buku ke-10" /></div>
      </div>
      <div style={{position: 'absolute', left: 60, top: 1180 + 250 + 26 - 2, width: 960, height: 26, borderRadius: 8, background: '#6b4a2b', boxShadow: '0 16px 30px rgba(0,0,0,0.3)', opacity: sh}} />
    </>
  );
};

/* A6 · adegan 2: tandai tamat, bingkai profil terbuka */
export const FrameUnlock: React.FC<VProps> = ({t, T, p, L}) => {
  const tap = L(p.tap), open = L(p.open), card = pop(t, 0.05, 0.5);
  const cx = ez(t, tap - 0.7, tap, E_IO), press = ez(t, tap, tap + 0.1) * (1 - ez(t, tap + 0.1, tap + 0.3)), done = ez(t, tap + 0.1, tap + 0.4);
  const ring = ez(t, open, open + 0.9, E_IO), R = 190, C = 2 * Math.PI * R, spark = ez(t, open + 0.5, open + 1.3);
  const lockO = 1 - ez(t, open - 0.05, open + 0.3);
  return (
    <>
      <div style={{position: 'absolute', left: 190, top: 640, width: 700, display: 'flex', justifyContent: 'center', opacity: card}}>
        <div style={{padding: '36px 70px', borderRadius: 999, background: done > 0.5 ? '#18794E' : T.accent, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 56, display: 'flex', alignItems: 'center', gap: 18, scale: String(1 - press * 0.07), boxShadow: '0 22px 44px rgba(0,0,0,0.28)'}}>
          {done > 0.5 ? <Ic n="check" s={60} w={3.6} /> : <Ic n="book" s={60} w={2.4} />}Tandai tamat
        </div>
        <div style={{position: 'absolute', left: 470 + 120 * (1 - cx), top: 40 + 120 * (1 - cx), opacity: ez(t, tap - 0.9, tap - 0.6) * (1 - ez(t, tap + 0.4, tap + 0.7))}}><Pointer /></div>
      </div>
      <div style={{position: 'absolute', left: 290, top: 960, width: 500, height: 500}}>
        <svg width={500} height={500} viewBox="0 0 500 500" style={{position: 'absolute', inset: 0}}>
          <circle cx={250} cy={250} r={R} fill="none" stroke={T.line} strokeWidth={14} strokeDasharray="22 18" opacity={1 - ring} />
          <circle cx={250} cy={250} r={R} fill="none" stroke={T.accent} strokeWidth={30} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 250 250)" />
        </svg>
        <div style={{position: 'absolute', left: 80, top: 80, width: 340, height: 340, borderRadius: 170, background: `linear-gradient(135deg, ${T.pill}, ${T.line})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.ink2}}><Ic n="book" s={150} w={1.6} /></div>
        <div style={{position: 'absolute', left: 190, top: 190, width: 120, height: 120, borderRadius: 60, background: T.ink, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: lockO, scale: String(0.6 + 0.4 * lockO)}}>
          <svg width={64} height={64} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><rect x={5} y={11} width={14} height={10} rx={2} /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
        </div>
        {[0, 1, 2, 3, 4, 5].map((i) => { const ang = (i / 6) * Math.PI * 2 + 0.3; return <div key={i} style={{position: 'absolute', left: 250 + Math.cos(ang) * (R + 40 + spark * 50) - 22, top: 250 + Math.sin(ang) * (R + 40 + spark * 50) - 22, opacity: Math.sin(Math.min(1, spark) * Math.PI), color: T.accent}}><Ic n="spark" s={44} w={2} /></div>; })}
      </div>
      <div style={{position: 'absolute', left: 0, top: 1360, width: W, display: 'flex', justifyContent: 'center', opacity: ez(t, open + 0.7, open + 1.1), translate: `0 ${(1 - ez(t, open + 0.7, open + 1.1)) * 30}px`}}>
        <div style={{padding: '14px 36px', borderRadius: 999, background: T.ink, color: T.bg, fontFamily: SANS, fontWeight: 700, fontSize: 40}}>Bingkai terbuka</div>
      </div>
    </>
  );
};

/* A6 · adegan 3: kartu tamat siap dibagikan, lembar bagikan naik */
export const ShareStory: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), b = L(p.b), c = ez(t, a, a + 0.6, E_OUT), sheet = ez(t, b, b + 0.5, E_OUT);
  const opts: [string, string][] = [['share', 'Story'], ['send', 'Kirim'], ['msg', 'Chat'], ['link', 'Salin']];
  return (
    <>
      <div style={{position: 'absolute', left: 300, top: 620, width: 480, height: 853, borderRadius: 40, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.32)', opacity: c, translate: `0 ${(1 - c) * 400}px`, rotate: `${(1 - c) * -9 + Math.sin(t * 2) * 0.6}deg`, scale: String(1 - sheet * 0.0)}}>
        <Img src={staticFile('aset/kartu-tamat.webp')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 1470, width: W, height: 450, borderRadius: '56px 56px 0 0', background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 -30px 60px rgba(0,0,0,0.2)', translate: `0 ${(1 - sheet) * 480}px`}}>
        <div style={{margin: '20px auto 0', width: 120, height: 10, borderRadius: 5, background: T.line}} />
        <div style={{display: 'flex', justifyContent: 'space-around', marginTop: 56}}>
          {opts.map(([ic, lb], i) => { const o = pop(t, b + 0.3 + i * 0.12, 0.45); return (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, scale: String(o), opacity: o, color: T.ink, fontFamily: SANS, fontWeight: 600, fontSize: 36}}>
              <div style={{width: 150, height: 150, borderRadius: 75, background: i === 0 ? T.accent : T.pill, color: i === 0 ? T.bg : T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic n={ic} s={72} w={2.2} /></div>{lb}
            </div>); })}
        </div>
      </div>
    </>
  );
};

/* A6 · adegan 4: sembilan pilihan warna, penanda melompat antar warna */
export const NineColors: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), step = 0.19, idx = Math.max(0, Math.min(8, Math.floor((t - a - 0.15) / step))), started = t > a + 0.15;
  const cols = THEME_IDS.map((id) => themeColors(id)[0]);
  const bg = cols[idx], card = pop(t, 0.05, 0.5);
  return (
    <>
      <div style={{position: 'absolute', left: 190, top: 560, width: 700, height: 760, borderRadius: 56, background: started ? bg : T.pill, boxShadow: '0 30px 60px rgba(0,0,0,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: card, scale: String(0.92 + 0.08 * card)}}>
        <div style={{width: 360, height: 640, borderRadius: 30, overflow: 'hidden', boxShadow: '0 24px 50px rgba(0,0,0,0.35)'}}><Img src={staticFile('aset/kartu-ft.webp')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 1390, width: 900, display: 'flex', justifyContent: 'space-between', opacity: ez(t, a, a + 0.3)}}>
        {cols.map((c, i) => <div key={i} style={{width: 76, height: 76, borderRadius: 38, background: c, border: `3px solid ${T.line}`, scale: String(started && i === idx ? 1.3 : 1), boxShadow: started && i === idx ? `0 0 0 8px ${T.bg}, 0 0 0 12px ${T.ink}` : 'none'}} />)}
      </div>
    </>
  );
};

/* A6 · adegan 5: catatan bacaan, tiap buku diberi centang */
export const ReadLog: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), rows = [['Laskar Pelangi', 0], ['Filosofi Teras', 5], ['Atomic Habits', 3], ['Cantik Itu Luka', 7]] as const;
  const card = pop(t, 0.05, 0.5);
  return (
    <div style={{position: 'absolute', left: 90, top: 640, width: 900, borderRadius: 56, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.2)', padding: '36px 44px', boxSizing: 'border-box', opacity: card, scale: String(0.94 + 0.06 * card)}}>
      {rows.map(([title, si], i) => {
        const s = SPINES[si], r = ez(t, a + i * 0.3, a + i * 0.3 + 0.35, E_OUT), ck = ez(t, a + i * 0.3 + 0.3, a + i * 0.3 + 0.6, E_IO);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '30px 0', borderBottom: i < 3 ? `2px solid ${T.line}` : 'none', opacity: r, translate: `${(1 - r) * 80}px 0`}}>
            <div style={{width: 80, height: 110, borderRadius: 8, background: s.bg, color: s.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontWeight: 600, fontSize: 40}}>{title[0]}</div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 50, color: T.ink, flex: 1}}>{title}</div>
            <svg width={84} height={84} viewBox="0 0 24 24" fill="none" stroke="#18794E" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10.2} stroke={T.line} strokeWidth={1.4} /><path d="M6.5 12.5l4 4L17.5 8" strokeDasharray={20} strokeDashoffset={20 * (1 - ck)} /></svg>
          </div>
        );
      })}
    </div>
  );
};

/* A6 · adegan 6: kartu dipajang di bingkai galeri dengan lampu sorot */
export const Gallery: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), hang = ez(t, a, a + 0.7, E_OUT), light = ez(t, a + 0.35, a + 1.0), plaque = ez(t, a + 0.9, a + 1.3);
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 520, width: 900, height: 1100, background: 'linear-gradient(180deg, rgba(255,246,214,0.85), rgba(255,246,214,0) 85%)', clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)', opacity: light * 0.55}} />
      <div style={{position: 'absolute', left: 250, top: 600, width: 580, height: 940, padding: 38, boxSizing: 'border-box', backgroundImage: `url(${staticFile('aset/kayu-b.webp')})`, backgroundSize: 'cover', borderRadius: 10, boxShadow: '0 40px 80px rgba(0,0,0,0.38)', translate: `0 ${(1 - hang) * -700}px`, rotate: `${Math.sin(Math.min(1, hang) * 9) * (1 - hang) * 6}deg`, transformOrigin: '50% -100px'}}>
        <div style={{width: '100%', height: '100%', borderRadius: 4, overflow: 'hidden', boxShadow: 'inset 0 0 30px rgba(0,0,0,0.4)'}}><Img src={staticFile('aset/kartu-tamat.webp')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 1590, width: W, display: 'flex', justifyContent: 'center', opacity: plaque}}>
        <div style={{padding: '14px 40px', borderRadius: 12, background: '#d9c48a', color: '#3a2a0a', fontFamily: SERIF, fontWeight: 600, fontSize: 42, boxShadow: '0 12px 24px rgba(0,0,0,0.25)'}}>Buku ke-10, tamat</div>
      </div>
    </>
  );
};

/* A6 · adegan 7: sampul dicap TAMAT */
export const StampCover: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), cv = pop(t, 0.05, 0.5), hit = ez(t, a, a + 0.18, (x: number) => x * x), sh = Math.sin((t - a) * 60) * Math.exp(-(t - a) * 9) * (t > a ? 10 : 0), burst = ez(t, a + 0.1, a + 0.7, E_OUT);
  return (
    <div style={{position: 'absolute', inset: 0, translate: `${sh}px ${sh * 0.6}px`}}>
      <div style={{position: 'absolute', left: 290, top: 700, opacity: cv, scale: String(0.85 + 0.15 * cv)}}><Cover w={500} /></div>
      <Img src={staticFile('aset/stempel.png')} style={{position: 'absolute', left: 250, top: 920, width: 520, rotate: '-14deg', opacity: ez(t, a - 0.1, a + 0.05), scale: String(2.4 - 1.4 * hit)}} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const ang = (i / 8) * Math.PI * 2; return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(ang) * (300 + burst * 220) - 6, top: 1130 + Math.sin(ang) * (260 + burst * 200) - 30, width: 12, height: 60, borderRadius: 6, background: T.accent, rotate: `${ang * 57.3 + 90}deg`, opacity: Math.sin(Math.min(1, burst) * Math.PI) * (t > a ? 1 : 0)}} />; })}
    </div>
  );
};

/* A6 · adegan 8: kartu masuk ke grid profil, suka bermunculan */
export const ProfileGrid: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), imgs = ['aset/kartu-tamat.webp', 'aset/kartu-ft.webp', 'aset/kartu-cil.webp', 'aset/kartu-lp.webp', 'aset/kartu-cil.webp', 'aset/kartu-ft.webp'];
  const w = 290, h = 515;
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 620, width: 960, display: 'flex', flexWrap: 'wrap', gap: 20}}>
        {imgs.slice(0, 3).map((src, i) => { const o = i === 0 ? pop(t, a, 0.55) : ez(t, 0.05 + i * 0.1, 0.55 + i * 0.1, E_OUT); return (
          <div key={i} style={{width: w, height: h, borderRadius: 24, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.25)', opacity: o, translate: `0 ${(1 - o) * (i === 0 ? -500 : 200)}px`, scale: String(i === 0 ? 0.8 + 0.2 * o : 1), outline: i === 0 ? `6px solid ${T.accent}` : 'none'}}><Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>); })}
      </div>
      <div style={{position: 'absolute', left: 60, top: 1175, width: 960, display: 'flex', gap: 20, opacity: 0.55}}>
        {imgs.slice(3, 6).map((src, i) => <div key={i} style={{width: w, height: h, borderRadius: 24, overflow: 'hidden', opacity: ez(t, 0.2 + i * 0.1, 0.7 + i * 0.1)}}><Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>)}
      </div>
      {[0, 1, 2, 3, 4].map((i) => { const s = a + 0.5 + i * 0.22, u = ez(t, s, s + 1.2, E_OUT); return <div key={i} style={{position: 'absolute', left: 150 + (rnd('hh' + i) - 0.5) * 120 + i * 50, top: 1020 - u * 420, opacity: Math.sin(Math.min(1, u) * Math.PI), color: '#E0245E', scale: String(0.7 + 0.5 * rnd('hs' + i))}}><Ic n="heart" s={90} w={2.2} style={{fill: '#E0245E'}} /></div>; })}
    </>
  );
};

/* A6 · adegan 9: stiker tautan di bio ditekan */
export const LinkSticker: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), tap = L(p.tap), ph = pop(t, 0.05, 0.6), st = pop(t, a + 0.3, 0.6), press = ez(t, tap, tap + 0.1) * (1 - ez(t, tap + 0.1, tap + 0.3)), ripple = ez(t, tap, tap + 0.7, E_OUT);
  const bounce = Math.sin(t * 5) * 10;
  return (
    <>
      <Phone w={500} style={{left: 290, top: 800, opacity: ph, scale: String(0.9 + 0.1 * ph)}}><Screen n="statistik" /></Phone>
      <div style={{position: 'absolute', left: 80, top: 1150 + bounce, width: 920, display: 'flex', justifyContent: 'center', scale: String(st * (1 - press * 0.06)), opacity: st, rotate: '-3deg'}}>
        <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 24, padding: '38px 54px', borderRadius: 999, background: T.accent, color: T.bg, fontFamily: SANS, fontWeight: 700, fontSize: 52, boxShadow: '0 30px 60px rgba(0,0,0,0.38)'}}>
          <Ic n="link" s={64} w={2.6} />tamatin-buku.pages.dev
          <div style={{position: 'absolute', right: 30, top: 20, width: 130, height: 130, borderRadius: 65, border: `6px solid ${T.ink}`, opacity: t > tap ? 0.8 * (1 - ripple) : 0, scale: String(0.4 + ripple * 1.6)}} />
        </div>
        <div style={{position: 'absolute', right: 20, top: 90 + 90 * (1 - ez(t, tap - 0.8, tap, E_IO)), opacity: ez(t, tap - 0.9, tap - 0.6) * (1 - ez(t, tap + 0.35, tap + 0.7))}}><Pointer c="#fff" /></div>
      </div>
    </>
  );
};

export const VIS_A6 = {ShelfTen, FrameUnlock, ShareStory, NineColors, ReadLog, Gallery, StampCover, ProfileGrid, LinkSticker};
