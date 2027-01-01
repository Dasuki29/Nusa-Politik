/* ==========================================================================
   Nusa Politik — js/belanja-ui.js   (v17.35)
   Kad "Belanja besar" dan "Keselamatan anda" (Profil › Harta), serta tab Aset dalam Kewangan Parti. Atribut: data-blj. Logik: js/belanja.js, js/aset-parti.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var B = W.MyPolitikBelanja, A = W.MyPolitikAsetParti; if (!B || !A) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-blj="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function rm(n) { return no('RM ' + Math.round(n).toLocaleString('en')); }
  function kad(p) {
    try {
      var k = B.keadaan(p), T = B.CONFIG.ANCAM, a; if (!k) { return ''; } a = k.ancam; function s(z) { return op('beli:' + z.id, z.ikon, t(z.nama), t(z.kesan) + (z.sprm ? ' · ' + t('Risiko SPRM +' + z.sprm) : ''), rm(z.rm), z.sebab); }
      return '<section class="card" id="kad-belanja"><h3 class="card__title" style="margin:0 0 4px">💚 <span>Bantu orang ramai</span></h3><p class="note">' + t('Daripada Dana anda. Setiap pilihan sekali setiap 6 bulan.') + '</p>' + k.baik.map(s).join('') + '<h3 style="margin:12px 0 4px">💸 <span>Hidup mewah</span></h3>' + k.mewah.map(s).join('') + kv(t('Belanja mewah setahun'), rm(k.sudah)) + kv(t('Had wajar ikut gaji'), rm(k.patut)) + '<p class="note">' + t('Melebihi had wajar: Risiko SPRM +5.') + '</p></section>' +
        '<section class="card" id="kad-ancaman"><h3 class="card__title" style="margin:0 0 4px">🛡️ <span>Keselamatan anda</span></h3>' + bar('Tahap ancaman', a) + kv(t('Keadaan'), t(a >= T.tinggi ? 'Tinggi' : a >= 35 ? 'Sederhana' : 'Rendah')) + (k.sebab ? kv(t('Sebab utama'), t(k.sebab)) : '') + op('kdn', '📄', t('Mohon pengawal KDN'), t('Percuma, 12 bulan. Ancaman menurun.'), no(B.CONFIG.KDN_AP + ' AP'), k.semakKDN) + op('kamera', '🏠', t('Kamera dan pagar rumah'), t('Ancaman −15, kekal'), rm(k.kamera), k.semakKamera) + (a >= T.tinggi && !k.kdn ? '<p class="note neg">' + t('Ancaman tinggi tanpa pengawal: Stress +3 sebulan.') + '</p>' : '') + '</section>';
    } catch (e) { return ''; }
  }
  /** Kandungan tab Aset (js/kewangan-parti-ui.js). */
  function aset(p) {
    try {
      return '<p class="note">' + t('Dibina dengan Dana parti dalam 8 ansuran bulanan. Tertunggak 3 bulan: bank mengambilnya.') + '</p>' + A.keadaan(p).map(function (z) {
        var q = z.ada; if (!q) { return op('bina:' + z.id, z.ikon, t(z.nama), t(z.nota) + ' · ' + rm(z.ansuran) + ' ' + t('sebulan'), rm(z.rm), z.sebab); }
        var h = '<div style="border:2px solid var(--border);border-radius:12px;padding:10px;margin-top:8px"><b>' + z.ikon + ' ' + t(z.nama) + '</b><p class="note" style="margin:2px 0">' + t(z.nota) + '</p>'; if (!q.siap) { return h + kv(t('Kemajuan'), no(z.kemajuan + ' / ' + A.CONFIG.BULAN)) + (q.lewat ? kv(t('Tertunggak'), no(q.lewat) + ' ' + t('bulan')) : '') + '</div>'; }
        return h + kv(t('Keadaan'), t(z.perluBaik ? 'Perlu dibaik pulih' : 'Baik')) + kv(t('Penyelenggaraan'), rm(z.jaga) + ' ' + t('sebulan')) + (z.sewa ? kv(t('Sewa'), rm(z.sewa) + ' ' + t('sebulan')) : '') + (q.cagar ? kv(t('Baki cagaran'), no(q.cagar.baki) + ' ' + t('bulan')) : '') + (z.perluBaik ? op('baiki:' + z.id, '🔧', t('Baik pulih'), t('Kesan bangunan kembali'), rm(z.kosBaik), z.semakBaik) : '') + op('cagar:' + z.id, '🏦', t('Cagar kepada bank'), t('Dana parti segera, dibayar balik 24 bulan'), rm(z.tunai), z.semakCagar) + '</div>';
      }).join('');
    } catch (e) { return ''; }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-blj]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-blj').split(':');
    if (x[0] === 'cagar' && U().modal && !(await U().modal({ tajuk: '🏦 Cagar bangunan?', isi: '<p>Jika ansuran tertunggak 3 bulan, bank mengambil bangunan ini.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Cagar', nilai: true, kelas: 'btn--gold' }] }))) { return; }
    lapor(x[0] === 'beli' ? B.beli(x[1]) : x[0] === 'kdn' ? B.mohonKDN() : x[0] === 'kamera' ? B.kamera() : x[0] === 'bina' ? A.bina(x[1]) : x[0] === 'baiki' ? A.baiki(x[1]) : A.cagar(x[1]));
  });
  W.NusaBelanjaUI = { kad: kad, aset: aset };
})(window);
