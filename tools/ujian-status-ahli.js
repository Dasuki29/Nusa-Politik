/* Nusa Politik — tools/ujian-status-ahli.js (v14.32): lencana dan banner status keahlian (dipecat / digantung), tab Profil bukan ahli,
   butang Sertai parti lain (EN dan BM). Guna: node tools/ujian-status-ahli.js */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
function bekal(st,lang){const g=P.muat();P.daftar({nama:'Uji Status',umur:40,tahunAhli:10});
  const h=st==='digantung'?{jenis:'gantung',tahun:2026,bulan:1,tamatBulan:6,tamatTahun:2028,jawatanDilucut:'Ketua Cawangan'}:{jenis:'pecat',tahun:2025,bulan:3,tamatBulan:3,tamatTahun:2028,perkara:'Sabotaj parti'};
  P.tetap({jawatan:'Ahli Biasa',jawatanList:[],etika:{modal:10,risiko:40,salah:2,amaran:1,status:st,hukuman:h,siasatan:null,rekod:[]}});
  const B={};g.localStorage._peta.forEach((v,k)=>{B[k]=v;});B.nusaLang=lang;return B;}
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
for(const lang of ['EN','BM']){for(const st of ['dipecat','digantung']){
  const pg=await br.newPage({viewport:{width:420,height:900}});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
  await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},bekal(st,lang));
  const err=[];pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');await pg.evaluate(()=>{try{MyPolitikTutorial.skip()}catch(e){}});
  await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
  for(let i=0;i<5;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(300);}
  const l=await pg.$eval('#p-jawatan',e=>({c:e.className,t:e.textContent.trim()}));const ban=await pg.$eval('#p-gantung',e=>({h:e.hidden,c:e.className,t:e.textContent}));
  const tag=lang+'/'+st+': ';
  if(st==='dipecat'){semak(/badge-office--pecat/.test(l.c),tag+'kelas lencana '+l.c);semak(!ban.h&&/banner--pecat/.test(ban.c),tag+'banner dipecat tiada');
    semak(lang==='EN'?/Expelled · Not a Member/.test(l.t)&&/expelled from/.test(ban.t)&&/Appeal opens/.test(ban.t):/Dipecat · Bukan Ahli/.test(l.t),tag+'teks: '+l.t+' | '+ban.t.slice(0,120));}
  else{semak(/badge-office--gantung/.test(l.c)&&/6\/2028/.test(l.t),tag+'lencana gantung '+l.t);semak(!ban.h&&/banner--gantung/.test(ban.c),tag+'banner gantung');
    semak(lang==='EN'?/SUSPENDED until/.test(ban.t)&&/months left/.test(ban.t):/lagi \d+ bulan/.test(ban.t),tag+'banner: '+ban.t.slice(0,120));}
  await pg.evaluate(()=>{NusaUI.gotoTab('profil');NusaUI.subProfil('ringkasan',true);});await pg.waitForTimeout(400);
  const sisi=await pg.$$eval('#s-kesetiaan .loy__row',x=>x.length);
  if(st==='dipecat'){semak(sisi===3,tag+'sokongan dalaman masih dipapar: '+sisi);
    const jb=await pg.$eval('[data-sub="ringkasan"]',e=>e.textContent);semak(lang==='EN'?/Not a Member \(Expelled\)/.test(jb)&&/Revoked/.test(jb):/Bukan Ahli \(Dipecat\)/.test(jb),tag+'jubin');
    await pg.evaluate(()=>NusaUI.subProfil('jawatan',true));await pg.waitForTimeout(300);semak(!(await pg.$('[data-sub="jawatan"] .pf-senat, [data-sub="jawatan"] [data-lipat="pf-senat"]'))&&!/Senator/.test(await pg.$eval('[data-sub="jawatan"]',e=>e.textContent)),tag+'kad Senator masih dipapar');
    await pg.evaluate(()=>NusaUI.subProfil('parti',true));await pg.waitForTimeout(300);semak(!!(await pg.$('[data-sub="parti"] .pf-bukan-ahli')),tag+'kad bukan ahli tiada');
    await pg.click('#p-gantung [data-act="ke-sub"][data-v="profil:kerjaya"]');await pg.waitForTimeout(500);semak(await pg.evaluate(()=>{const x=document.querySelector('[data-sub="kerjaya"]');return !!x&&!x.hidden;}),tag+'butang Sertai parti lain tidak membuka Kerjaya');}
  else{semak(sisi===6,tag+'sokongan ahli digantung: '+sisi);await pg.evaluate(()=>NusaUI.subProfil('parti',true));await pg.waitForTimeout(300);semak(!!(await pg.$('[data-sub="parti"] .pf-kunci[inert]')),tag+'kad parti tidak dikunci');}
  if(lang==='EN'){const t=await pg.evaluate(()=>(document.getElementById('p-gantung').textContent+' '+document.getElementById('p-jawatan').textContent));const bm=t.match(/(dipecat|digantung|Rayuan|Sertai|Bertanding|bukan ahli|hingga|bulan)/i);semak(!bm,tag+'BM bocor: '+(bm&&bm[0]));}
  semak(!err.length,tag+'Ralat JavaScript: '+err.join(' | '));await pg.close();}}
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian status ahli lulus.');}})();
