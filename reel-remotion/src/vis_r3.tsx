import React from 'react';
import {Img, staticFile} from 'remotion';
import {Ic, Phone, Screen, Pill, Cover, Center, ez, pop, E_IO, E_OUT, E_BACK, rnd, SANS, SERIF, HAND, VProps, W} from './lib';

/* R3 · adegan 1: buku tamat, isinya menguap */
export const BookFading: React.FC<VProps> = ({t, T, p, L}) => {
  const f = L(p.fade), b = pop(t, 0.1, 0.55), chk = pop(t, 0.7, 0.45);
  const words = ['isinya', 'tokoh', 'bab', 'kalimat', 'ide', 'halaman', 'poin', 'kutipan'];
  return (
    <>
      <div style={{position: 'absolute', left: 300, top: 800, scale: String(0.8 + 0.2 * b), opacity: b, filter: `saturate(${1 - ez(t, f + 0.6, f + 2.2) * 0.6})`}}>
        <Cover w={460} />
        <div style={{position: 'absolute', right: -60, top: -60, width: 150, height: 150, borderRadius: 75, background: '#18794E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(chk), boxShadow: '0 20px 40px rgba(0,0,0,0.35)'}}><Ic n="check" s={84} w={3} /></div>
      </div>
      {Array.from({length: 14}).map((_, i) => {
        const a = f + 0.1 + i * 0.16, u = ez(t, a, a + 1.6, E_IO);
        const col = i % 3, x0 = 120 + col * 300 + (rnd('px' + i) - 0.5) * 50;
        const top0 = 760 - Math.floor(i / 3) * 10;
        return <div key={i} style={{position: 'absolute', left: x0, top: top0 - u * (260 + (i % 4) * 90), opacity: Math.sin(Math.min(1, u) * Math.PI) * 0.9, rotate: `${(rnd('pr' + i) - 0.5) * 24 * u}deg`, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 52 + rnd('ps' + i) * 22, color: T.accent, filter: `blur(${u * 1.5}px)`, whiteSpace: 'nowrap'}}>{words[i % words.length]}</div>;
      })}
    </>
  );
};

/* R3 · adegan 2: caranya gampang, tiap selesai baca */
export const Gampang: React.FC<VProps> = ({t, T, p, L}) => {
  const on = ez(t, L(p.on), L(p.on) + 0.35, E_IO), n1 = pop(t, L(p.a), 0.5), n2 = pop(t, L(p.b), 0.5);
  const card = pop(t, 0.05, 0.5);
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 640, width: 900, height: 260, borderRadius: 56, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 56px', boxSizing: 'border-box', opacity: card, scale: String(0.92 + 0.08 * card)}}>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 84, color: T.ink}}>Gampang</div>
        <div style={{width: 260, height: 140, borderRadius: 70, background: on > 0.5 ? '#18794E' : T.line, position: 'relative'}}>
          <div style={{position: 'absolute', top: 12, left: 12 + on * 120, width: 116, height: 116, borderRadius: 58, background: '#fff', boxShadow: '0 8px 20px rgba(0,0,0,0.3)'}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 1010, width: 900, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{width: 380, height: 380, borderRadius: 56, background: T.panel, border: `2px solid ${T.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, scale: String(n1), opacity: n1, boxShadow: '0 30px 60px rgba(0,0,0,0.2)', color: T.ink}}>
          <Ic n="book" s={150} w={1.5} c={T.accent} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, textAlign: 'center', lineHeight: 1.15}}>selesai<br />baca</div>
        </div>
        <div style={{opacity: n2}}><Ic n="arrowR" s={110} c={T.ink2} w={2.4} /></div>
        <div style={{width: 380, height: 380, borderRadius: 56, background: T.accent, color: T.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, scale: String(n2), opacity: n2, boxShadow: '0 30px 60px rgba(0,0,0,0.25)'}}>
          <Ic n="pen" s={150} w={1.5} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40}}>catat</div>
        </div>
      </div>
    </>
  );
};

/* R3 · adegan 3: sticky note, nomor halaman + satu kalimat */
export const StickyWrite: React.FC<VProps> = ({t, T, p, L}) => {
  const c0 = L(p.c0), c1 = L(p.c1), w0 = L(p.w0), w1 = L(p.w1), un = L(p.un), wig = L(p.wig);
  const card = pop(t, 0.05, 0.55), num = Math.round(214 * ez(t, c0, c1, E_IO)), wr = ez(t, w0, w1, (x: number) => x);
  const jiggle = Math.sin((t - wig) * 22) * 2.2 * Math.max(0, 1 - (t - wig) * 1.3) * (t > wig ? 1 : 0);
  const ul = ez(t, un, un + 0.5);
  return (
    <div style={{position: 'absolute', left: 150, top: 720 + (1 - card) * 200, width: 780, height: 760, background: '#F6E7A6', borderRadius: 10, rotate: `${-4 + jiggle * 3}deg`, scale: String(0.9 + 0.1 * card), opacity: card, boxShadow: '0 40px 80px rgba(0,0,0,0.35)', padding: '60px 56px', boxSizing: 'border-box', color: '#2d2a22'}}>
      <div style={{position: 'absolute', top: -22, left: '50%', width: 150, height: 44, marginLeft: -75, background: 'rgba(255,255,255,0.55)', borderRadius: 4, rotate: '-2deg'}} />
      <div style={{display: 'flex', alignItems: 'baseline', gap: 22, fontFamily: SANS, fontWeight: 700, color: '#6B5E4B'}}>
        <span style={{fontSize: 52}}>Hal.</span>
        <span style={{fontSize: 140, letterSpacing: '-0.05em', color: '#2d2a22', borderBottom: '6px dashed #A8977A', padding: '0 30px 0 12px', fontVariantNumeric: 'tabular-nums'}}>{num}</span>
      </div>
      <div style={{position: 'relative', marginTop: 46, fontFamily: HAND, fontWeight: 500, fontSize: 112, lineHeight: 1.1}}>
        <div style={{clipPath: `inset(0 ${100 - Math.min(1, wr * 2) * 100}% 0 0)`, whiteSpace: 'nowrap'}}>Menulis juga</div>
        <div style={{clipPath: `inset(0 ${100 - Math.max(0, wr * 2 - 1) * 100}% 0 0)`, whiteSpace: 'nowrap'}}>cara melawan.</div>
        <svg width="640" height="26" viewBox="0 0 640 26" style={{position: 'absolute', left: 0, top: 245}}><path d="M4 16 Q 80 0 160 14 T 320 14 T 480 14 T 636 12" fill="none" stroke="#C23B4B" strokeWidth="6" strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - ul)} /></svg>
      </div>
      <div style={{position: 'absolute', right: 40, bottom: 34, fontFamily: SERIF, fontStyle: 'italic', fontSize: 36, color: '#8a7a5a', opacity: ez(t, wig, wig + 0.3)}}>rapi? nggak wajib.</div>
    </div>
  );
};

const NOTES: [string, string, string][] = [['12', 'kebiasaan kecil bikin nempel', '#F6E7A6'], ['31', 'tokohnya berubah di bab 4', '#CFE8D5'], ['47', 'ide: baca sebelum tidur', '#F2C9D2'], ['58', 'kalimat ini bagus banget', '#C9DDF2'], ['76', 'catat ulang besok pagi', '#F6E7A6'], ['94', 'endingnya bikin lega', '#E4D2F0']];
/* R3 · adegan 4: catatan menumpuk lalu jadi daftar, disapu saat dibaca ulang */
export const PileToList: React.FC<VProps> = ({t, T, p, L}) => {
  const pile = L(p.pile), list = L(p.list), read = L(p.read), u = ez(t, list, list + 0.95, E_IO);
  const sweep = ez(t, read, read + 1.4, (x: number) => x);
  return (
    <>
      {NOTES.map((n, i) => {
        const a = pile + i * 0.2, d = pop(t, a, 0.6), drop = (1 - ez(t, a, a + 0.55, E_BACK)) * -900;
        const pileX = 180 + (i % 3) * 190 + (rnd('nx' + i) - 0.5) * 70, pileY = 1000 + Math.floor(i / 3) * -60 + (rnd('ny' + i) - 0.5) * 60, pileR = (rnd('nr' + i) - 0.5) * 24;
        const rowY = 760 + i * 150;
        const x = pileX + (84 - pileX) * u, y = pileY + drop * (1 - u) + (rowY - pileY) * u, w = 440 + (912 - 440) * u, h = 340 + (130 - 340) * u, r = pileR * (1 - u);
        const hl = Math.max(0, 1 - Math.abs(sweep * 6.5 - 0.5 - i) * 1.4) * (read > 0 && t > read ? 1 : 0);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, rotate: `${r}deg`, background: n[2], borderRadius: 10 + 14 * u, boxShadow: `0 ${18 + 8 * (1 - u)}px 36px rgba(0,0,0,0.25)`, padding: u > 0.5 ? '0 30px' : 26, boxSizing: 'border-box', opacity: d, display: 'flex', alignItems: 'center', gap: 22, color: '#2d2a22', outline: hl > 0.05 ? `6px solid rgba(255,255,255,${0.9 * hl})` : 'none', scale: String(1 + hl * 0.03), overflow: 'hidden'}}>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30 + 4 * u, background: 'rgba(0,0,0,0.12)', borderRadius: 20, padding: '6px 20px', flex: 'none'}}>Hal. {n[0]}</div>
            <div style={{fontFamily: HAND, fontWeight: 500, fontSize: 40 + 14 * u, lineHeight: 1.1, whiteSpace: u > 0.5 ? 'nowrap' : 'normal'}}>{n[1]}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', right: 84, top: 1700, opacity: ez(t, read, read + 0.3), scale: String(pop(t, read, 0.4)), transformOrigin: 'right center'}}><Pill T={T} size={40}><Ic n="search" s={46} />dibaca ulang</Pill></div>
    </>
  );
};

/* R3 · adegan 5: pengingat harian, satu poin lama muncul tiap hari */
export const DailyRecall: React.FC<VProps> = ({t, T, p, L}) => {
  const b0 = L(p.b0);
  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
  const notes = [['12', 'kebiasaan kecil bikin nempel'], ['31', 'tokohnya berubah di bab 4'], ['47', 'baca sebelum tidur itu enak'], ['58', 'kalimat ini bagus banget'], ['76', 'catat ulang besok pagi']];
  const ph = pop(t, 0.12, 0.6), phOut = ez(t, b0 - 0.25, b0 + 0.25, E_IO);
  return (
    <>
      <Phone w={540} style={{left: 270, top: 760 + (1 - ph) * 240 + phOut * 420, opacity: ph * (1 - phOut)}}><Screen n="catatan" /></Phone>
      {days.map((d, i) => {
        const a = b0 + i * 0.52, u = ez(t, a, a + 0.45, E_BACK), age = Math.max(0, Math.floor((t - b0) / 0.52) - i);
        const ageClamp = Math.min(age, 4);
        return (
          <div key={i} style={{position: 'absolute', left: 84 + ageClamp * 0, top: 700 + (1 - u) * -300 + ageClamp * 118, width: 912, height: 236, borderRadius: 52, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 28px 56px rgba(0,0,0,0.25)', opacity: u * Math.max(0.25, 1 - ageClamp * 0.2), scale: String((0.94 + 0.06 * u) * (1 - ageClamp * 0.04)), transformOrigin: 'center top', padding: '26px 36px', boxSizing: 'border-box', zIndex: 10 - ageClamp + (age === 0 ? 5 : 0)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: SANS, fontWeight: 700, fontSize: 32, color: T.ink2}}><Ic n="rewind" s={40} c={T.accent} />Tamatin · Kilas balik {d}<span style={{marginLeft: 'auto', fontWeight: 500, fontSize: 28}}>{ageClamp === 0 ? 'baru saja' : ''}</span></div>
            <div style={{marginTop: 14, fontFamily: HAND, fontWeight: 500, fontSize: 54, lineHeight: 1.05, color: T.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>Hal. {notes[i][0]} · {notes[i][1]}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 84, top: 1340, display: 'flex', gap: 14, opacity: ez(t, b0, b0 + 0.3)}}>
        {days.map((d, i) => { const on = t >= b0 + i * 0.52; return <div key={i} style={{width: 168, height: 90, borderRadius: 45, background: on ? T.accent : T.pill, color: on ? T.bg : T.ink2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 32}}>{d.slice(0, 3)}</div>; })}
      </div>
    </>
  );
};

/* R3 · adegan 6: tanya halaman berapa, komentar bermunculan */
export const PageAsk: React.FC<VProps> = ({t, T, p, L}) => {
  const q = pop(t, 0.2, 0.55), c0 = L(p.c0);
  const cm = [['A', 'hal. 87 nih'], ['R', 'baru hal. 12', ], ['D', 'udah mau tamat!'], ['N', 'hal. 143, seru banget'], ['S', 'hal. 256']];
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 700, width: 800, height: 230, borderRadius: 60, background: T.panel, border: `3px solid ${T.accent}`, display: 'flex', alignItems: 'center', gap: 28, padding: '0 48px', boxSizing: 'border-box', scale: String(0.92 + 0.08 * q), opacity: q, boxShadow: '0 30px 60px rgba(0,0,0,0.25)'}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 70, color: T.ink2}}>Hal.</div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 130, color: T.ink, letterSpacing: '-0.04em'}}>···<span style={{color: T.accent, opacity: Math.floor(t * 2.2) % 2 ? 0 : 1}}>|</span></div>
      </div>
      <div style={{position: 'absolute', left: 84, top: 1020, width: 912, display: 'flex', flexDirection: 'column', gap: 18}}>
        {cm.map((c, i) => {
          const a = c0 + i * 0.3, u = ez(t, a, a + 0.45, E_BACK);
          return (
            <div key={i} style={{alignSelf: i % 2 ? 'flex-end' : 'flex-start', display: 'flex', alignItems: 'center', gap: 20, background: T.panel, border: `2px solid ${T.line}`, borderRadius: 60, padding: '16px 40px 16px 18px', boxShadow: '0 18px 36px rgba(0,0,0,0.2)', scale: String(u), opacity: Math.min(1, u * 2), transformOrigin: i % 2 ? 'right center' : 'left center'}}>
              <div style={{width: 72, height: 72, borderRadius: 36, background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 38}}>{c[0]}</div>
              <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 46, color: T.ink}}>{c[1]}</div>
            </div>
          );
        })}
      </div>
    </>
  );
};

/* R3 · adegan 7: penutup, cek link di bio */
export const BioCTA: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), pr = pop(t, a, 0.5), bounce = Math.sin(t * 6) * 14, ph = pop(t, 0.2, 0.7);
  return (
    <>
      <Phone w={560} style={{left: 260, top: 1000 + (1 - ph) * 500, opacity: ph}}><Screen n="beranda" /></Phone>
      <div style={{position: 'absolute', left: 0, top: 640, width: W, display: 'flex', justifyContent: 'center', scale: String(pr), opacity: pr}}>
        <Pill T={T} size={56} style={{background: T.accent, color: T.bg, boxShadow: '0 26px 54px rgba(0,0,0,0.35)'}}><Ic n="arrowUp" s={64} w={3} style={{translate: `0 ${bounce}px`}} />Cek link-nya di bio</Pill>
      </div>
    </>
  );
};
export const VIS_R3 = {BookFading, Gampang, StickyWrite, PileToList, DailyRecall, PageAsk, BioCTA};
