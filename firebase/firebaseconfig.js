// firebase/firebaseconfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIz.....",
  authDomain: "mahasiswa-firebase-15954.firebaseapp.com",
  projectId: "mahasiswa-firebase-15954",
  storageBucket: "mahasiswa-firebase-15954.appspot.com",
  messagingSenderId: "199492650368",
  appId: "1:199492650368:web:2aabeb1ba59dc570112d65",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
