/* ==========================================================================
   Nusa Politik — js/sumbangan-ui.js   (v16.84, baris 325 dan 326)
   Kad Kutipan dana bersih (Tindakan › Media & Aset) dan kad Nama anda (Profil › Peribadi). Atribut: data-sbg, data-nmp.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, M = W.MyPolitikSumbangan, N = W.MyPolitikNamaPemain; if (!D || !S || !M || !N) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function rm(n) { return 'RM ' + Number(n).toLocaleString('en'); }
  function kad(p) {
    try {
      if (!p || p.tamat) { return ''; } var k = M.keadaan(p);
      return '<section class="card" id="kad-sumbangan"><h2 class="card__title" style="margin:0 0 4px">🤲 Kutipan dana bersih</h2><p class="note">Satu kutipan sebulan. Semua berresit dan diisytihar, jadi tiada Risiko SPRM.</p>' +
        k.senarai.map(function (d) {
          return '<button type="button" class="pdk-o" data-sbg="' + d.id + '"' + (d.sebab ? ' disabled' : '') + '><i aria-hidden="true">' + d.ikon + '</i><span><b>' + d.nama + '</b><small>' + (d.sebab ? '<span>' + esc(d.sebab) + '</span>' : '<span>' + d.ket + '</span>' + (d.integriti ? ' <span>Integriti</span> +' + d.integriti : '') + (d.akar ? ' <span>Akar Umbi</span> +' + d.akar : '') + (d.ip ? ' <span data-i18n-skip>IP +' + d.ip + '</span>' : '')) + '</small></span><em data-i18n-skip style="white-space:nowrap;font-style:normal;text-align:right;margin-left:auto">+' + rm(d.nilai) + '<br>' + d.ap + ' AP</em></button>';
        }).join('') + '<p class="note">Jumlah naik mengikut Reputasi dan jawatan parti.</p>' + (k.jumlah ? '<div class="kv"><span>Jumlah dikutip setakat ini</span><b data-i18n-skip>' + rm(k.jumlah) + '</b></div>' : '') + '</section>';
    } catch (e) { return ''; }
  }
  function kadNama(p) {
    if (!p || p.tamat) { return ''; } var e = N.semak(p);
    return '<section class="card" id="kad-nama"><h2 class="card__title" style="margin:0 0 4px">✏️ Nama anda</h2><div class="kv"><span>Nama sekarang</span><b data-i18n-skip data-jenama-skip>' + esc(p.nama) + '</b></div><p class="note">' + (e ? esc(e) : 'Percuma, sekali setiap 12 bulan. Nama dalam struktur parti dan keluarga turut bertukar.') + '</p><button type="button" class="btn btn--sm" data-nmp="tukar"' + (e ? ' disabled' : '') + '>✏️ Tukar nama</button></section>';
  }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  D.addEventListener('click', async function (ev) {
    var t = ev.target, b = t && t.closest ? t.closest('[data-sbg]') : null, c = t && t.closest ? t.closest('[data-nmp]') : null, KU = W.MyPolitikKeluargaUI;
    if (b && !b.disabled) { lapor(M.kutip(b.getAttribute('data-sbg'))); return; }
    if (c && !c.disabled && KU && KU.mintaNama) { var n = await KU.mintaNama('✏️ Tukar nama', 'Nama penuh anda', S.loadPlayer().nama, null, N.CONFIG.MAKS); if (n !== null) { lapor(N.tukar(n)); } }
  });
  W.NusaSumbanganUI = { kad: kad, kadNama: kadNama };
})(window);
