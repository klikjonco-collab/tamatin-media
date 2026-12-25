import React from 'react';
import {Ic, Phone, Screen, Cover, Spine, SPINES, ez, pop, E_IO, E_OUT, E_BACK, rnd, SANS, SERIF, HAND, VProps, W} from './lib';

/* A5 · adegan 1: empat fitur masuk dari empat arah (koleksi, progres, target, jurnal) */
const Tile: React.FC<{T: VProps['T']; t: number; at: number; dir: [number, number]; x: number; y: number; icon: string; label: string; children?: React.ReactNode}> = ({T, t, at, dir, x, y, icon, label, children}) => {
  const p = ez(t, at, at + 0.55, E_OUT), s = pop(t, at, 0.5), ph = ez(t, 0.05 + (x > 300 ? 0.08 : 0) + (y > 900 ? 0.16 : 0), 0.6, E_OUT) * 0.3;
  const on = Math.min(1, p * 2);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 450, height: 440, borderRadius: 56, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.3)', opacity: ph * (1 - on) + on, translate: `${dir[0] * 0.12 * (1 - p)}px ${dir[1] * 0.12 * (1 - p)}px`, scale: String(0.92 + 0.08 * Math.max(s, ph * 3)), padding: 40, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: T.ink}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: on}}><Ic n={icon} s={64} w={2} c={T.accent} /><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48}}>{label}</div></div>
      <div style={{height: 220, position: 'relative', opacity: on}}>{children}</div>
    </div>
  );
};
export const FourFeatures: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), b = L(p.b), c = L(p.c), d = L(p.d);
  const bars = [0.35, 0.55, 0.45, 0.8, 0.65];
  const ring = ez(t, c + 0.2, c + 1.2, E_IO), R = 90, C = 2 * Math.PI * R;
  return (
    <>
      <Tile T={T} t={t} at={a} dir={[-500, 0]} x={70} y={650} icon="book" label="Koleksi">
        <div style={{position: 'absolute', left: 0, bottom: 0, display: 'flex', alignItems: 'flex-end', gap: 8}}>
          {SPINES.slice(0, 6).map((s, i) => <div key={i} style={{opacity: ez(t, a + 0.3 + i * 0.05, a + 0.9), translate: `0 ${(1 - ez(t, a + 0.3 + i * 0.07, a + 0.7, E_OUT)) * 40}px`}}><Spine w={50} h={150 + (i % 3) * 22} bg={s.bg} fg={s.fg} label={s.l.slice(0, 7)} /></div>)}
        </div>
      </Tile>
      <Tile T={T} t={t} at={b} dir={[500, 0]} x={560} y={650} icon="arrowUp" label="Progres">
        <div style={{position: 'absolute', left: 0, bottom: 0, display: 'flex', alignItems: 'flex-end', gap: 18}}>
          {bars.map((h, i) => <div key={i} style={{width: 50, height: 200 * h * ez(t, b + 0.25 + i * 0.08, b + 0.85, E_OUT), borderRadius: 12, background: i === 3 ? T.accent : T.line}} />)}
        </div>
      </Tile>
      <Tile T={T} t={t} at={c} dir={[-500, 0]} x={70} y={1130} icon="spark" label="Target">
        <svg width={220} height={220} viewBox="0 0 220 220" style={{position: 'absolute', left: 0, bottom: 0}}>
          <circle cx={110} cy={110} r={R} fill="none" stroke={T.line} strokeWidth={22} />
          <circle cx={110} cy={110} r={R} fill="none" stroke={T.accent} strokeWidth={22} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - 0.72 * ring)} transform="rotate(-90 110 110)" />
        </svg>
        <div style={{position: 'absolute', left: 250, bottom: 70, fontFamily: SANS, fontWeight: 700, fontSize: 54, opacity: ring}}>{Math.round(72 * ring)}%</div>
      </Tile>
      <Tile T={T} t={t} at={d} dir={[500, 0]} x={560} y={1130} icon="note" label="Jurnal">
        <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%'}}>
          {[0.95, 0.7, 0.85, 0.5].map((w, i) => <div key={i} style={{height: 22, width: `${w * 100 * ez(t, d + 0.3 + i * 0.12, d + 0.8, E_OUT)}%`, borderRadius: 11, background: i === 0 ? T.accent : T.line, marginTop: 22}} />)}
        </div>
      </Tile>
    </>
  );
};

