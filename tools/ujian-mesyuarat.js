/* Nusa Politik — tools/ujian-mesyuarat.js (v14.58): kad Mesyuarat memaparkan label Kesukaran usul dan ganjaran Pembawa; v14.61: lencana Penentang, Sokongan & penalti;
   EN tanpa BM bocor. Guna: node tools/ujian-mesyuarat.js  (SHOT=/tmp/x.png untuk tangkap skrin, BM=1 untuk Bahasa Melayu) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat(),S=g.MyPolitikSave,M=g.MyPolitikMeeting;
P.daftar({nama:'Uji Mesyuarat',umur:40});P.tetap({parti:'UMNO',bulan:4,ip:200,ap:20});const r0=M.mulaMesyuarat('cawangan');if(!r0.ok){throw new Error('mula: '+r0.ralat);}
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
await pg.evaluate(()=>{const t=document.querySelector('[data-tab="mesyuarat"]');if(t)t.click();});await pg.waitForTimeout(600);
const ksk=await pg.$$eval('#panel-mesyuarat .badge',b=>b.map(e=>e.textContent).filter(t=>/Kesukaran|Difficulty/.test(t)));semak(ksk.length>=2,'label kesukaran: '+JSON.stringify(ksk));
const ip=await pg.$$eval('#panel-mesyuarat .item__desc',b=>b.map(e=>e.textContent).filter(t=>/(Pembawa lulus|Mover if passed): \+\d+ IP/.test(t)).length);semak(ip>=2,'ganjaran pembawa dipapar: '+ip);
const pen=await pg.$$eval('#panel-mesyuarat .badge',b=>b.map(e=>e.textContent).filter(t=>/Penentang|Opposition/.test(t)).length);semak(pen>=2,'lencana penentang (v14.61): '+pen);
const sok=await pg.evaluate(()=>document.querySelector('#panel-mesyuarat').innerText);semak(/(Akar Umbi|Grassroots) \+2/.test(sok)&&/(ditolak|if rejected): -\d+ IP/.test(sok),'Sokongan & penalti pada label (v14.61)');
if(!process.env.BM){const bm=await pg.evaluate(()=>{const re=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|Kesukaran|Mudah|Sederhana|Sukar|Pembawa|usul|Usul|Penentang|Kuat|Lemah|ditolak|Akar|Umbi|Perwakilan)\b/,o=[];const w=document.createTreeWalker(document.querySelector('#panel-mesyuarat'),4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;});semak(!bm.length,'Mesyuarat bocor dalam EN: '+bm.length+' '+JSON.stringify(bm.slice(0,8)));}
if(process.env.SHOT){await pg.screenshot({path:process.env.SHOT,fullPage:true});}
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Mesyuarat lulus.');}})();
