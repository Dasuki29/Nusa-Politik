#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-sarawak-parti.js   (v17.21)
   Ujian pelayar (telefon): negeri dalam pemilih kerusi dan pindah cawangan bagi setiap jenis parti, termasuk selepas lompat dari UMNO.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-sarawak-parti.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Sarawak dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ nama: 'Haziq bin Bakri', jantina: 'L', umur: 50, sayap: 'utama', tahunAhli: 20 }); const pr = g.MyPolitikPRU.getPRU(S.loadPlayer()); pr.tahunPRU = 2032; pr.bulanPRU = 3; pr.hubunganGabungan = 10; pr.riwayat = [{ tahun: 2028, bulan: 3, jenis: 'PRU' }];
  P.tetap({ parti: 'UMNO', tahun: 2029, bulan: 3, ap: 30, ip: 900, myr: 60000, reputasi: 60, jawatan: 'Presiden', jawatanList: [{ jawatan: 'Presiden', kod: 'presiden', peringkat: 'pusat' }], pru: pr, kerusiNasional: { tahun: 2028, bulan: 3, parti: 70, rakan: 45, pembangkang: 103, bebas: 4, kerajaan: true } });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; if (process.env.GELAP) { o.nusa_mod = 'gelap'; } return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.pjm-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|krisis|langkah|darurat|kemarahan|sebulan|penuh|katil|separa|mesyuarat|digantung|ditangguh|percuma|bertindak|tahap|bilion|dana|negeri|pilih|belanja|populariti|'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), K = async (q) => { await st(() => document.querySelectorAll('.pjm-kad details').forEach((d) => { d.open = true; })); await pg.click('.pjm-kad ' + q); await pg.waitForTimeout(400); }, x = () => st(() => MyPolitikPejabatMenteri.ambil(MyPolitikSave.loadPlayer())), pergi = () => st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); document.querySelectorAll('.pjm-kad details').forEach((d) => { d.open = true; }); }).then(() => pg.waitForTimeout(600));
  const MO = '#modal.is-open', PL = async (id) => { await pg.click(MO + ' [data-pilih="' + id + '"]'); await pg.waitForTimeout(500); }, tajuk = () => st(() => (document.querySelector('#modal.is-open #modal-tajuk') || {}).textContent || ''), LM = async (n) => { await pg.waitForSelector(MO); await pg.waitForTimeout(300); await L(n, '#modal .modal'); };
  const mula = (pres) => st((pres) => { while (document.querySelector('#modal.is-open')) { document.getElementById('modal-tutup').click(); } const q = MyPolitikSave.loadPlayer(); q.ap = 20; q.ip = 900; q.kod = q.kod || {}; if (!pres) { q.jawatan = 'Ketua Bahagian'; q.jawatanList = [{ jawatan: 'Ketua Bahagian', kod: 'ketua_bahagian', peringkat: 'bahagian', pangkat: 6 }]; } const r = MyPolitikPRU.getPRU(q); r.aktif = null; q.pru = r; MyPolitikSave.savePlayer(q); Math.random = () => 0.5; MyPolitikPRU.isytihar('tamat_penggal'); NusaUI.gotoTab('pemilihan'); NusaUI.render(); }, pres);
  const buka = async () => { await st(() => { const b = document.querySelector('[data-pru="buka"]') || document.querySelector('[data-tab="pilihanraya"]'); if (b) { b.click(); } }); await pg.waitForTimeout(400); if (!(await pg.$(MO))) { await st(() => { const b = document.querySelector('[data-pru="buka"]'); if (b) { b.click(); } }); await pg.waitForTimeout(400); } };
  const tutup = () => st(() => { for (let i = 0; i < 6 && document.querySelector('#modal.is-open'); i++) { document.getElementById('modal-tutup').click(); } });
  const parti = (k) => st((k) => { const q = MyPolitikSave.loadPlayer(); q.parti = k; MyPolitikSave.savePlayer(q); }, k), neg = (id) => st((id) => Array.from((document.querySelector(id) || { options: [] }).options).map((o) => o.text).join('|'), id);
  /* pemilih kerusi: UMNO dahulu, kemudian "lompat" ke parti lain dalam sesi yang sama */
  for (const [k, swk, sbh, n] of [['UMNO', 0, 1, 15], ['PAS', 1, 1, 16], ['PKR', 1, 1, 16], ['DAP', 1, 1, 16], ['AMANAH', 1, 1, 16], ['MUDA', 1, 1, 16], ['PSM', 1, 1, 16], ['PEJUANG', 1, 1, 16], ['WARISAN', 1, 1, 16], ['GAGASAN', 0, 1, 2], ['PBB', 1, 0, 1]]) {
    await parti(k); await mula(false); await st(() => { const q = MyPolitikSave.loadPlayer(), b = document.querySelector('[data-pru="buka"]'); if (b) { b.click(); } }); await pg.waitForTimeout(500);
    if (!(await pg.$(MO + ' [data-pilih="LAIN"]'))) { gagal.push(k + ': tiada pilihan kerusi lain: ' + await tajuk()); await tutup(); continue; }
    await PL('LAIN'); await pg.waitForSelector('#kl-negeri', { timeout: 15000 }); const l = await neg('#kl-negeri'), bil = l.split('|').length;
    semak(/Sarawak/.test(l) === !!swk, k + ' Sarawak: ' + l); semak(/Sabah/.test(l) === !!sbh, k + ' Sabah: ' + l); semak(bil === n, k + ' bilangan negeri: ' + bil);
    if (k === 'PAS') {
      await pg.selectOption('#kl-negeri', { label: 'Sarawak' }); await pg.waitForTimeout(300); const kr = await neg('#kl-kerusi'); semak(kr.split('|').length > 25 && /Sibu/.test(kr), 'kerusi Sarawak: ' + kr.slice(0, 80));
      if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + 'kerusi.png' }); }
      await st(() => { const f = MyPolitikPRU.pilihKerusi; MyPolitikPRU.pilihKerusi = (j, o) => { MyPolitikPRU.pilihKerusi = f; return f(j, Object.assign({}, o, { rng: () => 0.0001 })); }; });
      await pg.click(MO + ' #modal-kaki button:last-child'); await pg.waitForTimeout(500); await pg.click(MO + ' #modal-kaki button:last-child'); await pg.waitForTimeout(700); const a = await st(() => MyPolitikPRU.getPRU(MyPolitikSave.loadPlayer()).aktif);
      semak(a && a.kerusi && a.kerusi.negeri === 'Sarawak' && a.lawan[0] === 'GPS', 'calon Sarawak: ' + JSON.stringify(a && [a.kerusi, a.lawan, a.fasa, a.ditolak]) + await tajuk() + (await st(() => (document.querySelector('#modal-isi') || {}).textContent || '')).slice(0, 300));
    }
    await tutup(); await pg.waitForTimeout(200); await tutup();
  }
  /* pindah cawangan: senarai dimuat semula ikut parti baharu */
  for (const [k, swk] of [['UMNO', 0], ['PAS', 1], ['DAP', 1], ['BERSATU', 0]]) {
    await st((k) => { const q = MyPolitikSave.loadPlayer(), r = MyPolitikPRU.getPRU(q); r.aktif = null; q.pru = r; q.parti = k; q.jawatan = 'Ahli Biasa'; q.jawatanList = []; q.ap = 30; q.myr = 90000; q.bulan = 5; MyPolitikSave.savePlayer(q); NusaPindah_UI.mula(); }, k);
    try { await pg.waitForSelector('#modal-isi #pd-negeri', { timeout: 15000 }); } catch (e) { gagal.push(k + ': pindah tidak dibuka: ' + await tajuk()); await tutup(); continue; }
    const l = await neg('#modal-isi #pd-negeri'); semak(/Sarawak/i.test(l) === !!swk, 'pindah ' + k + ': ' + l); await tutup(); await pg.waitForTimeout(300);
  }
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Sarawak dan parti lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
