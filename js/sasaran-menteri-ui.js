/* ==========================================================================
   Nusa Politik — js/sasaran-menteri-ui.js   (v17.35)
   Sasaran menteri dalam Pejabat PM › Menteri, dan kad sasaran PM untuk pemain yang menjadi menteri. Atribut: data-ssm. Logik: js/sasaran-menteri.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave; if (!D || !S) { return; }
  var M = W.MyPolitikSasaranMenteri, buka = null; if (!M) { return; }
  function U() { return W.NusaUI || {}; }
  function esc(s) { return U().esc ? U().esc(s) : String(s); }
  function no(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function bar(l, n) { return '<div class="loy__row"><div class="loy__label"><span>' + l + '</span><b data-i18n-skip>' + Math.round(n) + '</b></div><div class="progress progress--sm" role="progressbar" aria-label="' + l + '" aria-valuenow="' + Math.round(n) + '" aria-valuemin="0" aria-valuemax="100"><div class="progress__bar" style="width:' + Math.round(n) + '%"></div></div></div>'; }
  function op(a, ikon, nama, nota, kanan, sebab) { return '<button type="button" class="pdk-o" data-ssm="' + a + '"' + (sebab ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b><small>' + nota + (sebab ? ' · ' + t(sebab) : '') + '</small></span>' + (kanan ? '<em style="white-space:nowrap;font-style:normal;margin-left:auto;text-align:right;font-weight:700">' + kanan + '</em>' : '') + '</button>'; }
  function lapor(r) { if (!(r.ok && r.senyap) && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  function nama(s) { return String(s).replace(/^Menteri /, ''); }
  function bahagian(p) {
    try {
      var k = M.keadaan(p); if (!k || !k.pm || !k.senarai.length) { return ''; } var h = '<div id="kad-sasaran"><h3 class="mof-h">🎯 <span>Sasaran tahun</span> ' + no(k.tahun) + '</h3><p class="note">' + t(k.boleh ? 'Ketik satu menteri dan pilih 1 hingga 3 sasaran. Lebih banyak sasaran, lebih perlahan.' : 'Sasaran sudah dimuktamadkan. Ketik menteri untuk bertindak.') + '</p>';
      k.senarai.forEach(function (m) {
        var y = m.y, n = y ? y.maju : 0; h += '<button type="button" class="pdk-o' + (buka === m.port ? ' is-on' : '') + '" aria-expanded="' + (buka === m.port) + '" data-ssm="buka:' + esc(m.port) + '"><i aria-hidden="true">' + (n >= 100 ? '✅' : m.lewat ? '⚠️' : '🎯') + '</i><span style="flex:1"><b>' + t(nama(m.port)) + '</b><small>' + no(m.nama) + ' · KPI ' + no(m.kpi) + '</small></span><em style="font-style:normal;font-weight:700;margin-left:auto">' + (y ? no(n + '%') : t('Belum dipilih')) + '</em></button>';
        if (buka !== m.port) { return; } h += '<div style="padding:4px 0 8px 12px;border-left:3px solid var(--border)">';
        if (k.boleh) { h += m.t.map(function (z) { return '<button type="button" class="pdk-o' + (z.on ? ' is-on' : '') + '" aria-pressed="' + z.on + '" data-ssm="pilih:' + esc(m.port) + ':' + z.i + '"><i aria-hidden="true">' + (z.on ? '✔' : '＋') + '</i><span><b>' + t(z.nama) + '</b><small>' + t(z.susah) + '</small></span><em style="font-style:normal;font-weight:700;margin-left:auto">' + t('Ganjaran +' + z.ganjar) + '</em></button>'; }).join(''); } else { h += m.t.filter(function (z) { return z.on; }).map(function (z) { return kv(t(z.nama), t(z.susah)); }).join(''); }
        if (y) { h += bar('Kemajuan', n) + m.buat.map(function (b) { return op('buat:' + m.port + ':' + b.id, b.ikon, t(b.nama), t(b.nota), b.ap ? no(b.ap + ' AP') : b.rizab ? no('RM ' + b.rizab + 'b') : '', b.sebab); }).join(''); } h += '</div>';
      });
      if (k.krisis) { h += '<h3 class="mof-h">' + k.krisis.ikon + ' <span>Tugas kecemasan</span>: ' + t(k.krisis.nama) + '</h3><p class="note">' + t('Pilih paling banyak dua menteri. 1 AP setiap seorang.') + '</p>' + k.krisis.l.map(function (z) { return op('tugas:' + z.port, z.padan === 'baik' ? '🟢' : z.padan === 'sesuai' ? '🟡' : '⚪', t(nama(z.port)), t(z.padan === 'baik' ? 'Sangat sesuai' : z.padan === 'sesuai' ? 'Sesuai' : 'Kurang sesuai'), t('Krisis −' + z.n), k.krisis.sudah.indexOf(z.port) >= 0 ? 'Sudah ditugaskan.' : k.krisis.sudah.length >= 2 ? 'Paling banyak dua menteri.' : ''); }).join(''); }
      if (k.lapor) { h += '<details><summary><b>📜 <span>Laporan tahun</span> ' + no(k.lapor.tahun) + '</b></summary>' + k.lapor.l.map(function (z) { return kv((z.ok ? '✅ ' : '❌ ') + t(nama(z.p)), no(z.maju + '%')); }).join('') + kv(t('Populariti'), no((k.lapor.pop >= 0 ? '+' : '−') + Math.abs(k.lapor.pop))) + kv(t('Tadbir Urus'), no((k.lapor.rating >= 0 ? '+' : '−') + Math.abs(k.lapor.rating))) + '</details>'; } return h + '</div>';
    } catch (e) { return ''; }
  }
  function kad(p) {
    try { var k = M.keadaan(p); if (!k || k.pm) { return ''; } return '<section class="card" id="kad-sasaran-saya" data-ss-k="' + k.maju + '%"><h2 class="card__title" style="margin:0 0 4px">🎯 <span>Sasaran daripada PM</span></h2>' + kv(t(k.nama), t(k.susah)) + bar('Kemajuan', k.maju) + op('usaha', '💪', t('Tumpukan kerja pada sasaran'), t('Kemajuan +12'), no(M.CONFIG.SAYA.ap + ' AP'), k.sebab) + '<p class="note">' + t('Dinilai pada bulan 12. Gagal dua tahun berturut-turut: anda berisiko digugurkan.') + '</p></section>'; } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-ssm]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-ssm').split(':'); if (x[0] === 'buka') { buka = buka === x[1] ? null : x[1]; U().render(); return; }
    lapor(x[0] === 'pilih' ? M.pilih(x[1], x[2]) : x[0] === 'buat' ? M.buat(x[1], x[2]) : x[0] === 'tugas' ? M.tugas(x[1]) : M.usaha());
  });
  W.NusaSasaranMenteriUI = { bahagian: bahagian, kad: kad };
})(window);
