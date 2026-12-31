#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-aduan-kecil.js   (v16.80, baris 254, 259, 261, 282)
   Ujian pelayar (telefon): hubungan adik-beradik, rekod disiplin, Presiden parti teras dan butang manifesto.
   EN=1: tiada BM bocor. SKRIN=awalan: simpan tangkapan. Guna: node tools/ujian-aduan-kecil.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Aduan Kecil dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c) && fs.statSync(c).isFile())[0];
const ROOT = path.join(__dirname, '..'), P = require('./persekitaran'), g = P.muat(), S = g.MyPolitikSave;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } }, EN = !!process.env.EN;
const BM = '\\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|jawatan|perlu|pilih|menunggu|jawapan|sokongan|kerajaan|perubahan|tamat|mesyuarat|tindakan|pilihan|hilang|dipotong|teruskan)\\b';
function data(j) {
  P.daftar({ umur: 45, jantina: 'L', nama: 'Aqil Danish' }); P.tetap({ tahun: 2030, bulan: 6, ap: 12, ip: 400, myr: 50000, reputasi: 60 }); const PS = [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', sayap: null, pangkat: 12, tahun: 2029 }];
  if (j === 'pas') { P.tetap({ parti: 'PAS', jawatan: 'Presiden', jawatanList: PS }); }
  if (j === 'profil') { g.MyPolitikEtika.hukum('amaran', 'Uji', 'Fasal 20.10a'); const K = g.MyPolitikKeluarga, k = JSON.parse(JSON.stringify(K.getK(S.loadPlayer()))); k.saudara = [{ nama: 'Nabil bin Tahir', j: 'L', kerjaya: 'guru', tua: true }, { nama: 'Sofea binti Lokman', j: 'P', kerjaya: 'penjawat', tua: true }]; P.tetap({ keluarga: k }); }
  const o = {}; g.localStorage._peta.forEach((v, kk) => { o[kk] = v; }); o.nusaLang = EN ? 'EN' : 'BM'; return o;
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
  let k = await buka('profil'); await k.st(() => { NusaUI.gotoTab('profil'); NusaUI.subProfil('keluarga', true); }); await k.pg.waitForTimeout(500); await k.st(() => { document.querySelector('[data-kp2="nama"]').open = true; });
  await k.L('keluarga', '.kp2-kad'); const id = await k.st(() => MyPolitikKeluarga.getK(MyPolitikSave.loadPlayer()).saudara[1].id); await k.klik('[data-kp="hub:' + id + ':adikL"]'); semak(await k.st(() => { const x = MyPolitikKeluarga.getK(MyPolitikSave.loadPlayer()).saudara[1]; return !x.tua && x.j === 'L' && / bin /.test(x.nama); }), 'adik lelaki');
  await k.st(() => { for (const n of ['parti', 'etika', 'politik']) { try { NusaUI.subProfil(n, true); } catch (e) { /* abai */ } if (document.querySelector('.card.etika')) { break; } } }); await k.pg.waitForTimeout(400); await k.L('etika', '.card.etika'); semak(await k.st(() => !!document.querySelector('[data-bersih]')), 'baris bersih'); await k.pg.close();
  k = await buka('pas'); await k.st(() => { NusaUI.gotoTab('tindakan'); NusaUI.subTindakan('parti', true); }); await k.pg.waitForTimeout(500); await k.L('pas', '[data-tkg-kad-utama]'); await k.pg.close();
  k = await buka('pru'); await k.st(() => { const S = MyPolitikSave, R = MyPolitikPRU, rng = () => 0.0001; S.applyEffects({}, { kiraTindakan: false, patch: { jawatan: 'AJK Cawangan', jawatanList: [{ kod: 'ajk_cawangan', jawatan: 'AJK Cawangan', peringkat: 'cawangan', kumpulan: 'utama', sayap: null, pangkat: 1, tahun: 2030 }] } }); R.isytihar('tamat_penggal', { rng }); R.pilihKerusi('DUN', { rng }); const a = R.getPRU(S.loadPlayer()).aktif; if (a && a.fasa === 'runding') { R.runding('abai', { rng }); } if (window.MyPolitikPencalonan) { MyPolitikPencalonan.umum(); } NusaPRU_UI.alir(); }); await k.pg.waitForTimeout(700);
  const btg = () => k.st(() => { const b = document.querySelector('#modal-kaki button:last-child'); return [b.textContent, b.disabled]; }), tanda = (n, i) => k.st(([x, y]) => { const e = document.querySelectorAll('#modal-isi input[name=' + x + ']')[y]; e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); }, [n, i]);
  await k.pg.waitForTimeout(300); let b = await btg(); semak(/0\/3/.test(b[0]) && b[1], 'mula: ' + b); await tanda('janji', 0); await tanda('janji', 1); await tanda('janji', 2); await k.pg.waitForTimeout(400); b = await btg(); semak((EN ? /Choose campaign funds/ : /Pilih peruntukan kempen/).test(b[0]) && b[1], 'dana: ' + b); if (process.env.SKRIN) { await k.pg.screenshot({ path: process.env.SKRIN + 'manifesto.png' }); }
  await tanda('dana', 0); await k.pg.waitForTimeout(400); b = await btg(); semak((EN ? /Start the 14/ : /Mula Kempen 14/).test(b[0]) && !b[1], 'sedia: ' + b); await k.pg.close();
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 3).join(' | ')); await br.close(); srv.close();
  console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Aduan Kecil lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.log('GAGAL:', gagal.join(' | '), e.message); process.exit(1); });
