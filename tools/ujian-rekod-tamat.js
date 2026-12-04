/* Nusa Politik — tools/ujian-rekod-tamat.js (v14.70): DAP 2083 -> UMNO 2096; kerjaya tamat SEMASA bermain (bukan semasa halaman dimuat).
   Garis masa Rumusan Kerjaya mesti memapar istilah parti pada masa itu (laporan pemain). Guna: node tools/ujian-rekod-tamat.js */
/* Nusa Politik — tools/ujian-rekod-parti.js (v14.63): pemain UMNO -> PKR -> DAP. Rumusan Kerjaya, log aktiviti dan rekod lompat parti
   memapar parti dan istilah pada masa itu (bukan parti semasa). Guna: node tools/ujian-rekod-parti.js  (EN=1 untuk Bahasa Inggeris) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat(),S=g.MyPolitikSave,RW=g.MyPolitikRiwayat,LP=g.MyPolitikLompat,H=g.MyPolitikHayat;
const AKHIR='DAP';let gagal=0;const semak=(c,m)=>{if(!c){gagal++;console.log('GAGAL: '+m);}};
P.daftar({nama:'Uji',umur:20});P.tetap({parti:'DAP',tahun:2083,bulan:3});RW.kemaskini();
P.tetap({tahun:2085,bulan:3,jawatanList:[{kod:'ketua_bahagian',jawatan:'Ketua Bahagian',peringkat:'bahagian',kumpulan:'utama',pangkat:7,tahun:2085},{kod:'sayap_pusat_pemuda',jawatan:'Ketua Pemuda',peringkat:'pusat',kumpulan:'sayap',sayap:'pemuda',pangkat:9,tahun:2085}]});RW.kemaskini();
P.tetap({tahun:2091,bulan:5,jawatanList:[{kod:'ahli_mkt',jawatan:'Ahli MKT',peringkat:'pusat',kumpulan:'utama',pangkat:8,tahun:2091},{kod:'presiden',jawatan:'Presiden',peringkat:'pusat',kumpulan:'utama',pangkat:12,tahun:2091}]});RW.kemaskini();
let lama=S.loadPlayer();lama.tahun=2096;lama.lompatTertunda={ke:'UMNO'};let baru=JSON.parse(JSON.stringify(lama));baru.parti='UMNO';baru.jawatanList=[];delete baru.riwayat;delete baru.lompat;S.savePlayer(LP.gabung(lama,baru));RW.kemaskini();
P.tetap({tahun:2107,bulan:2,jawatanList:[{kod:'naib_presiden',jawatan:'Naib Presiden',peringkat:'pusat',kumpulan:'utama',pangkat:10,tahun:2107}]});RW.kemaskini();
P.tetap({tahun:2114,bulan:2});
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.EN?'EN':'BM';BEKAL.myPolitik_tutorial=JSON.stringify({selesai:true,pemilik:'x',petuaMati:true});
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900}});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');sessionStorage.setItem('nusa_ingat_simpan','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
await pg.goto(base+'/dashboard.html');await pg.waitForTimeout(2500);
for(let i=0;i<6;i++){await pg.waitForTimeout(300);const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();}
const tx=await pg.evaluate(()=>{const l=document.getElementById('legasi');return l&&!l.hidden?l.innerText:'';});
await pg.evaluate(()=>{try{MyPolitikHayat.tamatkan('kesihatan_merosot');}catch(e){console.log('E',e.message)} NusaUI.render();});await pg.waitForTimeout(1500);for(let i=0;i<4;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(300);}
const li=await pg.evaluate(()=>[...document.querySelectorAll('#legasi .lg-tl li')].map(l=>l.getAttribute('data-jenama-parti')+' | '+l.innerText.replace(/\s+/g,' ')));
const tl=li.join('\n');
semak(/Ketua DAPSY DAP/.test(tl)&&/Ahli JTP DAP/.test(tl)&&/Setiausaha Agung DAP/.test(tl)&&/Setiausaha JPKP/.test(tl),'jawatan era DAP guna istilah DAP walaupun kerjaya tamat semasa bermain sebagai UMNO');
semak(!/Presiden UMNO\n?[^]*2096/.test(tl.split('2096')[0])&&!/Ahli MKT|Ketua Pemuda/.test(tl.split('2096')[0]),'tiada istilah UMNO sebelum 2096');
semak(/Naib Presiden UMNO/.test(tl),'jawatan era UMNO kekal UMNO');
semak(/Lompat parti DAP → UMNO/.test(tl),'pertukaran parti dalam garis masa');
if(gagal){console.log(tl);process.exitCode=1;}else{console.log('Ujian Rekod Tamat lulus.');}
await br.close();srv.close();})();