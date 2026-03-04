// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDVP5IRHetBo7JDSRLteQOFX4fhsts3ur0",
  authDomain: "chat-94032.firebaseapp.com",
  projectId: "chat-94032",
  storageBucket: "chat-94032.firebasestorage.app",
  messagingSenderId: "920803161623",
  appId: "1:920803161623:web:a2995a99c07b42af1d0e52"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);