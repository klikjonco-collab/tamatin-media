import React from 'react';
import {Img, staticFile} from 'remotion';
import {Ic, Phone, Screen, Pill, Center, ez, pop, E_IO, E_OUT, E_BACK, rnd, SANS, SERIF, HAND, SCRIPT, VProps, W} from './lib';

const stars = Array.from({length: 22}, (_, i) => ({x: 90 + rnd('sx' + i) * 400, y: 900 + rnd('sy' + i) * 220, r: 2 + rnd('sr' + i) * 3.5, o: rnd('so' + i) * 6}));

/* A4 · adegan 1: malam, lampu baca menyala di kamar */
export const NightRoom: React.FC<VProps> = ({t, T, p, L}) => {
  const lamp = ez(t, L(p.lamp), L(p.lamp) + 0.7, E_IO);
  const moon = ez(t, 0.1, 1.6);
  return (
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1E45" /><stop offset="1" stopColor="#17356B" /></linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#F6D56B" stopOpacity="0.62" /><stop offset="1" stopColor="#F6D56B" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x="70" y="900" width="450" height="600" rx="30" fill="url(#sky)" stroke={T.ink2} strokeWidth="8" />
      <path d="M295 900V1500M70 1200H520" stroke={T.ink2} strokeWidth="8" />
      {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#F6F1DE" opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 1.6 + s.o)) * moon} />)}
      <g transform={`translate(0 ${(1 - moon) * 120})`} opacity={moon}>
        <circle cx="385" cy="1010" r="66" fill="#F6F1DE" /><circle cx="412" cy="995" r="58" fill="#13295A" />
      </g>
      <rect x="500" y="1470" width="520" height="44" rx="10" fill="#5B3A29" /><rect x="540" y="1514" width="26" height="250" fill="#4A2E20" /><rect x="954" y="1514" width="26" height="250" fill="#4A2E20" />
      <circle cx="770" cy="1250" r={80 + lamp * 560} fill="url(#glow)" opacity={lamp} />
      <polygon points="700,1290 840,1290 1040,1470 520,1470" fill="#F6D56B" opacity={lamp * 0.14} />
      <ellipse cx="770" cy="1462" rx="76" ry="14" fill="#33415F" /><rect x="762" y="1290" width="16" height="172" fill="#33415F" />
      <path d="M696 1290 L844 1290 L808 1180 L732 1180 Z" fill={lamp > 0.05 ? '#F6D56B' : '#4D5C80'} opacity={0.5 + 0.5 * lamp} />
      <g transform="rotate(-4 640 1440)"><rect x="560" y="1412" width="190" height="58" rx="5" fill="#7A2B36" /><rect x="568" y="1420" width="174" height="42" rx="3" fill="#F6F1E0" opacity="0.9" /></g>
      <rect x="590" y="1388" width="150" height="26" rx="5" fill="#1F4E5F" transform="rotate(3 660 1400)" />
    </svg>
  );
};

/* A4 · adegan 2: buku ditutup */
export const BookClosing: React.FC<VProps> = ({t, T, p, L}) => {
  const c = ez(t, L(p.c), L(p.c) + 0.62, E_IO);
  const thump = Math.max(0, 1 - Math.abs(t - L(p.c) - 0.62) * 5);
  const enter = ez(t, 0, 0.5);
  return (
    <div style={{position: 'absolute', left: 0, top: 820, width: W, height: 700, perspective: 2200, opacity: enter, scale: String(1 + thump * 0.03), translate: `${200 * c}px 0`}}>
      <div style={{position: 'absolute', left: 140, top: 60, width: 400, height: 560, background: '#F6F1E0', borderRadius: '22px 6px 6px 22px', boxShadow: '0 40px 70px rgba(0,0,0,0.3)', padding: '56px 46px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 26}}>
        {[0.9, 1, 0.8, 0.95, 0.6, 1, 0.85, 0.7, 0.9].map((w, i) => <div key={i} style={{height: 12, width: `${w * 100}%`, borderRadius: 6, background: '#C9BFA4'}} />)}
      </div>
      <div style={{position: 'absolute', left: 540, top: 60, width: 400, height: 560, transformOrigin: 'left center', rotate: 'y ' + (-180 * c) + 'deg'}}>
        {c < 0.5 ? (
        <div style={{position: 'absolute', inset: 0, background: '#F6F1E0', borderRadius: '6px 22px 22px 6px', boxShadow: '0 40px 70px rgba(0,0,0,0.3)', padding: '56px 46px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 26}}>
          {[1, 0.86, 0.95, 0.66, 1, 0.8, 0.9, 0.74, 0.5].map((w, i) => <div key={i} style={{height: 12, width: `${w * 100}%`, borderRadius: 6, background: '#C9BFA4'}} />)}
        </div>
        ) : (
        <div style={{position: 'absolute', inset: 0, background: '#1F4E5F', borderRadius: '22px 6px 6px 22px', transform: 'scaleX(-1)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 30px 60px rgba(0,0,0,0.35)'}}>
          <div style={{width: 210, height: 210, borderRadius: '50%', background: '#F2C14E'}} />
        </div>
        )}
      </div>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 340 + i * 90, top: 610 - thump * 30 * (1 + i % 2), width: 60, height: 60, borderRadius: 30, background: T.ink2, opacity: thump * 0.25, scale: String(1 + (1 - thump) * 0.4)}} />)}
    </div>
  );
};

/* A4 · adegan 3: menulis satu kalimat di buku catatan */
export const NotebookWrite: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), b = L(p.b), card = pop(t, 0.05, 0.5);
  const l1 = ez(t, a, a + (b - a) * 0.55, (x: number) => x), l2 = ez(t, a + (b - a) * 0.58, b, (x: number) => x);
  const done = ez(t, b, b + 0.4);
  const wr = l2 > 0 ? l2 : l1, penX = 150 + (l2 > 0 ? 600 : 640) * wr, penY = l2 > 0 ? 1090 : 975;
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 700, width: 900, height: 860, borderRadius: '16px 36px 36px 16px', backgroundColor: '#EFE4CC', backgroundImage: `url(${staticFile('aset/kertas.webp')})`, backgroundSize: '1125px 2000px', boxShadow: '0 40px 80px rgba(0,0,0,0.3)', opacity: card, translate: `0 ${(1 - card) * 120}px`, padding: '52px 60px', boxSizing: 'border-box', color: '#1F2A44'}}>
        <div style={{fontFamily: SCRIPT, fontSize: 70, color: '#3B3223'}}>Kamis, 24 Desember</div>
        <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 16, fontFamily: SANS, fontWeight: 600, fontSize: 34, color: '#6B5E4B'}}><div style={{width: 18, height: 18, borderRadius: 9, background: '#A8977A'}} />1 poin hari ini</div>
        <div style={{position: 'relative', marginTop: 40, height: 340, fontFamily: HAND, fontWeight: 500, fontSize: 96, lineHeight: 1.14, color: '#1F2A44'}}>
          <div style={{clipPath: `inset(0 ${100 - l1 * 100}% 0 0)`, whiteSpace: 'nowrap'}}>Kebiasaan kecil lebih</div>
          <div style={{clipPath: `inset(0 ${100 - l2 * 100}% 0 0)`, whiteSpace: 'nowrap'}}>kuat dari niat besar.</div>
          <svg width="640" height="30" viewBox="0 0 640 30" style={{position: 'absolute', left: 0, top: 240}}><path d="M4 18 Q 60 2 120 16 T 240 16 T 360 16 T 480 16 T 636 14" fill="none" stroke="#A8977A" strokeWidth="5" strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - done)} /></svg>
        </div>
      </div>
      <div style={{position: 'absolute', left: penX - 14, top: penY - 96, rotate: '-8deg', color: '#2d2a22', opacity: card * (1 - done), filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.3))'}}><Ic n="pen" s={110} w={1.6} /></div>
    </>
  );
};

