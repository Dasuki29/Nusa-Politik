/* Nusa Politik — tools/ujian-pemilihan.js (v14.60): tab Pemilihan membuka peringkat musim seterusnya, "Pertandingan Lain" tertutup,
   Anggar Peluang memapar label + julat tinjauan, tiada label "Bulan 6-6". EN tanpa BM bocor. Guna: node tools/ujian-pemilihan.js (SHOT=/tmp/x.png, BM=1) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat(),S=g.MyPolitikSave,E=g.MyPolitikElection;
P.daftar({nama:'Uji Pemilihan',umur:40});P.tetap({parti:'UMNO',tahun:2026,bulan:3,ip:300,ap:20,myr:30000,kesetiaan:{akarUmbi:60,ajk:60,ketuaCawangan:60,perwakilan:60}});
if(!E.daftarBertanding('ajk_cawangan').ok){throw new Error('daftar');}
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';BEKAL.myPolitik_tutorial=JSON.stringify({selesai:true,pemilik:'x',petuaMati:true});
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900},deviceScaleFactor:process.env.SHOT?2:1});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');sessionStorage.setItem('nusa_ingat_simpan','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');
await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
for(let i=0;i<6;i++){await pg.waitForTimeout(300);const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();}
await pg.evaluate(()=>{const t=document.querySelector('[data-tab="pemilihan"]');if(t)t.click();});await pg.waitForTimeout(700);
semak(await pg.$eval('details[data-lipat="pm-cawangan"]',d=>d.open).catch(()=>false),'Pemilihan Cawangan terbuka');
semak(!(await pg.$eval('details[data-lipat="pm-sokong"]',d=>d.open).catch(()=>false)),'Pertandingan Lain tertutup');
semak(!/(Bulan|Month) 6-6|bulan 6-6|month 6-6/i.test(await pg.evaluate(()=>document.querySelector('#panel-pemilihan').innerText)),'tiada "Bulan 6-6"');
await pg.click('[data-act="peluang"][data-kod="ajk_cawangan"]');await pg.waitForTimeout(600);
const pj=await pg.$('.pel-julat');semak(!!pj,'kad julat peluang');
if(pj){const tx=await pj.innerText();semak(/(Selesa|Seimbang|Sukar|Comfortable|Even|Hard)/.test(tx)&&/\d+-\d+%/.test(tx),'label & julat: '+tx);
 if(!process.env.BM){const bm=await pg.evaluate(()=>{const re=/\b(yang|dan|untuk|dengan|anda|calon|julat|tinjauan|kedudukan|purata|ayunan|mengundi|Peluang|menang|Kekuatan|Selesa|Seimbang|Sukar)\b/,o=[];const w=document.createTreeWalker(document.querySelector('.pel-julat'),4);let n;while((n=w.nextNode())){const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;});semak(!bm.length,'Julat bocor dalam EN: '+bm.length+' '+JSON.stringify(bm.slice(0,8)));}
 if(process.env.SHOT){await pj.screenshot({path:process.env.SHOT});}}
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Pemilihan lulus.');}})();
