#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-babak3d.js   (v17.36)
   Ujian pelayar (telefon): sebelas babak 3D (baris 246, 251) dan butang Belanja kopi.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-babak3d.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Pentas Dunia dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kerajaan|jawatan|gaji|peluang|perlu|pilih|anak|nama|baharu|sekali|sejak|kerusi)\\b';
function data() {
  P.daftar({ umur: 50, jantina: 'L' }); const L = () => S.loadPlayer(), KB = g.MyPolitikKabinet, M = g.MyPolitikLegasiPM, pr = g.MyPolitikPRU.getPRU(L()); pr.tahunPRU = 2034; pr.status = { jenis: 'MP', kerusi: L().bahagian, kerajaan: true, sejakTahun: 2029, sejakBulan: 1 };
  P.tetap({ tahun: 2030, bulan: 4, ap: 30, myr: 90000, ip: 900, reputasi: 70, pru: pr, kerusiNasional: { tahun: 2029, bulan: 1, parti: 90, rakan: 45, pembangkang: 85, bebas: 2, kerajaan: true }, harta: { kerajaanDilihat: true } });
  P.tetap({ kabinet: Object.assign({}, KB.getKabinet(L()), { hasGovernmentRole: true, roleLevel: process.env.MB ? 'MENTERI_BESAR' : 'PERDANA_MENTERI', portfolioName: process.env.MB ? 'Menteri Besar' : 'Perdana Menteri', portfolioId: process.env.MB ? 'mb' : 'pm' }) });
  { P.tetap({ jemaah: { kunci: '2030', umum: true, tahunRombak: 0, kesetiaan: 60, kecekapan: 65, senarai: null } }); }
  M.prosesBulan({ rng: () => 0.1 }); const x = L().lpm; x.rekod = [Object.assign(M.semasa(L()), { bil: 1, tahunMula: 2025, tahun: 2029, siap: 2, fdi: 18, janjian: 2, k0: 4, k1: 2, skor: 78, gred: 'B+', ayat: 'Penggal yang membawa kemajuan.' })]; P.tetap({ lpm: x, bulan: 5 });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    sel = sel || '.kp-kad'; const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 90)); } } return o; }, [BM.replace('nama|', 'nama|orang|rakyat|negara|rakan|setuju|bantah|usul|majlis|dunia|projek|').replace('nama|', 'nama|kerusi|rundingan|tuntut|peluang|hubungan|jawatan|gagal|undi|parti |'), sel]); semak(!b.length, 'BM bocor ' + n + ': ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  const st = (f, a) => pg.evaluate(f, a), klik = async (x) => { await st((q) => { document.querySelector(q).click(); }, x); await pg.waitForTimeout(350); };
  await st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('kerajaan', true); }); await pg.waitForTimeout(400);
  await st(() => { window.__UJI_DUNIA__ = true; NusaPentasDunia.uji = true; }); await klik('[data-pru="exco-tab"][data-id="pm"]');
  const sedia = async (t) => { await pg.waitForFunction(() => window.NusaPentasDunia.semasa, null, { timeout: 90000 }); await st((x) => { NusaPentasDunia.semasa.ke(x); }, t || 6.7); await pg.waitForSelector('.pd3-kad:not([hidden])', { timeout: 60000 }); await pg.waitForTimeout(900); };
  const Lk = async (n) => { if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + n + '.png' }); } if (EN) { const x = process.env.SKRIN; delete process.env.SKRIN; await L(n, '.pd3-kad'); if (x) { process.env.SKRIN = x; } } };
  const main = async (id, isi, tl) => { await st(([a, b, c]) => { window._b = NusaBabak3D.main(a, b, c).then((v) => { window._v = v; }); }, [id, isi || '', tl || null]); };
  for (const id of ['bentang', 'oic', 'lawatan', 'penjara', 'parti', 'berita', 'ucapan', 'pelabur', 'jemaah', 'speaker', 'istana']) { await main(id, '', id === 'bentang' ? ['BAJET NEGARA'] : id === 'pelabur' ? [null, 'Kilang cip'] : id === 'berita' ? [null, 'Banjir besar'] : null); await sedia(5.2); await Lk('b3-' + id); await klik(await pg.$('[data-pd3^="pilih:"]') ? '[data-pd3^="pilih:"]' : '[data-pd3="tutup"]'); semak(!(await pg.$('.pd3')), id + ' ditutup'); }
  /* kesan pilihan */
  const r0 = await st(() => MyPolitikSave.loadPlayer().reputasi); await main('oic'); await sedia(5.2); await klik('[data-pd3="pilih:damai"]'); semak(await st((r) => MyPolitikSave.loadPlayer().reputasi === r + 3, r0), 'reputasi OIC');
  /* selepas bulan baharu: berita, ucapan, penjara; sekali sahaja */
  await st(() => { const p = MyPolitikSave.loadPlayer(), i = p.tahun * 12 + p.bulan; p.krisisNegara = { aktif: { id: 'banjir', fasa: 'kabinet', mula: i, tahap: 50, negeri: 'Kelantan' } }; MyPolitikSave.savePlayer(p); window._s = NusaBabak3D.selepasBulan(); }); await sedia(5.2); semak(await st(() => /Kelantan/.test(document.querySelector('.pd3-kad').textContent)), 'berita krisis'); await klik('[data-pd3="tutup"]'); await st(() => NusaBabak3D.selepasBulan()); semak(!(await pg.$('.pd3')), 'berita sekali sahaja');
  await st(() => { const p = MyPolitikSave.loadPlayer(), i = p.tahun * 12 + p.bulan; p.krisisNegara = { aktif: null, akhir: i, pulih: { id: 'banjir', gred: 'B' } }; MyPolitikSave.savePlayer(p); window._s = NusaBabak3D.selepasBulan(); }); await sedia(5.2); await klik('[data-pd3="pilih:pulih"]'); semak(!(await pg.$('.pd3')), 'ucapan');
  /* v17.37 (baris 470): tanpa 3D, babak hiasan dilangkau dan babak berpilihan menjadi kad di tengah */
  await st(() => localStorage.setItem('nusa-gelaran-3d', '0')); await main('berita'); await pg.waitForTimeout(400); semak(!(await pg.$('.pd3')), 'hiasan dilangkau tanpa 3D'); await main('oic'); await pg.waitForSelector('.pd3.is-rata .pd3-kad:not([hidden])'); semak(await st(() => { const r = document.querySelector('.pd3-kad').getBoundingClientRect(); return Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) < 30; }), 'kad di tengah'); if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + 'rata.png' }); } await klik('[data-pd3="pilih:damai"]'); await st(() => localStorage.removeItem('nusa-gelaran-3d'));
  /* Belanja kopi: hanya QR; tiada nama; tiada dalam Apa yang baharu */
  semak((await pg.$$('[data-kopi]')).length === 1, 'satu butang kopi'); await st(() => document.querySelector('[data-kopi]').click()); await pg.waitForTimeout(500); semak(await st(() => { const i = document.querySelector('.kopi img'); return i && i.naturalWidth > 300; }), 'QR dimuat'); if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + 'kopi.png' }); }
  if (EN) { await L('kopi2', '.kopi'); } await pg.keyboard.press('Escape'); semak(!(await pg.$('.kopi')), 'Esc menutup kopi'); semak(!/belanja kopi/i.test(fs.readFileSync(path.join(ROOT, 'js/kemaskini-data.js'), 'utf8')), 'kopi tidak disebut dalam Apa yang baharu'); await st(() => { const m = document.querySelector('#menu-win'); m.classList.add('is-open'); m.querySelector('[data-kopi]').scrollIntoView(); }); await pg.waitForTimeout(300); if (process.env.SKRIN) { await pg.screenshot({ path: process.env.SKRIN + 'menu.png' }); }
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Babak 3D lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
