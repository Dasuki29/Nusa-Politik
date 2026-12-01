/* Nusa Politik — tools/ujian-prestasi.js (v14.56): audit prestasi.
   1. BM: kamus EN tidak dimuat; tukar ke EN memuat kamus dan menterjemah.  2. Pemain EN: kamus dimuat awal, papan pemuka
   dipapar dalam EN (tanpa kelipan BM).  3. Service worker cache dahulu: lawatan semula tidak meminta skrip dari pelayan.
   Guna: node tools/ujian-prestasi.js */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji Prestasi',umur:40});const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.myPolitik_tutorial=JSON.stringify({selesai:true,pemilik:'x',petuaMati:true});
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.csv':'text/csv','.woff':'font/woff','.webmanifest':'application/manifest+json'};
let minta=[];
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);minta.push(u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
async function buka(lang,sw){const c=await br.newContext({viewport:{width:390,height:844},serviceWorkers:sw?'allow':'block'});const pg=await c.newPage();const err=[];pg.on('pageerror',e=>err.push(e.message));
 await pg.addInitScript(([d,l])=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');sessionStorage.setItem('nusa_ingat_simpan','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));localStorage.setItem('nusaLang',l);},[BEKAL,lang]);
 await pg.route(/gc\.zgo\.at|script\.google|googleapis/,rt=>rt.abort());minta=[];
 await pg.route(/docs\.google/,rt=>rt.abort());await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');
 for(let i=0;i<6;i++){await pg.waitForTimeout(300);const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();}
 return {c,pg,err};}
const tab=async(pg)=>(await pg.$eval('#tab-tindakan',e=>e.textContent)).trim();
/* 1. BM */
let {c,pg,err}=await buka('BM');
semak(!minta.some(u=>/translations-baharu|tutorial-en/.test(u)),'BM: kamus EN tidak dimuat');semak(/Tindakan/.test(await tab(pg)),'BM: tab Tindakan');
await pg.evaluate(()=>document.querySelector('[data-lang-switch]').click());await pg.waitForFunction(()=>document.documentElement.lang==='en'&&!document.documentElement.classList.contains('i18n-memuat'),null,{timeout:15000});await pg.waitForTimeout(300);
semak(minta.some(u=>/translations-baharu/.test(u)),'tukar ke EN memuat kamus');semak(/Actions/.test(await tab(pg)),'EN selepas tukar: '+await tab(pg));
semak(!err.length,'Ralat JS (BM): '+err.join(' | '));await c.close();
/* 2. Pemain EN */
({c,pg,err}=await buka('EN'));
semak(/Actions/.test(await tab(pg)),'EN: tab sudah diterjemah sebaik dipapar: '+await tab(pg));
await pg.waitForTimeout(1000);semak(await pg.evaluate(()=>!document.documentElement.classList.contains('i18n-memuat')&&getComputedStyle(document.body).visibility==='visible'),'EN: halaman tidak lagi disembunyikan (badan kelihatan)');
semak(!err.length,'Ralat JS (EN): '+err.join(' | '));await c.close();
/* 3. Service worker: cache dahulu */
({c,pg,err}=await buka('BM',true));
await pg.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:30000}).catch(()=>{});
await pg.waitForFunction(async()=>{const k=await caches.keys();if(!k.length)return false;const cc=await caches.open(k[0]);return !!(await cc.match('js/app.js'));},null,{timeout:30000}).catch(()=>{});
minta=[];await pg.reload();await pg.waitForSelector('#kandungan:not([hidden])');await pg.waitForTimeout(500);
const skrip=minta.filter(u=>/\.js$/.test(u)&&!/sw\.js$/.test(u));semak(skrip.length===0,'lawatan semula: '+skrip.length+' skrip diminta dari pelayan '+skrip.slice(0,5).join(' '));
semak(!err.length,'Ralat JS (SW): '+err.join(' | '));await c.close();
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Prestasi lulus.');}})();
