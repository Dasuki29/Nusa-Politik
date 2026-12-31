/* Sumber js/firebase-nusa.js. Bina semula: npm i firebase@13.5.1 esbuild && npx esbuild firebase-nusa.src.js --bundle --minify --format=iife --target=es2020 --legal-comments=none --outfile=firebase-nusa.js */
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, deleteUser } from 'firebase/auth';
import { getFirestore, doc, getDoc, deleteDoc, runTransaction, serverTimestamp } from 'firebase/firestore/lite';
window.NusaFirebase = function (cfg) {
  const app = initializeApp(cfg), auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence], popupRedirectResolver: browserPopupRedirectResolver }), db = getFirestore(app);
  const D = (k) => doc(db, 'pemain', auth.currentUser.uid, 'simpanan', k);
  const bersih = (u) => (u ? { uid: u.uid, email: u.email || '' } : null);
  return {
    siapa: (cb) => onAuthStateChanged(auth, (u) => cb(bersih(u))),
    token: () => auth.currentUser.getIdToken(),   // v17.25: simpanan jimat (js/awan.js tulisAwan)
    masuk: async () => { const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); return bersih((await signInWithPopup(auth, p)).user); },
    keluar: () => signOut(auth),
    baca: async (k) => { const s = await getDoc(D(k)); return s.exists() ? s.data() : null; },
    /* tulis hanya jika semakan awan masih `jangka` (0 = belum wujud; null = tanpa semakan) */
    tulis: (k, x, jangka) => runTransaction(db, async (t) => { if (jangka !== null) { const s = await t.get(D(k)), n = s.exists() ? Number(s.data().n) || 0 : 0; if (n !== jangka) { return { ok: false, konflik: true }; } } t.set(D(k), Object.assign({}, x, { t: serverTimestamp() })); return { ok: true }; }),
    padam: (k) => deleteDoc(D(k)),
    padamAkaun: async () => { try { await deleteUser(auth.currentUser); return true; } catch (e) { await signOut(auth); return false; } }
  };
};
