import React from 'react';
import {Ic, ez, pop, E_IO, E_OUT, SANS, SERIF, HAND, VProps, W} from './lib';

/* A7 · "Satu lembar sehari, setahun dapet berapa buku?" · visual berurutan dari makna VO:
   lembar dibalik -> hitung -> 1 lembar = 2 halaman -> 365 hari -> 730 halaman -> buku 250 halaman -> hampir 3 buku
   -> target kecil -> target harian & streak -> tanya komentar */

const PAPER = '#F7F2E6', PAPER2 = '#EBE3D1', PINK = 'rgba(40,30,20,0.17)';
const c01 = (x: number) => Math.max(0, Math.min(1, x));

const PageFace: React.FC<{w: number; h: number; no?: number; bg?: string; n?: number}> = ({w, h, no, bg = PAPER, n = 9}) => (
  <div style={{width: w, height: h, background: bg, borderRadius: 8, padding: '46px 40px', boxSizing: 'border-box', position: 'relative', display: 'flex', flexDirection: 'column', gap: (h - 170) / n - 10}}>
    {Array.from({length: n}).map((_, i) => <div key={i} style={{height: 10, borderRadius: 5, background: PINK, width: i === n - 1 ? '52%' : `${100 - ((i * 37) % 21)}%`}} />)}
    {no != null ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontFamily: SERIF, fontWeight: 600, fontSize: 30, color: 'rgba(40,30,20,0.55)'}}>{no}</div> : null}
  </div>
);

