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
      return '<section class="card" id="kad-sumbangan"><h2 class="card__title" style="margin:0 0 4px">🤲 Kutipan dana bersih</h2><p class="note">Satu kutipan sebulan. Wang masuk ke tabung kutipan, bukan Dana anda.</p>' + tabung(k) +
        k.senarai.map(function (d) {
          return '<button type="button" class="pdk-o" data-sbg="' + d.id + '"' + (d.sebab ? ' disabled' : '') + '><i aria-hidden="true">' + d.ikon + '</i><span><b>' + d.nama + '</b><small>' + (d.sebab ? '<span>' + esc(d.sebab) + '</span>' : '<span>' + d.ket + '</span>' + (d.integriti ? ' <span>Integriti</span> +' + d.integriti : '') + (d.akar ? ' <span>Akar Umbi</span> +' + d.akar : '') + (d.ip ? ' <span data-i18n-skip>IP +' + d.ip + '</span>' : '')) + '</small></span><em data-i18n-skip style="white-space:nowrap;font-style:normal;text-align:right;margin-left:auto">+' + rm(d.nilai) + '<br>' + d.ap + ' AP</em></button>';
        }).join('') + '<p class="note">Jumlah naik mengikut Reputasi dan jawatan parti.</p>' + (k.jumlah ? '<div class="kv"><span>Jumlah dikutip setakat ini</span><b data-i18n-skip>' + rm(k.jumlah) + '</b></div>' : '') + '</section>';
    } catch (e) { return ''; }
  }
  /** v17.24 (baris 399): tabung kutipan dan cara menggunakannya. */
  function tabung(k) {
    var o = function (id, ikon, nama, nota, kanan) { var e = k.sebab[id]; return '<button type="button" class="pdk-o" data-tbg="' + id + '"' + (e ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + (e ? '<span>' + esc(e) + '</span>' : nota.map(function (z) { return '<span>' + z + '</span>'; }).join(' · ')) + '</small></span>' + (kanan ? '<em data-i18n-skip style="white-space:nowrap;font-style:normal;margin-left:auto">' + kanan + '</em>' : '') + '</button>'; }, P = M.CONFIG;
    return '<div class="kv"><span>Tabung kutipan</span><b data-i18n-skip>' + rm(k.tabung) + '</b></div>' + (k.tabung ? '<p class="kp2-l">Gunakan tabung</p>' + o('program', '🏘️', 'Program kawasan', ['Akar Umbi +' + P.PROGRAM.akar, 'Reputasi +' + P.PROGRAM.reputasi], '−' + rm(k.kosProgram) + '<br>1 AP') + o('kempen', '🗳️', 'Kempen pilihan raya', ['Semua tabung menjadi dana kempen'], '') + o('parti', '🏛️', 'Serah kepada parti', ['Masuk ke dana parti', 'Sokongan AJK +2'], '') + o('poket', '💰', 'Masuk poket sendiri', ['Risiko SPRM +' + P.POKET.risiko, 'Hukuman AMLA lebih berat'], '+' + rm(k.tabung)) + '<p class="kp2-l">Kutip lagi</p>' : '');
  }
  function kadNama(p) {
    if (!p || p.tamat) { return ''; } var e = N.semak(p);
    return '<section class="card" id="kad-nama"><h2 class="card__title" style="margin:0 0 4px">✏️ Nama anda</h2><div class="kv"><span>Nama sekarang</span><b data-i18n-skip data-jenama-skip>' + esc(p.nama) + '</b></div><p class="note">' + (e ? esc(e) : 'Percuma, sekali setiap 12 bulan. Nama dalam struktur parti dan keluarga turut bertukar.') + '</p><button type="button" class="btn btn--sm" data-nmp="tukar"' + (e ? ' disabled' : '') + '>✏️ Tukar nama</button></section>';
  }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  D.addEventListener('click', async function (ev) {
    var t = ev.target, b = t && t.closest ? t.closest('[data-sbg]') : null, c = t && t.closest ? t.closest('[data-nmp]') : null, g = t && t.closest ? t.closest('[data-tbg]') : null, KU = W.MyPolitikKeluargaUI;
    if (b && !b.disabled) { lapor(M.kutip(b.getAttribute('data-sbg'))); return; }
    if (g && !g.disabled) {
      var id = g.getAttribute('data-tbg'); if (id === 'poket' && U().modal) { var jg = M.jangka(S.loadPlayer()); if (!(await U().modal({ tajuk: '💰 Masuk poket sendiri?', isi: '<p>' + '<span>Ini wang orang ramai. Jika disabitkan di bawah Seksyen 4 AMLA:</span></p><div class="kv"><span>Penjara</span><b><span>' + jg.tahun + ' tahun</span></b></div><div class="kv"><span>Denda</span><b data-i18n-skip>' + rm(jg.denda) + '</b></div><div class="kv"><span>Risiko SPRM</span><b data-i18n-skip>+' + M.CONFIG.POKET.risiko + '</b></div><p class="note">Bukti kekal sehingga wang dipulangkan di Harta › Integriti.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ambil wang', nilai: true, kelas: 'btn--danger' }] }))) { return; } } lapor(M.guna(id)); return;
    }
    if (c && !c.disabled && KU && KU.mintaNama) { var n = await KU.mintaNama('✏️ Tukar nama', 'Nama penuh anda', S.loadPlayer().nama, null, N.CONFIG.MAKS); if (n !== null) { lapor(N.tukar(n)); } }
  });
  W.NusaSumbanganUI = { kad: kad, kadNama: kadNama };
})(window);
