/* Nusa Politik — tools/ujian-tpm.js (v14.37): TPM di Pejabat TPM (portfolio rangkap membuka Pejabat KKDW, Jawatankuasa Kabinet, tugas, Pemangku PM),
   dan modal Lobi Portfolio memaparkan semua portfolio dengan cip tapis. EN tanpa BM bocor. Guna: node tools/ujian-tpm.js */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji TPM',umur:55,tahunAhli:30});P.tetap({parti:'UMNO',tahun:2027,bulan:3,ap:20,myr:90000,ip:520,kerusiNasional:{parti:70,rakan:52,pembangkang:95,bebas:5,kerajaan:true,tahun:2026,bulan:11}});g.MyPolitikKabinet.lantikKanan('TIMBALAN_PM');{const x=g.MyPolitikTPM.getTPM(g.MyPolitikSave.loadPlayer());x.pemangku={id:'banjir',bulan:2027*12+3};P.tetap({tpm:x});}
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
await pg.evaluate(()=>{NusaUI.gotoTab('tindakan');NusaUI.subTindakan('kerajaan',true);});await pg.waitForTimeout(500);
semak(!!(await pg.$('[data-pru="exco-tab"][data-id="tpm"]')),'tab Pejabat TPM');await pg.click('[data-pru="exco-tab"][data-id="tpm"]');await pg.waitForTimeout(400);
const bmRe=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|dalam|pada|atau|boleh|setiap|bulan|tahun|sebulan|setahun|Kepercayaan|Pengaruh|Populariti|Tadbir Urus|Hubungan|Tugas|Pilih|Sahkan|Laksana|Jawatankuasa|Pemangku|Banjir|Isytihar|Tunggu|rangkap|Tanpa|Selaras|Wakil|Jelajah|Pengerusikan|gabungan|Rombakan|digugurkan|elaun|tambahan|Kini)\b/;
const bocor=async(nm)=>{if(process.env.BM)return;const out=await pg.evaluate((src)=>{const re=new RegExp(src),o=[];const s=document.querySelector('.tpm-isi');const w=document.createTreeWalker(s,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]')||n.parentElement.closest('option'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;},bmRe.source);if(process.env.DUMP)console.log('=== '+nm+'\n'+(await pg.$eval('.tpm-isi',e=>e.innerText)));semak(!out.length,nm+' BM bocor:\n    '+out.slice(0,process.env.DUMP?99:10).join('\n    '));};
const shot=async(n)=>{if(process.env.SHOT){await (await pg.$('.tpm-isi')).evaluate(e=>{e.closest('section').id='skr-tpm';});await (await pg.$('#skr-tpm')).screenshot({path:process.env.SHOT.replace('.png','-'+n+'.png')});}};
const klik=async(s)=>{await pg.click(s);await pg.waitForTimeout(350);};
await bocor('Ringkasan');await shot('ringkasan');
await klik('[data-tpm="pemangku"][data-id="isytihar"]');
const id=await pg.evaluate(()=>MyPolitikTPM.senaraiRangkap(MyPolitikSave.loadPlayer()).filter(d=>d.nama==='Menteri Kemajuan Desa dan Wilayah')[0].id);
await pg.selectOption('[data-tpm-sel]',id);await klik('[data-tpm="rangkap"]');
let st=await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer();return {r:p.kabinet.rangkap,pm:p.tpm.pemangku,kkdw:MyPolitikKKDW.aktif(p)};});semak(st.r&&st.r.id===id&&!st.pm&&st.kkdw,'rangkap: '+JSON.stringify(st));
semak(!!(await pg.$('[data-pru="exco-tab"][data-id="kkdw"]')),'tab Pejabat KKDW dibuka');await bocor('Ringkasan rangkap');
await klik('[data-tpm="tab"][data-id="tugas"]');await bocor('Tugas');await klik('[data-tpm="jk"][data-id="bencana"]');await klik('[data-tpm="tugas"][data-id="jk"]');await shot('tugas');await bocor('Tugas JK');
st=await pg.evaluate(()=>MyPolitikSave.loadPlayer().tpm);semak(st.jk&&st.jk.id==='bencana'&&st.bilTugas.n===1,'tugas: '+JSON.stringify(st.bilTugas));
/* Lobi semua portfolio */
await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer();p.kabinet={};MyPolitikSave.applyEffects({},{kiraTindakan:false,patch:{kabinet:{}}});MyPolitikKabinet.bukaLobi('PARLIMEN');NusaPRU_UI.lobi();});await pg.waitForTimeout(800);
const n0=await pg.$$eval('#modal-isi [data-lt-t]:not([hidden])',x=>x.length),nA=await pg.$$eval('#modal-isi [data-lt-t]',x=>x.length);semak(nA===60,'semua portfolio: '+nA);semak(n0>0&&n0<nA,'lalai: boleh dilobi '+n0);
await klik('#modal-isi [data-lt="MENTERI_PENUH"]');const nM=await pg.$$eval('#modal-isi [data-lt-t]:not([hidden])',x=>x.length);semak(nM===30,'Menteri: '+nM);
if(process.env.SHOT){await (await pg.$('#modal-isi')).screenshot({path:process.env.SHOT.replace('.png','-lobi.png')});}
if(!process.env.BM){const t=await pg.$eval('#modal-isi .lb-tapis',e=>e.innerText);semak(!/Boleh dilobi|Timbalan|Semua/.test(t),'cip BM bocor: '+t);}
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian TPM lulus.');}})();
