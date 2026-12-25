import React from 'react';
import {interpolate, Easing, staticFile, Img, random} from 'remotion';

export const W = 1080, H = 1920;

/* ---------- tema (dari design system Tamatin) ---------- */
const TH: Record<string, Record<string, [string, string, string]>> = {
  hitam: {terang: ['#F5F5F5', '#1A1A1A', '#434343'], warna: ['#1A1A1A', '#FFFFFF', '#FFFFFF'], gelap: ['#000000', '#FAFAFA', '#D6D6D6']},
  dreamy: {terang: ['#FBF2FB', '#05012D', '#E62662'], warna: ['#1E0685', '#FFFFFF', '#D94DDB'], gelap: ['#05012D', '#F7EEFF', '#E62662']},
  hutan: {terang: ['#EFF0E6', '#0F180A', '#5A6A31'], warna: ['#1F2D13', '#F1F2E6', '#C6C7A6'], gelap: ['#0F180A', '#EEF0E4', '#838E57']},
  amber: {terang: ['#F1F3F6', '#121B28', '#D79005'], warna: ['#F2B006', '#121B28', '#121B28'], gelap: ['#121B28', '#F3F5F8', '#F2B006']},
  delima: {terang: ['#F1F0F0', '#2C0107', '#C42759'], warna: ['#C42759', '#FFFFFF', '#FFFFFF'], gelap: ['#1A0004', '#F5F3F4', '#E0507C']},
  lavender: {terang: ['#F7EEF2', '#2F2140', '#8D73A8'], warna: ['#D7B6C7', '#2F2140', '#4A355E'], gelap: ['#241A2F', '#F7EEF2', '#B39CCB']},
  fancy: {terang: ['#FAF5EC', '#071742', '#AB6D48'], warna: ['#072B6B', '#FBF6EF', '#D5A25E'], gelap: ['#071742', '#F6EEDF', '#D5A25E']},
  samudra: {terang: ['#EEF6FD', '#021024', '#5483B3'], warna: ['#C1E8FF', '#021024', '#052659'], gelap: ['#021024', '#EEF7FF', '#7DA0CA']},
  pasir: {terang: ['#F4F1DE', '#0D1B2A', '#778D7A'], warna: ['#D4C4A8', '#0D1B2A', '#1B263B'], gelap: ['#0D1B2A', '#F4F1DE', '#93A895']},
};
export const THEME_IDS = Object.keys(TH);
export type Theme = {bg: string; ink: string; accent: string; panel: string; pill: string; line: string; ink2: string; dark: boolean; tema: string; nada: string};
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h: string) => { const [r, g, b] = hex(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
const mix = (a: string, b: string, k: number) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
export const makeTheme = (tema: string, nada: string): Theme => {
  const [bg, ink, accent] = TH[tema][nada];
  const dark = lum(bg) < 0.45;
  return {bg, ink, accent, dark, tema, nada,
    panel: dark ? mix(bg, '#FFFFFF', 0.1) : '#FFFFFF',
    pill: dark ? mix(bg, '#FFFFFF', 0.18) : mix(bg, '#000000', 0.07),
    line: dark ? mix(bg, '#FFFFFF', 0.22) : mix(bg, '#000000', 0.12),
    ink2: dark ? mix(bg, ink, 0.72) : mix(bg, ink, 0.72)};
};
export const altTheme = (t: Theme): Theme => makeTheme(t.tema, t.dark ? 'terang' : 'gelap');
export const themeColors = (tema: string) => TH[tema].warna;

/* ---------- easing & helper waktu ---------- */
export const E_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const E_IO = Easing.bezier(0.45, 0, 0.2, 1);
export const E_BACK = Easing.out(Easing.back(1.8));
export const ez = (t: number, a: number, b: number, e: any = E_OUT) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const pop = (t: number, a: number, d = 0.38) => ez(t, a, a + d, E_BACK);
export const rnd = (s: string) => random(s);

/* ---------- font ---------- */
export const SANS = '"Plus Jakarta Sans", system-ui, sans-serif';
export const SERIF = 'Literata, Georgia, serif';
export const HAND = 'Caveat, cursive';
export const SCRIPT = '"Pinyon Script", cursive';
export const FontFaces = () => (
  <style>{`
@font-face{font-family:"Plus Jakarta Sans";font-weight:500;src:url(${staticFile('fonts/plus-jakarta-sans-latin-500-normal.woff2')})}
@font-face{font-family:"Plus Jakarta Sans";font-weight:600;src:url(${staticFile('fonts/plus-jakarta-sans-latin-600-normal.woff2')})}
@font-face{font-family:"Plus Jakarta Sans";font-weight:700;src:url(${staticFile('fonts/plus-jakarta-sans-latin-700-normal.woff2')})}
@font-face{font-family:Literata;font-weight:400;font-style:normal;src:url(${staticFile('fonts/literata-latin-400-normal.woff2')})}
@font-face{font-family:Literata;font-weight:400;font-style:italic;src:url(${staticFile('fonts/literata-latin-400-italic.woff2')})}
@font-face{font-family:Literata;font-weight:600;font-style:normal;src:url(${staticFile('fonts/literata-latin-600-normal.woff2')})}
@font-face{font-family:Literata;font-weight:600;font-style:italic;src:url(${staticFile('fonts/literata-latin-600-italic.woff2')})}
@font-face{font-family:Caveat;font-weight:500;src:url(${staticFile('fonts/caveat-latin-500-normal.woff2')})}
@font-face{font-family:"Pinyon Script";font-weight:400;src:url(${staticFile('fonts/pinyon-script-latin-400-normal.woff2')})}
`}</style>
);

/* ---------- ikon (gaya stroke, viewBox 24) ---------- */
const IC: Record<string, string[]> = {
  check: ['M4.5 12.5l5 5L19.5 7'], x: ['M18 6 6 18', 'M6 6l12 12'],
  bookmark: ['m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z'],
  send: ['m22 2-7 20-4-9-9-4Z', 'M22 2 11 13'],
  msg: ['M7.9 20A9 9 0 1 0 4 16.1L2 22Z'],
  moon: ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'],
  pen: ['M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z'],
  image: ['M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', 'M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'm21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21'],
  note: ['M5 3h14a2 2 0 0 1 2 2v10l-6 6H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', 'M15 21v-4a2 2 0 0 1 2-2h4', 'M7 8h10', 'M7 12h6'],
  heart: ['M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z'],
  share: ['M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8', 'm16 6-4-4-4 4', 'M12 2v13'],
  book: ['M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20'],
  calendar: ['M8 2v4', 'M16 2v4', 'M3 6h18v15H3z', 'M3 10h18'],
  repeat: ['m17 2 4 4-4 4', 'M3 11v-1a4 4 0 0 1 4-4h14', 'm7 22-4-4 4-4', 'M21 13v1a4 4 0 0 1-4 4H3'],
  link: ['M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71', 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'],
  arrowUp: ['M12 19V5', 'm5 12 7-7 7 7'], arrowR: ['M5 12h14', 'm12 5 7 7-7 7'],
  spark: ['M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z'],
  rewind: ['M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5', 'M12 7v5l3 2'],
  flame: ['M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'm21 21-4.3-4.3'],
  lamp: ['M9 18h6', 'M10 22h4', 'M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.3 1 2.3h6c0-1 .3-1.7 1-2.3A7 7 0 0 0 12 2z'],
  mic: ['M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z', 'M19 10v2a7 7 0 0 1-14 0v-2', 'M12 19v3'],
};
export const Ic: React.FC<{n: string; s?: number; c?: string; w?: number; style?: React.CSSProperties}> = ({n, s = 48, c = 'currentColor', w = 2, style}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{flex: 'none', ...style}}>
    {IC[n].map((d, i) => <path key={i} d={d} />)}
  </svg>
);

/* ---------- teks ---------- */
type Tok = {w: string; k: 'n' | 'i' | 't'};
const parse = (s: string): Tok[] => {
  const out: Tok[] = [];
  s.split(/(\*[^*]+\*|_[^_]+_)/).forEach((p) => {
    if (!p) return;
    let k: Tok['k'] = 'n', tx = p;
    if (p[0] === '*') { k = 'i'; tx = p.slice(1, -1); } else if (p[0] === '_') { k = 't'; tx = p.slice(1, -1); }
    if (k === 'n') { const m = tx.match(/^([,.;:!?)]+)/); if (m && out.length) { out[out.length - 1].w += m[1]; tx = tx.slice(m[1].length); } }
    tx.split(' ').filter(Boolean).forEach((w) => out.push({w, k}));
  });
  return out;
};
export const Txt: React.FC<{T: Theme; t: number; s: string; at: number; x?: number; y: number; w?: number; size?: number; align?: 'left' | 'center' | 'right'; mode?: 'kata' | 'fade'; color?: string; weight?: number; lh?: number; serif?: boolean; hide?: number; from?: 'up' | 'down' | 'left' | 'right'}> =
({T, t, s, at, x = 84, y, w = 912, size = 92, align = 'left', mode = 'kata', color, weight = 700, lh = 1.08, serif, hide, from = 'up'}) => {
  const toks = parse(s);
  const col = color || T.ink;
  const outA = hide != null ? 1 - ez(t, hide, hide + 0.25, E_IO) : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start', columnGap: size * 0.26, rowGap: size * 0.04, opacity: outA,
      filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.13))', fontFamily: serif ? SERIF : SANS, fontSize: size, lineHeight: lh, fontWeight: weight, letterSpacing: '-0.02em', color: col}}>
      {toks.map((k, i) => {
        const a = mode === 'kata' ? at + i * 0.085 : at;
        const p = ez(t, a, a + 0.42);
        const dy = from === 'up' ? 26 : from === 'down' ? -26 : 0, dx = from === 'left' ? 40 : from === 'right' ? -40 : 0;
        const st: React.CSSProperties = k.k === 'i' ? {fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, color: T.accent === T.bg ? T.ink : T.accent} : k.k === 't' ? {fontFamily: SERIF, fontWeight: 400} : {};
        return <span key={i} style={{display: 'inline-block', opacity: p, translate: `${dx * (1 - p)}px ${dy * (1 - p)}px`, ...st}}>{k.w}</span>;
      })}
    </div>
  );
};
export const Cap: React.FC<{T: Theme; t: number; s: string; at: number; y?: number; x?: number; w?: number; align?: 'left' | 'center' | 'right'}> = ({T, t, s, at, y = 1540, x = 84, w = 912, align = 'left'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: SANS, fontWeight: 500, fontSize: 40, lineHeight: 1.3, color: T.ink2, opacity: ez(t, at, at + 0.4), translate: `0 ${14 * (1 - ez(t, at, at + 0.4))}px`}}>{s}</div>
);