/* 1 · buku terbuka, selembar dibalik tiap hari */
export const OnePage: React.FC<VProps> = ({t, T, p, L}) => {
  const flips: number[] = p.flips.map((x: number) => L(x));
  const book = c01(pop(t, 0.1, 0.55));
  const PW = 390, PH = 560, Y0 = 900;
  const landed = flips.filter((f) => t > f + 0.7).length;
  const day = 1 + landed;
  const lastLand = landed > 0 ? flips[landed - 1] + 0.7 : -9;
  const bump = Math.sin(c01((t - lastLand) / 0.4) * Math.PI);
  return (
    <>
      <div style={{position: 'absolute', left: 540 - PW - 30, top: Y0 - 30, width: PW * 2 + 60, height: PH + 60, borderRadius: 40, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 40px 80px rgba(0,0,0,0.4)', opacity: book, scale: String(0.9 + 0.1 * book)}} />
      <div style={{position: 'absolute', left: 540 - PW, top: Y0, opacity: book}}><PageFace w={PW} h={PH} bg={PAPER2} /></div>
      <div style={{position: 'absolute', left: 540, top: Y0, opacity: book}}><PageFace w={PW} h={PH} /></div>
      <div style={{position: 'absolute', left: 536, top: Y0, width: 8, height: PH, background: 'rgba(0,0,0,0.22)', opacity: book}} />
      {flips.map((f, i) => {
        const pr = ez(t, f, f + 0.7, E_IO), sx = Math.cos(pr * Math.PI), back = sx < 0;
        return (
          <div key={i} style={{position: 'absolute', left: 540, top: Y0, width: PW, height: PH, transformOrigin: '0 50%', scale: `${sx} 1`, zIndex: back ? 10 + i : 100 - i, opacity: book, boxShadow: '0 10px 24px rgba(0,0,0,0.25)', borderRadius: 8}}>
            <div style={{width: '100%', height: '100%', scale: back ? '-1 1' : '1 1', position: 'relative'}}>
              <PageFace w={PW} h={PH} no={back ? 2 * i + 2 : 2 * i + 1} bg={back ? PAPER2 : PAPER} />
              <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: '#000', opacity: (1 - Math.abs(sx)) * 0.28}} />
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, top: 690, width: W, display: 'flex', justifyContent: 'center', gap: 22, opacity: book}}>
        <div style={{padding: '18px 44px', borderRadius: 999, background: T.ink, color: T.bg, fontFamily: SANS, fontWeight: 700, fontSize: 54, scale: String(1 + 0.12 * bump)}}>Hari {day}</div>
        <div style={{padding: '18px 40px', borderRadius: 999, background: T.accent, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 54, display: 'flex', alignItems: 'center', gap: 12}}><Ic n="book" s={50} w={2.4} />+1 lembar</div>
      </div>
    </>
  );
};

/* 2 · kalkulator: "Kita hitung." */
export const CalcStart: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), card = c01(pop(t, 0.05, 0.5));
  const keys = ['7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', 'C', '0', '.', '='];
  const press = L(p.press);
  return (
    <div style={{position: 'absolute', left: 190, top: 620, width: 700, height: 900, borderRadius: 60, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 40px 80px rgba(0,0,0,0.42)', opacity: card, translate: `0 ${(1 - card) * 120}px`, padding: 40, boxSizing: 'border-box'}}>
      <div style={{height: 190, borderRadius: 30, background: T.bg, border: `2px solid ${T.line}`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 44px', fontFamily: SERIF, fontWeight: 600, fontSize: 130, color: T.ink}}>
        <span style={{opacity: 0.55, fontSize: 70, marginRight: 24, fontFamily: SANS}}>buku</span>
        <span>{t > press + 0.12 ? '…' : '?'}</span>
        <span style={{opacity: Math.sin(t * 9) > 0 ? 1 : 0.1, color: T.accent}}>|</span>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22, marginTop: 36}}>
        {keys.map((k, i) => {
          const o = c01(pop(t, a + i * 0.035, 0.35)), isOp = '×−+='.includes(k);
          const hit = k === '=' ? Math.sin(c01((t - press) / 0.25) * Math.PI) : 0;
          return <div key={i} style={{height: 128, borderRadius: 34, background: k === '=' ? T.accent : isOp ? T.pill : T.bg, border: `2px solid ${T.line}`, color: k === '=' ? '#fff' : T.ink, fontFamily: SANS, fontWeight: 700, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, scale: String((0.7 + 0.3 * o) * (1 - 0.1 * hit))}}>{k}</div>;
        })}
      </div>
    </div>
  );
};

/* 3 · satu lembar dibalik jadi dua halaman */
export const TwoPages: React.FC<VProps> = ({t, T, p, L}) => {
  const f = L(p.flip), eq = L(p.eq), show = c01(pop(t, 0.05, 0.5));
  const pr = ez(t, f, f + 0.6, E_IO), sx = Math.cos(pr * Math.PI), back = sx < 0;
  const chip = c01(pop(t, eq, 0.45));
  return (
    <>
      <div style={{position: 'absolute', left: 270, top: 620, width: 540, height: 720, opacity: show, scale: String(0.85 + 0.15 * show)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 12, boxShadow: '0 40px 70px rgba(0,0,0,0.42)'}} />
        <div style={{position: 'absolute', inset: 0, scale: `${sx} 1`, transformOrigin: '50% 50%'}}>
          <div style={{width: '100%', height: '100%', scale: back ? '-1 1' : '1 1', position: 'relative'}}>
            <PageFace w={540} h={720} bg={back ? PAPER2 : PAPER} n={11} />
            <div style={{position: 'absolute', left: 60, right: 60, top: 190, height: 330, borderRadius: 24, background: back ? PAPER2 : PAPER}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: SERIF, fontWeight: 600, fontSize: 190, color: '#2b2620', opacity: 0.9}}>{back ? '2' : '1'}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 450, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 44, color: 'rgba(40,30,20,0.55)'}}>halaman</div>
            <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#000', opacity: (1 - Math.abs(sx)) * 0.3}} />
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 1420, width: W, display: 'flex', justifyContent: 'center', opacity: chip, translate: `0 ${(1 - chip) * 40}px`}}>
        <div style={{padding: '22px 50px', borderRadius: 999, background: T.ink, color: T.bg, fontFamily: SANS, fontWeight: 700, fontSize: 58, display: 'flex', alignItems: 'baseline', gap: 16}}>
          <span style={{fontFamily: SERIF, fontSize: 82}}>1</span>lembar<span style={{color: T.accent === T.ink ? T.bg : T.accent}}>=</span><span style={{fontFamily: SERIF, fontSize: 82}}>2</span>halaman
        </div>
      </div>
    </>
  );
};

