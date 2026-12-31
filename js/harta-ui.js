/* ==========================================================================
   Nusa Politik — js/harta-ui.js   (v8.13)
   Tab "💰 Harta": kekayaan, katalog aset (beli / jual), kurungan cukai dan Pengisytiharan Harta SPRM (modal wajib).
   Bergantung pada js/harta.js, js/save.js dan W.NusaUI (modal, toast, render, esc, fmt) daripada js/app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var H = W.MyPolitikHarta, S = W.MyPolitikSave;
  if (!H || !S) { return; }
  var sibuk = false, kat0 = '';

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }

  function pasangGaya() {
    if (!W.document || W.document.getElementById('ht-gaya')) { return; }
    var g = W.document.createElement('style'); g.id = 'ht-gaya';
    g.textContent =
      '.ht-aset{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px;margin-top:10px;border:1px solid var(--border,#2E333F);border-radius:12px;background:var(--bg-elev-1,#161922)}' +
      '.ht-aset.is-milik{border-color:var(--gold,#F2B705)}.ht-aset b{display:block}.ht-aset small{display:block;color:var(--text-muted,#A3A9B8)}' +
      '.ht-btn{min-height:40px;padding:6px 14px;border-radius:10px;border:1px solid var(--gold,#F2B705);background:var(--gold,#F2B705);color:#111;font:700 .85rem inherit;font-family:inherit;cursor:pointer}' +
      '.ht-btn--jual{background:transparent;color:var(--text)}[data-ht-amanah] .pd3-o.is-on{background:var(--pilih,#FFF1A8);color:var(--pilih-t,#111)}.ht-btn:disabled{opacity:.45;cursor:not-allowed}' +
      '.ht-tunggu{border:2px solid var(--gold,#F2B705);border-radius:12px;padding:12px 14px;margin-top:10px;background:rgba(242,183,5,.1)}' +
      '.ht-jadual{width:100%;border-collapse:collapse;font-size:.82rem}.ht-jadual th,.ht-jadual td{text-align:left;padding:4px 6px;border-bottom:1px solid var(--border,#2E333F)}.ht-jadual td.r,.ht-jadual th.r{text-align:right}' +
      '.ht-bar{height:7px;background:var(--bg-elev-3,#262A34);border-radius:9px;overflow:hidden;margin-top:4px}.ht-bar i{display:block;height:100%;background:var(--gold,#F2B705)}.ht-bar i.is-bahaya{background:#FF5468}';
    W.document.head.appendChild(g);
  }

  function kv(l, n) { return '<div class="kv"><span>' + l + '</span><b>' + n + '</b></div>'; }

  /** v17.05: peristiwa aset, gaya hidup pemimpin, pemegang amanah. */
  function tambahan(p) {
    var x = H.acara(p), g = H.gaya(p), k = H.konflik(p), h = '';
    if (x) { h += '<section class="card" data-ht-acara><h3 class="card__title" style="margin:0 0 4px">' + x.ikon + ' <span><span>' + esc(x.aset.nama) + '</span>: <span>' + esc(x.tajuk) + '</span></span></h3><p>' + esc(x.isi) + '</p>' + x.pilih.map(function (z) { return '<button type="button" class="pd3-o" data-act="harta-acara" data-id="' + z.id + '"' + (z.boleh ? '' : ' disabled') + '><i aria-hidden="true">' + z.ikon + '</i><span><b>' + z.nama + '</b><small>' + z.kesan + '</small></span>' + (z.kos ? '<em data-i18n-skip>' + rm(z.kos) + '</em>' : '') + '</button>'; }).join('') + '</section>'; }
    if (g.n >= 3) { h += '<section class="card" data-ht-gaya><h3 class="card__title" style="margin:0 0 4px">📰 <span>Gaya hidup pemimpin</span></h3>' + kv('Perhatian rakyat', g.nilai + '%') + '<div class="ht-bar"><i class="' + (g.tinggi ? 'is-bahaya' : '') + '" style="width:' + g.nilai + '%"></i></div>' + kv('Aset mewah dimiliki', g.n) + '<p class="note">' + (g.kena ? (g.kerajaan ? 'Populariti kerajaan −1 sebulan.' : 'Reputasi −1 setiap tiga bulan.') : 'Jika anda wakil rakyat atau menteri, 4 aset mewah ke atas menjejaskan sokongan.') + '</p></section>'; }
    if (k.ada || k.amanah) { h += '<section class="card" data-ht-amanah><h3 class="card__title" style="margin:0 0 4px">⚖️ <span>Perniagaan dan jawatan kerajaan</span></h3><button type="button" class="pd3-o' + (k.amanah ? ' is-on' : '') + '" data-act="harta-amanah" data-id="ya" aria-pressed="' + k.amanah + '"><i aria-hidden="true">📜</i><span><b>Serah kepada pemegang amanah</b><small>Tiada konflik kepentingan · pendapatan −20%</small></span></button><button type="button" class="pd3-o' + (k.amanah ? '' : ' is-on') + '" data-act="harta-amanah" data-id="tidak" aria-pressed="' + !k.amanah + '"><i aria-hidden="true">🙈</i><span><b>Urus sendiri</b><small>Risiko SPRM +2 sebulan</small></span></button></section>'; }
    return h;
  }
  /** Kandungan panel tab Harta. */
  function panel(p) {
    pasangGaya();
    var r = H.ringkasan(p), kat = H.katalog(p), h = '';
    h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">💰 Harta &amp; Aset Peribadi</h2><p class="note">Simulasi: tidak mewakili peraturan cukai atau SPRM sebenar.</p>' +
      kv('Tunai', rm(r.tunai)) + kv('Nilai aset', rm(r.nilaiAset)) + (r.kewangan ? kv('Bank dan saham (bersih pinjaman)', rm(r.kewangan)) : '') + kv('Kekayaan bersih', rm(r.bersih)) +
      kv('Kadar cukai (kurungan)', Math.round(r.kadar * 100) + '%') + kv('Cukai terkumpul', rm(r.cukaiTerkumpul + r.tertunggak)) +
      kv('Kesan pasif sebulan', (r.pasif.ip ? '+' + NusaIP(r.pasif.ip) + ' IP' : '') + (r.pasif.ip && r.pasif.stress ? ', ' : '') + (r.pasif.stress ? 'Stress -' + r.pasif.stress : '') + (!r.pasif.ip && !r.pasif.stress ? 'tiada' : '')) +
      kv('Sewa hartanah sebulan', rm(r.pasif.sewa)) + (r.pasif.niaga ? kv('Perniagaan sebulan (anggaran)', rm(r.pasif.niaga)) : '') +
      kv('Kos penyelenggaraan sebulan', rm(r.pasif.kos)) +
      kv('Peluang krisis politik', r.pasif.imej ? Math.round((1 - r.pasif.imej) * 100) + '% daripada asas' : '100% asas') +
      (W.MyPolitikSPRM ? kv('Risiko SPRM (Harta › ⚖️ Integriti)', W.MyPolitikSPRM.risiko(p) + ' / 100') : '') +   // v14.47: meter tunggal
      kv('Pengisytiharan seterusnya', r.menunggu ? 'menunggu jawapan' : 'dalam ' + r.bulanBaki + ' bulan');
    if (r.menunggu) {
      h += '<div class="ht-tunggu" role="alert"><b>📋 Pengisytiharan Harta SPRM wajib</b><p style="margin:4px 0 8px">' + (r.menunggu.sebab === 'kerajaan' ? 'Anda dilantik ke jawatan kerajaan.' : 'Tiba masa pengisytiharan tahunan.') +
        ' Bulan tidak boleh dimajukan sehingga anda menjawab.</p><button type="button" class="ht-btn" data-act="harta-isytihar">Buat Pengisytiharan</button></div>';
    }
    h += '</section>' + tambahan(p) + '<section class="card"><h3 class="card__title" style="margin:0 0 4px">Katalog aset</h3>';
    h += '<div class="tn-seg" role="tablist" aria-label="Kategori aset" style="flex-wrap:wrap">' + H.KATEGORI.map(function (z) { var n = kat.filter(function (a) { return a.jenis === z[0] && a.milik; }).length, on = z[0] === (kat0 || 'hartanah'); return '<button type="button" role="tab" class="tn-seg__b' + (on ? ' is-on' : '') + '" aria-selected="' + on + '" data-act="harta-kat" data-id="' + z[0] + '">' + z[1] + ' <span>' + z[2] + '</span>' + (n ? '<i data-i18n-skip>' + n + '</i>' : '') + '</button>'; }).join('') + '</div>';
    kat.forEach(function (a) {
      if ((a.naikDari && !a.milik && !a.naik) || a.jenis !== (kat0 || 'hartanah')) { return; }
      h += '<div class="ht-aset' + (a.milik ? ' is-milik' : '') + '"><div><b>' + a.ikon + ' ' + '<span>' + esc(a.nama) + '</span> · <span data-i18n-skip>' + rm(a.milik ? a.nilai : a.harga) + '</span></b>' + (a.milik && a.nilai !== a.harga ? '<small>' + (a.nilai > a.harga ? '📈 <span>Nilai naik</span> ' : '📉 <span>Nilai turun</span> ') + '<span data-i18n-skip>' + Math.abs(Math.round((a.nilai / a.harga - 1) * 100)) + '%</span></small>' : '') + (a.pend ? '<small><span>Pendapatan sebulan</span> <span data-i18n-skip>' + rm(a.pend[0] * (a.cawangan ? 2 : 1)) + ' – ' + rm(a.pend[1] * (a.cawangan ? 2 : 1)) + '</span></small>' : '') + (a.musim ? '<small><span>Musim buah</span> <span data-i18n-skip>+' + rm(a.musim.myr) + '</span></small>' : '') + (a.belia ? '<small><span>Belia</span> <span data-i18n-skip>+' + a.belia + '</span></small>' : '') + (a.mewah ? '<small>✨ <span>Aset mewah: menarik perhatian rakyat</span></small>' : '') + '<small>' + esc(a.huraian) + '</small>' + (a.sewa ? '<small>Sewa ' + rm(a.sewa) + ' sebulan · bersih +' + rm(a.sewa - a.kos) + ' sebulan</small>' : '') + (a.kos ? '<small>Penyelenggaraan ' + rm(a.kos) + ' sebulan' + (a.milik ? ' · jual ' + rm(a.jual) : '') + '</small>' : a.milik ? '<small><span>Harga jual</span> <span data-i18n-skip>' + rm(a.jual) + '</span></small>' : '') +
        (!a.milik && a.sebab ? '<small>' + esc(a.sebab) + '</small>' : '') + (a.naik ? '<small>Naik taraf: bayar beza ' + rm(a.beza) + ' (aset lama diganti).</small>' + (a.naikSebab ? '<small>' + esc(a.naikSebab) + '</small>' : '') : '') + '</div>' +
        (a.milik ? '<button type="button" class="ht-btn ht-btn--jual" data-act="harta-jual" data-id="' + a.id + '">Jual</button>' : a.naik ? '<button type="button" class="ht-btn" data-act="harta-naik" data-id="' + a.id + '"' + (a.bolehNaik ? '' : ' disabled') + '>Naik taraf</button>' : '<button type="button" class="ht-btn" data-act="harta-beli" data-id="' + a.id + '"' + (a.boleh ? '' : ' disabled') + '>Beli</button>') + '</div>';
    });
    h += '</section><section class="card"><h3 class="card__title" style="margin:0 0 4px">Kurungan cukai (kekayaan bersih, tahunan)</h3><table class="ht-jadual"><tr><th>Kekayaan bersih</th><th class="r">Kadar marginal</th></tr>';
    H.KURUNGAN.forEach(function (k) {
      h += '<tr><td>' + (k.dari === 0 ? 'Hingga ' + rm(k.hingga) : k.hingga > 1e12 ? 'Melebihi ' + rm(k.dari) : rm(k.dari + 1) + ' hingga ' + rm(k.hingga)) + '</td><td class="r">' + Math.round(k.kadar * 100) + '%</td></tr>';
    });
    h += '</table><p class="note" style="margin-top:8px">Cukai dikumpul 1/12 setiap bulan dan dilunaskan semasa pengisytiharan.</p></section>';
    return W.NusaKewangan_UI ? W.NusaKewangan_UI.bungkus(p, h) : h;   // v14.39: sub-tab Aset / Bank / Saham / Pendapatan
  }

  function opsi(o) {
    return '<li><button type="button" class="acara__opsi' + (o.id === 'telus' ? ' is-utama' : '') + '" data-pilih="' + o.id + '"><b>' + esc(o.label) + '</b><small class="acara__kesan">' + esc(o.ringkas) + '</small></button></li>';
  }

  /** Modal wajib Pengisytiharan Harta SPRM. Pulang true jika dijawab. */
  async function isytihar() {
    var u = U(); if (!u || !u.modal || sibuk) { return false; }
    var p = S.loadPlayer(), m = p && H.menunggu(p); if (!m) { return false; }
    sibuk = true;
    try {
      for (var cuba = 0; cuba < 3; cuba++) {
        p = S.loadPlayer(); if (!H.menunggu(p)) { return true; }
        var r = H.ringkasan(p), ops = H.pilihanDeklarasi(p);
        var id = await u.modal({ tajuk: '📋 Pengisytiharan Harta SPRM',
          isi: '<p>' + (m.sebab === 'kerajaan' ? 'Anda dilantik ke jawatan kerajaan. ' : 'Tiba masa pengisytiharan tahunan. ') + 'Pengisytiharan ini wajib.</p>' +
            '<p class="note" style="font-size:.82rem">Kekayaan bersih anda ' + rm(r.bersih) + ' (tunai ' + rm(r.tunai) + ' dan aset ' + rm(r.nilaiAset) + '). Cukai terkumpul ' + rm(r.cukaiTerkumpul + r.tertunggak) + '.</p><ul class="acara__pil">' + ops.map(opsi).join('') + '</ul>', butang: [] });
        if (!id) { continue; }
        var res = H.isytihar(id);
        u.toast(res.ok ? res.mesej : res.ralat, res.ok ? 'ok' : 'ralat');
        if (u.render) { u.render(); }
        if (res.ok) { return true; }
      }
      return false;
    } finally { sibuk = false; }
  }

  function aksi(act, el) {
    var id = el && el.getAttribute ? el.getAttribute('data-id') : null, u = U(), r;
    if (act === 'harta-kat') { kat0 = id; if (u && u.render) { u.render(); } return; }
    if (act === 'harta-acara') { r = H.jawabAcara(id); } else if (act === 'harta-amanah') { r = H.tukarAmanah(id === 'ya'); }
    else if (act === 'harta-beli') { r = H.beli(id); }
    else if (act === 'harta-jual') { r = H.jual(id); }
    else if (act === 'harta-naik') { r = H.naikTaraf(id); }
    else if (act === 'harta-isytihar') { isytihar(); return; }
    if (r) { if (u) { u.toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); if (u.render) { u.render(); } } }
  }

  /** Dipanggil selepas setiap bulan / semasa memuatkan halaman: buka pengisytiharan yang menunggu. */
  async function selepasBulan() { return isytihar(); }

  W.NusaHarta_UI = { panel: panel, isytihar: isytihar, aksi: aksi, selepasBulan: selepasBulan };
})(typeof window !== 'undefined' ? window : globalThis);
