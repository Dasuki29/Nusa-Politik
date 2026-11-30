/* Nusa Politik — tools/ujian-ph-sarawak.js (v14.38): PH di Sarawak. Pendaftaran: AMANAH ada negeri Sarawak; petunjuk kuota PKR/DAP ikut pembahagian
   kerusi PH Sarawak; pemain PKR Sarawak melihat PRN Sarawak di tab Pilihan Raya. Guna: node tools/ujian-ph-sarawak.js */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900}});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/index.html');await pg.waitForTimeout(1200);await pg.click('text=Permainan baharu');await pg.waitForTimeout(1000);
await pg.selectOption('#s-parti','AMANAH');await pg.waitForTimeout(2500);
semak((await pg.$$eval('#s-negeri option',x=>x.map(y=>y.textContent))).includes('Sarawak'),'AMANAH: tiada Sarawak');
await pg.selectOption('#s-negeri','Sarawak');await pg.waitForTimeout(500);const amB=await pg.$$eval('#s-bahagian option',x=>x.map(y=>y.textContent).slice(1));semak(amB.length===4&&amB.some(t=>t.startsWith('Santubong')),'AMANAH Sarawak: '+amB.join(','));
await pg.selectOption('#s-parti','PKR');await pg.waitForTimeout(2500);await pg.selectOption('#s-negeri','Sarawak');await pg.waitForTimeout(500);
const pilihB=async(nama)=>{const v=await pg.$$eval('#s-bahagian option',(x,n)=>{const o=x.find(y=>y.textContent.trim().split(' (')[0]===n);return o?o.value:null;},nama);if(v){await pg.selectOption('#s-bahagian',v);}await pg.waitForTimeout(400);return v;};
semak(await pilihB('Puncak Borneo'),'PKR: tiada Puncak Borneo');const h1=await pg.evaluate(()=>document.body.innerText);semak(/✅ Cabang ini dalam kuota kerusi Parlimen PKR/.test(h1),'Puncak Borneo dalam kuota PKR');
await pilihB('Bandar Kuching');const h2=await pg.evaluate(()=>document.body.innerText);semak(/⛔ Cabang ini di luar kuota kerusi Parlimen PKR/.test(h2),'Bandar Kuching di luar kuota PKR (DAP)');
await pilihB('Puncak Borneo');await pg.waitForSelector('#s-dun:not([disabled])',{timeout:5000}).catch(()=>{});await pg.selectOption('#s-dun',{index:1});await pg.waitForTimeout(300);await pg.selectOption('#s-cawangan',{index:1});await pg.waitForTimeout(300);
await pg.fill('#f-nama','Uji Sarawak');await pg.fill('#f-umur','40');await pg.check('input[name=jantina][value=L]').catch(()=>pg.check('input[name=jantina] >> nth=0'));
await pg.waitForTimeout(300);await pg.click('#btn-submit');await pg.waitForTimeout(3500);semak(/dashboard\.html/.test(pg.url()),'ke dashboard');
const st=await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer(),pr=MyPolitikPRU.getPRU(p);return {neg:p.negeri,kod:p.kod,j:pr.jenisPBB,t:pr.tahunPRU,k:MyPolitikPKR.kawasan(p)};});
semak(st.neg==='Sarawak'&&st.j==='PRN'&&st.t===2027,'PRN Sarawak: '+JSON.stringify({n:st.neg,j:st.j,t:st.t}));semak(st.k.sarawak&&st.k.kuotaPL,'kawasan PH Sarawak: '+JSON.stringify(st.k).slice(0,200));
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian PH Sarawak lulus.');}})();
