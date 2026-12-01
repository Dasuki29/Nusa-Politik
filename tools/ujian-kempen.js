/* Nusa Politik — tools/ujian-kempen.js (v14.57): kad Kempen PRU memaparkan kekuatan kerusi (Selamat / Marginal / Sukar)
   dan amaran "Ulangan: kesan 80%" pada tindakan yang baru diulang. EN tanpa BM bocor.
   Guna: node tools/ujian-kempen.js  (SHOT=/tmp/x.png untuk tangkap skrin, BM=1 untuk Bahasa Melayu) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat(),S=g.MyPolitikSave,PR=g.MyPolitikPRU;
const KC={kod:'ketua_cawangan',jawatan:'Ketua Cawangan',peringkat:'cawangan',kumpulan:'utama',sayap:null,pangkat:3,tahun:2026};
P.daftar({nama:'Uji Kempen',umur:40});P.tetap({parti:'UMNO',kod:{parlimen:'093',dun:'1'},ip:900,reputasi:60,myr:50000,jawatan:'Ketua Cawangan',jawatanList:[KC]});
let pru=PR.getPRU(S.loadPlayer());P.tetap({tahun:pru.tahunPRU,bulan:pru.bulanPRU});PR.isytihar('tamat_penggal',{rng:()=>0.01});
if(!PR.pilihKerusi('DUN',{rng:()=>0.01}).ok){throw new Error('pilihKerusi');}let a=PR.getPRU(S.loadPlayer()).aktif;if(a.fasa==='runding'){PR.runding('abai');a=PR.getPRU(S.loadPlayer()).aktif;}
const pil=PR.peruntukanPilihan(S.loadPlayer(),a);PR.mulaKempen(PR.JANJI.map(x=>x.id).slice(0,3),pil.pilihan[pil.pilihan.length-1],{rng:()=>0.5});
pru=PR.getPRU(S.loadPlayer());pru.aktif.kejutanHari={};S.applyEffects({},{kiraTindakan:false,patch:{pru}});PR.tindakanKempen('digital',{rng:()=>0.5});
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
await pg.evaluate(()=>{const t=document.querySelector('[data-tab="pilihanraya"]');if(t)t.click();});await pg.waitForTimeout(600);
const kad=await pg.$('.pru-kempen');semak(!!kad,'kad kempen');
if(kad){const tj=await kad.$eval('.card__title',e=>e.textContent);semak(/(Kerusi Selamat|Safe seat) \(\+/.test(tj),'lencana kekuatan kerusi: '+tj);
 const dg=await pg.$eval('.pru-kempen [data-pru="tindak"][data-id="digital"]',e=>e.textContent).catch(()=>'');semak(/(Ulangan: kesan|Repeat:) ?80%|80% effect/.test(dg),'amaran ulangan pada Digital: '+dg);
 const zr=await pg.$eval('.pru-kempen [data-pru="tindak"][data-id="ziarah"]',e=>e.textContent).catch(()=>'');semak(!/Ulangan|Repeat/.test(zr),'Ziarah tiada amaran');
 if(!process.env.BM){const bm=await pg.evaluate(()=>{const re=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|Kerusi|Ulangan|kesan|Selamat|Sukar|sokongan)\b/,o=[];const w=document.createTreeWalker(document.querySelector('.pru-kempen'),4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;});semak(!bm.length,'Kad kempen bocor dalam EN: '+bm.length+' '+JSON.stringify(bm.slice(0,8)));}
 if(process.env.SHOT){await kad.screenshot({path:process.env.SHOT});}}
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Kempen lulus.');}})();
