/* Nusa Politik — js/awan-config.js (v16.98; dibuka kepada semua v16.99)
   Konfigurasi web Firebase (firebaseConfig). Ini bukan rahsia: keselamatan bergantung pada peraturan Firestore, bukan pada nilai ini.
   UMUM = false: hanya peranti yang pernah membuka laman dengan ?awan=1 melihat log masuk Google (ujian pembangun; ?awan=0 mematikannya).
   Tukar kepada true untuk membukanya kepada semua pemain. */
(function (W) {
  'use strict';
  var UMUM = true, K = 'nusa_awan_uji', uji = false;
  var CFG = { apiKey: 'AIzaSyAE5Kef4h8sw3qPBBGohiuKplAYRLQzi6I', authDomain: 'nusa-politik-234ed.firebaseapp.com', projectId: 'nusa-politik-234ed', storageBucket: 'nusa-politik-234ed.firebasestorage.app', messagingSenderId: '655101521298', appId: '1:655101521298:web:b8cbadd144d79b6e9ba54b' };
  try { var m = /[?&]awan=([01])/.exec(W.location.search); if (m) { if (m[1] === '1') { W.localStorage.setItem(K, '1'); } else { W.localStorage.removeItem(K); } } uji = W.localStorage.getItem(K) === '1'; } catch (e) { uji = false; }
  W.NUSA_FIREBASE = UMUM || uji ? CFG : null;
})(window);
