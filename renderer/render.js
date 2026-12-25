// Perender desain baru Tamatin (aturan dari "Kanvas Gambar konten Tamatin", 24 Des 2026).
// Pemakaian: node render.js <data.json> <folder-keluaran>
// data.json: { "kind":"carousel"|"reel", "tema":"delima", "nada":"terang"|"gelap", "slides":[...] }  (carousel)
//            { "kind":"reel", "tema":..., "nada":..., "scenes":[{"teks":"..."}] }                     (reel)
// Kompatibel dengan data lama {mulai, maskot, slides}: dianggap carousel, tema dan nada dipilih otomatis.
const fs=require('fs'),path=require('path');
function load(){for(const p of ['playwright','/opt/npm-tools/node_modules/playwright'])try{return require(p)}catch(e){}throw new Error('playwright tidak ditemukan')}
const {chromium}=load();
const TEMA=JSON.parse(fs.readFileSync(path.join(__dirname,'tema.json'),'utf8'));
const FD='node_modules/@fontsource/';
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const rich=s=>esc(s).replace(/\*([^*]+)\*/g,'<b class="k">$1</b>').replace(/\n/g,'<br>');
const ICONS=[
 '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
 '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
 '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
 '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
 '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
 '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
 '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>'];
ICONS.push(
 '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
 '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
 '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
 '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
 '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
 '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
 '<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>');
