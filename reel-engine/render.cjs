const path=require('path'),fs=require('fs');
const pw=require(require.resolve('playwright',{paths:[path.resolve(__dirname,'../renderer'),'/opt/npm-tools']}));
(async()=>{
 const spec=JSON.parse(fs.readFileSync(process.argv[2]));const outdir=process.argv[3];const mode=process.argv[4]||'stills';
 fs.mkdirSync(outdir,{recursive:true});
 const br=await pw.chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--force-color-profile=srgb','--font-render-hinting=none']});
 const mk=async()=>{const pg=await br.newPage({viewport:{width:1080,height:1920}});pg.on('pageerror',e=>console.log('ERR',e.message));pg.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
   await pg.goto('file://'+path.resolve(__dirname,'stage.html'));const ev=await pg.evaluate(async s=>await init(s),spec);return [pg,ev]};
 if(mode==='stills'){const [pg,ev]=await mk();fs.writeFileSync(path.join(outdir,'events.json'),JSON.stringify(ev));
   const ts=process.argv[5].split(',').map(Number);for(const t of ts){await pg.evaluate(t=>render(t),t);await pg.screenshot({path:path.join(outdir,'s_'+t.toFixed(2)+'.png')})}}
 else{const W=+process.argv[5]||2;const N=Math.round(spec.dur*spec.fps);const pgs=[];let ev;for(let i=0;i<W;i++){const [pg,e]=await mk();pgs.push(pg);ev=e}
   fs.writeFileSync(path.join(outdir,'events.json'),JSON.stringify(ev));
   let next=0;await Promise.all(pgs.map(async pg=>{while(true){const f=next++;if(f>=N)break;await pg.evaluate(t=>render(t),f/spec.fps);await pg.screenshot({path:path.join(outdir,'f_'+String(f).padStart(5,'0')+'.jpg'),type:'jpeg',quality:93});if(f%100===0)console.log('frame',f,'/',N)}}))}
 await br.close()})();
