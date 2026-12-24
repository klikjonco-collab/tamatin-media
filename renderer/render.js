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
.pill{position:absolute;left:90px;bottom:84px;max-width:900px;padding:26px 52px;border-radius:999px;background:${p.tinta};color:${p.latar};font-weight:600;font-size:40px;line-height:1.25}
`;
function head(p,i,n,nada){return `<div class="hd"><img src="aset/${nada==='gelap'?'logo-putih':'logo-gelap'}.png"><span>@tamatinbooks · ${i+1}/${n}</span></div>`}
function slideHtml(sl,i,n,cfg,p){
  const H=1350,nada=cfg.nada;let body='';
  const orn=`<img class="orn" src="aset/${cfg.tema}-${nada}.webp">`;
  if(i===0){
    body=`<svg class="ico" style="top:176px" width="136" height="136" viewBox="0 0 24 24" fill="none" stroke="${p.aksen}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICONS[cfg.ikon%ICONS.length]}</svg>
    <div class="blok" data-fit="99:60" data-maxh="840" style="position:absolute;left:84px;right:84px;top:336px;display:flex;flex-direction:column;gap:28px"><h1 style="font-size:99px">${rich(sl.judul||'')}</h1>${sl.sub?`<p class="sub">${rich(sl.sub)}</p>`:''}</div>`;
  }else{
    const tone=nada==='gelap'?'g':'t',top=206,hasA=!!sl.aksi,maxh=H-top-(hasA?250:100);
    let inner='';
    if(sl.judul)inner+=`<h1 style="font-size:64px">${rich(sl.judul)}</h1>`;
    (sl.isi||[]).forEach(t=>inner+=`<p>${rich(t)}</p>`);
    if(sl.poin&&sl.poin.length)inner+=`<div>${sl.poin.map((t,k)=>`<div class="row"><b>${k+1}</b><span>${rich(t)}</span></div>`).join('')}</div>`;
    if(sl.tanya)inner+=`<p class="q" style="font-size:1.1em">${rich(sl.tanya)}</p>`;
    body=`<div class="card ${tone}" data-fit="52:30" data-maxh="${maxh}" style="top:${top}px;font-size:52px">${inner}</div>`;
    if(hasA)body+=`<div class="pill">${rich(sl.aksi)}</div>`;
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
    await pg.screenshot({path:path.join(outDir,String(i+1).padStart(2,'0')+'.png'),clip:{x:0,y:0,width:1080,height:H}});
  }
  fs.unlinkSync(tmp);await b.close();console.log(kind,cfg.tema,cfg.nada,'jumlah',items.length);
})().catch(e=>{console.error(e);process.exit(1)});
