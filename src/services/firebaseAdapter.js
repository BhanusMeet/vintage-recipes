// Firebase Firestore + Cloudinary + Firebase Auth adapter (SKELETON, disabled by default).
//
// To enable:
//   1. npm i firebase
//   2. Create .env with:
//        VITE_FIREBASE_API_KEY=...  VITE_FIREBASE_AUTH_DOMAIN=...  VITE_FIREBASE_PROJECT_ID=...  VITE_FIREBASE_APP_ID=...
//        VITE_CLOUDINARY_CLOUD=your_cloud_name   VITE_CLOUDINARY_PRESET=your_unsigned_preset
//   3. Uncomment the implementation below. Each collection is stored as ONE Firestore doc:
//        site/{collection} -> { value: <array|object> }   (simple, atomic, matches localStorage shape)
//   4. Firestore rules: allow read: if true; allow write: if request.auth != null;
//
// dataService.js picks this adapter automatically when VITE_FIREBASE_PROJECT_ID is set.

export const firebaseEnabled = false // flip to: Boolean(import.meta.env.VITE_FIREBASE_PROJECT_ID) after step 3

/* ---- implementation (uncomment after installing firebase) ----
import { initializeApp } from 'firebase/app'
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore'
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'

const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
})
const db = getFirestore(app)
const fbAuth = getAuth(app)
const KEYS = ['announcement','slides','categories','products','blogs','reels','settings']

export const firebaseAdapter = {
  readAll: async (seed) => {
    const out = {}
    await Promise.all(KEYS.map(async (k) => {
      const snap = await getDoc(doc(db, 'site', k))
      out[k] = snap.exists() ? snap.data().value : seed[k]
    }))
    return out
  },
  write: (key, value) => setDoc(doc(db, 'site', key), { value }),
  resetAll: async (seed) => { await Promise.all(KEYS.map((k) => setDoc(doc(db, 'site', k), { value: seed[k] }))) },
  auth: {
    current: () => fbAuth.currentUser?.email ?? null,
    login: async (email, pw) => (await signInWithEmailAndPassword(fbAuth, email, pw)).user.email,
    logout: () => signOut(fbAuth),
  },
  uploadImage: async (file) => {
    const fd = new FormData(); fd.append('file', file); fd.append('upload_preset', import.meta.env.VITE_CLOUDINARY_PRESET)
    const r = await fetch(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD}/image/upload`, { method: 'POST', body: fd })
    return (await r.json()).secure_url
  },
}
*/

export const firebaseAdapter = null
