/* ==========================================================================
   Nusa Politik — js/parti-kecil-ui.js   (v16.82, mockup v16-parti-kecil dipersetujui)
   Kad "Pelan PRU parti" dalam Tindakan › Parti: unjuran, pelan bertanding, kerusi sasaran, tahap dan kubu setiap negeri. Logik: js/parti-kecil.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikPartiKecil, S = W.MyPolitikSave, D = W.document, pilih = '', minta = false; if (!K || !S) { return; } var C = K.CONFIG;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(n).toLocaleString('en'); }
  function tn(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
  function br(a, b, neg) { return '<p class="pse-r"><span>' + a + '</span><b' + (neg ? ' class="ptm-n"' : '') + '>' + b + '</b></p>'; }
  function kad(p) {
    try {
      if (!K.presiden(p)) { return ''; } var u = K.unjuran(p), z = u.pecahan, k = K.kitar(p), q = K.pelanKini(p), eU = K.semakUmum(p), KP = W.MyPolitikKewanganParti, dn = KP ? KP.ambil(p).dana : 0, ng = K.ringkasNegeri(p), l = K.sasaran(p), KS = W.MyPolitikKerusiParti, d = KS && KS.dataSegera ? KS.dataSegera() : null;
      if (!d && !minta && KS && KS.muat) { minta = true; KS.muat().then(function () { if (U().render) { U().render(); } }); }
      var h = '<section class="card pse pkc" data-pkc-kad><h2 class="card__title" style="margin:0 0 4px">🔭 Pelan PRU parti</h2>' +
        '<p class="pse-r"><span>Unjuran kerusi Parlimen</span><b><span data-i18n-skip>' + (u.rendah === u.tinggi ? u.rendah : u.rendah + ' – ' + u.tinggi) + '</span></b></p><div class="pse-m"><i style="width:' + Math.min(100, u.tinggi / 112 * 100) + '%;background:#0F6B3E"></i></div><p class="note">112 kerusi diperlukan untuk membentuk kerajaan sendiri.</p>' +
        '<details><summary><b>Dari mana angka ini</b></summary>' + br('Kekuatan parti', tn(u.asas)) + br('Gerakan Parti Negeri', tn(z.gerakan)) + br('Kubu', tn(z.kubu)) + br('Hasil PRU lepas', tn(z.momentum)) + (z.balas ? br('Parti besar melawan balik', tn(z.balas), true) : '') + (z.sasar ? br('Kerusi sasaran', tn(Math.round(z.sasar * C.SASAR.kadar))) : '') + (u.lemah ? br('Negeri paling lemah', '<span data-i18n-skip>' + esc(u.lemah) + '</span>', true) : '') + '</details>';
      h += '<h3>🎯 Pelan bertanding</h3>' + (q ? '<p class="note"><span>Pelan sudah dipilih untuk PRU ini.</span></p>' : '<p class="note"><span>Dibayar daripada dana parti</span>: <b data-i18n-skip>' + rm(dn) + '</b>' + (eU ? '. <span>🔒 ' + esc(eU) + '</span>' : '') + '</p>') + Object.keys(C.PELAN).map(function (id) {
        var x = C.PELAN[id], on = !!q && q.id === id, n = on ? q.bil : K.bilPelan(p, id), e = q ? '' : K.semakPelan(p, id); return '<button type="button" class="pse-o" data-pkc="pelan:' + id + '" aria-pressed="' + on + '"' + (q || e ? ' disabled' : '') + '><b>' + x.ikon + ' <span>' + x.nama + '</span></b><em data-i18n-skip>' + rm(n * C.KOS) + '</em><small><span>' + n + ' kerusi</span> · <span>undi ' + tn(x.undi) + ' setiap kerusi</span></small></button>';
      }).join('') + (p.parti === 'PSENDIRI' ? '<p class="note">Parti sendiri hanya boleh bertanding di Bahagian yang sudah dibuka.</p>' : '');
      h += '<h3>📍 <span>Kerusi sasaran</span> <span data-i18n-skip>' + l.length + ' / ' + C.SASAR.bil + '</span></h3><p class="note">Jentera terbaik dihantar ke kerusi ini: undi +' + C.SASAR.undi + '.</p>';
      if (d) {
        h += l.map(function (c) { return '<div class="pkc-s"><div><b data-i18n-skip>' + esc(c + ' ' + d.parlimen[c].nama) + '</b><small>Sokongan ' + K.sokongan(p, c) + '%</small></div>' + (eU ? '' : '<button type="button" class="btn btn--sm" data-pkc="buang:' + c + '">Buang</button>') + '</div>'; }).join('');
        if (!eU && l.length < C.SASAR.bil) {
          var g = {}, cl = K.calon(p) || []; if (pilih && !cl.some(function (z) { return z.kod === pilih; })) { pilih = ''; } cl.forEach(function (c) { (g[c.negeri] = g[c.negeri] || []).push(c); });
          h += '<div class="pkc-p"><select data-pkc-pilih aria-label="Kerusi sasaran"><option value="">Pilih kawasan</option>' + Object.keys(g).sort(function (a, b) { return (b === p.negeri) - (a === p.negeri) || (a < b ? -1 : 1); }).map(function (n) { return '<optgroup label="' + esc(n) + '">' + g[n].map(function (c) { return '<option value="' + c.kod + '"' + (c.kod === pilih ? ' selected' : '') + ' data-i18n-skip>' + esc(c.kod + ' ' + c.nama) + ' · ' + c.sokong + '%</option>'; }).join('') + '</optgroup>'; }).join('') + '</select><button type="button" class="btn btn--sm btn--primary" data-pkc="tambah"' + (pilih ? '' : ' disabled') + '>Tambah</button></div><button type="button" class="btn btn--sm btn--block" style="margin-top:8px" data-pkc="cadang">✨ <span>Isi dengan kerusi paling kuat</span></button>';
        }
      } else { h += '<p class="note">Memuat senarai kawasan…</p>'; }
      h += '<h3>🏰 Kubu dan had Gerakan</h3>' + ng.slice(0, 4).map(function (n) { return barisN(n); }).join('') + (ng.length > 4 ? '<details><summary><b>Negeri lain</b></summary>' + ng.slice(4).map(barisN).join('') + '</details>' : '') + '<details><summary><b>Peraturan</b></summary>' +
        br('Menang 1 kerusi di negeri itu', 'Had +20') + br('Menang 5 kerusi', 'Had +25') + br('Memerintah negeri itu', 'Had +30') + br('Menang 2 PRU berturut-turut', 'Kubu +5') + br('Kubu paling tinggi', '+' + C.KUBU.maks) + '<p class="note">Selepas ' + C.BALAS.had + ' kerusi, BN, PH dan PN menumpukan jentera di kubu anda.</p></details>';
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function barisN(n) { return '<p class="pse-r"><span><span data-i18n-skip>' + esc(n.nama) + '</span>' + (n.n ? ' · <span>' + n.n + ' kerusi</span>' : '') + '</span><b>' + (n.kubu ? '<span>Kubu</span> <span data-i18n-skip>+' + n.kubu + '</span> · ' : '') + '<span>Had</span> <span data-i18n-skip>+' + n.had + '</span></b></p>'; }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pkc]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pkc').split(':');
    if (a[0] === 'pelan') { var p = S.loadPlayer(), n = K.bilPelan(p, a[1]), x = C.PELAN[a[1]]; if (U().modal && !(await U().modal({ tajuk: x.ikon + ' ' + x.nama, isi: '<p>' + 'Parti bertanding di ' + n + ' kerusi.' + '</p><p><span>Dana parti</span>: <b data-i18n-skip>−' + rm(n * C.KOS) + '</b></p><p class="note">Pelan tidak boleh ditukar sehingga PRU selesai.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Pilih pelan ini', nilai: true, kelas: 'btn--gold' }] }))) { return; } lapor(K.pilihPelan(a[1])); }
    else if (a[0] === 'tambah') { var r = K.tambahSasaran(pilih); pilih = ''; lapor(r); } else if (a[0] === 'buang') { lapor(K.buangSasaran(a[1])); } else if (a[0] === 'cadang') { lapor(K.cadangSasaran()); }
  });
  D.addEventListener('change', function (ev) { var t = ev.target; if (t && t.hasAttribute && t.hasAttribute('data-pkc-pilih')) { pilih = t.value; var b = D.querySelector('[data-pkc="tambah"]'); if (b) { b.disabled = !pilih; } } });
  W.NusaPartiKecilUI = { kad: kad };
})(window);
