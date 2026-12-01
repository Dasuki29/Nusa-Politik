/* Nusa Politik — tools/ujian-kerajaan.js (v14.59): PM melihat Tekanan Kepimpinan (bukan Risiko rombakan), boleh merangkap Menteri Kewangan
   di Pejabat PM › Kuasa dan tab Pejabat MOF dibuka. EN tanpa BM bocor. Guna: node tools/ujian-kerajaan.js  (SHOT=/tmp/x.png, BM=1) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat(),S=g.MyPolitikSave,KB=g.MyPolitikKabinet,PMm=g.MyPolitikPM;
P.daftar({nama:'Uji Kerajaan',umur:50});P.tetap({parti:'UMNO',ip:900,myr:100000,ap:10,tahun:2027,bulan:4});
P.tetap({kabinet:Object.assign({},KB.getKabinet(S.loadPlayer()),{hasGovernmentRole:true,roleLevel:'PERDANA_MENTERI',portfolioName:'Perdana Menteri',risikoRombak:40,acara:null,lobi:null}),pm:PMm.getPM({}),kerusiNasional:{parti:70,rakan:52,pembangkang:95,bebas:5,kerajaan:true,tahun:2026,bulan:11}});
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
await pg.evaluate(()=>{try{NusaUI.subTindakan('kerajaan',true);}catch(e){}const t=document.querySelector('[data-tab="tindakan"]');if(t)t.click();});await pg.waitForTimeout(600);
const tx=await pg.evaluate(()=>document.body.innerText);semak(/Tekanan Kepimpinan|Leadership Pressure/.test(tx),'bar Tekanan Kepimpinan');semak(!/Risiko rombakan kabinet|Cabinet reshuffle risk/i.test(tx),'tiada Risiko rombakan untuk PM');
semak(!(await pg.$('[data-pru="exco-tab"][data-id="mof"]')),'MOF belum dibuka');
await pg.click('[data-pru="exco-tab"][data-id="pm"]');await pg.waitForTimeout(400);await pg.click('[data-ppm="tab"][data-id="kuasa"]');await pg.waitForTimeout(400);
semak(!!(await pg.$('[data-pm="rangkap"][data-id="ya"]:not([disabled])')),'butang rangkap');
if(!process.env.BM){const bm=await pg.evaluate(()=>{const re=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|Rangkap|rangkap|Kekal|sebulan|setahun|Membuka|Pejabat)\b/,o=[];const b=document.querySelector('[data-pm="rangkap"]').closest('.kdn-ag');const w=document.createTreeWalker(b,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;});semak(!bm.length,'Rangkap bocor dalam EN: '+bm.length+' '+JSON.stringify(bm.slice(0,8)));}
if(process.env.SHOT){const b=await pg.$('[data-pm="rangkap"]');if(b){await (await b.evaluateHandle(e=>e.closest('.kdn-ag'))).screenshot({path:process.env.SHOT});}}
await pg.click('[data-pm="rangkap"][data-id="ya"]');await pg.waitForTimeout(600);
semak(await pg.evaluate(()=>MyPolitikMOF.aktif(MyPolitikSave.loadPlayer())),'MOF aktif');semak(!!(await pg.$('[data-pru="exco-tab"][data-id="mof"]')),'tab Pejabat MOF dibuka');
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Kerajaan lulus.');}})();
