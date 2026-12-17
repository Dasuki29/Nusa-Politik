/* v10.5: ujian halaman indeks neutral (logo Nusa Politik, pilihan parti, avatar/sayap ikut parti). Jalankan: node tools/ujian-indeks.js */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.csv': 'text/csv', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
let gagal = 0; const betul = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) { gagal++; } };
(async () => {
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1200, height: 900 } });
  await pg.goto(base + '/index.html'); await pg.waitForTimeout(1500);
  const txt = () => pg.evaluate(() => document.body.innerText);
  let t = await txt();
  betul(!/PAU di|WTC KL/.test(t), 'chip PAU/WTC KL dibuang');
  betul(!/Lagu Rasmi/.test(t), 'kad Lagu Rasmi dibuang dari indeks');
  betul(await pg.evaluate(() => document.querySelector('.brand').innerText.trim()) === 'Nusa Politik', 'jenama pengepala = Nusa Politik sahaja');
  betul(await pg.evaluate(() => [].every.call(document.querySelectorAll('img[data-netral]'), (i) => /logo-nusa\.svg$/.test(i.getAttribute('src')))), 'logo neutral Nusa Politik');
  betul(await pg.evaluate(() => document.querySelectorAll('#s-parti option').length) === 23, 'pilihan parti 23 pilihan (v14.96: PSM) dalam Maklumat anda');
  betul(await pg.evaluate(() => !!document.querySelector('fieldset.form-section #s-parti')) && await pg.evaluate(() => document.querySelector('#s-parti').closest('fieldset').innerText.toLowerCase().indexOf('maklumat anda') >= 0), 's-parti di dalam Maklumat anda');
  betul(/mana-mana parti politik/.test(t) && !/cawangan rasmi UMNO/.test(t), 'nota cawangan neutral');
  betul(await pg.evaluate(() => !!document.querySelector('#avatar-grid [data-kod=puteri]')), 'UMNO: Puteri ada (avatar)');
  betul(await pg.evaluate(() => getComputedStyle(document.querySelector('#sayap-grid [data-kod=puteri]')).display !== 'none'), 'UMNO: Puteri ada (sayap)');
  betul(await pg.evaluate(() => /Menjadi ahli UMNO sejak/.test(document.getElementById('l-ahli').innerText) && !document.getElementById('h-ahli').hidden), 'UMNO: label ahli UMNO + nota Fasal 15.5');
  for (const P of ['PBB', 'PRS', 'SUPP', 'PDP']) {
    await pg.selectOption('#s-parti', P); await pg.waitForTimeout(2200);
    const r = await pg.evaluate((P) => ({
      lbl: document.getElementById('l-ahli').innerText, hint: document.getElementById('h-ahli').hidden,
      blok: !document.getElementById('f-blok').hidden, avPut: !!document.querySelector('#avatar-grid [data-kod=puteri]'),
      syPut: getComputedStyle(document.querySelector('#sayap-grid [data-kod=puteri]')).display !== 'none',
      neg: [].map.call(document.querySelectorAll('#s-negeri option'), (o) => o.textContent).join('|'), st: document.getElementById('status-text').innerText,
      logo: document.querySelector('.brand__img').getAttribute('src') }), P);
    betul(r.lbl === 'Menjadi ahli ' + P + ' sejak', P + ': label "' + r.lbl + '"');
    betul(r.hint, P + ': nota Fasal 15.5 disembunyi');
    betul(r.blok === (P === 'PBB'), P + ': sayap dalaman hanya PBB');
    betul(!r.avPut && !r.syPut, P + ': Puteri tiada (avatar & sayap)');
    betul(/Sarawak/i.test(r.neg) && r.neg.split('|').filter((x) => !/Pilih/.test(x)).length === 1 && !/Google Sheets/.test(r.st), P + ': negeri Sarawak sahaja, status bukan Google Sheets (' + r.neg + ')');
    betul(/logo-nusa\.svg$/.test(r.logo), P + ': logo pengepala kekal neutral');
  }
  await pg.selectOption('#s-parti', 'UMNO'); await pg.waitForTimeout(2500);
  betul(await pg.evaluate(() => !!document.querySelector('#avatar-grid [data-kod=puteri]') && document.getElementById('l-ahli').innerText === 'Menjadi ahli UMNO sejak'), 'tukar semula UMNO: Puteri & label pulih');
  /* v14.97 (audit index.html): telefon 360px, butang tersorok, EN tanpa BM bocor */
  const p2 = await b.newPage({ viewport: { width: 360, height: 740 } }); await p2.goto(base + '/index.html'); await p2.waitForTimeout(1200);
  /* v14.98: data kawasan parti dimuat secara malas; meta & noscript */
  const awal = await p2.evaluate(() => ({ psm: !!window.MyPolitikPSMData, dap: !!window.MyPolitikDAPData, n: document.querySelectorAll('script[src*="-data.js"]').length,
    tema: !!document.querySelector('meta[name="theme-color"]'), og: !!document.querySelector('meta[property="og:title"]'), ns: !!document.querySelector('noscript'), pr: document.querySelectorAll('script[src^="//"]').length }));
  betul(!awal.psm && !awal.dap && awal.n === 0, 'v14.98: data kawasan parti tidak dimuat semasa halaman dibuka (' + awal.n + ')');
  betul(awal.tema && awal.og && awal.ns && awal.pr === 0, 'v14.98: theme-color, Open Graph, noscript, tiada URL //');
  const tata = await p2.evaluate(() => { const l = document.querySelector('.menu__bahasa'), m = document.getElementById('btn-menu');
    return { kiri: l ? Math.round(l.getBoundingClientRect().left) : -1, menu: m ? getComputedStyle(m).display : 'none', lebar: document.documentElement.scrollWidth }; });
  betul(tata.kiri >= 0, 'v14.97: butang BM | EN dalam skrin pada 360px (kiri ' + tata.kiri + ')');
  betul(tata.menu === 'none', 'v14.97: #btn-menu ber-atribut hidden tidak dipapar (' + tata.menu + ')');
  betul(tata.lebar <= 360, 'v14.97: tiada limpahan mendatar pada 360px (' + tata.lebar + ')');
  betul(await p2.evaluate(() => /html, body \{ overflow-x: clip; \}/.test(document.getElementById('inline-css').textContent)), 'v14.97: CSS sebaris selari dengan css/style.css');
  await p2.evaluate(() => MyPolitikI18n.setLanguage('EN')); await p2.waitForTimeout(1500);
  const BMx = /\b(yang|dan|untuk|dengan|anda|tidak|ialah|dalam|pada|atau|boleh|setiap|sebagai|daripada|sokongan|tiada|perlu|pilih|dicadangkan|keturunan|kerabat|sebulan|pendapatan)\b/i;
  const bocor = async () => p2.evaluate((src) => { const re = new RegExp(src, 'i'), o = new Set(), w = document.createTreeWalker(document.body, 4); let n;
    while ((n = w.nextNode())) { const t = n.textContent.trim(), pe = n.parentElement; if (!t || !pe || pe.closest('script,style,[data-i18n-skip]') || pe.offsetParent === null) { continue; } if (re.test(t)) { o.add(t.slice(0, 100)); } }
    return [...o]; }, BMx.source);
  let bc = await bocor();
  await p2.click('[data-gab="LAIN"]'); await p2.waitForTimeout(300); await p2.click('.poster__chip[data-parti="PSM"]'); await p2.waitForTimeout(2500);
  await p2.fill('#f-nama', 'Ali bin Abu'); await p2.fill('#f-umur', '30'); await p2.check('input[name=jantina] >> nth=0'); await p2.waitForTimeout(500);
  bc = bc.concat(await bocor());
  betul(await p2.evaluate(() => !!window.MyPolitikPSMData && !window.MyPolitikDAPData), 'v14.98: memilih PSM memuat js/psm-data.js sahaja');
  await p2.selectOption('#s-parti', 'UMNO'); await p2.waitForTimeout(2500); bc = bc.concat(await bocor());
  betul(bc.length === 0, 'v14.97: EN tanpa BM bocor di index (menu, borang PSM & UMNO, Keturunan): ' + bc.slice(0, 8).join(' | '));
  await p2.close();
  await pg.screenshot({ path: process.env.SS || '/tmp/indeks.png', fullPage: false });
  await b.close(); srv.close(); console.log(gagal ? gagal + ' gagal' : 'semua lulus'); process.exit(gagal ? 1 : 0);
})();