const ICON_KEYS=[[/highlight|tanda|stabilo|warna/i,15],[/tanya|pertanyaan|\?/i,10],[/target|10 halaman|sepuluh/i,12],[/cari|temu|mencari/i,5],[/catat|tulis|poin|kalimat|menulis/i,4],[/jam|menit|waktu|jadwal|kalender|tanggal|hari/i,8],[/rak|tumpuk|koleksi/i,0],[/ingat|paham|isi|melekat|nempel/i,11],[/tamat|selesai|rampung/i,9],[/bagikan|kirim|teman/i,14],[/halaman|bab/i,13],[/buku|baca|membaca/i,1]];
function pickIcon(sl,i,cfg){const t=[sl.judul,sl.sub,(sl.isi||[]).join(' '),(sl.poin||[]).join(' '),sl.tanya].join(' ');for(const [re,k] of ICON_KEYS)if(re.test(t))return k;return (cfg.ikon+i)%ICONS.length}
const COMP_KEYS=[[/tamat|pamer|bukti|kartu/i,'kartu-tamat.webp','card'],[/catat|poin|tulis|kalimat/i,'hp-catatan.webp','hp'],[/rak|tumpuk|koleksi/i,'hp-rak.webp','hp'],[/hari|target|streak|statistik|halaman/i,'hp-statistik.webp','hp']];
function pickComp(sl){const t=[sl.judul,sl.sub,(sl.isi||[]).join(' '),(sl.poin||[]).join(' '),sl.tanya,sl.aksi].join(' ');for(const [re,f,k] of COMP_KEYS)if(re.test(t))return [f,k];return ['hp-beranda.webp','hp']}
const BUKU=[['Sapiens','Yuval Noah Harari','#E3D8C0','#3A3022',690,120,94],['Bumi Manusia','Pramoedya Ananta Toer','#2C4734','#D3E0B0',800,40,108],['Filosofi Teras','Henry Manampiring','#7A2B36','#F5C396',740,104,88],['Laskar Pelangi','Andrea Hirata','#1F4E5F','#F2C14E',850,16,112],['Atomic Habits','James Clear','#1A1A1A','#F5F5F5',720,92,86],['Cantik Itu Luka','Eka Kurniawan','#3B2C63','#F2A93B',830,30,116]];
const CSS=(p,H)=>`
@font-face{font-family:Literata;font-weight:600;src:url(${FD}literata/files/literata-latin-600-normal.woff2)}
@font-face{font-family:Literata;font-weight:600;font-style:italic;src:url(${FD}literata/files/literata-latin-600-italic.woff2)}
${[400,500,600,700].map(w=>`@font-face{font-family:'Plus Jakarta Sans';font-weight:${w};src:url(${FD}plus-jakarta-sans/files/plus-jakarta-sans-latin-${w}-normal.woff2)}`).join('\n')}
*{box-sizing:border-box}body{margin:0}
.root{position:relative;width:1080px;height:${H}px;overflow:hidden;background:${p.latar};color:${p.tinta};font-family:'Plus Jakarta Sans',system-ui,sans-serif}
.orn{position:absolute;left:0;top:${H-1920}px;width:1080px;height:1920px}
.hd{position:absolute;left:84px;right:84px;top:84px;display:flex;justify-content:space-between;align-items:center}
.hd img{display:block;width:220px;height:47px}.hd span{font-weight:600;font-size:32px;line-height:1.2}
h1{margin:0;font-family:Literata,Georgia,serif;font-weight:600;letter-spacing:-.02em;line-height:1.1;text-wrap:balance}
.sub{margin:0;font-weight:500;font-size:42px;line-height:1.4;text-wrap:pretty}
.k{font-weight:inherit;color:${p.aksen}}
.ico{position:absolute;left:73px}
.card{position:absolute;left:90px;right:90px;border-radius:48px;padding:56px 60px;display:flex;flex-direction:column;gap:30px}
.card.t{background:#fff;color:#1A1A1A}.card.t .k{color:#1A1A1A;font-weight:700}
.card.g{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16)}
.card p{margin:0;font-weight:500;line-height:1.42}
.card .q{font-family:Literata,Georgia,serif;font-weight:600;line-height:1.25}
.row{display:flex;gap:36px;align-items:baseline;padding:30px 0;border-top:1px solid rgba(128,128,128,.28)}
.row:first-child{border-top:0;padding-top:0}.row:last-child{padding-bottom:0}
.row b{font-weight:700;min-width:56px;font-size:1.5em;line-height:1}
.row span{font-weight:500;line-height:1.3}
.pill .k{color:inherit;font-weight:700}
.tile{width:88px;height:88px;border-radius:26px;display:flex;align-items:center;justify-content:center;flex:none}
.row b.n{min-width:64px;width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px}
.stack{position:absolute;left:90px;width:900px;display:flex;flex-direction:column;gap:3px}
.bk{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 40px;border-radius:8px 4px 4px 8px;font-weight:700;white-space:nowrap;background-image:linear-gradient(rgba(255,255,255,.18),rgba(255,255,255,0) 30%,rgba(0,0,0,.28));box-shadow:0 2px 8px rgba(0,0,0,.22)}
.bk span+span{font-weight:500;font-size:27px}
.stamp{position:absolute;display:none;width:230px;transform:rotate(-9deg);opacity:.93}
.comp{position:absolute;display:none;width:560px;filter:drop-shadow(0 24px 40px rgba(0,0,0,.28))}
.comp .frame{padding:14px;border-radius:84px;background:#111}.comp .frame img{display:block;width:100%;height:auto;border-radius:70px}
.comp.card2 img{display:block;width:100%;height:auto;border-radius:30px}
.pill{position:absolute;left:90px;bottom:84px;max-width:900px;padding:26px 52px;border-radius:999px;background:${p.tinta};color:${p.latar};font-weight:600;font-size:40px;line-height:1.25}
`;
function head(p,i,n,nada){return `<div class="hd"><img src="aset/${nada==='gelap'?'logo-putih':'logo-gelap'}.png"><span>@tamatinbooks · ${i+1}/${n}</span></div>`}
function slideHtml(sl,i,n,cfg,p){
  const H=1350,nada=cfg.nada;let body='';
  const orn=`<img class="orn" src="aset/${cfg.tema}-${nada}.webp">`;
  const stroke=nada==='gelap'?p.latar:'#fff';
  const svg=(k,sz,c)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;
  if(i===0){
    body=`<svg class="ico" style="top:176px" width="136" height="136" viewBox="0 0 24 24" fill="none" stroke="${p.aksen}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICONS[pickIcon(sl,i,cfg)]}</svg>
    <div class="blok" data-fit="99:60" data-maxh="840" style="position:absolute;left:84px;right:84px;top:336px;display:flex;flex-direction:column;gap:28px"><h1 style="font-size:99px">${rich(sl.judul||'')}</h1>${sl.sub?`<p class="sub">${rich(sl.sub)}</p>`:''}</div>
    <div class="stack">${BUKU.map(b=>`<div class="bk" style="width:${b[4]}px;height:${b[6]}px;margin-left:${b[5]}px;background-color:${b[2]};color:${b[3]};font-size:${Math.round(b[6]*0.4)}px"><span>${b[0]}</span><span>${b[1]}</span></div>`).join('')}</div>`;
  }else{
    const tone=nada==='gelap'?'g':'t',top=206,hasA=!!sl.aksi,maxh=H-top-(hasA?250:100);
    let inner=`<div class="tile" style="background:${p.aksen}">${svg(pickIcon(sl,i,cfg),52,stroke)}</div>`;
    if(sl.judul)inner+=`<h1 style="font-size:64px">${rich(sl.judul)}</h1>`;
    (sl.isi||[]).forEach(t=>inner+=`<p>${rich(t)}</p>`);
    if(sl.poin&&sl.poin.length)inner+=`<div>${sl.poin.map((t,k)=>`<div class="row"><b class="n" style="background:${p.aksen};color:${stroke}">${k+1}</b><span>${rich(t)}</span></div>`).join('')}</div>`;
    if(sl.tanya)inner+=`<p class="q" style="font-size:1.1em">${rich(sl.tanya)}</p>`;
    body=`<div class="card ${tone}" data-fit="52:30" data-maxh="${maxh}" style="top:${top}px;font-size:52px">${inner}</div>`;
    if(hasA)body+=`<div class="pill">${rich(sl.aksi)}</div>`;
    const [cf,ck]=pickComp(sl);
    if(/tamat|selesai|rampung/i.test([sl.judul,sl.sub,(sl.isi||[]).join(' '),(sl.poin||[]).join(' '),sl.tanya].join(' ')))body+=`<img class="stamp" src="aset/stempel.png">`;
    const left=(i%2)?420:100,rot=(i%2)?4:-4;
    body+=ck==='card'?`<div class="comp card2" style="left:${left+60}px;width:480px;transform:rotate(${rot}deg)"><img src="aset/${cf}"></div>`:`<div class="comp" style="left:${left}px;transform:rotate(${rot}deg)"><div class="frame"><img src="aset/${cf}"></div></div>`;
  }
  return `<div class="root">${orn}${head(p,i,n,nada)}${body}</div>`;
}
function sceneHtml(sc,i,n,cfg,p){
  const nada=cfg.nada,H=1920;
  return `<div class="root"><img class="orn" src="aset/${cfg.tema}-${nada}.webp">${head(p,i,n,nada)}
  <svg class="ico" style="top:330px" width="150" height="150" viewBox="0 0 24 24" fill="none" stroke="${p.aksen}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICONS[(cfg.ikon+i)%ICONS.length]}</svg>
  <div class="blok" data-fit="112:60" data-maxh="900" style="position:absolute;left:84px;right:84px;top:560px"><h1 style="font-size:112px">${rich(sc.teks||'')}</h1></div></div>`;
}
(async()=>{
  const [inp,outDir]=process.argv.slice(2);fs.mkdirSync(outDir,{recursive:true});
  const cfg0=JSON.parse(fs.readFileSync(inp,'utf8'));
  const kind=cfg0.kind||'carousel';
  if(kind==='carousel'&&!cfg0.desainLama){await require('./render-kartu.js')(cfg0,inp,outDir);return}
  let seed=0;String(cfg0.id||inp).split('').forEach(c=>seed=(seed*31+c.charCodeAt(0))>>>0);
  const temas=Object.keys(TEMA);
  const cfg={kind,tema:(cfg0.tema||temas[seed%temas.length]).toLowerCase(),nada:(cfg0.nada||(seed%2?'gelap':'terang')).toLowerCase(),ikon:cfg0.ikon!=null?cfg0.ikon:seed%ICONS.length};
  if(!TEMA[cfg.tema])throw new Error('tema tidak dikenal: '+cfg.tema);
  const items=kind==='reel'?(cfg0.scenes||[]):(cfg0.slides||[]);
  const exe=['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(p=>fs.existsSync(p));
  const b=await chromium.launch(Object.assign({args:['--no-sandbox','--allow-file-access-from-files']},exe?{executablePath:exe}:{}));
  const pg=await b.newPage({viewport:{width:1080,height:kind==='reel'?1920:1350}});
  const tmp=path.join(__dirname,'_s.html');
  for(let i=0;i<items.length;i++){
    // slide terakhir carousel selalu gelap (slide ajakan), sama seperti desain di kanvas
    const nada=(kind==='carousel'&&i===items.length-1&&items.length>2)?'gelap':cfg.nada;
    const c2=Object.assign({},cfg,{nada});const p=TEMA[cfg.tema][nada];
    const H=kind==='reel'?1920:1350;
    const html=kind==='reel'?sceneHtml(items[i],i,items.length,c2,p):slideHtml(items[i],i,items.length,c2,p);
    fs.writeFileSync(tmp,`<!doctype html><meta charset=utf-8><style>${CSS(p,H)}</style>${html}`);
    await pg.goto('file://'+tmp);await pg.evaluate(()=>document.fonts.ready);
    await pg.evaluate(()=>{document.querySelectorAll('[data-fit]').forEach(el=>{const [mx,mn]=el.dataset.fit.split(':').map(Number),mh=+el.dataset.maxh;let s=mx;const h1=el.querySelector('h1');
      const apply=v=>{if(el.classList.contains('card'))el.style.fontSize=v+'px';else h1.style.fontSize=v+'px'};
      apply(s);while(s>mn&&el.scrollHeight>mh+0&&el.offsetHeight>mh){s-=2;apply(s)}})});
    await pg.evaluate(()=>{
      const stampEl=document.querySelector('.stamp'),card=document.querySelector('.card'),pill=document.querySelector('.pill'),st=document.querySelector('.stack'),comp=document.querySelector('.comp'),Hh=document.querySelector('.root').offsetHeight;
      if(stampEl&&card){const r=card.getBoundingClientRect();if(r.bottom+60<Hh){stampEl.style.display='block';stampEl.style.left=(r.right-190)+'px';stampEl.style.top=(r.bottom-130)+'px'}}
      if(st){const bl=document.querySelector('.blok').getBoundingClientRect().bottom,avail=Hh-40-(bl+24);let h=0,k=0;const bs=[...st.children];for(const b of bs){const bh=b.offsetHeight+3;if(h+bh>avail)break;h+=bh;k++}bs.forEach((b,j)=>{if(j>=k)b.style.display='none'});if(k>=2){st.style.top=(Hh-40-h)+'px'}else st.style.display='none'}
      if(card&&pill){const cb=card.getBoundingClientRect().bottom;pill.style.bottom='auto';pill.style.top=(cb+36)+'px';const pb=cb+36+pill.offsetHeight;if(comp){if(Hh-(pb+40)>=380){comp.style.display='block';comp.style.top=(pb+48)+'px'}else comp.remove()}}
      else if(card&&comp){const cb=card.getBoundingClientRect().bottom;if(Hh-(cb+30)>=430){comp.style.display='block';comp.style.top=(cb+40)+'px'}else comp.remove()}
    });
    await pg.screenshot({path:path.join(outDir,String(i+1).padStart(2,'0')+'.png'),clip:{x:0,y:0,width:1080,height:H}});
  }
  fs.unlinkSync(tmp);await b.close();console.log(kind,cfg.tema,cfg.nada,'jumlah',items.length);
})().catch(e=>{console.error(e);process.exit(1)});