/* 4a · 365 hari mengisi kalender */
export const DaysGrid: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), d = p.dur ?? 1.6;
  const prog = ez(t, a, a + d, (x: number) => x), n = Math.floor(prog * 365);
  const C = 23, S = 35, G = 4;
  const lab = c01(pop(t, a + 0.1, 0.4));
  return (
    <>
      <div style={{position: 'absolute', left: (W - (C * S + (C - 1) * G)) / 2, top: 600, width: C * S + (C - 1) * G, display: 'flex', flexWrap: 'wrap', gap: G}}>
        {Array.from({length: 365}).map((_, i) => {
          const on = i < n, fresh = on && i > n - 14;
          return <div key={i} style={{width: S, height: S, borderRadius: 9, background: on ? (fresh ? T.ink : T.accent) : T.pill, opacity: on ? 1 : 0.65}} />;
        })}
      </div>
      <div style={{position: 'absolute', left: 0, top: 1300, width: W, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 22, opacity: lab, fontFamily: SANS, color: T.ink}}>
        <span style={{fontFamily: SERIF, fontWeight: 600, fontSize: 190, lineHeight: 1}}>{n}</span><span style={{fontWeight: 700, fontSize: 60, color: T.ink2}}>hari</span>
      </div>
    </>
  );
};

/* 4b · tumpukan lembar naik sampai 730 halaman */
export const PageStack: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), prog = ez(t, a, a + 1.5, E_OUT), n = Math.round(prog * 730);
  const layers = Math.round(prog * 30);
  const num = c01(pop(t, a - 0.1, 0.4));
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 440, width: W, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: num, fontFamily: SANS, color: T.ink}}>
        <span style={{fontFamily: SERIF, fontWeight: 600, fontSize: 250, lineHeight: 1}}>{n}</span>
        <span style={{fontWeight: 700, fontSize: 58, color: T.ink2}}>halaman</span>
      </div>
      <div style={{position: 'absolute', left: 290, top: 1420 - 30 * 20, width: 500, height: 30 * 20, display: 'flex', flexDirection: 'column-reverse', gap: 4}}>
        {Array.from({length: layers}).map((_, i) => (
          <div key={i} style={{height: 16, borderRadius: 4, background: i % 2 ? PAPER : PAPER2, translate: `${((i * 7) % 5 - 2) * 4}px 0`, boxShadow: '0 2px 0 rgba(0,0,0,0.15)'}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: 250, top: 1424, width: 580, height: 18, borderRadius: 9, background: T.line}} />
    </>
  );
};

/* 5a · buku setebal 250 halaman: tebal bilah halaman bertambah */
export const BookThick: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), show = c01(pop(t, 0.05, 0.5)), g = ez(t, a, a + 1.3, E_OUT);
  const thick = 30 + 130 * g, n = Math.round(g * 250);
  const total = 380 + thick;
  const x0 = (W - total) / 2;
  return (
    <>
      <div style={{position: 'absolute', left: x0, top: 640, width: 380, height: 640, borderRadius: '14px 6px 6px 14px', background: `linear-gradient(135deg, ${T.accent}, ${T.ink2})`, boxShadow: '0 40px 70px rgba(0,0,0,0.45)', opacity: show, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40, scale: String(0.9 + 0.1 * show)}}>
        <div style={{width: 190, height: 190, borderRadius: 95, background: 'rgba(255,255,255,0.22)'}} />
        <div style={{width: 230, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.6)'}} />
        <div style={{width: 160, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.4)'}} />
      </div>
      <div style={{position: 'absolute', left: x0 + 380, top: 652, width: thick, height: 616, background: `repeating-linear-gradient(90deg, ${PAPER} 0 5px, ${PAPER2} 5px 8px)`, borderRadius: '0 6px 6px 0', boxShadow: '0 40px 70px rgba(0,0,0,0.4)', opacity: show}} />
      <svg width={W} height={160} viewBox={`0 0 ${W} 160`} style={{position: 'absolute', left: 0, top: 1320, opacity: ez(t, a, a + 0.3)}}>
        <path d={`M${x0 + 380} 40 V90 H${x0 + 380 + thick} V40`} fill="none" stroke={T.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 0, top: 1430, width: W, display: 'flex', justifyContent: 'center', opacity: ez(t, a, a + 0.3)}}>
        <div style={{padding: '18px 48px', borderRadius: 999, background: T.ink, color: T.bg, fontFamily: SANS, fontWeight: 700, fontSize: 56, display: 'flex', alignItems: 'baseline', gap: 14}}>
          <span style={{fontFamily: SERIF, fontSize: 76, minWidth: 130, textAlign: 'right'}}>{n}</span>halaman
        </div>
      </div>
    </>
  );
};

