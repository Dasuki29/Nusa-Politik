/* ==========================================================================
   Nusa Politik — js/prestasi-calon-ui.js   (v16.79, maklum balas baris 233 dan 311)
   Kecekapan dan Kesetiaan pada kertas undi parti, tetingkap kad calon, dan kad "Pasukan pilihan anda" di tab Pemilihan. Logik: js/prestasi-calon.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPrestasiCalon, S = W.MyPolitikSave; if (!M || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b, neg) { return '<div class="kv"><span>' + a + '</span><b' + (neg ? ' class="neg"' : '') + '>' + b + '</b></div>'; }
  function bar(l, n, papar) { return '<div class="pd3-m"><span><span>' + l + '</span><b data-i18n-skip>' + (papar || n) + '</b></span><i><i style="width:' + n + '%"></i></i></div>'; }
  function j(a) { return a[0] + '–' + a[1]; }
  /** Baris kecil di bawah nama calon dalam kertas undi. */
  function ringkas(p, h, c) { if (c.pemain) { return ''; } var x = M.info(p, h, c); return '<small class="ku-pr"><span>Kecekapan</span> ' + sk(x.kenal ? x.kecekapan : j(x.julatK)) + ' · <span>Kesetiaan</span> ' + sk(x.kenal ? x.kesetiaan : j(x.julatS)) + '</small>'; }
  /** Susunan paparan calon: indeks asal dikekalkan. cara: '' | 'k' | 's' | 'n'. */
  function susun(p, h, cara) {
    var l = h.calon.map(function (c, i) { return { c: c, i: i }; }); if (!cara) { return l; } l.forEach(function (z) { z.x = M.info(p, h, z.c); });
    return l.sort(function (a, b) { return (b.c.pemain ? 1 : 0) - (a.c.pemain ? 1 : 0) || (cara === 'n' ? String(a.c.nama).localeCompare(String(b.c.nama)) : cara === 'k' ? b.x.isihK - a.x.isihK : b.x.isihS - a.x.isihS); });
  }
  /** Tetingkap kad calon; pulang true jika pemain menekan "Pilih calon ini". */
  async function kad(p, h, c, dipilih) {
    var x = M.info(p, h, c), isi = '<div class="ku-kad">' + bar('Kecekapan', Math.round(x.isihK), x.kenal ? '' : j(x.julatK)) + bar('Kesetiaan kepada anda', Math.round(x.isihS), x.kenal ? '' : j(x.julatS)) + kv('Pengalaman', ['Calon baharu', 'Satu penggal', 'Dua penggal', 'Tiga penggal'][x.penggal] || 'Tiga penggal') + (c.penyandang ? kv('Status', 'Penyandang') : '') + (x.kenal ? kv('Dikenali sebagai', x.watak) : '<p class="note">' + (x.perlu > 1 ? '<span>Anda belum mengenali calon ini. Buat ' + x.perlu + ' lawatan Turun Padang di tab Peta untuk melihat angka tepat.</span>' : '<span>Anda belum mengenali calon ini. Turun Padang di tab Peta untuk melihat angka tepat.</span>') + '</p>') + '</div>';
    return !!(await W.NusaUI.modal({ tajuk: '👤 ' + c.nama, isi: isi, butang: [{ label: 'Tutup', nilai: false }, { label: dipilih ? 'Buang pilihan' : 'Pilih calon ini', nilai: true, kelas: 'btn--gold' }] }));
  }
  /** Kad tab Pemilihan. */
  function pasukan(p) {
    try {
      var t = M.pasukan(p), C = M.CONFIG; if (!t) { return ''; }
      return '<details class="card ku-pas"><summary class="card__title">🏁 <span>Pasukan pilihan anda</span> ' + sk(t.tahun) + '</summary><p class="note">Calon yang anda undi dan menang.</p>' + bar('Purata kecekapan', t.kecekapan) + bar('Purata kesetiaan', t.kesetiaan) + kv('Jumlah orang', sk(t.n)) + (t.cukup ? '' : '<p class="note">🔒 <span>Perlu sekurang-kurangnya tiga orang untuk memberi kesan.</span></p>') +
        kv((t.cukup && t.kecekapan >= C.TINGGI ? '✅ ' : '⬜ ') + '<span>Kecekapan 65 ke atas</span>', '<span>Kekuatan parti +1 sebulan</span>') + kv((t.cukup && t.kesetiaan >= C.TINGGI ? '✅ ' : '⬜ ') + '<span>Kesetiaan 65 ke atas</span>', '<span>Sokongan AJK tidak susut</span>') + kv((t.cukup && t.kesetiaan < C.RENDAH ? '⚠️ ' : '⬜ ') + '<span>Kesetiaan bawah 40</span>', '<span>Risiko dicabar naik</span>', t.cukup && t.kesetiaan < C.RENDAH) +
        '<details class="pg-det"><summary><span>Senarai ahli</span></summary>' + t.ahli.map(function (a) { return kv(sk(a.nama) + '<br><small>' + esc(a.jawatan) + '</small>', sk(a.k + ' · ' + a.s)); }).join('') + '</details></details>';
    } catch (e) { return ''; }
  }
  var st = W.document.createElement('style'); st.textContent = '.ku-baris{display:flex;align-items:stretch;gap:6px}.ku-baris .ku-calon{flex:1;min-width:0}.ku-i{width:44px;margin-top:6px;border:2px solid var(--border);border-radius:10px;background:var(--bg-elev-1);color:var(--text);font:inherit;cursor:pointer}.ku-i:hover,.ku-i:focus-visible{border-color:var(--gold)}.ku-pr{display:block}.ku-susun{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.ku-susun .tn-seg__b{min-height:40px;flex:1;font-size:.8rem;padding:6px 8px}.ku-pas>summary{cursor:pointer;margin:0}.ku-pas[open]>summary{margin-bottom:8px}'; W.document.head.appendChild(st);
  W.NusaPrestasiCalonUI = { ringkas: ringkas, susun: susun, kad: kad, pasukan: pasukan };
})(window);