/* ---------- objek dasar ---------- */
export const Phone: React.FC<{w?: number; style?: React.CSSProperties; children?: React.ReactNode; bg?: string}> = ({w = 540, style, children, bg = '#fff'}) => (
  <div style={{position: 'absolute', width: w, height: w * 2.08, borderRadius: w * 0.14, background: '#0c0c0e', padding: w * 0.024, boxShadow: '0 50px 90px rgba(0,0,0,0.38)', ...style}}>
    <div style={{width: '100%', height: '100%', borderRadius: w * 0.116, overflow: 'hidden', background: bg, position: 'relative'}}>{children}</div>
  </div>
);
export const Screen: React.FC<{n: 'beranda' | 'catatan' | 'rak' | 'statistik'; o?: number}> = ({n, o = 1}) => (
  <Img src={staticFile(`aset/hp-${n}.webp`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', opacity: o}} />
);
export const Pill: React.FC<{T: Theme; children: React.ReactNode; style?: React.CSSProperties; solid?: boolean; size?: number}> = ({T, children, style, solid = true, size = 40}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: `${size * 0.6}px ${size * 1.2}px`, borderRadius: 9999, background: solid ? T.ink : T.pill, color: solid ? T.bg : T.ink, fontFamily: SANS, fontWeight: 600, fontSize: size, lineHeight: 1.1, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
export const Sticky: React.FC<{w?: number; h?: number; rot?: number; children?: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({w = 420, h = 360, rot = 0, children, color = '#F6E7A6', style}) => (
  <div style={{position: 'absolute', width: w, height: h, rotate: `${rot}deg`, background: color, borderRadius: 6, boxShadow: '0 22px 40px rgba(0,0,0,0.22), 0 2px 0 rgba(0,0,0,0.06)', padding: 30, boxSizing: 'border-box', color: '#2d2a22', fontFamily: HAND, fontSize: 56, lineHeight: 1.1, ...style}}>
    <div style={{position: 'absolute', top: -18, left: '50%', width: 120, height: 36, marginLeft: -60, background: 'rgba(255,255,255,0.55)', borderRadius: 3, rotate: '-2deg'}} />
    {children}
  </div>
);
export const Spine: React.FC<{w: number; h: number; bg: string; fg: string; label: string}> = ({w, h, bg, fg, label}) => (
  <div style={{width: w, height: h, background: bg, color: fg, borderRadius: '3px 3px 2px 2px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', boxSizing: 'border-box', backgroundImage: 'linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,255,255,.16) 18%,rgba(255,255,255,0) 45%,rgba(0,0,0,.3))', flex: 'none', overflow: 'hidden'}}>
    <span />
    <span style={{writingMode: 'vertical-rl', fontFamily: SANS, fontWeight: 700, fontSize: Math.min(22, w * 0.46), whiteSpace: 'nowrap'}}>{label}</span>
    <span style={{width: w * 0.4, height: 3, background: 'currentColor', opacity: 0.6}} />
  </div>
);
export const SPINES: {bg: string; fg: string; l: string}[] = [
  {bg: '#3A2C5E', fg: '#F1EEFA', l: 'Hujan'}, {bg: '#7A2B36', fg: '#FBEDE6', l: 'Perahu Kertas'}, {bg: '#1F4E5F', fg: '#F6F1DE', l: 'Gadis Kretek'},
  {bg: '#1D3A3A', fg: '#F2C14E', l: 'Atomic Habits'}, {bg: '#1F2F56', fg: '#F3EFE7', l: 'Sang Pemimpi'}, {bg: '#5B3A29', fg: '#F0DDB8', l: 'Negeri 5 Menara'},
  {bg: '#24565F', fg: '#F6F1DE', l: 'Laskar Pelangi'}, {bg: '#3B2C63', fg: '#F2A93B', l: 'Cantik Itu Luka'},
];
export const Cover: React.FC<{w?: number; style?: React.CSSProperties}> = ({w = 360, style}) => (
  <div style={{width: w, height: w * 1.5, borderRadius: 10, overflow: 'hidden', background: '#F6F2DF', display: 'flex', flexDirection: 'column', boxShadow: '0 30px 60px rgba(0,0,0,0.35)', ...style}}>
    <div style={{height: '68%', background: '#1F4E5F', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: '57%', aspectRatio: '1', borderRadius: '50%', background: '#F2C14E'}} /></div>
    <div style={{padding: `${w * 0.06}px ${w * 0.08}px`, fontFamily: SANS, color: '#1F4E5F'}}><div style={{fontWeight: 700, fontSize: w * 0.09, lineHeight: 1.2}}>Laskar Pelangi</div><div style={{fontWeight: 500, fontSize: w * 0.06, lineHeight: 1.6}}>Andrea Hirata</div></div>
  </div>
);
export const Bg: React.FC<{T: Theme; ornament?: string}> = ({T, ornament}) => (
  <div style={{position: 'absolute', inset: 0, background: T.bg}}>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(900px 700px at 85% 8%, ${T.dark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.7)'}, transparent 70%), radial-gradient(800px 800px at 10% 95%, ${T.dark ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.05)'}, transparent 70%)`}} />
    {ornament ? <Img src={staticFile(`aset/${ornament}.webp`)} style={{position: 'absolute', inset: 0, width: W, height: H}} /> : null}
  </div>
);
export const Center: React.FC<{y?: number; h?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({y = 0, h = 600, children, style}) => (
  <div style={{position: 'absolute', left: 0, top: y, width: W, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style}}>{children}</div>
);
export type VProps = {t: number; T: Theme; p: any; L: (abs: number) => number};
