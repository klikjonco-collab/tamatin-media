// Pemakaian: node render.js <slides.json> <folder-keluaran>
const fs=require('fs'),path=require('path');
function load(){for(const p of ['playwright','/opt/npm-tools/node_modules/playwright'])try{return require(p)}catch(e){}throw new Error('playwright tidak ditemukan: jalankan npm install di folder ini, atau npx playwright install chromium')}
const {chromium}=load();
(async()=>{
  const [inp,outDir]=process.argv.slice(2);fs.mkdirSync(outDir,{recursive:true});
  const exe=['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(p=>fs.existsSync(p));
  const b=await chromium.launch(Object.assign({args:['--no-sandbox','--allow-file-access-from-files']},exe?{executablePath:exe}:{}));
  const p=await b.newPage();
  p.on('pageerror',e=>console.log('pageerror:',e.message));
  await p.goto('file://'+path.resolve(__dirname,'page.html'));
  const cv=JSON.parse(fs.readFileSync(inp,'utf8'));
  const urls=await p.evaluate(cv=>window.renderAll(cv),cv);
  urls.forEach((u,i)=>fs.writeFileSync(path.join(outDir,String(i+1).padStart(2,'0')+'.png'),Buffer.from(u.split(',')[1],'base64')));
  console.log('slides',urls.length);await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
