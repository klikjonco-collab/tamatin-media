import React from 'react';
import {Img, staticFile} from 'remotion';
import {Ic, Phone, Pill, Cover, SPINES, Center, ez, pop, E_IO, E_OUT, E_BACK, themeColors, THEME_IDS, rnd, SANS, SERIF, HAND, VProps, W} from './lib';

/* R2 · adegan 1: sampul vs isi */
export const CoverVsInside: React.FC<VProps> = ({t, T, p, L}) => {
  const open = ez(t, L(p.open), L(p.open) + 0.8, E_IO), enter = pop(t, 0.1, 0.55);
  const shine = ez(t, 0.5, 1.3, E_IO);
  return (
    <>
      <div style={{position: 'absolute', left: 290, top: 700, width: 500, height: 760, perspective: 2400, scale: String(0.8 + 0.2 * enter), opacity: enter}}>
        <div style={{position: 'absolute', inset: 0, background: '#F6F1E0', borderRadius: 12, boxShadow: '0 40px 80px rgba(0,0,0,0.4)', padding: '70px 56px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 28}}>
          <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 600, fontSize: 52, color: '#3B3223'}}>Bab 1</div>
          {[1, 0.92, 0.97, 0.7, 1, 0.9, 0.96, 0.6, 0.94, 0.8].map((w, i) => <div key={i} style={{height: 13, width: `${w * 100}%`, borderRadius: 7, background: '#C9BFA4'}} />)}
          <div style={{fontFamily: HAND, fontSize: 56, color: '#7A2B36', lineHeight: 1.05, marginTop: 8, opacity: open}}>hal. 214: ini bagian favorit</div>
        </div>
        <div style={{position: 'absolute', inset: 0, transformOrigin: 'left center', rotate: `y ${-165 * open}deg`}}>
          {open < 0.545 ? (
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, overflow: 'hidden'}}>
            <Cover w={500} style={{height: 760, boxShadow: 'none', borderRadius: 12}} />
            <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, transparent ${shine * 140 - 40}%, rgba(255,255,255,0.35) ${shine * 140 - 20}%, transparent ${shine * 140}%)`}} />
          </div>
          ) : (
          <div style={{position: 'absolute', inset: 0, background: '#1F4E5F', borderRadius: 12}} />
          )}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 1530, width: W, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'absolute', opacity: 1 - open, scale: String(1 - open * 0.2)}}><Pill T={T} solid={false} size={46} style={{background: T.panel, color: T.ink}}>sampul</Pill></div>
        <div style={{position: 'absolute', opacity: open, scale: String(0.8 + 0.2 * pop(t, L(p.open) + 0.5, 0.4))}}><Pill T={T} size={46} style={{background: T.accent, color: T.bg}}>isi</Pill></div>
      </div>
    </>
  );
};

/* R2 · adegan 2: kartu tamat terisi dari catatan baca */
export const KartuIsi: React.FC<VProps> = ({t, T, p, L}) => {
  const card = pop(t, 0.05, 0.55);
  const at = [L(p.a), L(p.b), L(p.c)];
  const cnt = (i: number, v: number) => Math.round(v * ez(t, at[i], at[i] + 0.9, E_IO));
  const stat = (i: number, label: string, val: string, started: boolean) => {
    const pul = Math.max(0, 1 - Math.abs(t - at[i] - 0.35) * 2.4);
    return (
      <div key={i} style={{flex: 1, textAlign: 'center', padding: '22px 0', borderRadius: 28, background: started ? `rgba(217,77,219,${0.16 * pul})` : 'transparent', scale: String(1 + pul * 0.08)}}>
        <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 84, letterSpacing: '-0.04em', color: '#1A1A1A', opacity: started ? 1 : 0.25}}>{started ? val : '—'}</div>
        <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 30, color: '#666'}}>{label}</div>
      </div>
    );
  };
  const note = ez(t, at[2] + 0.9, at[2] + 1.4);
  return (
    <div style={{position: 'absolute', left: 130, top: 650 + (1 - card) * 160, width: 820, height: 900, borderRadius: 56, background: '#fff', boxShadow: '0 50px 100px rgba(0,0,0,0.45)', scale: String(0.9 + 0.1 * card), opacity: card, padding: '44px 40px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#1A1A1A'}}>
      <Cover w={190} style={{boxShadow: '0 20px 36px rgba(0,0,0,0.25)', borderRadius: 8}} />
      <div style={{marginTop: 22, fontFamily: SERIF, fontWeight: 600, fontSize: 60}}>Laskar Pelangi</div>
      <div style={{fontFamily: SANS, fontSize: 30, color: '#666', marginTop: 4}}>Andrea Hirata</div>
      <div style={{display: 'flex', width: '100%', marginTop: 26, gap: 8}}>
        {stat(0, 'halaman', `±${cnt(0, 529)}`, t >= at[0])}{stat(1, 'poin', String(cnt(1, 6)), t >= at[1])}{stat(2, 'lama membaca', `${cnt(2, 6)} hari`, t >= at[2])}
      </div>
      <div style={{marginTop: 26, width: '100%', flex: 1, borderRadius: 24, backgroundColor: '#EFE4CC', backgroundImage: `url(${staticFile('aset/kertas.webp')})`, backgroundSize: '900px 1600px', padding: '22px 28px', boxSizing: 'border-box', opacity: note, translate: `0 ${(1 - note) * 30}px`}}>
        <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 24, color: '#6B5E4B', letterSpacing: '0.04em'}}>POIN PENUTUP · HAL. 529</div>
        <div style={{fontFamily: HAND, fontSize: 56, lineHeight: 1.1, color: '#1F2A44', marginTop: 8}}>Mimpi yang ditulis sejak kecil ternyata bisa jadi arah hidup.</div>
      </div>
    </div>
  );
};

/* R2 · adegan 3: foto sampul dicoret, kartu jadi bukti */
export const FotoVsBukti: React.FC<VProps> = ({t, T, p, L}) => {
  const x = L(p.x), b = L(p.bukti);
  const photoIn = pop(t, 0.1, 0.5), cross = ez(t, x, x + 0.35), away = ez(t, x + 0.7, x + 1.3, E_IO);
  const cardIn = pop(t, b - 1.0, 0.6), badge = pop(t, b + 0.25, 0.45);
  return (
    <>
      <div style={{position: 'absolute', left: 300, top: 760, width: 480, rotate: `${-6 + away * -20}deg`, translate: `${-away * 900}px ${-away * 120}px`, scale: String(photoIn), opacity: photoIn}}>
        <div style={{background: '#fff', padding: '26px 26px 90px', borderRadius: 10, boxShadow: '0 36px 70px rgba(0,0,0,0.4)'}}>
          <Cover w={428} style={{boxShadow: 'none', borderRadius: 4}} />
          <div style={{position: 'absolute', bottom: 26, left: 0, right: 0, textAlign: 'center', fontFamily: HAND, fontSize: 52, color: '#444'}}>foto sampul</div>
        </div>
        <svg width="480" height="760" style={{position: 'absolute', left: 0, top: 0}}><path d="M40 60 L440 680" stroke="#F07A86" strokeWidth="18" strokeLinecap="round" strokeDasharray="800" strokeDashoffset={800 * (1 - cross)} /><path d="M440 60 L40 680" stroke="#F07A86" strokeWidth="18" strokeLinecap="round" strokeDasharray="800" strokeDashoffset={800 * (1 - ez(t, x + 0.15, x + 0.5))} /></svg>
      </div>
      <div style={{position: 'absolute', left: 190, top: 640 + (1 - cardIn) * 400, width: 700, height: 1244, scale: String(0.85 + 0.15 * cardIn), opacity: cardIn, borderRadius: 40, overflow: 'hidden', boxShadow: '0 50px 100px rgba(0,0,0,0.45)'}}>
        <Img src={staticFile('aset/kartu-lp.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top'}} />
      </div>
      <div style={{position: 'absolute', left: 620, top: 600, rotate: `${(1 - badge) * 40 - 8}deg`, scale: String(badge), opacity: badge}}>
        <Pill T={T} size={50} style={{background: '#18794E', color: '#fff', boxShadow: '0 24px 50px rgba(0,0,0,0.4)'}}><Ic n="check" s={58} w={3} />bukti baca</Pill>
      </div>
    </>
  );
};

/* R2 · adegan 4: tandai tamat → kartu siap diunggah */
export const TandaiTamat: React.FC<VProps> = ({t, T, p, L}) => {
  const tap = L(p.tap), fly = L(p.fly), ph = pop(t, 0.05, 0.55);
  const pressed = ez(t, tap, tap + 0.12), done = ez(t, tap + 0.12, tap + 0.35), ripple = ez(t, tap, tap + 0.7);
  const f = ez(t, fly, fly + 0.8, E_BACK), sh = pop(t, fly + 0.7, 0.4);
  const finger = ez(t, tap - 0.7, tap - 0.05, E_OUT);
  return (
    <>
      <Phone w={520} style={{left: 280, top: 820 + (1 - ph) * 200, opacity: ph, scale: String(1 - f * 0.08)}} bg="#F5F5F5">
        <div style={{position: 'absolute', inset: 0, padding: '60px 36px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: SANS, color: '#1A1A1A'}}>
          <div style={{fontSize: 30, fontWeight: 600, color: '#777', alignSelf: 'flex-start'}}>Detail buku</div>
          <Cover w={200} style={{marginTop: 26, borderRadius: 8}} />
          <div style={{marginTop: 20, fontFamily: SERIF, fontWeight: 600, fontSize: 40}}>Laskar Pelangi</div>
          <div style={{marginTop: 18, width: '100%', height: 16, borderRadius: 8, background: '#E1E1E1'}}><div style={{height: '100%', width: '100%', borderRadius: 8, background: '#1A1A1A'}} /></div>
          <div style={{marginTop: 10, fontSize: 24, color: '#777', alignSelf: 'flex-start'}}>529 dari 529 halaman</div>
          <div style={{position: 'relative', marginTop: 28, width: '100%', height: 96, borderRadius: 48, background: done > 0.5 ? '#18794E' : '#1A1A1A', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontWeight: 700, fontSize: 36, scale: String(1 - pressed * 0.05 + done * 0.05), overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: '50%', top: '50%', width: 600 * ripple, height: 600 * ripple, marginLeft: -300 * ripple, marginTop: -300 * ripple, borderRadius: '50%', background: 'rgba(255,255,255,0.28)', opacity: 1 - ripple}} />
            {done > 0.5 ? <><Ic n="check" s={46} w={3} />Tamat</> : 'Tandai tamat'}
          </div>
        </div>
      </Phone>
      <div style={{position: 'absolute', left: 560 + (1 - finger) * 260, top: 1290 + (1 - finger) * 260 - pressed * 14, opacity: finger * (1 - ez(t, tap + 0.5, tap + 0.8)), rotate: '-20deg', filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.35))'}}>
        <svg width="120" height="140" viewBox="0 0 24 28" fill="#fff" stroke="#1A1A1A" strokeWidth="1.2" strokeLinejoin="round"><path d="M9 3a2 2 0 0 1 4 0v9l1.2-.6a2 2 0 0 1 2.4.5l.4-.2a2 2 0 0 1 2.8 1.2l.8 5.4A6 6 0 0 1 14 26h-2a6 6 0 0 1-5-2.7L3.5 18a2 2 0 0 1 3-2.6L9 18Z" /></svg>
      </div>
      <div style={{position: 'absolute', left: 190, top: 1260 - f * 560, width: 700, height: 1244, scale: String(0.3 + 0.7 * f), opacity: f, borderRadius: 40, overflow: 'hidden', boxShadow: '0 50px 100px rgba(0,0,0,0.5)', transformOrigin: 'center bottom'}}>
        <Img src={staticFile('aset/kartu-cil.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top'}} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 1560, width: W, display: 'flex', justifyContent: 'center', scale: String(sh), opacity: sh}}>
        <Pill T={T} size={48} style={{background: T.accent, color: T.bg}}><Ic n="share" s={54} w={2.4} />siap diunggah</Pill>
      </div>
    </>
  );
};

/* R2 · adegan 5: sembilan pilihan warna */
export const NineThemes: React.FC<VProps> = ({t, T, p, L}) => {
  const a = L(p.a);
  const names = ['Hitam', 'Dreamy', 'Hutan', 'Amber', 'Delima', 'Lavender', 'Fancy', 'Samudra', 'Pasir'];
  return (
    <div style={{position: 'absolute', left: 84, top: 640, width: 912, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 26}}>
      {THEME_IDS.map((id, i) => {
        const r = Math.floor(i / 3), c = i % 3, pr = pop(t, a + (r + c) * 0.11, 0.42), [bg, ink, acc] = themeColors(id);
        const glow = Math.max(0, 1 - Math.abs(t - (a + 1.2 + (r + c) * 0.08)) * 3.5);
        return (
          <div key={id} style={{height: 286, borderRadius: 36, background: bg, border: `3px solid ${glow > 0.3 ? T.accent : 'rgba(255,255,255,0.18)'}`, scale: String(pr * (1 + glow * 0.08)), opacity: Math.min(1, pr * 2), boxShadow: '0 24px 44px rgba(0,0,0,0.3)', padding: 26, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: ink}}>
            <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
              <div style={{width: 64, height: 94, borderRadius: 6, background: acc === bg ? ink : acc}} />
              <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 10}}>{[1, 0.7, 0.85].map((w, k) => <div key={k} style={{height: 10, width: `${w * 100}%`, borderRadius: 5, background: ink, opacity: 0.55}} />)}</div>
            </div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 36}}>{names[i]}</div>
          </div>
        );
      })}
    </div>
  );
};

/* R2 · adegan 6: bayar sekali vs tagihan bulanan */
export const BayarSekali: React.FC<VProps> = ({t, T, p, L}) => {
  const once = L(p.once), no = L(p.no), o = pop(t, once, 0.5), ring = ez(t, once, once + 0.9);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return (
    <>
      <div style={{position: 'absolute', left: 340, top: 640, width: 400, height: 400}}>
        <div style={{position: 'absolute', inset: -ring * 70, borderRadius: '50%', border: `6px solid ${T.accent}`, opacity: (1 - ring) * 0.8}} />
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: T.accent, color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', scale: String(o), boxShadow: '0 40px 80px rgba(0,0,0,0.35)'}}>
          <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 190, letterSpacing: '-0.06em', lineHeight: 1}}>1×</div>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 44}}>bayar</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 84, top: 1130, width: 912, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18}}>
        {months.map((m, i) => {
          const pr = ez(t, 0.3 + i * 0.04, 0.6 + i * 0.04), x = ez(t, no + i * 0.07, no + i * 0.07 + 0.25);
          return (
            <div key={i} style={{position: 'relative', height: 120, borderRadius: 26, background: T.panel, border: `2px solid ${T.line}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px', fontFamily: SANS, fontWeight: 600, fontSize: 34, color: T.ink, opacity: pr * (1 - x * 0.6), translate: `0 ${(1 - pr) * 30}px`}}>
              <Ic n="calendar" s={38} c={T.ink2} />{m}
              <svg width="100%" height="120" style={{position: 'absolute', left: 0, top: 0}}><line x1="14" y1="60" x2={14 + 190 * x} y2="60" stroke="#F07A86" strokeWidth="8" strokeLinecap="round" /></svg>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 84, top: 1580, width: 912, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 46, color: T.ink2, opacity: ez(t, no + 0.5, no + 0.9)}}>tagihan bulanan: nol.</div>
    </>
  );
};

