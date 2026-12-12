
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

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
  getAuth,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

// Keep your existing Firebase configuration here
const firebaseConfig = {
  apiKey: "AIzaSyCPtjcFjGh0yzMl8FQ1gQwnq2LraDAq4XQ",
  authDomain: "gps-location-sharing-bf623.firebaseapp.com",
  projectId: "gps-location-sharing-bf623",
  storageBucket: "gps-location-sharing-bf623.firebasestorage.app",
  messagingSenderId: "181382448131",
  appId: "1:181382448131:web:cce804f84da8b623373a36"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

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