/* A4 · adegan 4: nggak perlu rapi, nggak perlu panjang */
export const NoNeed: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), b = L(p.b);
  const card = (i: number, at: number, body: React.ReactNode, label: string) => {
    const pr = pop(t, 0.1 + i * 0.12, 0.5), x = pop(t, at, 0.35), line = ez(t, at - 0.05, at + 0.3);
    return (
      <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, scale: String(pr), opacity: pr}}>
        <div style={{position: 'relative', width: 430, height: 520, borderRadius: 40, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.3)', padding: 36, boxSizing: 'border-box', overflow: 'hidden'}}>
          {body}
          <svg width="430" height="520" style={{position: 'absolute', left: 0, top: 0}}><line x1="40" y1="60" x2="390" y2="460" stroke="#F07A86" strokeWidth="12" strokeLinecap="round" strokeDasharray="560" strokeDashoffset={560 * (1 - line)} /></svg>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, scale: String(x)}}>
          <div style={{width: 80, height: 80, borderRadius: 40, background: '#C23B4B', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic n="x" s={48} w={3} /></div>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 64, color: T.ink}}>{label}</div>
        </div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: 0, top: 740, width: W, display: 'flex', justifyContent: 'center', gap: 56}}>
      {card(0, a, <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{height: 140, borderRadius: 20, background: i % 3 === 0 ? T.accent : T.pill}} />)}</div>, 'rapi')}
      {card(1, b, <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>{[1, 0.95, 1, 0.9, 1, 0.97, 0.88, 1, 0.94, 0.6].map((w, i) => <div key={i} style={{height: 18, width: `${w * 100}%`, borderRadius: 9, background: T.line}} />)}</div>, 'panjang')}
    </div>
  );
};

