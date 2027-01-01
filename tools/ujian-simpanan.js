/* Nusa Politik — tools/ujian-simpanan.js (v14.52): Kesihatan Simpanan di Menu › Pindah Career, titik pada butang Menu,
   modal selepas PRU (Salin kod / Muat turun / Nanti), jalur amaran apabila simpanan gagal. EN tanpa BM bocor.
   Guna: node tools/ujian-simpanan.js  (SHOT=/tmp/x.png untuk tangkap skrin, BM=1 untuk Bahasa Melayu) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji Simpanan',umur:40,tahunAhli:10});
{const S=g.MyPolitikSave,PRU=g.MyPolitikPRU,SL=g.MyPolitikSlot,PC=g.MyPolitikPencapaian;
 P.tetap({tahun:2030,bulan:4});const st=PC.muat(S.loadPlayer());st.dibuka={pertama:1,akar_umbi_teguh:1,suara_rakyat:1};st.dilihat={pertama:1,akar_umbi_teguh:1,suara_rakyat:1};PC.simpan(st);
 SL.tandaSandaran(S.loadPlayer(),Date.now()-20*86400000);   // sandaran 20 hari lalu, sebelum PRU 2031
 const pr=PRU.getPRU(S.loadPlayer());pr.sejarah=[{tahun:2031,bulan:3,menang:true}];P.tetap({tahun:2031,bulan:5,pru:pr});}
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const ctx=await br.newContext({viewport:{width:420,height:900},deviceScaleFactor:process.env.SHOT?2:1,acceptDownloads:true});const pg=await ctx.newPage();await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');sessionStorage.setItem('nusa_ingat_simpan','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');await pg.evaluate(()=>{try{MyPolitikTutorial.skip()}catch(e){}});
await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
const bmRe=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|dalam|pada|atau|boleh|setiap|Sandaran|sandaran|Simpanan|Kesihatan|Selamat|Perlu|Berisiko|Belum|pernah|hari|lalu|Storan|kekal|Diberi|Ada|Tiada|Pelayar|Biasa|Pingat|Penggal|baharu|bermula|Nanti|Salin|kod|Muat|turun|Kemajuan|disimpan|penuh|disekat|Eksport|sekarang)\b/;
const bocor=async(sel,nm)=>{if(process.env.BM)return;const out=await pg.evaluate(([src,sel])=>{const re=new RegExp(src),o=[];const s=document.querySelector(sel);if(!s)return['(tiada '+sel+')'];const w=document.createTreeWalker(s,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;},[bmRe.source,sel]);semak(!out.length,nm+' bocor dalam EN: '+out.length+' '+JSON.stringify(out.slice(0,6)));};
/* 1. modal selepas PRU (sandaran sebelum PRU 2031) */
await pg.waitForSelector('#modal.is-open',{timeout:15000}).catch(()=>{});
let tajuk='';for(let i=0;i<15;i++){tajuk=await pg.$eval('#modal.is-open',e=>e.textContent).catch(()=>'');if(/Penggal baharu|new term/.test(tajuk))break;const b=await pg.$('#modal.is-open button');if(!b){await pg.waitForTimeout(700);continue;}await b.click();await pg.waitForTimeout(500);}
semak(/Penggal baharu|new term/.test(tajuk),'modal peringatan selepas PRU: '+tajuk.slice(0,80));
await bocor('#modal.is-open','Modal peringatan');
if(process.env.SHOT){await (await pg.$('#modal.is-open .modal__box, #modal.is-open')).screenshot({path:process.env.SHOT.replace('.png','-modal.png')});}
semak(await pg.$eval('#titik-simpan',e=>!e.hidden&&/oren/.test(e.className)),'titik oren pada butang Menu');
const btn=await pg.$$('#modal.is-open .modal__actions button, #modal.is-open button');let nanti=null;for(const b of btn){const t=(await b.textContent()).trim();if(/^(Nanti|Later)$/.test(t)){nanti=b;}}
semak(!!nanti,'butang Nanti');if(nanti){await nanti.click();await pg.waitForTimeout(400);}
semak(await pg.evaluate(()=>!MyPolitikSlot.kesihatan(MyPolitikSave.loadPlayer(),{ringan:true}).perluPeringatan),'Nanti menyenyapkan peringatan');
/* 2. kad Kesihatan Simpanan di Menu */
await pg.click('#btn-menu');await pg.waitForTimeout(400);await pg.evaluate(()=>{document.getElementById('menu-lain').open=true;});
const kad=await pg.$eval('#pindah-kesihatan',e=>e.textContent).catch(()=>'');
semak(/20 (hari lalu|days ago)/.test(kad),'sandaran 20 hari lalu: '+kad);semak(/2030 B4/.test(kad),'masa permainan sandaran 2030 B4');const pgt=await pg.$$eval('#pindah-kesihatan .ks__baris',x=>x.map(e=>e.textContent));semak(pgt.some(t=>/^(Pingat dalam sandaran|Medals in backup)3$/.test(t)),'3 pingat: '+pgt.join(' | '));
semak(/Perlu sandaran|Backup needed/.test(kad),'status oren');
await bocor('#pindah-kesihatan','Kad Kesihatan Simpanan');
if(process.env.SHOT){await (await pg.$('#pindah-kesihatan')).screenshot({path:process.env.SHOT.replace('.png','-kad.png')});}
/* 3. Muat turun -> status hijau, titik hilang, fail mengandungi pingat */
const [dl]=await Promise.all([pg.waitForEvent('download',{timeout:5000}).catch(()=>null),pg.click('[data-pindah="fail"]')]);
semak(!!dl,'fail dimuat turun');if(dl){const t=fs.readFileSync(await dl.path(),'utf8');const o=g.MyPolitikSlot.urai(t).data;semak(o.pencapaian&&Object.keys(o.pencapaian.dibuka).length===3,'fail sandaran mengandungi 3 pingat');}
await pg.waitForTimeout(300);
semak(/Selamat|Safe/.test(await pg.$eval('#pindah-kesihatan',e=>e.textContent)),'status hijau selepas sandaran');semak(await pg.$eval('#titik-simpan',e=>e.hidden),'titik hilang');
await pg.evaluate(()=>{const b=document.getElementById('menu-tutup');if(b)b.click();});await pg.waitForTimeout(300);
/* 4. jalur amaran apabila simpanan gagal, hilang apabila pulih */
await pg.evaluate(()=>{window.__asal=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='myPolitik_player')throw new Error('QuotaExceededError');return window.__asal.call(this,k,v);};MyPolitikSave.savePlayer(MyPolitikSave.loadPlayer());});
await pg.waitForTimeout(300);semak(!!(await pg.$('#jalur-gagal')),'jalur amaran gagal simpan');
await bocor('#jalur-gagal','Jalur gagal simpan');
if(process.env.SHOT){await (await pg.$('#jalur-gagal')).screenshot({path:process.env.SHOT.replace('.png','-jalur.png')});}
await pg.evaluate(()=>{Storage.prototype.setItem=window.__asal;MyPolitikSave.savePlayer(MyPolitikSave.loadPlayer());});await pg.waitForTimeout(300);
semak(!(await pg.$('#jalur-gagal')),'jalur hilang selepas simpanan berjaya');
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Simpanan lulus.');}})();
