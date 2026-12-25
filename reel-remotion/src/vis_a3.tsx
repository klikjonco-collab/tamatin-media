import React from 'react';
import {Img, staticFile} from 'remotion';
import {Ic, Phone, Screen, Pill, Spine, SPINES, Center, ez, pop, E_IO, E_OUT, SANS, SERIF, HAND, VProps, W} from './lib';

/* A3 · adegan 1: chat ke diri sendiri penuh catatan berserakan */
export const ChatSelf: React.FC<VProps> = ({t, T}) => {
  const msgs: any[] = [
    {k: 't', s: 'rekomendasi Rani: Cantik Itu Luka', h: 96}, {k: 'i', h: 190}, {k: 't', s: 'hal. 120 bagus banget', h: 96}, {k: 'v', h: 96},
    {k: 't', s: 'bab 3 jangan lupa dibaca', h: 96}, {k: 'i', h: 190}, {k: 't', s: 'kalimat yang tadi apa ya?', h: 96}, {k: 't', s: 'judulnya apa tadi...', h: 96},
  ];
  return (
    <Phone w={520} style={{left: 280, top: 780}}>
      <div style={{position: 'absolute', inset: 0, background: '#EDE6D8'}}>
        <div style={{height: 120, background: '#1F3B34', color: '#fff', display: 'flex', alignItems: 'center', gap: 18, padding: '0 28px', fontFamily: SANS, fontWeight: 600, fontSize: 34}}>
          <div style={{width: 60, height: 60, borderRadius: 30, background: '#CFE8D5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1F3B34'}}><Ic n="bookmark" s={34} /></div>Catatan pribadi
        </div>
        <div style={{position: 'absolute', top: 120, bottom: 20, left: 0, right: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 22px', gap: 12, overflow: 'hidden'}}>
          {msgs.map((m, i) => {
            const a = 0.35 + i * 0.26, pr = ez(t, a, a + 0.28);
            return (
              <div key={i} style={{height: m.h * pr, opacity: pr, flex: 'none', alignSelf: 'flex-end', overflow: 'hidden'}}>
                {m.k === 't' && <div style={{background: '#CFE8D5', color: '#1c2a22', borderRadius: 22, padding: '18px 24px', fontFamily: SANS, fontWeight: 500, fontSize: 28, maxWidth: 400}}>{m.s}</div>}
                {m.k === 'i' && <div style={{width: 330, height: 178, borderRadius: 22, background: i === 1 ? 'linear-gradient(135deg,#8FB5A3,#3E6B5C)' : 'linear-gradient(135deg,#E0B97D,#8C5B3A)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.75)'}}><Ic n="image" s={70} /></div>}
                {m.k === 'v' && <div style={{background: '#CFE8D5', borderRadius: 40, padding: '14px 26px', display: 'flex', alignItems: 'center', gap: 14, color: '#1c2a22'}}><Ic n="mic" s={36} />{[18, 34, 24, 40, 20, 30, 14, 36, 22].map((h, j) => <div key={j} style={{width: 6, height: h, borderRadius: 3, background: '#1c2a22', opacity: 0.6}} />)}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </Phone>
  );
};

/* A3 · adegan 2: tiga tempat catatan tercecer */
export const ThreeTiles: React.FC<VProps> = ({t, T, p, L}) => {
  const at = [L(p.a), L(p.b), L(p.c)];
  const tile = (i: number, left: number, top: number, w: number, h: number, rot: number, body: React.ReactNode, label: string, icon: string) => {
    const pr = pop(t, at[i], 0.5), fl = Math.sin(t * 2 + i * 2) * 8;
    return (
      <div key={i} style={{position: 'absolute', left, top: top + fl + (1 - pr) * 120, width: w, height: h, rotate: `${rot * pr}deg`, scale: String(0.6 + 0.4 * pr), opacity: Math.min(1, pr * 2), background: T.panel, borderRadius: 40, boxShadow: '0 30px 60px rgba(0,0,0,0.28)', overflow: 'hidden', border: `2px solid ${T.line}`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '22px 28px', fontFamily: SANS, fontWeight: 700, fontSize: 38, color: T.ink}}><Ic n={icon} s={42} />{label}</div>
        {body}
      </div>
    );
  };
  return (
    <>
      {tile(0, 70, 640, 520, 390, -5,
        <div style={{margin: '0 28px', background: '#F6E7A6', borderRadius: 18, height: 250, padding: 24, color: '#2d2a22', fontFamily: HAND, fontSize: 42, lineHeight: 1.2}}>novel dari Rani<br />hal. 120 bagus<br />belum baca bab 3...</div>, 'Notes', 'note')}
      {tile(1, 500, 930, 500, 400, 4,
        <div style={{margin: '0 28px', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10}}>
          {['#8FB5A3', '#E0B97D', '#7B6BA8', '#D98B6B', '#5C8DA8', '#B5C47A'].map((c, i) => <div key={i} style={{height: 118, borderRadius: 14, background: `linear-gradient(135deg,${c},rgba(0,0,0,0.35))`}} />)}
        </div>, 'Galeri', 'image')}
      {tile(2, 120, 1230, 520, 360, -2,
        <div style={{position: 'relative', height: 250}}>
          <svg width="230" height="230" viewBox="0 0 200 200" style={{position: 'absolute', left: 30, top: 0}}>
            <circle cx="100" cy="80" r="52" fill={T.pill} stroke={T.ink2} strokeWidth="5" />
            <path d="M20 200 C20 140 60 128 100 128 C140 128 180 140 180 200 Z" fill={T.pill} stroke={T.ink2} strokeWidth="5" />
            <path d="M78 62 q14-22 36-6 q18 20-6 34 q-10 8-2 18" fill="none" stroke={T.accent} strokeWidth="6" strokeLinecap="round" />
          </svg>
          {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 270 + i * 70, top: 40 + (i % 2) * 50 - Math.sin(t * 3 + i) * 10, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 90, color: T.accent, opacity: 0.85}}>?</div>)}
        </div>, 'Kepala', 'spark')}
    </>
  );
};

/* A3 · adegan 3: kamu tetap membaca (buku terbuka + centang) */
export const ReaderCheck: React.FC<VProps> = ({t, T, p, L}) => {
  const chk = pop(t, L(p.chk), 0.45), ring = ez(t, L(p.chk), L(p.chk) + 0.9);
  const page = (side: number) => (
    <div style={{position: 'absolute', left: side < 0 ? 140 : 540, top: 900, width: 400, height: 520, background: '#F6F1E0', borderRadius: side < 0 ? '22px 6px 6px 22px' : '6px 22px 22px 6px', transformOrigin: side < 0 ? 'right center' : 'left center', transform: `skewY(${side * -4}deg)`, boxShadow: '0 30px 60px rgba(0,0,0,0.3)', padding: '50px 44px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 26}}>
      {[0.92, 1, 0.78, 0.96, 0.6, 1, 0.88, 0.7, 0.94].map((w, i) => <div key={i} style={{height: 12, width: `${w * 100}%`, borderRadius: 6, background: '#C9BFA4', opacity: ez(t, 0.1 + i * 0.05, 0.5 + i * 0.05)}} />)}
    </div>
  );
  return (
    <>
      <div style={{opacity: ez(t, 0, 0.3), scale: String(0.9 + 0.1 * ez(t, 0, 0.5))}}>{page(-1)}{page(1)}</div>
      <div style={{position: 'absolute', left: 520, top: 860, width: 40, height: 220 * ez(t, 0.2, 0.7), background: T.accent, clipPath: 'polygon(0 0,100% 0,100% 100%,50% 82%,0 100%)'}} />
      <div style={{position: 'absolute', left: 742, top: 700, width: 280, height: 280, rotate: `${(1 - chk) * -30}deg`}}>
        <div style={{position: 'absolute', inset: -ring * 60, borderRadius: '50%', border: `6px solid #4CC38A`, opacity: (1 - ring) * 0.7}} />
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: '#18794E', scale: String(chk), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 26px 50px rgba(0,0,0,0.35)'}}><Ic n="check" s={150} w={2.6} /></div>
      </div>
      {[0, 1, 2].map((i) => {
        const a = L(p.chk) + 0.1 + i * 0.12, u = ez(t, a, a + 1.4, E_IO);
        return <div key={i} style={{position: 'absolute', left: 340 + i * 170, top: 880 - u * 260, width: 70, height: 90, background: '#F6F1E0', borderRadius: 6, rotate: `${-20 + i * 20 + u * 30}deg`, opacity: Math.sin(u * Math.PI) * 0.9, boxShadow: '0 10px 24px rgba(0,0,0,0.25)'}} />;
      })}
    </>
  );
};

/* A3 · adegan 4: progres yang tak terlihat lalu buku ditinggalkan */
export const FadingProgress: React.FC<VProps> = ({t, T, p, L}) => {
  const r = 210, C = 2 * Math.PI * r;
  const fill = ez(t, 0.15, 1.3, E_IO) * 0.68;
  const vanish = ez(t, L(p.b), L(p.b) + 1.2, E_IO);
  const gone = ez(t, L(p.c), L(p.c) + 0.2);
  const sh = ez(t, L(p.c) - 1.4, L(p.c) - 0.9);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 640, width: W, height: 560, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: `blur(${vanish * 22}px)`, opacity: 1 - vanish * 0.92, scale: String(1 - vanish * 0.1)}}>
        <svg width="540" height="540" viewBox="0 0 540 540">
          <circle cx="270" cy="270" r={r} fill="none" stroke={T.line} strokeWidth="44" />
          <circle cx="270" cy="270" r={r} fill="none" stroke={T.accent} strokeWidth="44" strokeLinecap="round" strokeDasharray={`${C * fill} ${C}`} transform="rotate(-90 270 270)" />
        </svg>
        <div style={{position: 'absolute', textAlign: 'center', fontFamily: SANS, fontWeight: 700, color: T.ink, fontSize: 150, letterSpacing: '-0.04em', lineHeight: 1}}>{Math.round(fill * 100)}%<div style={{fontSize: 36, fontWeight: 500, color: T.ink2, letterSpacing: 0}}>progres bacamu</div></div>
      </div>
      <div style={{position: 'absolute', left: 100, top: 1350, width: W - 200, height: 6, borderRadius: 3, background: T.line, opacity: sh}} />
      <div style={{position: 'absolute', left: 120, top: 1000, width: W - 240, height: 340, display: 'flex', alignItems: 'flex-end', gap: 14, opacity: sh}}>
        {SPINES.slice(0, 7).map((s, i) => {
          const a = L(p.c) + 0.25 + i * 0.22, u = ez(t, a, a + 0.55, E_IO);
          return <div key={i} style={{transformOrigin: 'bottom left', rotate: `${u * 78}deg`, translate: `${u * -40}px ${u * 20}px`, opacity: 1 - ez(t, a + 0.5, a + 0.9)}}><Spine w={92} h={250 + (i % 3) * 30} bg={s.bg} fg={s.fg} label={s.l} /></div>;
        })}
      </div>
    </>
  );
};

/* A3 · adegan 5: tiga hal menyatu di satu aplikasi */
export const Converge: React.FC<VProps> = ({t, T, p, L}) => {
  const s = [L(p.a), L(p.b), L(p.c)];
  const sw = (i: number) => (i === 0 ? ez(t, s[1] - 0.1, s[1] + 0.3) < 0.5 ? 1 : 0 : 0);
  const o1 = 1 - ez(t, s[1] - 0.05, s[1] + 0.3), o2 = ez(t, s[1] - 0.05, s[1] + 0.3) * (1 - ez(t, s[2] - 0.05, s[2] + 0.3)), o3 = ez(t, s[2] - 0.05, s[2] + 0.3);
  const chip = (i: number, label: string, icon: string, style: React.CSSProperties) => {
    const pr = pop(t, s[i], 0.45);
    return <div style={{position: 'absolute', scale: String(pr), opacity: Math.min(1, pr * 2), ...style}}><Pill T={T} solid={false} size={44} style={{background: T.panel, color: T.ink, boxShadow: '0 20px 40px rgba(0,0,0,0.25)', border: `2px solid ${T.line}`}}><Ic n={icon} s={48} c={T.accent} />{label}</Pill></div>;
  };
  const ph = pop(t, 0.1, 0.6);
  return (
    <>
      <Phone w={540} style={{left: 270, top: 700 + (1 - ph) * 200, opacity: ph}}>
        <Screen n="rak" o={o1} /><Screen n="statistik" o={o2} /><Screen n="catatan" o={o3} />
      </Phone>
      {chip(0, 'Daftar buku', 'book', {left: 30, top: 800})}
      {chip(1, 'Target harian', 'flame', {left: 640, top: 1120})}
      {chip(2, 'Catatanmu', 'note', {left: 40, top: 1380})}
    </>
  );
};

/* A3 · adegan 6: pertanyaan ke penonton (tiga pilihan menyala sesuai ucapan) */
export const PollQ: React.FC<VProps> = ({t, T, p, L}) => {
  const hs = [L(p.h1), L(p.h2), L(p.h3)];
  const rows = [['Notes', 'note'], ['Galeri', 'image'], ['Kepala', 'spark']];
  const card = pop(t, 0.1, 0.5);
  const active = hs.map((h) => ez(t, h, h + 0.18));
  const last = ez(t, hs[2] + 0.5, hs[2] + 0.9);
  return (
    <div style={{position: 'absolute', left: 90, top: 780, width: 900, height: 780, borderRadius: 56, background: T.panel, boxShadow: '0 40px 80px rgba(0,0,0,0.3)', scale: String(0.92 + 0.08 * card), opacity: card, padding: 40, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 26, border: `2px solid ${T.line}`}}>
      {rows.map((r, i) => {
        const on = active[i] * (i < 2 ? 1 - ez(t, hs[i + 1] - 0.05, hs[i + 1] + 0.15) : 1 - last * 0.4);
        return (
          <div key={i} style={{flex: 1, borderRadius: 34, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px', background: on > 0.01 ? T.accent : T.pill, color: on > 0.01 ? T.bg : T.ink, fontFamily: SANS, fontWeight: 700, fontSize: 60, scale: String(1 + on * 0.04), transition: 'none'}}>
            <Ic n={r[1]} s={70} />{r[0]}
            <div style={{marginLeft: 'auto', width: 56, height: 56, borderRadius: 28, border: '5px solid currentColor', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on > 0.01 && <div style={{width: 28, height: 28, borderRadius: 14, background: 'currentColor'}} />}</div>
          </div>
        );
      })}
    </div>
  );
};

/* A3 · adegan 7: ajakan komen, simpan, bagikan (TOFU) */
export const CommentCTA: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a);
  const btn = (i: number, icon: string, label: string) => {
    const at = a + i * 0.5, pr = pop(t, at, 0.4), pulse = Math.max(0, 1 - Math.abs(t - at - 0.45) * 3);
    return (
      <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, scale: String(pr * (1 + pulse * 0.12)), opacity: pr}}>
        <div style={{width: 230, height: 230, borderRadius: 115, background: i === 0 ? T.accent : T.panel, color: i === 0 ? T.bg : T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 26px 50px rgba(0,0,0,0.28)', border: `2px solid ${T.line}`}}><Ic n={icon} s={110} w={1.8} /></div>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 46, color: T.ink}}>{label}</div>
      </div>
    );
  };
  const inp = pop(t, 0.05, 0.5);
  return (
    <>
      <div style={{position: 'absolute', left: 84, top: 760, width: 912, height: 170, borderRadius: 85, background: T.panel, display: 'flex', alignItems: 'center', gap: 26, padding: '0 40px', boxSizing: 'border-box', scale: String(0.94 + 0.06 * inp), opacity: inp, boxShadow: '0 24px 50px rgba(0,0,0,0.22)', border: `2px solid ${T.line}`}}>
        <div style={{width: 96, height: 96, borderRadius: 48, background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 700, fontSize: 46}}>K</div>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 46, color: T.ink2}}>Tulis di komentar<span style={{opacity: Math.floor(t * 2.2) % 2 ? 0 : 1, color: T.accent}}>|</span></div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 1060, width: W, display: 'flex', justifyContent: 'center', gap: 70}}>
        {btn(0, 'msg', 'Komen')}{btn(1, 'bookmark', 'Simpan')}{btn(2, 'send', 'Bagikan')}
      </div>
    </>
  );
};
export const VIS_A3 = {ChatSelf, ThreeTiles, ReaderCheck, FadingProgress, Converge, PollQ, CommentCTA};