/* A4 · adegan 5: seminggu berlalu, poin jadi daftar catatan */
export const WeekNotes: React.FC<VProps> = ({t, T, p, L}) => {
  const cal = L(p.cal), list = L(p.list), re = L(p.re);
  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
  const rows = [['Sen', 'Hal. 12', 'kebiasaan kecil bikin nempel'], ['Rab', 'Hal. 31', 'tidur lebih tenang kalau udah dicatat'], ['Jum', 'Hal. 47', 'ide kecil, dicatat dulu'], ['Min', 'Hal. 58', 'satu kalimat tiap hari cukup']];
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 700, width: 960, display: 'flex', justifyContent: 'space-between'}}>
        {days.map((d, i) => {
          const on = pop(t, cal + i * 0.14, 0.3);
          return (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
              <div style={{width: 112, height: 112, borderRadius: 56, background: on > 0.05 ? T.accent : T.pill, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(0.86 + 0.14 * on)}}>{on > 0.05 && <Ic n="check" s={60} w={3} />}</div>
              <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: T.ink2}}>{d}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 84, top: 1040, width: 912, display: 'flex', flexDirection: 'column', gap: 18}}>
        {rows.map((r, i) => {
          const pr = ez(t, list + i * 0.18, list + i * 0.18 + 0.45);
          return (
            <div key={i} style={{height: 128, borderRadius: 32, background: T.panel, border: `2px solid ${T.line}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', opacity: pr, translate: `${(1 - pr) * 140}px 0`, boxShadow: '0 16px 34px rgba(0,0,0,0.14)'}}>
              <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, color: T.bg, background: T.accent, borderRadius: 20, padding: '8px 22px'}}>{r[1]}</div>
              <div style={{fontFamily: HAND, fontWeight: 500, fontSize: 56, color: T.ink, whiteSpace: 'nowrap'}}>{r[2]}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 84, top: 1600, scale: String(pop(t, re, 0.4)), opacity: pop(t, re, 0.2), transformOrigin: 'left center'}}>
        <Pill T={T} size={44}><Ic n="repeat" s={52} style={{rotate: `${ez(t, re, re + 1.6, E_IO) * 360}deg`}} />baca ulang</Pill>
      </div>
    </>
  );
};

/* A4 · adegan 6: bacaan yang hampir lupa muncul lagi di kepala */
export const Recall: React.FC<VProps> = ({t, T, p, L}) => {
  const pp = L(p.pop), fade = ez(t, 0.4, 1.6), back = ez(t, pp, pp + 0.7), burst = ez(t, pp, pp + 0.9);
  return (
    <>
      <svg width="620" height="620" viewBox="0 0 200 200" style={{position: 'absolute', left: 230, top: 760}}>
        <circle cx="100" cy="76" r="54" fill={T.pill} stroke={T.ink2} strokeWidth="3.5" /><path d="M16 200 C16 138 58 124 100 124 C142 124 184 138 184 200 Z" fill={T.pill} stroke={T.ink2} strokeWidth="3.5" />
      </svg>
      <div style={{position: 'absolute', left: 330, top: 840, width: 420, height: 250, borderRadius: 18, background: '#F6E7A6', color: '#2d2a22', fontFamily: HAND, fontSize: 52, lineHeight: 1.1, padding: 26, boxSizing: 'border-box',
        opacity: back > 0 ? 0.3 + back * 0.7 : 0.55 - fade * 0.4, filter: `blur(${back > 0 ? (1 - back) * 12 : fade * 9}px)`, scale: String(back > 0 ? 0.55 + back * 0.55 : 0.55), translate: `0 ${back * -110}px`, boxShadow: back > 0.5 ? `0 0 ${80 * back}px rgba(246,213,107,0.9)` : 'none'}}>
        Hal. 88<br />kebiasaan kecil bikin nempel
      </div>
      {Array.from({length: 8}).map((_, i) => {
        const ang = (i / 8) * Math.PI * 2, r = 150 + burst * 260;
        return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(ang) * r - 30, top: 940 + Math.sin(ang) * r - 30, color: T.accent, opacity: Math.sin(burst * Math.PI) * 0.95, scale: String(0.6 + burst * 0.6)}}><Ic n="spark" s={60} /></div>;
      })}
      <div style={{position: 'absolute', left: 80, top: 1500, width: 920, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 50, color: T.ink2, opacity: back}}>ternyata masih ada.</div>
    </>
  );
};

/* A4 · adegan 7: halaman poin dan kilas balik harian di app */
export const AppKilas: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), k = L(p.k), ph = pop(t, 0.1, 0.6), card = ez(t, k, k + 0.55, E_BACK);
  return (
    <>
      <Phone w={540} style={{left: 270, top: 760 + (1 - ph) * 200, opacity: ph}}><Screen n="catatan" /></Phone>
      <div style={{position: 'absolute', left: 190, top: 900 - (1 - card) * 360, width: 700, borderRadius: 40, background: '#fff', boxShadow: '0 40px 80px rgba(0,0,0,0.35)', padding: '34px 38px', boxSizing: 'border-box', opacity: card, color: '#1A1A1A'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: SANS, fontWeight: 700, fontSize: 34, color: '#555'}}><Ic n="rewind" s={44} />Kilas balik hari ini</div>
        <div style={{marginTop: 14, fontFamily: HAND, fontWeight: 500, fontSize: 64, lineHeight: 1.1}}>Hal. 88<br />kebiasaan kecil bikin nempel</div>
      </div>
      <div style={{position: 'absolute', left: 30, top: 1240, scale: String(pop(t, a, 0.4)), transformOrigin: 'left center'}}><Pill T={T} solid={false} size={42} style={{background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 20px 40px rgba(0,0,0,0.2)'}}><Ic n="note" s={48} c={T.accent} />Halaman poin</Pill></div>
      <div style={{position: 'absolute', right: 30, top: 1380, scale: String(pop(t, k, 0.4)), transformOrigin: 'right center'}}><Pill T={T} solid={false} size={42} style={{background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 20px 40px rgba(0,0,0,0.2)'}}><Ic n="rewind" s={48} c={T.accent} />Kilas balik harian</Pill></div>
    </>
  );
};

/* A4 · adegan 8: lampu dimatikan, ajakan cek link di bio */
export const LampOffCTA: React.FC<VProps> = ({t, T, p, L}) => {
  const off = ez(t, L(p.off), L(p.off) + 0.5), on = 1 - off, pill = L(p.pill);
  const pr = pop(t, pill, 0.5), bounce = Math.sin(t * 6) * 10;
  return (
    <>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <defs><radialGradient id="g2" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#F6D56B" stopOpacity="0.55" /><stop offset="1" stopColor="#F6D56B" stopOpacity="0" /></radialGradient></defs>
        <circle cx="540" cy="1030" r={620} fill="url(#g2)" opacity={on * ez(t, 0, 0.6)} />
        <ellipse cx="540" cy="1380" rx="120" ry="22" fill="#33415F" /><rect x="528" y="1100" width="24" height="280" fill="#33415F" />
        <path d="M410 1100 L670 1100 L610 900 L470 900 Z" fill={on > 0.05 ? '#F6D56B' : '#4D5C80'} opacity={0.5 + 0.5 * on} />
        <g opacity={0.7 + 0.3 * off}><circle cx="840" cy="760" r="62" fill="#F6F1DE" /><circle cx="866" cy="746" r="54" fill={T.bg} /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, top: 1480, width: W, display: 'flex', justifyContent: 'center', scale: String(pr), opacity: pr}}>
        <Pill T={T} size={52} style={{background: T.accent, color: T.bg, boxShadow: '0 24px 50px rgba(0,0,0,0.35)'}}><Ic n="arrowUp" s={60} w={3} style={{translate: `0 ${bounce}px`}} />Cek link-nya di bio</Pill>
      </div>
    </>
  );
};
export const VIS_A4 = {NightRoom, BookClosing, NotebookWrite, NoNeed, WeekNotes, Recall, AppKilas, LampOffCTA};
