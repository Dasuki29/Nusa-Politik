/* Nusa Politik — tools/ujian-tutorial.js (v14.53): tutorial pertama kali (14 langkah teras), petua kontekstual (kad kecil,
   sebulan sekali), Codex "Panduan Lanjutan" + topik Pencabar & Simpanan, misi bulanan laluan Utama. EN tanpa BM bocor.
   Guna: node tools/ujian-tutorial.js  (SHOT=/tmp/x.png untuk tangkap skrin, BM=1 untuk Bahasa Melayu) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji Tutorial',umur:45,tahunAhli:10,sayap:'utama',jantina:'L'});P.tetap({ap:12,myr:20000});
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900},deviceScaleFactor:process.env.SHOT?2:1});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');sessionStorage.setItem('nusa_ingat_simpan','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');
const bmRe=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|dalam|pada|atau|boleh|setiap|bulan|tahun|Petua|Faham|Matikan|Panduan|Lanjutan|Pencabar|Lawan|Simpanan|Sandaran|kekuatan|sekali|sebulan|Misi|Bulanan|Utama|Jamuan|Ceramah|Dialog|Gotong)\b/;
const bocor=async(sel,nm)=>{if(process.env.BM)return;const out=await pg.evaluate(([src,sel])=>{const re=new RegExp(src),o=[];const s=document.querySelector(sel);if(!s)return['(tiada '+sel+')'];const w=document.createTreeWalker(s,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;},[bmRe.source,sel]);semak(!out.length,nm+' bocor dalam EN: '+out.length+' '+JSON.stringify(out.slice(0,6)));};
/* 1. tutorial pertama kali: 14 langkah teras */
await pg.waitForSelector('#modal.is-open',{timeout:6000}).catch(()=>{});
for(const b of await pg.$$('#modal.is-open button')){if(/^(Terus main|Keep playing)$/i.test((await b.textContent()).trim())){await b.click();break;}}
await pg.waitForSelector('.tut-kad:not(.tut-petua-kad)',{timeout:8000}).catch(()=>{});
const titik=await pg.$$eval('.tut-kad .tut-titik i',x=>x.length).catch(()=>0);semak(titik===14,'14 langkah teras: '+titik);
await bocor('.tut-kad','Kad tutorial');
await pg.evaluate(()=>MyPolitikTutorial.skip());await pg.waitForTimeout(300);
for(let i=0;i<5;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(300);}
/* 2. petua: bulan tamat tutorial hanya merekod; bulan berikutnya satu kad kecil */
await pg.evaluate(()=>{window.__UJI_PETUA__=true;});   // v14.82: petua disekat dalam pelayar automatik kecuali diminta
semak(await pg.evaluate(()=>MyPolitikTutorial.cubaPetua()===null),'tiada petua pada bulan tutorial tamat');
await pg.evaluate(()=>{const S=MyPolitikSave,p=S.loadPlayer();p.bulan=(p.bulan%12)+1;S.savePlayer(p);});
await pg.waitForSelector('#tut-petua',{timeout:6000}).catch(()=>{});
const pt=await pg.$eval('#tut-petua h2',e=>e.textContent).catch(()=>'');semak(/Pilihan Raya|Elections?/i.test(pt),'petua pertama (Tab Pilihan Raya): '+pt);
semak(!(await pg.$('.tut-lubang')),'petua tidak menyekat skrin');
await bocor('#tut-petua','Kad petua');
if(process.env.SHOT){await (await pg.$('#tut-petua')).screenshot({path:process.env.SHOT.replace('.png','-petua.png')});}
/* 3. Panduan Lanjutan dalam Codex */
await pg.click('#tut-petua [data-petua="codex"]');await pg.waitForTimeout(400);
semak(!(await pg.$('#tut-petua')),'kad petua ditutup');
const h4=await pg.$$eval('.tut-isi h4',x=>x.length);semak(h4>=25,'Panduan Lanjutan menyenaraikan langkah lanjutan: '+h4);
await bocor('.tut-isi','Codex Panduan Lanjutan');
await pg.click('.tut-isi [data-tut-petua]');await pg.waitForTimeout(200);
semak(await pg.evaluate(()=>JSON.parse(localStorage.getItem(MyPolitikTutorial.KEY)).petuaMati===true),'suis Matikan petua');
for(const tp of ['rival','simpanan']){await pg.click('.tut-nav [data-topik="'+tp+'"]');await pg.waitForTimeout(200);semak(await pg.$$eval('.tut-isi li',x=>x.length)>=3,'topik '+tp);await bocor('.tut-isi','Codex '+tp);}
if(process.env.SHOT){await (await pg.$('.tut-panel')).screenshot({path:process.env.SHOT.replace('.png','-codex.png')});}
await pg.keyboard.press('Escape');await pg.waitForTimeout(200);
await pg.evaluate(()=>{const S=MyPolitikSave,p=S.loadPlayer();p.bulan=(p.bulan%12)+1;S.savePlayer(p);});await pg.waitForTimeout(2200);
semak(!(await pg.$('#tut-petua')),'tiada petua selepas dimatikan');
/* 4. misi bulanan laluan Utama */
await pg.evaluate(()=>{try{NusaUI.subTindakan('parti')}catch(e){}});await pg.waitForTimeout(600);
const kad=await pg.$('[data-act="misi-sayap"]');semak(!!kad,'kad misi Utama');
if(kad){const tj=await pg.evaluate(e=>e.closest('section').querySelector('h2').textContent,kad);semak(/Misi Bulanan Utama|Main-Path Monthly Mission/.test(tj),'tajuk misi Utama: '+tj);await bocor('[data-act="misi-sayap"]','Kad misi Utama');
 if(process.env.SHOT){await pg.evaluate(e=>{let d=e.closest('details');while(d){d.open=true;d=d.parentElement&&d.parentElement.closest('details');}},kad);await pg.waitForTimeout(300);await (await pg.evaluateHandle(e=>e.closest('section'),kad)).screenshot({path:process.env.SHOT.replace('.png','-misi.png')});}}
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Tutorial lulus.');}})();
