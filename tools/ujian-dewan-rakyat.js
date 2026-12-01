/* Nusa Politik — tools/ujian-dewan-rakyat.js (v14.35): Ahli Parlimen di tab Dewan: sub-tab Sidang (perbahasan), Jawatankuasa (sertai PAC, tugas),
   Speaker (lobi, tugas, badge). EN tanpa BM bocor. Guna: node tools/ujian-dewan-rakyat.js */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji MP',umur:50,tahunAhli:20});P.tetap({tahun:2027,bulan:3,ap:20,myr:50000,ip:3000,kerusiNasional:{parti:80,rakan:40,pembangkang:90,bebas:12,kerajaan:true,tahun:2027,bulan:2}});{const p0=g.MyPolitikSave.loadPlayer();P.tetap({pru:Object.assign({},p0.pru,{status:{jenis:'MP',kerusi:'Kangar',sejakTahun:2027,sejakBulan:2,kerajaan:true},mulaIdx:2027*12+2})});}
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
await pg.evaluate(()=>NusaUI.gotoTab('dewan'));await pg.waitForTimeout(600);
const tabs=await pg.$$eval('[data-dr^="tab:"]',x=>x.length);semak(tabs===3,'sub-tab: '+tabs);
semak(!!(await pg.$('[data-dr-bahas]')),'kad Perbahasan tiada');
if(process.env.SHOT){await (await pg.$('[data-dr-bahas]')).screenshot({path:process.env.SHOT.replace('.png','-sidang.png')});}
const bmRe=/(Soalan Lisan|Isu kawasan|Isu nasional|Soalan pedas|Imej Awam|jalan, banjir|Pematuhan|Sokongan|Kewibawaan|Perbahasan|Sokong dengan fakta|Cadang pindaan|Bangkang keras|Berucap|Jawatankuasa Pilihan Khas|Pengerusi:|Sertai|Lobi |peluang|Kewibawaan|Bukan menteri|Parti dalam kerajaan|Sidang pertama|sekali sebulan|Siasat laporan|Satu tugas)/;
const bocor=async(sel,nm)=>{if(process.env.BM)return;const t=await pg.$eval(sel,e=>e.innerText);if(process.env.DUMP)console.log('=== '+nm+'\n'+t);const m=t.match(bmRe);semak(!m,nm+' BM bocor: '+(m&&m[0])+' :: '+(m?t.slice(Math.max(0,t.indexOf(m[0])-60),t.indexOf(m[0])+60):''));};
await bocor('#panel-dewan','Sidang');
await pg.click('[data-dr^="bahas:titah"]');await pg.waitForTimeout(400);
let st=await pg.evaluate(()=>MyPolitikSave.loadPlayer().dr);semak(st&&st.titah===2027,'titah tidak direkod');
await pg.click('[data-dr$=":sokong"]');await pg.waitForTimeout(400);st=await pg.evaluate(()=>MyPolitikSave.loadPlayer().dr);semak(Object.keys(st.bahas).length===1,'bahas tidak direkod');
semak(!!(await pg.$('[data-dr^="soal:"]')),'Soalan Lisan MP (v14.62)');await pg.click('[data-dr$=":kawasan"]');await pg.waitForTimeout(400);st=await pg.evaluate(()=>MyPolitikSave.loadPlayer().dr);semak(Object.values(st.bahas).indexOf('kawasan')>=0,'soalan lisan tidak direkod');
await pg.click('[data-dr="tab:jpk"]');await pg.waitForTimeout(400);await bocor('#panel-dewan','JPK');
if(process.env.SHOT){await (await pg.$('.dr-kad')).screenshot({path:process.env.SHOT.replace('.png','-jpk.png')});}
await pg.click('[data-dr="jpk:pac"]');await pg.waitForTimeout(400);await pg.click('[data-dr="jpk-tugas"]');await pg.waitForTimeout(400);
st=await pg.evaluate(()=>MyPolitikSave.loadPlayer().dr.jpk);semak(st&&st.id==='pac'&&st.tugasBulan>0,'JPK: '+JSON.stringify(st));await bocor('#panel-dewan','JPK ahli');
await pg.click('[data-dr="tab:speaker"]');await pg.waitForTimeout(400);await bocor('#panel-dewan','Speaker');
if(process.env.SHOT){await (await pg.$('.dr-kad')).screenshot({path:process.env.SHOT.replace('.png','-speaker.png')});}
await pg.evaluate(()=>MyPolitikDewanRakyat.setRng(()=>0.01));await pg.click('[data-dr="sp-lobi:speaker"]');await pg.waitForTimeout(500);
semak(await pg.evaluate(()=>!!MyPolitikDewanRakyat.speaker(MyPolitikSave.loadPlayer())),'lobi Speaker gagal');
semak(!!(await pg.$('[data-dr="sp-tugas:pengerusi"]')),'tugas Speaker tiada');await bocor('#panel-dewan','Speaker aktif');
const bd=await pg.evaluate(()=>document.body.textContent);semak(/Speaker of the Dewan Rakyat|Speaker Dewan Rakyat/.test(bd),'badge Speaker');
if(process.env.SHOT){await (await pg.$('.dr-kad')).screenshot({path:process.env.SHOT.replace('.png','-speaker2.png')});}
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Dewan Rakyat lulus.');}})();