/* 5b · tiga rak buku terisi: dua penuh, ketiga hampir penuh */
export const ThreeBooks: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a);
  const fills = [ez(t, a, a + 0.5, E_IO), ez(t, a + 0.5, a + 1.0, E_IO), ez(t, a + 1.0, a + 1.6, E_IO) * (730 - 500) / 250];
  const sum = fills.reduce((x, y) => x + y, 0);
  const label = (Math.round(sum * 10) / 10).toFixed(1).replace('.', ',');
  const BW = 250, BH = 520, gap = 40, x0 = (W - (3 * BW + 2 * gap)) / 2;
  const done = L(p.done);
  return (
    <>
      {fills.map((f, i) => {
        const full = i < 2 && f > 0.99, chk = c01(pop(t, a + 0.5 * (i + 1), 0.4));
        return (
          <div key={i} style={{position: 'absolute', left: x0 + i * (BW + gap), top: 690, width: BW, height: BH}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `4px dashed ${T.line}`, background: T.pill, opacity: 0.8}} />
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: BH * f, borderRadius: 16, background: `linear-gradient(180deg, ${T.accent}, ${T.ink2})`, boxShadow: '0 20px 40px rgba(0,0,0,0.35)'}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 36, color: f > 0.88 ? '#fff' : T.ink2}}>Buku {i + 1}</div>
            {full ? <div style={{position: 'absolute', left: BW / 2 - 50, top: BH / 2 - 50, width: 100, height: 100, borderRadius: 50, background: '#fff', color: T.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(chk)}}><Ic n="check" s={64} w={4} /></div> : null}
            {i === 2 && f > 0.9 ? <div style={{position: 'absolute', left: 0, right: 0, top: BH * 0.5 - 30, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 56, color: '#fff', opacity: c01(pop(t, done, 0.4))}}>hampir</div> : null}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, top: 1290, width: W, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 20, fontFamily: SANS, color: T.ink}}>
        <span style={{fontSize: 70, fontWeight: 700, color: T.ink2}}>≈</span>
        <span style={{fontFamily: SERIF, fontWeight: 600, fontSize: 190, lineHeight: 1}}>{label}</span>
        <span style={{fontWeight: 700, fontSize: 60, color: T.ink2}}>buku</span>
      </div>
    </>
  );
};

/* 6 · target kecil: satu lembar penuh dalam sekejap, tujuh hari tercentang */
export const SmallTarget: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), wk = L(p.week), card = c01(pop(t, 0.05, 0.5));
  const bar = ez(t, a + 0.25, a + 0.8, E_OUT), ok = c01(pop(t, a + 0.8, 0.4));
  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
  const cnt = days.filter((_, i) => t > wk + i * 0.26 + 0.1).length;
  return (
    <>
      <div style={{position: 'absolute', left: 110, top: 600, width: 860, height: 330, borderRadius: 52, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.35)', padding: '44px 54px', boxSizing: 'border-box', opacity: card, translate: `0 ${(1 - card) * 80}px`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: SANS, color: T.ink}}>
          <Ic n="book" s={64} w={2.2} c={T.accent} /><span style={{fontWeight: 700, fontSize: 60}}>Target hari ini</span>
          <span style={{marginLeft: 'auto', fontFamily: SERIF, fontWeight: 600, fontSize: 76}}>1 <span style={{fontSize: 44, fontFamily: SANS, color: T.ink2}}>lembar</span></span>
        </div>
        <div style={{marginTop: 44, height: 34, borderRadius: 17, background: T.pill, overflow: 'hidden'}}><div style={{width: `${bar * 100}%`, height: '100%', borderRadius: 17, background: T.accent}} /></div>
        <div style={{marginTop: 28, display: 'flex', alignItems: 'center', gap: 14, fontFamily: SANS, fontWeight: 700, fontSize: 40, color: T.ink2, opacity: ok}}><Ic n="check" s={44} w={3.4} c={T.accent} />Cuma satu lembar</div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 1060, width: 900, display: 'flex', justifyContent: 'space-between'}}>
        {days.map((d, i) => {
          const o = c01(pop(t, wk + i * 0.26, 0.42));
          return (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, fontFamily: SANS, fontWeight: 700, fontSize: 34, color: T.ink2}}>
              <div style={{width: 112, height: 112, borderRadius: 56, background: o > 0.5 ? T.accent : T.pill, border: `3px solid ${T.line}`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(0.9 + 0.12 * Math.sin(o * Math.PI))}}>{o > 0.5 ? <Ic n="check" s={64} w={4} /> : null}</div>{d}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, top: 1380, width: W, display: 'flex', justifyContent: 'center', opacity: c01((cnt - 0.3) / 1), fontFamily: SANS, color: T.ink}}>
        <div style={{padding: '18px 48px', borderRadius: 999, background: T.ink, color: T.bg, fontWeight: 700, fontSize: 54}}><span style={{fontFamily: SERIF, fontSize: 70}}>{cnt}</span> dari 7 hari</div>
      </div>
    </>
  );
};

