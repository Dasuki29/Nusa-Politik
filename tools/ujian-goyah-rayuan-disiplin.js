#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-goyah-rayuan-disiplin.js   (v16.93–v16.95)
   Ujian pelayar (telefon): MP goyah, Mahkamah Rayuan, tindakan disiplin.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-goyah-rayuan-disiplin.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian goyah / rayuan / disiplin dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data(jn) {
  P.daftar({ umur: 55, tahunAhli: 30, jantina: 'L', nama: 'Ahmad bin Uji' }); const R = g.MyPolitikPRU, asas = { tahun: 2027, bulan: 4, ap: 12, myr: 3000000, ip: 900, reputasi: 65, kesetiaan: { perwakilan: 60, ajk: 60, akarUmbi: 60, ketuaCawangan: 60 }, pru: Object.assign({}, R.getPRU(S.loadPlayer()), { aktif: null, status: { jenis: 'MP', kerusi: 'Uji', kerajaan: true, sejakTahun: 2027, sejakBulan: 2 }, tahunPRU: 2032, bulanPRU: 9 }), kerusiNasional: { tahun: 2027, bulan: 2, parti: 90, rakan: 40, pembangkang: 90, bebas: 2, kerajaan: true } };
  P.tetap(asas); if (jn !== 'rayuan') { P.tetap({ jawatan: 'Presiden', jawatanList: [{ jawatan: 'Presiden', kod: 'presiden', peringkat: 'pusat' }] }); }
  P.tetap({ kabinet: Object.assign({}, g.MyPolitikKabinet.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: jn === 'rayuan' ? 'MENTERI' : 'PERDANA_MENTERI', portfolioName: jn === 'rayuan' ? 'Pengangkutan' : 'Perdana Menteri', lobi: null, acara: null }) });
  if (jn === 'rayuan') { P.tetap({ sprm: { v2: true, risiko: 60, sumber: {}, bukti: [], kes: { tahap: 'bicara', bela: 'bicara', peguam: 'tiada', tamat: 2027 * 12 + 4, dakwa: 2027 * 12 + 2 } } }); g.MyPolitikSPRM.prosesBulan({ rng: () => 0.99 }); }
  else { const m = JSON.parse(JSON.stringify(g.MyPolitikPM.getPM(S.loadPlayer()))); m.goyah = 3; P.tetap({ pm: m }); const x = g.MyPolitikMPGoyah.kini(S.loadPlayer()); x.l[2].ingkar = true; P.tetap({ mpGoyah: x, rival: g.MyPolitikRival.pastikan(JSON.parse(JSON.stringify(S.loadPlayer()))) }); }
  if (jn !== 'rayuan') { P.tetap({ jemaah: { kunci: '2027', umum: true, tahunRombak: 0, kesetiaan: 60, kecekapan: 65, senarai: null } }); }
  if (jn === 'PAS') { P.tetap({ parti: 'PAS' }); }
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; if (process.env.GELAP) { o.nusa_mod = 'gelap'; } return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const buka = async (jn) => {
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data(jn)); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 70)); } } return o; }, [BM, sel]); semak(!b.length, 'BM bocor (' + n + '): ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  return { pg: pg, L: L, st: (f, a) => pg.evaluate(f, a), klik: async (q) => { await pg.evaluate((x) => { const b = document.querySelector(x); if (!b || b.disabled) { throw new Error('tiada/dikunci ' + x); } b.click(); }, q); await pg.waitForTimeout(350); }, X: () => pg.evaluate(() => MyPolitikPembubaran.ambil(MyPolitikSave.loadPlayer())) }; };
  const teks = (k, q) => k.st((x) => document.querySelector(x).innerText, q), butang = async (k) => { await k.st(() => { const b = document.querySelectorAll('#modal-kaki button'); b[b.length - 1].click(); }); await k.pg.waitForTimeout(600); };
  /* MP goyah */
  let k = await buka('pm'); await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await k.pg.waitForTimeout(800); await k.klik('[data-pru="exco-tab"][data-id="pm"]'); await k.klik('[data-ppm="tab"][data-id="goyah"]'); await k.st(() => { let e = document.querySelector('[data-mpg]').parentElement; while (e && !/card/.test(e.className)) { e = e.parentElement; } e.id = 'uj-goyah'; }); const semula = () => k.st(() => { let e = document.querySelector('[data-mpg]').parentElement; while (e && !/card/.test(e.className)) { e = e.parentElement; } e.id = 'uj-goyah'; });
  await k.L('goyah', '#uj-goyah'); const bk = await k.st(() => [...document.querySelectorAll('[data-mpg^="buka"]')].map((b) => b.dataset.mpg)); await k.klik('[data-mpg="' + bk[1] + '"]'); await semula(); await k.L('goyah2', '#uj-goyah');
  await k.klik('[data-mpg^="cakap"]:not([disabled])'); semak(await k.st(() => MyPolitikMPGoyah.get(MyPolitikSave.loadPlayer()).l.length < 3 || MyPolitikMPGoyah.get(MyPolitikSave.loadPlayer()).l.some((z) => z.cakap)), 'bincang'); await semula(); await k.klik('[data-mpg="akuan:semua"]'); await semula(); await k.L('goyah3', '#uj-goyah'); semak(await k.st(() => !!MyPolitikMPGoyah.akuan(MyPolitikSave.loadPlayer())), 'akuan');
  /* Tindakan disiplin */
  const K = '#kad-disiplin-ahli', pem = async (z) => { await z.st(() => { NusaUI.gotoTab('pemilihan'); }); await z.pg.waitForTimeout(800); };
  await pem(k); await k.L('dis1', K); semak((EN ? /Disciplinary Board/ : /Lembaga Disiplin/).test(await teks(k, K)), 'nama badan UMNO'); await k.klik(K + ' [data-dsp^="buka:pencabar"]'); await k.L('dis2', K); await k.klik(K + ' [data-dsp^="mula:pecat"]'); await k.pg.waitForTimeout(300); await k.L('dismodal', '#modal .modal'); await butang(k); semak(await k.st(() => !!MyPolitikDisiplinAhli.get(MyPolitikSave.loadPlayer()).kes), 'kes dibuka'); await k.klik(K + ' [data-dsp="pujuk"]'); await k.L('dis3', K);
  const q = await buka('PAS'); await pem(q); await q.L('dispas', K); semak((EN ? /Disciplinary Committee/ : /Jawatankuasa Tatatertib/).test(await teks(q, K)), 'nama badan PAS: ' + (await teks(q, K)).slice(0, 120));
  /* Rayuan */
  const r = await buka('rayuan'), harta = async () => { await r.st(() => { NusaUI.gotoTab('profil'); NusaUI.subProfil('peribadi', true); const d = document.querySelector('details[data-lipat="pf-harta"]'); if (d) { d.open = true; } }); await r.pg.waitForTimeout(700); await r.klik('[data-kw="tab"][data-id="sprm"]'); const id = () => { const b = document.querySelector('[data-kw="tab"]'); document.querySelectorAll('[data-uj]').forEach((x) => x.removeAttribute('data-uj')); (b.closest('.card') || b.closest('section')).setAttribute('data-uj', '1'); let e = b; while (e) { if (e.tagName === 'DETAILS') { e.open = true; } e = e.parentElement; } }; await r.st(id); };
  await harta(); await r.L('ray1', '[data-uj]'); await r.klik('[data-kw="rayu-a"][data-id="undang"]'); await r.klik('[data-kw="rayu-g"][data-id="kanan"]'); await harta(); await r.klik('[data-kw="rayu-fail"]'); semak(await r.st(() => MyPolitikSPRM.getSPRM(MyPolitikSave.loadPlayer()).rayu.tahap === 'tunggu'), 'rayuan difailkan'); await harta(); await r.L('ray2', '[data-uj]');
  await r.klik('[data-kw="rayu-tangguh"]'); await harta(); await r.L('ray3', '[data-uj]');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian goyah / rayuan / disiplin lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
