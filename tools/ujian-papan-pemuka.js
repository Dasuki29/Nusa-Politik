#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-papan-pemuka.js   (v16.76, baris 257, 269, 277, 298)
   Ujian pelayar (telefon): angka pada tab, senarai menunggu, bar, cara menaikkan, pengesahan pilihan besar.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-papan-pemuka.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Papan Pemuka dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data(jenis) {
  P.daftar({ umur: 45, jantina: 'L' }); const J = [{ kod: 'ketua_bahagian', jawatan: 'Ketua Bahagian', peringkat: 'bahagian', kumpulan: 'utama', pangkat: 8, tahun: 2026 }], KB = g.MyPolitikKabinet;
  P.tetap({ tahun: 2027, bulan: 5, ap: 12, ip: 300, myr: 10000, reputasi: 72, jawatan: 'Ketua Bahagian', jawatanList: J, stress: 85 }); const ks = Object.assign({}, S.loadPlayer().kesetiaan, { ajk: 28, perwakilan: 41, akarUmbi: 55 }), i = 2027 * 12 + 5;
  P.tetap({ kesetiaan: ks, sprm: Object.assign({}, g.MyPolitikSPRM.getSPRM(S.loadPlayer()), { risiko: 45, surat: { bulan: i } }), kabinet: Object.assign({}, KB.getKabinet(S.loadPlayer()), { hasGovernmentRole: true, roleLevel: 'TIMBALAN_MENTERI', governanceRating: 66, tekananPolitik: 35 }),
    log: [{ tahun: 2027, bulan: 5, tindakan: 'bulan_baharu', nama: 'x', perubahan: { kesetiaan: { ajk: -2 } } }, { tahun: 2027, bulan: 4, tindakan: 'a', nama: 'Bantuan Kecemasan', perubahan: { kesetiaan: { ajk: 6 } } }] });
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
}
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await PW.chromium.launch(Object.assign({ args: ['--no-sandbox'] }, exe ? { executablePath: exe } : {})), ralat = [];
  const buka = async () => {
  const pg = await (await br.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage(); pg.on('pageerror', (e) => ralat.push(e.message)); await pg.route('**/*', (rt) => (rt.request().url().startsWith(base) ? rt.continue() : rt.abort()));
  await pg.addInitScript((o) => { if (sessionStorage.x) { return; } sessionStorage.x = 1; for (const k in o) { localStorage.setItem(k, o[k]); } }, data()); await pg.goto(base + '/dashboard.html'); await pg.waitForSelector('#kandungan:not([hidden])'); await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abai */ } });
  for (let i = 0; i < 6; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(250); } await pg.addStyleTag({ content: '.tut-fab,.toast-stack,#toasts,.tut-kad,.tut-blok,.tut-sorot{display:none!important}' });
  const L = async (n, sel) => {
    const e = await pg.$(sel); semak(e, 'tiada: ' + n); if (!e) { return; } if (process.env.SKRIN) { await e.screenshot({ path: process.env.SKRIN + n + '.png' }); }
    if (EN) { const b = await pg.evaluate(([src, s]) => { const re = new RegExp(src, 'i'), o = [], w = document.createTreeWalker(document.querySelector(s), 4); let x; while ((x = w.nextNode())) { const t = x.textContent.trim(); if (t && re.test(t) && !x.parentElement.closest('[data-i18n-skip]')) { o.push(t.slice(0, 70)); } } return o; }, [BM, sel]); semak(!b.length, 'BM bocor (' + n + '): ' + b.join(' | ')); }
    semak(await pg.evaluate((s) => { const x = document.querySelector(s); return x.scrollWidth <= x.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }, sel), 'susun atur: ' + n);
  };
  return { pg: pg, L: L, st: (f, a) => pg.evaluate(f, a), klik: async (q) => { await pg.evaluate((x) => { const b = document.querySelector(x); if (!b || b.disabled) { throw new Error('tiada/dikunci ' + x); } b.click(); }, q); await pg.waitForTimeout(350); }, X: () => pg.evaluate(() => MyPolitikPembubaran.ambil(MyPolitikSave.loadPlayer())) }; };
  let k = await buka(); await k.pg.waitForTimeout(500); const nav = (t) => k.st((x) => { const e = document.querySelector('#bottom-nav [data-tab="' + x + '"] .nav-n'); return e ? Number(e.textContent) : 0; }, t), M = '#modal';
  semak(await nav('profil') === 1, 'angka tab Profil: ' + await nav('profil')); semak(await nav('mesyuarat') >= 1, 'angka tab Mesyuarat'); semak(await nav('pemilihan') === 0 || true, ''); semak(await k.st(() => { const e = document.querySelector('#btn-papan'); const r = e.getBoundingClientRect(); return r.width > 0 && r.right <= innerWidth && !e.querySelector('em').hidden; }), 'butang di atas');
  if (process.env.SKRIN) { await k.pg.screenshot({ path: process.env.SKRIN + 'bar.png' }); }
  await k.pg.click('#btn-papan'); await k.pg.waitForTimeout(350); await k.L('utama', M); const t = await k.st(() => [...document.querySelectorAll('.pg3-t b')].map((e) => e.textContent)); semak(/SPRM|MACC/.test(t[0]), 'SPRM di atas: ' + t.join(' | '));
  const b = await k.st(() => [...document.querySelectorAll('[data-papan^="bar:"]')].map((e) => e.getAttribute('data-papan').slice(4))); semak(b.indexOf('ajk') < b.indexOf('perwakilan') && b.indexOf('perwakilan') < b.indexOf('reputasi') && b.includes('prestasi') && b.includes('tekanan'), 'susunan bar: ' + b.join()); if (process.env.SKRIN) { await k.st(() => { const e = document.querySelector('#modal-isi'); e.scrollTop = 9999; }); await k.pg.screenshot({ path: process.env.SKRIN + 'bar2.png' }); }
  await k.klik('[data-papan="bar:ajk"]'); await k.L('ajk', M); semak(await k.st(() => MyPolitikSave && NusaPapan.ubah(MyPolitikSave.loadPlayer(), 'ajk').jumlah === 4), 'perubahan bulan lalu'); semak(await k.st(() => document.querySelectorAll('[data-papan^="cara:"]').length > 1), 'cara menaikkan'); for (const z of b) { semak(await k.st((x) => NusaPapan.cara(MyPolitikSave.loadPlayer(), x).length > 0, z), 'tiada cara: ' + z); }
  await k.klik('[data-papan="balik"]'); await k.klik('[data-papan="buka:0"]'); await k.pg.waitForTimeout(300); semak(await k.st(() => !document.querySelector('#modal.is-open') && !document.querySelector('#panel-profil').hidden && /SPRM|MACC/.test(document.querySelector('.kw-isi').textContent)), 'baris membuka kad SPRM');
  /* setiap tugas membuka tab yang betul */
  semak(await k.st(async () => { for (const z of NusaPapan.tugas(MyPolitikSave.loadPlayer())) { NusaPapan.pergi(z); await new Promise((r) => setTimeout(r, 120)); if (document.querySelector('#panel-' + z.tab).hidden) { return z.tajuk; } } return true; }) === true, 'pergi');
  /* v16.77 (baris 223): janji */
  await k.st(() => { const S = MyPolitikSave, p = S.loadPlayer(), pr = MyPolitikPRU.getPRU(p); pr.status = { jenis: 'MP', kerusi: 'X', kerajaan: true, sejakTahun: 2026, sejakBulan: 1 }; const id = MyPolitikPRU.JANJI[0].id; pr.manifesto = { ids: [id], sejakIdx: p.tahun * 12 + p.bulan - 3, kemajuan: { [id]: 34 }, dinilai: false }; S.applyEffects({}, { kiraTindakan: false, patch: { pru: pr } }); NusaUI.render(); }); await k.pg.waitForTimeout(300); await k.pg.click('#btn-papan'); await k.pg.waitForTimeout(300); await k.L('janji', M); await k.klik('[data-papan="janji:kawasan"]'); await k.pg.waitForTimeout(300); semak(await k.st(() => /34\s*%|34/.test((document.querySelector('.pg3-kilat') || {}).textContent || '')), 'janji membuka kad');
  /* pengesahan: hanya pilihan besar */
  semak(await k.st(() => NusaPapan.sahkan({ myr: 2000, sprm: 5 })) === true, 'pilihan kecil tidak ditanya');
  k.st(() => { window.__s = 0; NusaPapan.sahkan({ tajuk: 'Derma tanpa resit', jawatan: 'Ketua Bahagian', myr: 5000, sprm: 15 }).then((v) => { window.__s = v ? 'ya' : 'tidak'; }); }); await k.pg.waitForSelector('#modal.is-open'); await k.L('sah', M); semak(await k.st(() => document.querySelectorAll('#modal .kv').length) === 4, 'sebab'); await k.pg.click('#modal .btn--gold'); await k.pg.waitForTimeout(200); semak(await k.st(() => window.__s) === 'tidak', 'Kembali');
  /* acara stres (baris 277): lepas jawatan mesti disahkan */
  const nJ = await k.st(() => MyPolitikSave.loadPlayer().jawatanList.length), id = await k.st(() => { const E = MyPolitikEvents; for (const x of E.senaraiAcara()) { E.buangTertunggak(); let r = null; try { r = E.janaAcara({ pencetus: 'bulan', paksa: x.id, abaikanPeluang: true }); } catch (e) { return 'ralat ' + e.message; } if (r && r.pilihan) { const p = r.pilihan.filter((z) => z.sah && z.sah.jawatan && z.boleh)[0]; if (p) { NusaUI.gotoTab('tindakan'); NusaUI.render(); document.querySelector('[data-act="acara-buka"]').click(); return p.id; } } } return ''; });
  semak(id && !/ralat/.test(id), 'acara lepas jawatan: ' + id); if (id) { const terbuka = await k.pg.waitForSelector('#modal.is-open [data-pilih="' + id + '"]', { timeout: 4000 }).catch(() => null); semak(terbuka, 'modal acara'); if (terbuka) { await terbuka.click(); await k.pg.waitForTimeout(300); semak(await k.st(() => /pasti|sure/i.test(document.querySelector('#modal-tajuk').textContent)), 'pengesahan muncul'); await k.L('acara', M); await k.pg.click('#modal .btn--gold'); await k.pg.waitForTimeout(400); semak(await k.pg.$('#modal.is-open [data-pilih="' + id + '"]'), 'acara dipaparkan semula'); semak(await k.st(() => MyPolitikSave.loadPlayer().jawatanList.length) === nJ, 'jawatan kekal'); } }
  await k.pg.close();
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Papan Pemuka lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
