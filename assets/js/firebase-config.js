import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  addDoc,
  collection
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAYh95CkduGvSjnmLiaX8sxmhCOpdF3ScE",
  authDomain: "e-commerce-3a608.firebaseapp.com",
  projectId: "e-commerce-3a608",
  storageBucket: "e-commerce-3a608.firebasestorage.app",
  messagingSenderId: "240825500266",
  appId: "1:240825500266:web:b4a0de207e5298a6674013"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);