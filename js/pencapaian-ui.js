/* ==========================================================================
   Nusa Politik — js/pencapaian-ui.js   (v8.6; v14.48: kategori, tahap, penapis, trofi dalam Rumusan Kerjaya)
   Tab "Pencapaian": senarai trofi, kemajuan dan toast apabila trofi dibuka.
   Bergantung pada js/pencapaian.js, js/save.js dan W.NusaUI (toast, render, esc) daripada js/app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var PC = W.MyPolitikPencapaian, S = W.MyPolitikSave;
  if (!PC || !S) { return; }
  var sedangProses = false;

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }

  function pasangGaya() {
    if (!W.document || W.document.getElementById('pc-gaya')) { return; }
    var g = W.document.createElement('style');
    g.id = 'pc-gaya';
    g.textContent =
      '.pc-sum{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}' +
      '.pc-bar{height:6px;background:var(--bg-elev-3,#262A34);border-radius:9px;overflow:hidden;margin-top:6px;width:160px;max-width:100%}.pc-bar i{display:block;height:100%;background:var(--gold,#F2B705)}' +
      '.pc-kad{display:flex;gap:12px;padding:12px 14px;margin-top:10px;border:1px solid var(--border,#2E333F);border-radius:12px;background:var(--bg-elev-1,#16181E)}' +
      '.pc-kad.is-buka{border-color:var(--gold,#F2B705)}.pc-kad.is-kunci{opacity:.7}' +
      '.pc-ikon{flex:none;width:44px;height:44px;display:grid;place-items:center;font-size:1.7rem;border-radius:10px;background:var(--bg-elev-3,#262A34)}' +
      '.pc-kad.is-kunci .pc-ikon{filter:grayscale(1)}.pc-kad.is-buka .pc-ikon{background:rgba(242,183,5,.15)}' +
      '.pc-kad b{display:block}.pc-kad small{display:block;color:var(--text-muted,#A3A9B8)}' +
      '.pc-tarikh{color:var(--gold,#F2B705);font-size:.78rem}.pc-baru{background:var(--gold,#F2B705);color:#111;border-radius:999px;font-size:.7rem;font-weight:700;padding:0 6px;margin-left:6px}' +
      '.pc-tk{display:block;margin-top:4px}.pc-cip{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 2px}.pc-c{border:1.5px solid var(--border,#2E333F);border-radius:999px;padding:3px 10px;font-size:.78rem;background:transparent;color:inherit;cursor:pointer}' +
      '.pc-c.is-on{background:var(--red,#C8102E);border-color:var(--red,#C8102E);color:#fff}.pc-kat{margin:14px 0 0;font-size:.85rem;text-transform:uppercase;letter-spacing:.04em}.pc-kat small{font-weight:400;opacity:.7}' +
      '.pc-tahap{float:right;font-size:.68rem;font-weight:700;border-radius:999px;padding:0 7px;margin-left:6px}.pc-t1{background:#E8C9A0;color:#111}.pc-t2{background:#DDE3EA;color:#111}.pc-t3{background:#F2B705;color:#111}' +
      '.lg-trofi{margin-top:10px;padding:8px 10px;border:1.5px dashed currentColor;border-radius:10px}.lg-trofi__i{font-size:1.2rem;letter-spacing:2px;margin:4px 0}.lg-trofi small{display:block}';
    W.document.head.appendChild(g);
  }

  /** Kandungan panel tab Pencapaian. v14.48: kategori, tahap Gangsa / Perak / Emas, penapis. */
  var tapis = 'semua';
  var TIKON = { 1: '🥉', 2: '🥈', 3: '🥇' };
  function panel(p) {
    var st = PC.muat(), L = PC.SENARAI, n = L.length, dibuka = L.filter(function (d) { return st.dibuka[d.id]; }), pct = Math.round(100 * dibuka.length / n);
    var tk = { 1: 0, 2: 0, 3: 0 }; dibuka.forEach(function (d) { tk[d.tahap] = (tk[d.tahap] || 0) + 1; });
    var h = '<section class="card"><div class="pc-sum"><div><h2 class="card__title" style="margin:0">🏆 Pencapaian</h2><b>' + dibuka.length + ' / ' + n + ' <span>dibuka</span> (' + pct + '%)</b>' +
      '<div class="pc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + dibuka.length + '"><i style="width:' + pct + '%"></i></div>' +
      '<small class="pc-tk">' + [1, 2, 3].map(function (t) { return TIKON[t] + ' <span>' + PC.TAHAP[t] + '</span> ' + tk[t]; }).join(' · ') + '</small></div>' +
      '<small class="note">Trofi watak ini sahaja; watak baharu bermula semula.</small></div>';
    function palang(t) {                                                       // v13.30: bar kemajuan "a / b"
      var m = /([\d,]+)\s*\/\s*(?:RM\s*)?([\d,]+)/.exec(String(t)); if (!m) { return ''; }
      var a = Number(m[1].replace(/,/g, '')), b = Number(m[2].replace(/,/g, '')); if (!(b > 0)) { return ''; }
      var w = Math.max(0, Math.min(100, Math.round(a / b * 100)));
      return '<div class="progress progress--sm" style="margin-top:3px" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + w + '"><div class="progress__bar" style="width:' + w + '%"></div></div>';
    }
    var cip = [{ id: 'semua', nama: 'Semua' }].concat(PC.KATEGORI).concat([{ id: 'kunci', nama: 'Belum dibuka' }]);
    h += '<div class="pc-cip" role="tablist">' + cip.map(function (c) { return '<button type="button" class="pc-c' + (c.id === tapis ? ' is-on' : '') + '" data-pc-kat="' + c.id + '" aria-pressed="' + (c.id === tapis) + '">' + (c.ikon ? c.ikon + ' ' : '') + '<span>' + esc(c.nama) + '</span></button>'; }).join('') + '</div>';
    PC.KATEGORI.forEach(function (kt) {
      var ls = L.filter(function (d) { return d.kategori === kt.id && (tapis === 'semua' || tapis === kt.id || (tapis === 'kunci' && !st.dibuka[d.id])); });
      if (!ls.length) { return; }
      h += '<h3 class="pc-kat">' + kt.ikon + ' <span>' + esc(kt.nama) + '</span> <small>' + ls.filter(function (d) { return st.dibuka[d.id]; }).length + ' / ' + ls.length + '</small></h3>';
      ls.forEach(function (d) {
        var o = st.dibuka[d.id], kem = o ? '' : PC.kemajuan(p, st, d.id);
        h += '<div data-pc-id="' + d.id + '" class="pc-kad ' + (o ? 'is-buka' : 'is-kunci') + '"><div class="pc-ikon" aria-hidden="true">' + (o ? d.ikon : '🔒') + '</div><div style="flex:1"><b>' + esc(d.nama) + (o && !st.dilihat[d.id] ? '<span class="pc-baru">Baharu</span>' : '') +
          '<span class="pc-tahap pc-t' + d.tahap + '">' + TIKON[d.tahap] + ' <span>' + PC.TAHAP[d.tahap] + '</span></span></b>' +
          '<small>' + esc(d.huraian) + '</small>' +
          (o ? '<span class="pc-tarikh"><span>Dibuka</span> · ' + esc(o.bulan + '/' + o.tahun) + '</span>' : (kem ? '<small>Kemajuan: ' + esc(kem) + '</small>' + palang(kem) : '')) + '</div></div>';
      });
    });
    return h + '</section>';
  }
  /** v17.64: pencapaian belum dibuka yang paling hampir siap: { d, kem, w } atau null. */
  function hampir(p) {
    try {
      var st = PC.muat(), o = null; PC.SENARAI.forEach(function (d) {
        if (st.dibuka[d.id]) { return; } var kem = PC.kemajuan(p, st, d.id), m = /([\d,]+)\s*\/\s*(?:RM\s*)?([\d,]+)/.exec(String(kem || '')); if (!m) { return; }
        var a = Number(m[1].replace(/,/g, '')), b = Number(m[2].replace(/,/g, '')), w = b > 0 ? a / b : 0; if (w > 0 && w < 1 && (!o || w > o.w)) { o = { d: d, kem: kem, w: w }; }
      }); return o;
    } catch (e) { return null; }
  }
  /** v14.48: ringkasan trofi untuk Rumusan Kerjaya. */
  function ringkas(p) {
    var st = PC.muat(p), L = PC.SENARAI, d = L.filter(function (x) { return st.dibuka[x.id]; }); if (!d.length) { return ''; }
    var emas = d.filter(function (x) { return x.tahap === 3; });
    return '<div class="lg-trofi"><b>🏆 <span>Trofi kerjaya</span>: ' + d.length + ' / ' + L.length + '</b><div class="lg-trofi__i" aria-hidden="true">' + d.map(function (x) { return x.ikon; }).join(' ') + '</div>' +
      (emas.length ? '<small>🥇 <span>' + PC.TAHAP[3] + '</span>: ' + emas.map(function (x) { return '<span>' + esc(x.nama) + '</span>'; }).join(', ') + '</small>' : '') + '</div>';
  }
  W.document && W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pc-kat]') : null; if (!b) { return; }
    tapis = b.getAttribute('data-pc-kat'); if (U() && U().render) { U().render(); }
  });

  function nama(id) { var d = PC.SENARAI.filter(function (x) { return x.id === id; })[0]; return d ? d.nama : id; }

  function bendera(profil, meta) {
    if (sedangProses) { return; }
    sedangProses = true;
    try {
      var baru = PC.proses(meta);
      if (baru.length && U()) {
        baru.forEach(function (id) { U().toast('Pencapaian Dibuka: ' + nama(id) + '!', 'ok'); });
        (W.setTimeout || setTimeout)(function () { U().render(); }, 0);
      }
    } catch (e) { /* pencapaian tidak kritikal: jangan ganggu permainan */ }
    sedangProses = false;
  }

  pasangGaya();
  S.subscribe(bendera);
  W.NusaPencapaian_UI = { hampir: hampir, panel: panel, ringkas: ringkas, bilBaru: function () { return PC.bilBaru(); }, tandaDilihat: PC.tandaDilihat };
})(window);
