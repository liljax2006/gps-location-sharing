
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyCPtjcFjGh0yzMl8FQ1gQwnq2LraDAq4XQ",
  authDomain: "gps-location-sharing-bf623.firebaseapp.com",
  databaseURL: "https://gps-location-sharing-bf623-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "gps-location-sharing-bf623",
  storageBucket: "gps-location-sharing-bf623.firebasestorage.app",
  messagingSenderId: "181382448131",
  appId: "1:181382448131:web:cce804f84da8b623373a36",
  measurementId: "G-B276NM2Y5K"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export {
  auth,
  db,
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  orderBy,
  signInWithEmailAndPassword,
  signOut
};