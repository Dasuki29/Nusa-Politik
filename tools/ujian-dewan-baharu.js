#!/usr/bin/env node
/* ==========================================================================
   Nusa Politik — tools/ujian-dewan-baharu.js   (v17.34)
   Ujian pelayar (Playwright): Speaker, pindaan Perlembagaan, Dewan Negara, pemandu dan pengawal, dana rizab, senarai calon kabinet. EN=1: tiada BM bocor. GELAP=1, SKRIN=awalan gambar.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
let PW = null; for (const c of [process.env.PLAYWRIGHT_PATH, 'playwright', '/usr/lib/node_modules/playwright', '/usr/local/lib/node_modules/playwright'].filter(Boolean)) { try { PW = require(c); break; } catch (e) { /* seterusnya */ } }
if (!PW) { console.log('Playwright tiada: ujian Dewan Baharu dilangkau.'); process.exit(0); }
const exe = [process.env.CHROMIUM_PATH, '/opt/pw-browsers/chromium'].filter(Boolean).filter((c) => fs.existsSync(c))[0];
const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.csv': 'text/csv', '.woff': 'font/woff', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const gagal = [], semak = (ok, m) => { if (!ok) { gagal.push(m); } };
const BM = /\b(yang|dan|untuk|dengan|anda|kepada|telah|akan|tidak|sudah|ialah|dalam|pada|atau|boleh|mesti|setiap|bulan|tahun|sebagai|daripada|kawasan|sokongan|ahli|kerusi|tiada|perlu|pilih|dana|giliran|gelaran|rawatan|jawatan|naik)\b/i;
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch(exe ? { executablePath: exe, args: ['--no-sandbox'] } : {}), pg = await (await br.newContext({ viewport: { width: 420, height: 900 } })).newPage();
  const ralat = []; pg.on('pageerror', (e) => ralat.push(e.message));
  await pg.route('**/*', (rt) => { if (rt.request().url().startsWith(base)) { rt.continue(); } else { rt.abort(); } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1000);
  const P = require('./persekitaran'), g = P.muat(); P.daftar({ nama: 'Uji Baharu', umur: 45 }); P.tetap({ nama: 'Ahmad bin Ali', parti: 'UMNO', negeri: 'Johor' });
  const kod = g.MyPolitikSlot.kod(g.MyPolitikSlot.eksport());
  await pg.click('[data-menu="slot"]'); await pg.waitForTimeout(400); await pg.click('#slp-imp summary'); await pg.fill('#slp-teks', kod); await pg.waitForTimeout(200); await pg.click('#slp-btn-import'); await pg.waitForTimeout(3000);
  await pg.evaluate(() => { try { MyPolitikTutorial.skip(); } catch (e) { /* abaikan */ } });
  for (let i = 0; i < 4; i++) { const b = await pg.$('#modal.is-open button'); if (!b) { break; } await b.click(); await pg.waitForTimeout(300); }
  if (process.env.EN) { await pg.evaluate(() => { (window.MyPolitikI18n || window.NusaI18n).setLanguage('EN'); }); await pg.waitForTimeout(600); }
  if (process.env.GELAP) { await pg.evaluate(() => document.documentElement.setAttribute('data-skema', 'gelap')); }
  const set = async (o) => { await pg.evaluate((x) => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: x }); NusaUI.render(); }, o); await pg.waitForTimeout(350); };
  const ke = async (t, s) => { await pg.evaluate(([a, b]) => { NusaUI.gotoTab(a); const x = document.querySelector('[data-act="tn-sub"][data-v="' + b + '"]'); if (a === 'tindakan' && x) { x.click(); } else if (a === 'profil' && NusaUI.subProfil) { NusaUI.subProfil(b, true); } document.querySelectorAll('.panel details, [id^="panel-"] details').forEach((d) => { d.open = true; }); }, [t, s]); await pg.waitForTimeout(450); };
  const cek = async (sel, nama) => { await pg.evaluate((s) => { if (s !== '#modal') { const n = document.querySelector('#modal.is-open .modal__close, #modal.is-open [aria-label="Tutup"], #modal.is-open [aria-label="Close"]'); if (n) { n.click(); } } document.querySelectorAll('.toast').forEach((t) => t.remove()); }, sel); await pg.waitForTimeout(200); const r = await pg.evaluate(([s, re, en]) => { const e = document.querySelector(s); if (!e) { return 'tiada ' + s; } const o = []; if (document.documentElement.scrollWidth > 421) { o.push('melimpah ' + document.documentElement.scrollWidth); } if (en) { const R = new RegExp(re, 'i'), w = document.createTreeWalker(e, 4); let n; while ((n = w.nextNode())) { const t = n.textContent.trim(); if (t && R.test(t) && !n.parentElement.closest('[data-i18n-skip],script,style,option')) { o.push(t.slice(0, 140)); } } } return o.join(' ## '); }, [sel, BM.source, !!process.env.EN]); semak(!r, nama + ': ' + r); if (process.env.SKRIN) { const e = await pg.$(sel); if (e) { await e.scrollIntoViewIfNeeded().catch(() => {}); await pg.waitForTimeout(150); await pg.screenshot({ path: process.env.SKRIN + nama + '.png' }); } } };
  const J = [{ kod: 'presiden', jawatan: 'Presiden', peringkat: 'pusat', kumpulan: 'utama', pangkat: 12, tahun: 2030 }], klik = async (sel) => { const b = await pg.$(sel); semak(!!b, 'butang ' + sel); if (b) { await pg.evaluate((x) => document.querySelector(x).click(), sel); await pg.waitForTimeout(350); } };
  const kn = { tahun: 2031, bulan: 3, BN: 125, PH: 50, PN: 40, LAIN: 7, jumlah: 222, kerajaanBN: true }, asas = { parti: 'UMNO', negeri: 'Johor', tahun: 2032, bulan: 4, ap: 30, myr: 900000, jawatan: 'Naib Presiden', jawatanList: [], kesetiaan: { akarUmbi: 50, ajk: 60, perwakilan: 70, ketuaCawangan: 50 }, kerusiNasional: kn, kabinet: { hasGovernmentRole: true, roleLevel: 'PERDANA_MENTERI', portfolioName: 'Perdana Menteri', governanceRating: 70, popularitiNasional: 60, sejarah: [] } };
  await pg.evaluate(() => { MyPolitikPemerintah.kuasa = () => ({ kami: true, kerusi: 125, jumlah: 222, gab: 'BN', rakan: [], ambang: 112 }); MyPolitikPemerintah.sementara = () => false; });
  await set(asas); await ke('tindakan', 'kerajaan'); semak(!!(await pg.$('#kad-speaker')), 'kad Speaker'); const mahu = await pg.evaluate(() => { const p = MyPolitikSave.loadPlayer(); return ['adil', 'mesra', 'neutral'].find((z) => !MyPolitikSpeakerDewan.restu(p, 'dr', z)); });
  await klik('[data-spk="pilih:' + mahu + '"]'); semak(!!(await pg.$('[data-spk^="yakin:"]')), 'Presiden'); await cek('#kad-speaker', 'speaker1'); await klik('[data-spk="usul:' + mahu + '"]'); await cek('#modal', 'speaker2');
  await pg.evaluate(() => { const b = document.querySelector('#modal.is-open button.btn--gold'); if (b) { b.click(); } }); await pg.waitForTimeout(300);
  await pg.evaluate(() => { if (MyPolitikSpeakerDewan.perlu(MyPolitikSave.loadPlayer())) { MyPolitikSpeakerDewan.usul('adil', { rng: () => 0.5 }); NusaUI.render(); } }); await pg.waitForTimeout(300); await cek('#kad-speaker', 'speaker3');
  semak(!!(await pg.$('#kad-dewan-negara')), 'Dewan Negara'); await cek('#kad-dewan-negara', 'dn'); semak(!!(await pg.$('#kad-pindaan')), 'kad pindaan'); await cek('#kad-pindaan', 'pindaan1'); await klik('[data-spk="mula:sempadan"]'); await klik('[data-spk="cari:kempen"]'); await cek('#kad-pindaan', 'pindaan2');
  const fasa = async (o) => { await pg.evaluate((z) => { const x = MyPolitikSave.loadPlayer().pnd; Object.assign(x.usul, z); MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { pnd: x } }); NusaUI.render(); }, o); await pg.waitForTimeout(300); };
  await fasa({ fasa: 'dn', dr: [156, 66], undiDN: 52 }); await cek('#kad-pindaan', 'pindaan3'); await fasa({ fasa: 'tunggu', dn: [53, 17], i: 2032 * 12 + 4 }); await cek('#kad-pindaan', 'pindaan4');
  await pg.evaluate(() => { MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { pnd: { lulus: [{ id: 'penggal', tahun: 2031, s: 155, b: 67 }], bulanPM: 30 } } }); NusaUI.render(); }); await pg.waitForTimeout(300); await cek('#kad-pindaan', 'pindaan5');
  semak(!!(await pg.$('#kad-pengawal')), 'kad pengawal'); await klik('[data-pgw="buka:pemandu"]'); await cek('#kad-pengawal', 'pengawal1'); await klik('[data-pgw="lantik:pemandu:kawasan"]'); await cek('#kad-pengawal', 'pengawal2');
  for (const id of ['bocor', 'serbu']) { await pg.evaluate((z) => { const x = MyPolitikSave.loadPlayer().pgw; x.isu = { id: z, i: 2032 * 12 + 4 }; MyPolitikSave.applyEffects({}, { kiraTindakan: false, patch: { pgw: x } }); NusaUI.render(); }, id); await pg.waitForTimeout(300); await cek('#kad-pengawal-isu', 'isu-' + id); await klik('[data-pgw="jawab:' + (id === 'bocor' ? 'bual' : 'layan') + '"]'); semak(!(await pg.$('#kad-pengawal-isu')), id + ' dijawab'); }
  /* 455 */
  if (await pg.$('.rz-kad')) { await cek('.rz-kad', 'rizab'); } else { semak(false, 'kad rizab'); }
  /* 451: nama yang sudah dipilih ditanda */
  await set({ jemaah: null, jm: null }); const jm = await pg.evaluate(() => { const s = [...document.querySelectorAll('.jm-kad select[data-jm-port]')]; return s.length; });
  if (jm > 2) {
    const r = await pg.evaluate(() => { const s = [...document.querySelectorAll('.jm-kad select[data-jm-port]')].filter((x) => x.value !== 'saya'), a = s[0], v = [...a.options].find((o) => o.value && o.value !== 'saya' && !o.disabled && o.value !== a.value); a.value = v.value; a.dispatchEvent(new Event('change', { bubbles: true })); const b = [...document.querySelectorAll('.jm-kad select[data-jm-port]')].filter((x) => x.value !== 'saya' && x.getAttribute('data-jm-port') !== a.getAttribute('data-jm-port')), o = b.map((x) => [...x.options].find((z) => z.value === v.value)).filter(Boolean)[0]; return o ? [o.disabled, o.textContent] : null; });
    semak(r && r[0] && /^✓/.test(r[1]) && !/· K\d/.test(r[1]), 'nama ditanda: ' + JSON.stringify(r)); await cek('.jm-kad', 'jemaah');
  } else { semak(false, 'kad bentuk kabinet tiada (' + jm + ')'); }
  /* Senator */
  await set({ kabinet: null, senat: { aktif: { kunci: 1, laluan: 'pm', mula: 2031 * 12, tamat: 2034 * 12, penggal: 1, pengaruh: 40, hubungan: 50, kehadiran: 80, ruu: [] }, sejarah: [], kerajaan: 41 } });
  semak(await pg.evaluate(() => { const h = NusaDewanBaharuUI.senat(MyPolitikSave.loadPlayer()); return /sn:titah/.test(h) && /sn:ydp:bebas/.test(h); }), 'tugas Senator');
  semak(!ralat.length, 'ralat JavaScript: ' + ralat.slice(0, 4).join(' | '));
  await br.close(); srv.close(); console.log(gagal.length ? 'GAGAL:\n - ' + gagal.join('\n - ') : 'Ujian Dewan Baharu lulus.'); process.exit(gagal.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