/* R2 · adegan 7: tagline + ajakan cek link di bio (BOFU) */
export const TaglineCTA: React.FC<VProps> = ({t, T, p, L}) => {
  const fan = L(p.fan), cta = L(p.cta), url = L(p.url);
  const cardsImg = ['aset/kartu-cil.webp', 'aset/kartu-ft.webp', 'aset/kartu-lp.webp'];
  const pr = pop(t, cta, 0.5), bounce = Math.sin(t * 6) * 12, u = pop(t, url, 0.45);
  return (
    <>
      {cardsImg.map((src, i) => {
        const a = pop(t, fan + i * 0.14, 0.6);
        return (
          <div key={i} style={{position: 'absolute', left: 120 + i * 240, top: 700 + (1 - a) * 500 + (i === 1 ? 24 : 0), width: 320, height: 568, borderRadius: 28, overflow: 'hidden', rotate: `${(i - 1) * 9 * a}deg`, boxShadow: '0 30px 60px rgba(0,0,0,0.35)', zIndex: i === 1 ? 2 : 1, opacity: a}}>
            <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top'}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, top: 1330, width: W, display: 'flex', justifyContent: 'center', scale: String(pr), opacity: pr}}>
        <Pill T={T} size={52} style={{background: T.accent, color: T.bg, boxShadow: '0 26px 54px rgba(0,0,0,0.35)'}}><Ic n="arrowUp" s={60} w={3} style={{translate: `0 ${bounce}px`}} />Cek link-nya di bio, sekarang!</Pill>
      </div>
      <div style={{position: 'absolute', left: 0, top: 1480, width: W, display: 'flex', justifyContent: 'center', scale: String(u), opacity: u}}>
        <Pill T={T} solid={false} size={40} style={{background: T.panel, color: T.ink, border: `2px solid ${T.line}`}}><Ic n="link" s={44} c={T.accent} />tamatin-buku.pages.dev</Pill>
      </div>
    </>
  );
};
export const VIS_R2 = {CoverVsInside, KartuIsi, FotoVsBukti, TandaiTamat, NineThemes, BayarSekali, TaglineCTA};