/* 7 · target harian dan streak: belum cukup, lalu cukup */
export const TargetStreak: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), st = L(p.streak), no = L(p.no), yes = L(p.yes), up = L(p.up);
  const card = c01(pop(t, a, 0.5)), strk = c01(pop(t, st, 0.45));
  const R = 150, C = 2 * Math.PI * R, fill = ez(t, yes, yes + 0.7, E_IO), cukup = fill > 0.98;
  const nodim = c01(pop(t, no, 0.4)) * (1 - fill);
  const streakN = t > up ? 7 : 6, bump = Math.sin(c01((t - up) / 0.5) * Math.PI);
  return (
    <>
      <div style={{position: 'absolute', left: 110, top: 570, width: 860, height: 810, borderRadius: 60, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 40px 80px rgba(0,0,0,0.4)', opacity: card, translate: `0 ${(1 - card) * 120}px`, fontFamily: SANS, color: T.ink}}>
        <div style={{margin: '48px 0 0 60px', fontWeight: 700, fontSize: 48, color: T.ink2}}>Target harian</div>
        <div style={{position: 'absolute', left: 280, top: 160, width: 300, height: 300}}>
          <svg width={300} height={300} viewBox="0 0 300 300" style={{position: 'absolute', inset: 0, rotate: '-90deg'}}>
            <circle cx={150} cy={150} r={R - 20} fill="none" stroke={T.line} strokeWidth={26} strokeDasharray={cukup ? undefined : '3 24'} strokeLinecap="round" />
            <circle cx={150} cy={150} r={R - 20} fill="none" stroke={T.accent} strokeWidth={26} strokeLinecap="round" strokeDasharray={C * (R - 20) / R} strokeDashoffset={C * (R - 20) / R * (1 - fill)} />
          </svg>
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            {cukup ? <Ic n="check" s={120} w={3.6} c={T.accent} style={{scale: String(1 + 0.2 * Math.sin(c01((t - yes - 0.7) / 0.4) * Math.PI))}} /> : <span style={{fontFamily: SERIF, fontWeight: 600, fontSize: 130, lineHeight: 1}}>{fill > 0.5 ? 1 : 0}<span style={{opacity: 0.45}}>/1</span></span>}
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 530, textAlign: 'center', fontWeight: 700, fontSize: 56}}>
          <span style={{position: 'absolute', left: 0, right: 0, opacity: nodim, color: T.ink2}}>Belum cukup</span>
          <span style={{position: 'absolute', left: 0, right: 0, opacity: c01(pop(t, yes + 0.6, 0.4)), color: T.accent}}>Cukup. 1/1 lembar</span>
        </div>
        <div style={{position: 'absolute', left: 60, right: 60, top: 650, height: 100, display: 'flex', gap: 12}}>
          {Array.from({length: 7}).map((_, i) => <div key={i} style={{flex: 1, borderRadius: 18, background: i < 6 || t > up ? T.accent : T.pill, opacity: i < 6 || t > up ? 0.9 : 0.8, scale: i === 6 ? String(1 + 0.2 * bump) : '1'}} />)}
        </div>
      </div>
      <div style={{position: 'absolute', left: 110, top: 1430, width: 860, display: 'flex', justifyContent: 'center', opacity: strk, translate: `0 ${(1 - strk) * 50}px`}}>
        <div style={{padding: '20px 54px', borderRadius: 999, background: T.ink, color: T.bg, fontFamily: SANS, fontWeight: 700, fontSize: 56, display: 'flex', alignItems: 'center', gap: 18, scale: String(1 + 0.1 * bump)}}>
          <Ic n="flame" s={64} w={2.4} c={T.accent === T.ink ? T.bg : '#FFB020'} />streak <span style={{fontFamily: SERIF, fontSize: 76}}>{streakN}</span> hari
        </div>
      </div>
    </>
  );
};

