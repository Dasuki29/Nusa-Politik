/* Nusa Politik — tools/ujian-exco.js (v14.34): Menteri Besar membentuk Barisan EXCO dalam satu senarai (tab Tindakan), meter dikemas kini,
   lantik sekali, kemudian kad Barisan EXCO (EN). Guna: node tools/ujian-exco.js */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji MB',umur:50,tahunAhli:20});P.tetap({negeri:'Selangor',kabinet:{hasGovernmentRole:true,roleLevel:'MENTERI_BESAR',portfolioName:'Menteri Besar Selangor',portfolioId:'exco_tanah',sejarah:[{tahun:2026,bulan:1,nama:'Menteri Besar',hasil:'dilantik'}]}});
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900}});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');await pg.evaluate(()=>{try{MyPolitikTutorial.skip()}catch(e){}});
await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
for(let i=0;i<5;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(300);}
await pg.evaluate(()=>{NusaUI.gotoTab('tindakan');NusaUI.subTindakan('utama',true);});await pg.waitForTimeout(600);
const kad=await pg.$('[data-ex-kad]');semak(!!kad,'kad Bentuk Barisan EXCO tiada');
const nSel=await pg.$$eval('[data-ex-kad] select[data-exs]',x=>x.length);semak(nSel>=8,'portfolio: '+nSel);
if(process.env.SHOT&&kad){await kad.screenshot({path:process.env.SHOT});}
const m0=await pg.$eval('[data-ex-meter]',e=>e.textContent);
await pg.evaluate(()=>{document.querySelectorAll('[data-ex-kad] select[data-exs]').forEach(s=>{s.value=s.options[s.options.length-1].value;s.dispatchEvent(new Event('change',{bubbles:true}));});});await pg.waitForTimeout(300);
const m1=await pg.$eval('[data-ex-meter]',e=>e.textContent);semak(m0!==m1,'meter tidak dikemas kini');
if(!process.env.BM){const t=await pg.$eval('[data-ex-kad]',e=>e.textContent);const bm=t.match(/(Bentuk Barisan|Setiap EXCO mesti|Calon terbaik|Kecekapan purata|Kesetiaan purata|Rakan gabungan|wanita|Hantar senarai|perkenan|automatik|Petunjuk)/);semak(!bm,'BM bocor: '+(bm&&bm[0]));}
await pg.click('[data-ex="umum"]');await pg.waitForTimeout(600);
const st=await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer();return {umum:p.exco&&p.exco.umum,n:p.exco&&p.exco.senarai.length};});semak(st.umum&&st.n>=8,'tidak dilantik: '+JSON.stringify(st));
await pg.evaluate(()=>NusaUI.subTindakan('kerajaan',true));await pg.waitForTimeout(400);semak(!!(await pg.$('[data-ex="rombak"]')),'kad Barisan EXCO (rombak) tiada');
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian EXCO lulus.');}})();
