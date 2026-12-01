/* Nusa Politik — tools/ujian-rekod-parti.js (v14.63): pemain UMNO -> PKR -> DAP. Rumusan Kerjaya, log aktiviti dan rekod lompat parti
   memapar parti dan istilah pada masa itu (bukan parti semasa). Guna: node tools/ujian-rekod-parti.js  (EN=1 untuk Bahasa Inggeris) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat(),S=g.MyPolitikSave,RW=g.MyPolitikRiwayat,LP=g.MyPolitikLompat,H=g.MyPolitikHayat;
const AKHIR='DAP';let gagal=0;const semak=(c,m)=>{if(!c){gagal++;console.log('GAGAL: '+m);}};
P.daftar({nama:'Uji Lompat',umur:30});P.tetap({parti:'UMNO',tahun:2030,bulan:3,ip:900,reputasi:70,myr:90000,ap:20,
 jawatanList:[{kod:'sayap_bahagian_pemuda',jawatan:'Ketua Pemuda Bahagian',peringkat:'bahagian',kumpulan:'sayap',sayap:'pemuda',pangkat:6,tahun:2029}]});
RW.kemaskini();S.applyEffects({ip:1},{kiraTindakan:false,log:{tindakan:'uji',nama:'Mesyuarat Pemuda Bahagian dihadiri'}});
let lama=S.loadPlayer();lama.lompatTertunda={ke:'PKR'};lama.tahun=2032;lama.bulan=5;let baru=JSON.parse(JSON.stringify(lama));baru.parti='PKR';baru.jawatanList=[];delete baru.riwayat;delete baru.lompat;S.savePlayer(LP.gabung(lama,baru));RW.kemaskini();
P.tetap({tahun:2034,bulan:2,jawatanList:[{kod:'sayap_bahagian_pemuda',jawatan:'Ketua Pemuda Bahagian',peringkat:'bahagian',kumpulan:'sayap',sayap:'pemuda',pangkat:6,tahun:2034}]});RW.kemaskini();S.applyEffects({ip:1},{kiraTindakan:false,log:{tindakan:'uji',nama:'Mesyuarat Pemuda Bahagian dihadiri'}});
P.tetap({tahun:2038,bulan:2});lama=S.loadPlayer();lama.lompatTertunda={ke:AKHIR};baru=JSON.parse(JSON.stringify(lama));baru.parti=AKHIR;baru.jawatanList=[];delete baru.riwayat;delete baru.lompat;S.savePlayer(LP.gabung(lama,baru));RW.kemaskini();
P.tetap({tahun:2039,bulan:3});RW.kemaskini();
{const t=H.tamatkan?H.tamatkan('bersara_sukarela'):null;if(!S.loadPlayer().tamat){const p=S.loadPlayer();p.tamat=H.binaTamat?H.binaTamat(p,'bersara_sukarela'):null;S.savePlayer(p);}}
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.EN?'EN':'BM';BEKAL.myPolitik_tutorial=JSON.stringify({selesai:true,pemilik:'x',petuaMati:true});
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900}});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');sessionStorage.setItem('nusa_ingat_simpan','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
await pg.goto(base+'/dashboard.html');await pg.waitForTimeout(2500);
for(let i=0;i<6;i++){await pg.waitForTimeout(300);const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();}
const tx=await pg.evaluate(()=>{const l=document.getElementById('legasi');return l&&!l.hidden?l.innerText:'';});
const EN=!!process.env.EN;
semak(EN?/Joined UMNO/.test(tx):/Menyertai UMNO/.test(tx),'Menyertai UMNO');semak(/UMNO → PKR/.test(tx)&&/PKR → DAP/.test(tx),'lompat UMNO → PKR → DAP');semak(!/DAP → PKR/.test(tx),'tiada "DAP → PKR"');
semak(EN?/Began as a UMNO member/.test(tx):/Bermula sebagai ahli UMNO/.test(tx),'cerita bermula UMNO');semak(EN?/UMNO → PKR → DAP/.test(tx):/UMNO → PKR → DAP/.test(tx),'cerita berpindah parti');
semak(!/DAPSY/.test(tx.split(/PARTI|PARTY/)[0].split(/GARIS MASA|TIMELINE/)[1]||''),'tiada istilah DAP pada jawatan era UMNO / PKR');
semak(EN?true:/Ketua Angkatan Muda Cabang/.test(tx),'jawatan era PKR guna istilah PKR');
if(gagal){console.log(tx.slice(0,1800));process.exitCode=1;}else{console.log('Ujian Rekod Parti lulus.');}
await br.close();srv.close();})();