/* 8 · tanya penonton: balasan komentar muncul, kolom komentar siap diketik */
export const AskComment: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), type = L(p.type), card = c01(pop(t, 0.05, 0.5));
  const items: [string, string, string][] = [['A', '1 lembar, yang penting jalan', '#C06A8A'], ['R', '2 lembar sebelum tidur', '#5C8F73'], ['D', '5 lembar kalau lagi seru', '#7A74C4']];
  const typed = 'Satu lembar dulu', k = Math.floor(Math.max(0, t - type - 0.2) / 0.06);
  return (
    <>
      <div style={{position: 'absolute', left: 80, top: 590, width: 920, height: 900, borderRadius: 56, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 40px 80px rgba(0,0,0,0.4)', opacity: card, translate: `0 ${(1 - card) * 120}px`, fontFamily: SANS, color: T.ink}}>
        <div style={{margin: '40px 0 0 56px', display: 'flex', alignItems: 'center', gap: 16, fontWeight: 700, fontSize: 48}}><Ic n="msg" s={52} w={2.2} />Komentar</div>
        <div style={{margin: '32px 44px 0', display: 'flex', flexDirection: 'column', gap: 26}}>
          {items.map(([ini, tx, col], i) => {
            const o = c01(pop(t, a + i * 0.5, 0.45));
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, opacity: o, translate: `0 ${(1 - o) * 50}px`}}>
                <div style={{width: 92, height: 92, borderRadius: 46, background: col, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 44, flex: 'none'}}>{ini}</div>
                <div style={{padding: '22px 34px', borderRadius: 38, background: T.pill, fontWeight: 600, fontSize: 40, lineHeight: 1.2}}>{tx}</div>
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 44, right: 44, bottom: 44, height: 120, borderRadius: 60, background: T.bg, border: `3px solid ${t > type ? T.accent : T.line}`, display: 'flex', alignItems: 'center', padding: '0 36px', gap: 20, fontWeight: 600, fontSize: 42}}>
          <span style={{flex: 1, color: k > 0 ? T.ink : T.ink2, opacity: k > 0 ? 1 : 0.8}}>{k > 0 ? typed.slice(0, Math.min(typed.length, k)) : 'Tulis komentar…'}<span style={{opacity: Math.sin(t * 9) > 0 && t > type ? 1 : 0, color: T.accent}}>|</span></span>
          <div style={{width: 76, height: 76, borderRadius: 38, background: T.accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(1 + 0.12 * Math.sin(c01((t - L(p.send)) / 0.4) * Math.PI))}}><Ic n="send" s={40} w={2.4} /></div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 1560, width: W, display: 'flex', justifyContent: 'center', gap: 64, opacity: c01(pop(t, L(p.save), 0.5)), color: T.ink2}}>
        <Ic n="heart" s={68} w={2.2} /><Ic n="bookmark" s={68} w={2.2} /><Ic n="send" s={68} w={2.2} />
      </div>
    </>
  );
};

export const VIS_A7: Record<string, any> = {OnePage, CalcStart, TwoPages, DaysGrid, PageStack, BookThick, ThreeBooks, SmallTarget, TargetStreak, AskComment};
void HAND;