/* A5 · adegan 2: semuanya masuk ke satu aplikasi */
export const OneApp: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), icons = ['book', 'arrowUp', 'spark', 'note'];
  const ph = pop(t, a + 0.7, 0.6), glow = ez(t, a + 0.7, a + 1.5);
  const starts: [number, number][] = [[80, 520], [840, 520], [80, 1000], [840, 1000]];
  return (
    <>
      <div style={{position: 'absolute', left: 190, top: 330, width: 700, height: 700, borderRadius: 350, background: `radial-gradient(circle, ${T.accent}55, transparent 68%)`, opacity: glow}} />
      <Phone w={500} style={{left: 290, top: 350, scale: String(0.8 + 0.2 * ph), opacity: ph}}><Screen n="rak" /></Phone>
      {icons.map((ic, i) => {
        const u = ez(t, a + 0.05 + i * 0.07, a + 0.85, E_IO), [sx, sy] = starts[i];
        return (
          <div key={i} style={{position: 'absolute', left: sx + (540 - 60 - sx) * u, top: sy + (780 - 60 - sy) * u, width: 120, height: 120, borderRadius: 36, background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: (1 - ez(t, a + 0.75, a + 0.95)) * ez(t, a, a + 0.2), scale: String(1 - u * 0.4), boxShadow: '0 20px 40px rgba(0,0,0,0.3)'}}><Ic n={ic} s={64} w={2.4} /></div>
        );
      })}
    </>
  );
};

/* A5 · adegan 3: ketik judul, halaman dan sampul terisi sendiri */
export const TitleFill: React.FC<VProps> = ({t, T, p, L}) => {
  const ty = L(p.type), fl = L(p.fill), title = 'Laskar Pelangi';
  const n = Math.round(title.length * ez(t, ty, ty + 1.05, (x: number) => x));
  const card = pop(t, 0.1, 0.5), cur = Math.floor(t * 2.6) % 2 === 0;
  const f1 = ez(t, fl, fl + 0.5), f2 = ez(t, fl + 0.35, fl + 0.85), cv = ez(t, fl + 0.15, fl + 0.85, E_OUT);
  const field = (label: string, v: React.ReactNode, o: number) => (
    <div style={{marginTop: 26}}><div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: T.ink2}}>{label}</div>
      <div style={{height: 96, borderRadius: 24, border: `2px solid ${T.line}`, background: T.pill, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: SANS, fontWeight: 700, fontSize: 48, color: T.ink, opacity: 0.35 + 0.65 * o}}>{o > 0.05 ? v : ''}</div></div>
  );
  return (
    <div style={{position: 'absolute', left: 90, top: 640, width: 900, borderRadius: 56, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.3)', padding: 46, boxSizing: 'border-box', opacity: card, scale: String(0.94 + 0.06 * card), color: T.ink}}>
      <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: T.ink2}}>Judul buku</div>
      <div style={{height: 110, borderRadius: 26, border: `3px solid ${T.accent}`, background: T.pill, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: SANS, fontWeight: 700, fontSize: 58}}>{title.slice(0, n)}<span style={{display: 'inline-block', width: 4, height: 62, marginLeft: 4, background: T.accent, opacity: cur && n < title.length + 1 ? 1 : 0}} /></div>
      <div style={{display: 'flex', gap: 40, marginTop: 6}}>
        <div style={{flex: 1}}>
          {field('Penulis', 'Andrea Hirata', f1)}
          {field('Jumlah halaman', '529 hlm', f2)}
        </div>
        <div style={{width: 250, paddingTop: 34, opacity: cv, translate: `${(1 - cv) * 120}px 0`, rotate: `${(1 - cv) * 8}deg`}}><Cover w={250} /></div>
      </div>
    </div>
  );
};

