/* ==========================================================================
   Nusa Politik — js/kopi.js   (v17.36)
   Butang kecil "Belanja kopi" di bahagian bawah Menu. Sukarela sepenuhnya: tiada pemberitahuan, tiada pop timbul sendiri, tiada kesan dalam permainan.
   Hanya kod QR dipaparkan; nama penerima tidak ditulis di sini (aplikasi bank memaparkannya selepas imbasan).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, QR = 'assets/images/kopi-qr.png', el = null; if (!D) { return; }
  function tutup() { if (!el) { return; } el.remove(); el = null; var b = D.querySelector('[data-kopi]'); if (b) { b.focus(); } }
  function buka() {
    if (el) { return; } el = D.createElement('div'); el.className = 'kopi'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'kopi-t');
    el.innerHTML = '<div class="kopi__k"><button type="button" class="kopi__x" data-kopi-tutup aria-label="Tutup">&times;</button><h2 id="kopi-t">☕ <span>Belanja kopi</span></h2><p>Suka game ini? Anda boleh belanja pembangun secawan kopi. Ini sukarela.</p><img src="' + QR + '" alt="Kod QR DuitNow" width="260" height="260"><p class="note">Imbas dengan aplikasi bank atau e-dompet. Guna telefon ini? Simpan gambar, kemudian pilih gambar itu dalam aplikasi bank.</p><a class="btn btn--ghost btn--block" href="' + QR + '" download="kopi-qr.png">💾 <span>Simpan kod QR</span></a><p class="note">Permainan kekal percuma. Tiada kelebihan untuk penyumbang.</p></div>';
    D.body.appendChild(el); el.querySelector('[data-kopi-tutup]').focus();
  }
  D.addEventListener('click', function (ev) { var t = ev.target; if (!t || !t.closest) { return; } if (t.closest('[data-kopi]')) { buka(); } else if (el && (t === el || t.closest('[data-kopi-tutup]'))) { tutup(); } });
  D.addEventListener('keydown', function (ev) { if (el && ev.key === 'Escape') { ev.stopPropagation(); tutup(); } }, true);
  var st = D.createElement('style'); st.textContent = '.kopi{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6)}.kopi__k{position:relative;width:100%;max-width:340px;max-height:94vh;overflow:auto;text-align:center;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:3px solid var(--border,#111);border-radius:18px;padding:18px 16px}.kopi__k h2{margin:0 0 6px;font-size:1.2rem}.kopi__k p{margin:6px 0}.kopi__k img{display:block;margin:10px auto;max-width:100%;height:auto;border-radius:12px;background:#fff}.kopi__x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:1.6rem;cursor:pointer}'; D.head.appendChild(st);
})(window);
