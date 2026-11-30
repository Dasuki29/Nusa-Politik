/* Nusa Politik — tools/ujian-legasi.js (v14.41): Rumusan Kerjaya baharu (cerita, kad puncak, garis masa, jalur parti, statistik) untuk watak
   dengan kerjaya panjang (Menteri, PM, Presiden, kes SPRM dibebaskan). EN tanpa BM bocor. Guna: node tools/ujian-legasi.js */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();const S0=g.MyPolitikSave,RW=g.MyPolitikRiwayat,K0=g.MyPolitikKabinet,PR0=g.MyPolitikPRU;
P.daftar({nama:'Ahmad Faris',umur:18,tahunAhli:0});P.tetap({tahun:2026,bulan:1});RW.kemaskini();
P.tetap({tahun:2031,bulan:2,jawatanList:[{kod:'ketua_bahagian',jawatan:'Ketua Bahagian',peringkat:'bahagian',kumpulan:'utama',sayap:null,pangkat:7,tahun:2031}]});RW.kemaskini();
{const pr=PR0.getPRU(S0.loadPlayer());pr.sejarah=[{jenis:'PARLIMEN',kerusi:'Kangar',hasil:'menang',tahun:2031,bulan:3},{jenis:'PARLIMEN',kerusi:'Kangar',hasil:'menang',tahun:2036,bulan:3},{jenis:'DUN',kerusi:'Kuala Perlis',hasil:'kalah',tahun:2041,bulan:3},{jenis:'PARLIMEN',kerusi:'Kangar',hasil:'menang',tahun:2041,bulan:3}];pr.status={jenis:'MP',kerusi:'Kangar',sejakTahun:2031,sejakBulan:3};P.tetap({tahun:2036,pru:pr});RW.kemaskini();}
P.tetap({tahun:2038,kabinet:Object.assign({},K0.getKabinet(S0.loadPlayer()),{hasGovernmentRole:true,roleLevel:'MENTERI_PENUH',portfolioName:'Menteri Kerja Raya'})});RW.kemaskini();
P.tetap({tahun:2044,kabinet:Object.assign({},K0.getKabinet(S0.loadPlayer()),{roleLevel:'PERDANA_MENTERI',portfolioName:'Perdana Menteri'}),jawatanList:[{kod:'presiden',jawatan:'Presiden',peringkat:'pusat',kumpulan:'utama',sayap:null,pangkat:12,tahun:2044}]});RW.kemaskini();
P.tetap({tahun:2051,kabinet:Object.assign({},K0.getKabinet(S0.loadPlayer()),{hasGovernmentRole:false,roleLevel:'NONE',portfolioName:''})});RW.kemaskini();
P.tetap({tahun:2053,sprm:{risiko:0,bukti:[],kes:{tahap:'dakwa'},penjara:null,hilangLayak:null,sejarah:[]}});RW.kemaskini();P.tetap({tahun:2054,sprm:{risiko:0,bukti:[],kes:null,penjara:null,hilangLayak:null,sejarah:[]}});RW.kemaskini();
P.tetap({tahun:2060,bulan:5});g.MyPolitikHayat.tamatkan('bersara_sukarela');
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900}});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#legasi:not([hidden])');await pg.evaluate(()=>{try{MyPolitikTutorial.skip()}catch(e){}});
await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
for(let i=0;i<5;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(300);}
await pg.waitForTimeout(500);semak(await pg.evaluate(()=>{const l=document.getElementById('legasi');return !!l&&!l.hidden;}),'legasi dipapar');
semak(!!(await pg.$('.lg-cerita'))&&!!(await pg.$('.lg-puncak'))&&(await pg.$$eval('#legasi .lg-tl li',x=>x.length))>=8,'cerita / puncak / garis masa');
const txt=await pg.$eval('#legasi',e=>e.textContent);
if(process.env.BM){semak(/Perdana Menteri selama 7 tahun/.test(txt)&&/Presiden/.test(txt),'cerita BM: '+txt.slice(0,400));}
const bmRe=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|dalam|pada|atau|tahun|Bermula|sebagai|ahli|Jawatan|tertinggi|Memenangi|pilihan raya|kerusi|mewakili|penggal|Puncak|kerajaan|selama|Pernah|didakwa|dibebaskan|mahkamah|Bersara|Menyertai|Menang|Kalah|Garis masa|Tempoh|aktif|Kerusi dimenangi|Kekayaan|Integriti|kes|hukuman|disiplin|Tidak pernah|menang)\b/;
if(!process.env.BM){const out=await pg.evaluate((src)=>{const re=new RegExp(src),o=[];const s=document.getElementById('legasi');const w=document.createTreeWalker(s,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;},bmRe.source);semak(!out.length,'BM bocor:\n    '+out.slice(0,25).join('\n    '));
if(process.env.DUMP){console.log(await pg.$eval('#legasi',e=>e.innerText));}}
if(process.env.SHOT){await pg.setViewportSize({width:420,height:900});await pg.waitForTimeout(300);await pg.screenshot({path:process.env.SHOT,fullPage:true});}
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Rumusan Kerjaya lulus.');}})();
