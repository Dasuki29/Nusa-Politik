/* Nusa Politik — tools/ujian-acara.js (v14.43): acara rawak berskala (chip pengganda, bayaran = paparan) untuk Menteri; EN tanpa BM bocor.
   Guna: node tools/ujian-acara.js  (SHOT=/tmp/x.png untuk tangkap skrin) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji Acara',umur:45,tahunAhli:20});
{const S=g.MyPolitikSave,PRU=g.MyPolitikPRU,KB=g.MyPolitikKabinet;
 P.tetap({tahun:2027,bulan:2,ap:20,myr:50000,ip:800,pru:Object.assign({},PRU.getPRU(S.loadPlayer()),{status:{jenis:'MP',kerusi:'Y',sejakTahun:2026,sejakBulan:1,kerajaan:true}})});
 P.tetap({kabinet:Object.assign({},KB.getKabinet(S.loadPlayer()),{hasGovernmentRole:true,roleLevel:'MENTERI_PENUH',portfolioName:'Menteri Kerja Raya',portfolioId:'x'})});
 g.MyPolitikEvents.janaAcara({paksa:'dana_program_kering',abaikanPeluang:true});}
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900},deviceScaleFactor:process.env.SHOT?2:1});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));try{localStorage.setItem('nusaTutorialSelesai','1');}catch(e){}},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');await pg.evaluate(()=>{try{MyPolitikTutorial.skip()}catch(e){}});
await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
let ada=false;for(let i=0;i<8;i++){if(await pg.$('#modal.is-open .acara__pil')){ada=true;break;}const b=await pg.$('#modal.is-open button');if(b){await b.click();}else{await pg.evaluate(()=>{const b=document.getElementById('acara-tunggu');if(b&&!b.hidden)b.click();});}await pg.waitForTimeout(400);}
semak(ada,'tetingkap acara tidak muncul');
const isi=await pg.$eval('#modal.is-open',e=>e.innerText).catch(()=>'');
semak(/×6/.test(isi),'chip ×6 tiada: '+isi.slice(0,300));semak(/2,400/.test(isi),'kos RM 2,400 tiada');
if(!process.env.BM){semak(/Fund costs and rewards scale/.test(isi),'nota skala EN');const re=/\b(Kos dan ganjaran|ikut peringkat|jawatan anda|Tampung|Dana sendiri)\b/;semak(!re.test(isi),'BM bocor: '+isi.match(re));}
if(process.env.SHOT){await (await pg.$('#modal.is-open')).screenshot({path:process.env.SHOT});}
const m0=await pg.evaluate(()=>MyPolitikSave.loadPlayer().myr);await pg.click('#modal.is-open [data-pilih="a"]');await pg.waitForTimeout(500);
const m1=await pg.evaluate(()=>MyPolitikSave.loadPlayer().myr);semak(m0-m1===2400,'bayaran '+(m0-m1)+' (jangka 2400)');
/* v14.43 Fasa 2: acara ikut peranan (Menteri / MP) dipapar penuh dalam EN */
const bmRe2=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|dalam|pada|atau|boleh|bulan|rakyat|Pusat|khidmat|Banjir|kawasan|Pegawai|Projek|Lawatan|Dewan|Usul|Ucapan|sendiri|Bayar|Tolak|Terima|Abaikan|Hadir|Tiada|Kos|Dana|Sidang|Risiko|Tadbir|Urus|kerajaan|Pengundi|pengundi)\b/;
for(const id of ['wakil_aduan_pengundi','wakil_banjir_kawasan','kerajaan_projek_lewat','kerajaan_dokumen_bocor','dewan_usul_tergempar','dewan_pindaan_ruu']){
  await pg.evaluate((id)=>{MyPolitikEvents.buangTertunggak();MyPolitikEvents.janaAcara({paksa:id,abaikanPeluang:true});},id);
  await pg.evaluate(()=>{sessionStorage.setItem('__b','1');});await pg.reload();await pg.waitForSelector('#kandungan:not([hidden])');
  await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
  let ok=false;for(let i=0;i<6;i++){if(await pg.$('#modal.is-open .acara__pil')){ok=true;break;}const b=await pg.$('#modal.is-open button');if(b){await b.click();}await pg.waitForTimeout(400);}
  semak(ok,id+': tetingkap tidak muncul');if(!ok)continue;
  if(!process.env.BM){const t=await pg.$eval('#modal.is-open',e=>e.innerText);const bocor=t.split('\n').filter(x=>bmRe2.test(x));semak(!bocor.length,id+' BM bocor:\n    '+bocor.join('\n    '));}
  if(process.env.SHOT&&id==='kerajaan_projek_lewat'){await (await pg.$('#modal.is-open')).screenshot({path:process.env.SHOT.replace('.png','-peranan.png')});}
  await pg.click('#modal.is-open [data-pilih="c"]');await pg.waitForTimeout(400);for(let i=0;i<3;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(250);}
}
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Acara lulus.');}})();