/* A5 · adegan 4: update halaman, target harian langsung jalan */
export const PagesTarget: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), b = L(p.b);
  const n = Math.round(120 + 48 * ez(t, a + 0.2, a + 1.0, E_IO)), bar = 0.23 + 0.09 * ez(t, a + 0.2, a + 1.0, E_IO);
  const badge = pop(t, a + 0.9, 0.45), ring = ez(t, b, b + 1.3, E_IO), R = 110, C = 2 * Math.PI * R, done = ez(t, b + 1.3, b + 1.7, E_OUT);
  const card = pop(t, 0.05, 0.5);
  return (
    <>
      <div style={{position: 'absolute', left: 90, top: 640, width: 900, height: 360, borderRadius: 56, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.3)', padding: '40px 50px', boxSizing: 'border-box', opacity: card, color: T.ink}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}><div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 150, lineHeight: 1}}>{n}</div><div style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, color: T.ink2}}>/ 529 hlm</div>
          <div style={{marginLeft: 'auto', padding: '10px 26px', borderRadius: 999, background: T.accent, color: T.bg, fontFamily: SANS, fontWeight: 700, fontSize: 44, scale: String(badge), opacity: badge}}>+48</div></div>
        <div style={{marginTop: 34, height: 28, borderRadius: 14, background: T.line, overflow: 'hidden'}}><div style={{width: `${bar * 100}%`, height: '100%', borderRadius: 14, background: T.accent}} /></div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 1060, width: 900, height: 380, borderRadius: 56, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 30px 60px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: 56, padding: '0 60px', boxSizing: 'border-box', opacity: ez(t, b - 0.2, b + 0.2), color: T.ink}}>
        <svg width={260} height={260} viewBox="0 0 260 260" style={{flex: 'none'}}>
          <circle cx={130} cy={130} r={R} fill="none" stroke={T.line} strokeWidth={26} />
          <circle cx={130} cy={130} r={R} fill="none" stroke={T.accent} strokeWidth={26} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 130 130)" />
        </svg>
        <div><div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: T.ink2}}>Target hari ini</div><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 78, lineHeight: 1.1}}>{Math.round(48 * ring)} / 48 hlm</div>
          <div style={{marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: SANS, fontWeight: 700, fontSize: 40, color: T.accent, opacity: done}}><Ic n="check" s={48} w={3} />tercapai</div></div>
      </div>
    </>
  );
};

