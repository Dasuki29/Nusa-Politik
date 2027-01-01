/* ==========================================================================
   Nusa Politik — js/pendidikan-ui.js   (v13.13; v14.76: Pendidikan diperluas)
   Kad "🎓 Pendidikan" di tab Profil (logik dalam js/pendidikan.js).
   v14.76: sejarah ijazah (tahap, bidang, institusi), kelebihan, bahasa, gelaran akademik, pendidikan anak (Keluarga),
   peristiwa pengajian, topik tesis, modal sambung belajar (bidang, institusi, mod, ijazah kilang), kursus & bahasa, biasiswa anak kawasan.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikPendidikan, S = W.MyPolitikSave;
  if (!M || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rm(n) { return 'RM ' + Number(n || 0).toLocaleString('en'); }
  function U() { return W.NusaUI || {}; }
  function kv(k, v) { return '<div class="kv"><span>' + k + '</span><b>' + v + '</b></div>'; }
  function titik(n) { var s = ''; for (var i = 0; i < 3; i++) { s += i < n ? '●' : '○'; } return s; }
  function anak(p) {
    try {
      var K = W.MyPolitikKeluarga, k = K && K.getK ? K.getK(p) : null; if (!k || !k.anak) { return []; }
      return k.anak.map(function (a) { var u = (parseInt(p.tahun, 10) || 0) - a.lahir; return { nama: a.nama, umur: u, tahap: a.tahap, didik: a.didik }; }).filter(function (a) { return a.umur >= 7; });
    } catch (e) { return []; }
  }
  function kad(p) {
    try {
      if (p.tamat) { return ''; }
      var r = M.ringkasan(p), C = M.CONFIG, h = '<section class="card pdk-kad"><h2 class="card__title" style="margin:0 0 4px">🎓 Pendidikan</h2>';
      h += '<p class="pdk-tahap"><b>' + esc(r.ikon) + ' ' + esc(r.nama) + '</b>' + (r.dr ? ' <span class="badge">Dr.</span>' : '') + (r.kilang ? ' <span class="badge" title="Universiti meragukan">⚠️</span>' : '') + '</p>';
      // sejarah ijazah
      if (r.ijazah.length) { h += r.ijazah.slice().reverse().map(function (x) { return kv(esc(x.ikon) + ' ' + esc(x.tahap) + ' · ' + esc(x.bidang), (x.kilang ? '⚠️ ' : '') + esc(x.inst)); }).join(''); }
      if (r.terbongkar) { h += '<p class="note">📰 Ijazah meragukan terbongkar pada ' + r.terbongkar.bulan + '/' + r.terbongkar.tahun + '.</p>'; }
      // peristiwa
      if (r.peristiwa) {
        h += '<div class="pdk-pe"><b>' + esc(r.peristiwa.ikon) + ' ' + esc(r.peristiwa.tajuk) + '</b><p class="note" style="margin:2px 0 6px">' + esc(r.peristiwa.teks) + '</p>' +
          r.peristiwa.pilihan.map(function (x) { return '<button type="button" class="btn btn--sm btn--ghost" data-pdk="pe" data-v="' + esc(x.id) + '">' + esc(x.label) + '</button> <small class="note">' + esc(x.nota) + '</small>'; }).join('<br>') + '</div>';
      }
      /* v16.72 (baris 210): siasatan ijazah palsu dan golongan terpelajar */
      if (r.siasat) {
        var SI = M.PDK.SIASAT, bk = r.siasat.hingga - ((parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1)), op = function (v, ik, nm, nt) { return '<button type="button" class="pdk-o" data-pdk="siasat" data-v="' + v + '"><i aria-hidden="true">' + ik + '</i><span><b>' + nm + '</b><small>' + nt.map(function (z) { return '<span>' + z + '</span>'; }).join(' · ') + '</small></span></button>'; };
        h += '<div class="pdk-pe"><b>📰 <span>Ijazah anda tiada dalam rekod</span></b><p class="note" style="margin:2px 0 6px"><span>Lembaga Disiplin parti meminta penjelasan.</span> <span>Baki masa: ' + bk + ' bulan.</span></p>' +
          op('mengaku', '🙇', 'Mengaku dan buang gelaran', ['Amaran', 'Reputasi ' + SI.mengaku.reputasi]) + op('peguam', '⚖️', 'Upah peguam', [rm(SI.peguam.myr), 'Peluang ' + Math.round(SI.peguam.peluang * 100) + '%', 'Gagal: digantung ' + SI.salah.bulan + ' bulan']) + op('sijil', '📄', 'Tunjuk sijil palsu', ['Peluang ' + Math.round(SI.sijil.peluang * 100) + '%', 'Gagal: hukuman berganda']) + '</div>';
      }
      var tp = r.terpelajar; h += '<h3 class="pkr-h">🧠 <span>Sokongan Golongan Terpelajar</span></h3><div class="loy__row"><div class="loy__label"><span>Sokongan</span><b data-i18n-skip>' + tp.nilai + ' / 100</b></div><div class="progress progress--sm" role="progressbar" aria-label="Sokongan" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + tp.nilai + '"><div class="progress__bar" style="width:' + tp.nilai + '%"></div></div></div>' +
        '<p class="note">' + tp.butir.map(function (z) { return '<span>' + esc(z.nama) + '</span> <b data-i18n-skip>' + (z.n > 0 ? '+' : '−') + Math.abs(z.n) + '</b>'; }).join(' · ') + '</p><p class="note">' + (tp.nilai >= M.PDK.TERPELAJAR.ambang ? '✅ ' : '🔒 ') + '<span>Pada ' + M.PDK.TERPELAJAR.ambang + ' ke atas: undi bandar +' + M.PDK.TERPELAJAR.undi + '%, debat Dewan +' + Math.round(M.PDK.TERPELAJAR.debat * 100) + '% dan jemputan ceramah universiti.</span></p>';
      if (r.kilang && !r.siasat) { h += kv('⚠️ <span>Risiko ijazah palsu terbongkar</span>', '<span>' + r.risikoPalsu + '% setahun</span>'); }
      // sedang belajar
      if (r.belajar) {
        var w = Math.round(r.belajar.bulan / r.belajar.jumlah * 100), bi = r.belajarInfo || {};
        h += '<div class="loy__row"><div class="loy__label"><span>' + esc(r.belajar.nama) + ' · ' + esc(bi.bidang || '') + ' (' + esc(bi.inst || '') + (bi.mod === 'jauh' ? ', jarak jauh' : '') + ')</span><b>' + r.belajar.bulan + ' / ' + r.belajar.jumlah + ' bulan</b></div>' +
          '<div class="progress progress--sm" role="progressbar" aria-label="' + esc(r.belajar.nama) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + w + '"><div class="progress__bar" style="width:' + w + '%"></div></div></div>';
        if (bi.topik) { h += '<p class="note">📄 Tesis: ' + esc(bi.topik) + (bi.viva === 'betul' ? ' · pembetulan selepas viva' : bi.viva === 'gagal' ? ' · tulis semula selepas viva gagal' : ' · viva pada bulan akhir') + '</p>'; }
        if (r.perluTopik) {
          h += '<div class="pdk-pe"><b>📄 Pilih topik tesis</b><p class="note" style="margin:2px 0 6px">Topik diterbitkan sebagai buku (Reputasi +1), tetapi viva boleh meminta pembetulan (25%) atau gagal (5%). Tanpa topik: tamat seperti biasa.</p>' +
            r.topik.map(function (t, i) { return '<button type="button" class="btn btn--sm btn--ghost" data-pdk="topik" data-v="' + i + '">' + esc(t) + '</button>'; }).join(' ') + '</div>';
        }
        h += '<button type="button" class="btn btn--sm btn--ghost" style="margin-top:6px" data-pdk="tangguh">⏸️ Tangguh pengajian</button>';
      }
      // kelebihan
      var kl = [];
      r.bidangDimiliki.forEach(function (b) { kl.push(kv(esc(b.ikon) + ' ' + esc(b.nama), esc(b.kelebihan))); });
      r.instDimiliki.forEach(function (i) { kl.push(kv(esc(i.ikon) + ' ' + esc(i.nama), esc(i.kelebihan))); });
      if (r.bonusLobi) { kl.push(kv('🏛️ Lobi portfolio', '+' + r.bonusLobi + '%')); }
      if (r.bonusDebat) { kl.push(kv('🎙️ Debat Dewan', '+' + r.bonusDebat + '%')); }
      if (r.bonusLantikan) { kl.push(kv('🌐 Pencalonan PRU', '+' + r.bonusLantikan + '%')); }
      if (kl.length) { h += '<h3 class="pkr-h">Kelebihan</h3>' + kl.join(''); }
      // bahasa
      h += '<h3 class="pkr-h">🗣️ Bahasa</h3>' + kv('Inggeris <span class="pdk-t">' + titik(r.bahasa.inggeris) + '</span> · Mandarin <span class="pdk-t">' + titik(r.bahasa.mandarin) + '</span> · Tamil <span class="pdk-t">' + titik(r.bahasa.tamil) + '</span>', r.kursus ? 'sedang kursus' : '');
      // gelaran akademik
      var gl = []; M.profMilik(p).forEach(function (z) { gl.push(z.ikon + ' <span>' + z.nama + '</span> <span data-i18n-skip>(' + z.awal + ')</span>'); }); if (r.kehormat) { gl.push('🎖️ Doktor Kehormat'); } if (r.akademik.adjung) { gl.push('🎓 Profesor Adjung'); } if (r.akademik.felo) { gl.push('🏅 Felo Kehormat'); } if (r.akademik.procanselor) { gl.push('🏛️ Pro-Canselor'); }
      if (gl.length) { h += '<h3 class="pkr-h">🏅 Gelaran akademik</h3><p class="note">' + gl.join(' · ') + '</p>'; }
      h += '<details class="pg-det" data-pdk-prof><summary><span>📐 <span>Cara mendapat gelaran profesional</span></span></summary><ol class="um-l"><li>Ambil ijazah dalam bidang yang betul. Tekan Sambung atau Ijazah kedua.</li><li>Capai umur 26 tahun.</li><li>Butang ujian muncul di bawah. Lulus, dan gelaran muncul di hadapan nama anda.</li></ol>' + M.PROF.map(function (z) { return kv(z.ikon + ' <b data-i18n-skip>' + z.awal + '</b> <span>' + z.nama + '</span>', M.ir(p, z.kod) ? '✅ <span>Dimiliki</span>' : M.irAda(p, z.kod) ? '📝 <span>Boleh ambil ujian</span>' : z.bidang.map(function (b) { var B = M.BIDANG.filter(function (q) { return q.kod === b; })[0]; return '<span>' + (B ? B.nama : b) + '</span>'; }).join(' / ')); }).join('') + '<p class="note">Ujian: ' + M.IR.ap + ' AP dan RM ' + M.IR.myr.toLocaleString('en') + '.</p></details>';   // v17.10 (baris 375)
      // anak
      var an = anak(p);
      if (an.length) { h += '<h3 class="pkr-h">👨‍👩‍👧 Pendidikan anak</h3>' + an.map(function (a) { return kv('<span data-i18n-skip>' + esc(a.nama) + '</span> (' + a.umur + ')', a.tahap === 'universiti' ? '🎓 Universiti' : a.tahap === 'kerja' ? '💼 Bekerja' : a.umur < 18 ? '📚 Sekolah · pendidikan ' + Math.round(a.didik || 0) : '—'); }).join(''); }
      // butang
      h += '<div class="pdk-btn">';
      if (!r.belajar) { r.pra.forEach(function (t) { h += '<button type="button" class="btn btn--sm btn--ghost" data-pdk="pra" data-v="' + t.kod + '">' + t.ikon + ' <span>Ambil ' + t.nama + '</span> <small>(<span>' + t.bulan + ' bulan</span>, ' + rm(t.myr) + ')</small></button>'; }); if (r.pra.length) { h += '<p class="note" style="flex-basis:100%;margin:0">STPM atau Matrikulasi membolehkan anda terus ke Ijazah tanpa Diploma.</p>'; } }   // v17.29 (baris 225)
      if (!r.belajar && r.seterusnya) { h += '<button type="button" class="btn btn--sm btn--ghost" data-pdk="sambung">' + esc(r.seterusnya.ikon) + ' Sambung ' + esc(r.seterusnya.nama) + '</button>'; }
      if (!r.belajar) { r.kedua.forEach(function (t) { h += '<button type="button" class="btn btn--sm btn--ghost" data-pdk="kedua" data-v="' + t.kod + '">➕ <span>' + { ijazah: 'Ijazah kedua', sarjana: 'Sarjana kedua', phd: 'PhD kedua' }[t.kod] + '</span></button>'; }); }
      M.PROF.filter(function (z) { return M.irAda(p, z.kod) && !M.ir(p, z.kod); }).forEach(function (z) { var eI = M.semakIr(p, z.kod); h += '<button type="button" class="pdk-o" data-pdk="ir" data-v="' + z.kod + '"' + (eI ? ' disabled' : '') + '><i aria-hidden="true">' + z.ikon + '</i><span><b><span>Ujian</span> <span data-i18n-skip>' + z.awal + '</span></b><small><span>' + z.nama + '</span> · <span>' + (eI ? esc(eI) : 'Peluang ' + M.irPeluang(p, z.kod) + '%') + '</span></small></span><em data-i18n-skip>' + M.IR.ap + ' AP · RM ' + M.IR.myr.toLocaleString('en') + '</em></button>'; });   // v16.84
      h += '<button type="button" class="btn btn--sm btn--ghost" data-pdk="kursus">🗣️ Kursus &amp; bahasa</button>';
      if (r.biasiswa.boleh || /sudah/.test(r.biasiswa.sebab)) { h += '<button type="button" class="btn btn--sm btn--ghost" data-pdk="biasiswa"' + (r.biasiswa.boleh ? '' : ' disabled') + '>🎒 Biasiswa anak kawasan (' + rm(M.PDK.BIASISWA.myr) + ')</button>'; }
      h += '</div><p class="note">Pengajian separuh masa: AP bulanan −' + C.AP_BULAN + ' dan Stress +' + C.STRESS_BULAN + ' sebulan (luar negara: −2 / +3). Boleh ditangguh (yuran tidak dipulangkan). PhD dan ijazah Perubatan memberi awalan "Dr.".</p>';
      return h + '</section>' + (W.NusaKerjaTambahanUI ? W.NusaKerjaTambahanUI.kadSijil(p) : '');   // v17.45
    } catch (e) { return ''; }
  }
  /* ---------- modal sambung belajar ---------- */
  function ringkas(p, o) {
    var ps = M.pilihanSambung(p, o), st = M.statusSambung(p, o); if (!ps) { return ''; }
    return kv('Yuran', rm(ps.myr)) + kv('Tempoh', ps.bulan + ' bulan') + kv('AP / Stres sebulan', '−' + ps.ap + ' / +' + ps.stres) + kv('Prestij', '★★★★★'.slice(0, ps.inst.prestij)) +
      '<p class="note">' + esc(ps.inst.kelebihan) + ' · ' + esc(ps.bidang.kelebihan) + '</p>' + (st.boleh ? '' : '<p class="note" style="color:var(--danger,#c62828)">' + esc(st.sebab) + '</p>');
  }
  var keduaKini = null;
  function nilai() { var g = function (id) { var el = W.document.getElementById(id); return el ? el.value : ''; }; return { bidang: g('pdk-bidang'), inst: g('pdk-inst'), mod: g('pdk-mod'), kedua: keduaKini }; }
  async function modalSambung(kedua) {
    keduaKini = kedua || null; var p = S.loadPlayer(), n = kedua ? M.tahapKedua(p).filter(function (t) { return t.kod === kedua; })[0] : M.seterusnya(p); if (!n) { return null; } var mula = { bidang: 'politik', inst: 'ukm', mod: 'separuh', kedua: keduaKini };
    var sel = function (id, l) { return '<select id="' + id + '" class="pdk-sel">' + l + '</select>'; };
    var isi = '<p class="note">Pilih bidang, institusi dan mod. Prestij institusi menentukan Reputasi semasa tamat dan bonus alumni.</p>' +
      '<label class="pdk-lbl">Bidang ' + sel('pdk-bidang', M.BIDANG.filter(function (b) { return !b.tersembunyi; }).map(function (b) { return '<option value="' + b.kod + '"' + (b.kod === 'politik' ? ' selected' : '') + '>' + b.ikon + ' ' + esc(b.nama) + '</option>'; }).join('')) + '</label>' +
      '<label class="pdk-lbl">Institusi ' + sel('pdk-inst', M.INSTITUSI.filter(function (i) { return !i.tersembunyi; }).map(function (i) { return '<option value="' + i.kod + '"' + (i.kod === 'ukm' ? ' selected' : '') + '>' + i.ikon + ' ' + esc(i.nama) + ' ' + '★★★★★'.slice(0, i.prestij) + '</option>'; }).join('')) + '</label>' +
      '<label class="pdk-lbl">Mod ' + sel('pdk-mod', '<option value="separuh">Separuh masa</option><option value="jauh">📡 Jarak jauh (tempoh ×1.5, stres +1)</option>') + '</label>' +
      '<div id="pdk-ringkas">' + ringkas(p, mula) + '</div>';
    var sk = M.statusKilang(p);
    var t = W.setTimeout(function () { ['pdk-bidang', 'pdk-inst', 'pdk-mod'].forEach(function (id) { var el = W.document.getElementById(id); if (el) { el.addEventListener('change', function () { var rb = W.document.getElementById('pdk-ringkas'); if (rb) { rb.innerHTML = ringkas(S.loadPlayer(), nilai()); } }); } }); }, 0);
    var pil = await U().modal({ tajuk: kedua ? '➕ ' + { ijazah: 'Ijazah kedua', sarjana: 'Sarjana kedua', phd: 'PhD kedua' }[kedua] : '📚 Sambung ' + n.nama, isi: isi, butang: [{ label: 'Batal', nilai: false }].concat(kedua ? [] : [{ label: '⚡ Ijazah segera (' + rm(Math.round(n.myr * M.PDK.KILANG.yuran)) + ')', nilai: 'kilang', nonaktif: !sk.boleh }]).concat([{ label: 'Mula pengajian', nilai: 'mula', kelas: 'btn--gold' }]) });
    W.clearTimeout(t);
    var v = nilai();
    if (pil === 'mula') { return M.sambung(v); }
    if (pil === 'kilang') {
      var ya = await U().modal({ tajuk: '⚡ Ijazah segera', isi: '<p>Anda memperoleh ' + esc(n.nama) + ' serta-merta daripada universiti meragukan.</p><p><b>Risiko terbongkar: ' + Math.round((M.risikoPalsu(p) + M.PDK.KILANG.risiko) * 1200) + '% setahun.</b> <span>Risiko berganda selepas anda menjadi Menteri.</span></p><p>Jika terbongkar, parti akan menyiasat dan boleh menggantung keahlian anda.</p>',
        butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, beli', nilai: 'ya', kelas: 'btn--danger' }] });
      return ya === 'ya' ? M.beliKilang(v.bidang) : null;
    }
    return null;
  }
  async function modalKursus() {
    var p = S.loadPlayer(), d = M.ringkasan(p), P = M.PDK;
    var baris = function (id, ikon, nama, desc) { var st = M.statusKursus(p, id); return '<li><button type="button" class="acara__opsi" data-pilih="' + id + '"' + (st.boleh ? '' : ' disabled') + '><b>' + ikon + ' ' + nama + '</b><small>' + desc + (st.boleh ? '' : ' · ' + esc(st.sebab)) + '</small></button></li>'; };
    var isi = '<ul class="acara__pil">' +
      baris('kepimpinan', '🎯', 'Kursus kepimpinan eksekutif', rm(P.KEPIMPINAN.myr) + ' · ' + P.KEPIMPINAN.ap + ' AP · Reputasi +' + P.KEPIMPINAN.reputasi + ' (sekali)') +
      baris('inggeris', '🗣️', 'Bahasa Inggeris ' + titik(d.bahasa.inggeris), rm(P.BAHASA.myr) + ' · ' + P.BAHASA.bulan + ' bulan · debat Dewan +2% setiap tahap; kerusi bandar') +
      baris('mandarin', '🗣️', 'Bahasa Mandarin ' + titik(d.bahasa.mandarin), rm(P.BAHASA.myr) + ' · ' + P.BAHASA.bulan + ' bulan · sokongan PRU ikut % pengundi Cina') +
      baris('tamil', '🗣️', 'Bahasa Tamil ' + titik(d.bahasa.tamil), rm(P.BAHASA.myr) + ' · ' + P.BAHASA.bulan + ' bulan · sokongan PRU ikut % pengundi India') + '</ul>';
    var pil = await U().modal({ tajuk: '🗣️ Kursus & bahasa', isi: isi, butang: [{ label: 'Tutup', nilai: false }] });
    return pil ? M.kursus(pil) : null;
  }
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pdk]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-pdk'), v = b.getAttribute('data-v'), r = null;
    if (a === 'tangguh' && U().modal) {
      var ya = await U().modal({ tajuk: 'Tangguh pengajian?', isi: '<p>Yuran tidak dipulangkan. Anda perlu bermula semula untuk tahap ini.</p>', butang: [{ label: 'Ya, tangguh', nilai: 'ya', kelas: 'btn--danger' }, { label: 'Batal', nilai: '', kelas: 'btn--ghost' }] });
      if (ya !== 'ya') { return; }
      r = M.tangguh();
    } else if (a === 'kedua' && U().modal) { r = await modalSambung(v); }
    else if (a === 'siasat') {
      var y2 = U().modal ? await U().modal({ tajuk: 'Teruskan pilihan ini?', isi: '<p>Keputusan ini tidak boleh ditarik balik.</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }) : true; if (!y2) { return; }
      r = M.jawabSiasat(v); if (W.MyPolitikUndo && W.MyPolitikUndo.kunci) { W.MyPolitikUndo.kunci(); }
    }
    else if (a === 'sambung') { r = U().modal ? await modalSambung() : M.sambung(); }
    else if (a === 'pra') { r = M.sambung({ pra: v }); }
    else if (a === 'kursus' && U().modal) { r = await modalKursus(); }
    else if (a === 'biasiswa') { r = M.biasiswa(); }
    else if (a === 'ir') { r = M.ujianIr(null, v); }
    else if (a === 'pe') { r = M.jawabPeristiwa(v); }
    else if (a === 'topik') { r = M.pilihTopik(v); }
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.pdk-tahap{margin:4px 0 6px;font-size:1rem}.pdk-o{display:flex;width:100%;gap:10px;align-items:center;min-height:48px;margin-top:6px;padding:6px 10px;text-align:left;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:2.5px solid var(--border,#111);border-radius:10px;font:inherit}.pdk-o i{font-style:normal;font-size:1.2rem}.pdk-o small{display:block}.pdk-o:disabled{background:#E6E6EA;color:#55555F;border-color:#85858F;border-style:dashed;cursor:not-allowed}.pdk-o:disabled small{color:var(--text,#111);opacity:.88}html[data-skema="gelap"] .pdk-o:disabled{background:#1B1F29;color:#A3A8B8;border-color:#6B7186}.pdk-o:disabled i{filter:grayscale(1);opacity:.55}.pdk-pe{border:2px solid var(--gold,#f5b400);background:rgba(245,180,0,.12);border-radius:10px;padding:8px 10px;margin:8px 0}' +
    '.pdk-btn{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.pdk-t{letter-spacing:1px}.pdk-lbl{display:block;font-size:.8rem;font-weight:700;margin:6px 0 2px}.pdk-sel{display:block;width:100%;margin-top:2px}';
  W.document.head.appendChild(st);
  W.MyPolitikPendidikanUI = { kad: kad };
})(window);
