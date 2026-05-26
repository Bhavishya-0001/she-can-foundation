import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDROE8_ukSX7TXjkxixFm3YPdBxH7JHfJw",
  authDomain: "she-can-foundation-fee22.firebaseapp.com",
  projectId: "she-can-foundation-fee22",
  storageBucket: "she-can-foundation-fee22.firebasestorage.app",
  messagingSenderId: "450469743629",
  appId: "1:450469743629:web:88277d241ff6d472d35944",
  measurementId: "G-TXM7DQZVSH"
};


const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export {
  db,
  collection,
  addDoc
};