/* A5 · adegan 5: bayar sekali, tagihan bulanan berjatuhan */
export const OneTimeReceipt: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), b = L(p.b), r = pop(t, a + 0.05, 0.55), st = pop(t, a + 0.75, 0.5);
  const bills = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei'];
  return (
    <>
      {bills.slice(0, 4).map((m, i) => {
        const g = ez(t, b + i * 0.08, b + 0.9, (x: number) => x * x), side = i % 2 === 0 ? -1 : 1, x0 = 70 + (i % 2) * 470;
        return <div key={i} style={{position: 'absolute', left: x0 + side * g * 700, top: 1290 + Math.floor(i / 2) * 130 + g * 120, width: 430, height: 100, borderRadius: 28, background: T.pill, border: `2px solid ${T.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px', boxSizing: 'border-box', fontFamily: SANS, fontWeight: 600, fontSize: 38, color: T.ink2, opacity: ez(t, a + 0.4 + i * 0.06, a + 0.9) * (1 - g * 0.5), rotate: `${side * 24 * g}deg`}}>
          <span>Tagihan {m}</span><Ic n="x" s={40} w={3} /></div>;
      })}
      <div style={{position: 'absolute', left: 170, top: 600, width: 740, height: 660, background: '#F7F3EA', color: '#1c1a22', borderRadius: '18px 18px 0 0', boxShadow: '0 40px 80px rgba(0,0,0,0.4)', padding: '56px 56px', boxSizing: 'border-box', translate: `0 ${(1 - r) * 260}px`, opacity: r, rotate: '-2deg', clipPath: 'polygon(0 0,100% 0,100% 94%,94% 100%,88% 94%,82% 100%,76% 94%,70% 100%,64% 94%,58% 100%,52% 94%,46% 100%,40% 94%,34% 100%,28% 94%,22% 100%,16% 94%,10% 100%,4% 94%,0 100%)'}}>
        <div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 60}}>Akses penuh</div>
        {['Rak buku dan koleksi', 'Progres dan target harian', 'Jurnal dan kilas balik'].map((s, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 30, fontFamily: SANS, fontWeight: 600, fontSize: 40, opacity: ez(t, a + 0.3 + i * 0.12, a + 0.65)}}><Ic n="check" s={44} w={3} c="#18794E" />{s}</div>)}
        <div style={{marginTop: 44, borderTop: '3px dashed #bdb7a6', paddingTop: 30, fontFamily: SERIF, fontWeight: 600, fontStyle: 'italic', fontSize: 76}}>Sekali bayar.</div>
        <div style={{position: 'absolute', right: 40, bottom: 100, width: 190, height: 190, borderRadius: 95, border: '8px solid #18794E', color: '#18794E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 46, textAlign: 'center', lineHeight: 1.05, rotate: '-14deg', scale: String(st), opacity: st}}>LUNAS</div>
      </div>
    </>
  );
};

/* A5 · adegan 6: masih ragu? coba demo gratis (kursor menekan tombol) */
export const DemoTap: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), tap = L(p.tap), ph = pop(t, 0.05, 0.6);
  const cx = ez(t, tap - 0.9, tap, E_IO), press = ez(t, tap, tap + 0.12) * (1 - ez(t, tap + 0.12, tap + 0.3)), ok = ez(t, tap + 0.1, tap + 0.5);
  const q = (i: number) => { const s = a + i * 0.28, u = ez(t, s, s + 1.4, E_OUT); return {u, o: Math.sin(Math.min(1, u) * Math.PI) * 0.9}; };
  return (
    <>
      <Phone w={500} style={{left: 290, top: 440, scale: String(0.9 + 0.1 * ph), opacity: ph}}><Screen n="beranda" o={0.55} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'center'}}>
          <div style={{padding: '30px 54px', borderRadius: 999, background: ok > 0.5 ? '#18794E' : T.accent, color: ok > 0.5 ? '#fff' : T.bg, fontFamily: SANS, fontWeight: 700, fontSize: 50, whiteSpace: 'nowrap', scale: String(1 - press * 0.08), boxShadow: '0 20px 40px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', gap: 14}}>
            {ok > 0.5 ? <><Ic n="check" s={52} w={3.4} />Demo dibuka</> : 'Coba demo gratis'}
          </div>
          <div style={{position: 'absolute', left: 250 + 250 * (1 - cx), top: 100 + 360 * (1 - cx), width: 150, height: 150, borderRadius: 75, border: `5px solid ${T.accent}`, opacity: press > 0 ? 0.9 - ok * 0.9 : 0, scale: String(0.4 + ok * 1.2), translate: '-20px -30px'}} />
        </div>
      </Phone>
      {[0, 1, 2].map((i) => { const {u, o} = q(i); return <div key={i} style={{position: 'absolute', left: 790 + i * 85 + (rnd('qq' + i) - 0.5) * 30, top: 640 - u * 300, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 110 + i * 14, color: T.accent, opacity: o, rotate: `${(i - 1) * 14}deg`}}>?</div>; })}
    </>
  );
};

/* A5 · adegan 7: halaman profil dengan tautan di bio */
export const BioLink: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a), c = pop(t, 0.05, 0.6), hl = ez(t, a + 0.3, a + 0.9), pulse = (t * 1.6) % 1;
  return (
    <div style={{position: 'absolute', left: 90, top: 860, width: 900, borderRadius: 60, background: T.panel, border: `2px solid ${T.line}`, boxShadow: '0 40px 80px rgba(0,0,0,0.38)', padding: '56px 56px 64px', boxSizing: 'border-box', opacity: c, translate: `0 ${(1 - c) * 160}px`, color: T.ink}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
        <div style={{width: 170, height: 170, borderRadius: 85, background: `linear-gradient(135deg, ${T.accent}, ${T.pill})`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.bg}}><Ic n="book" s={92} w={2} /></div>
        <div><div style={{fontFamily: SANS, fontWeight: 700, fontSize: 56}}>@tamatinbooks</div><div style={{fontFamily: SANS, fontWeight: 500, fontSize: 38, color: T.ink2, marginTop: 8}}>Pelacak buku sampai tamat</div></div>
      </div>
      <div style={{marginTop: 40, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 52, lineHeight: 1.2}}>Tamatin bukunya. Pamerin buktinya.</div>
      <div style={{position: 'relative', marginTop: 50}}>
        <div style={{position: 'absolute', inset: -14, borderRadius: 60, border: `4px solid ${T.accent}`, opacity: (1 - pulse) * hl, scale: String(1 + pulse * 0.16)}} />
        <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '34px 40px', borderRadius: 52, background: T.accent, color: T.bg, fontFamily: SANS, fontWeight: 700, fontSize: 44, opacity: hl, scale: String(0.94 + 0.06 * hl)}}><Ic n="link" s={58} w={2.6} />tamatin-buku.pages.dev</div>
      </div>
    </div>
  );
};

export const VIS_A5 = {FourFeatures, OneApp, TitleFill, PagesTarget, OneTimeReceipt, DemoTap, BioLink};
