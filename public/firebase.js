// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {

  apiKey: "AIzaSyBd8KYIstMOYcZZAFlWtUiQUhnCGH51GhY",

  authDomain: "startup006.firebaseapp.com",

  projectId: "startup006",

  storageBucket: "startup006.appspot.com",

  messagingSenderId: "22253997323",

  appId: "1:22253997323:web:86cf486a4058e37005e60e",

  measurementId: "G-70J6BLRSBB"

};

const app = initializeApp(firebaseConfig);
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

export const storage = getStorage(app);
export const auth = getAuth(app);
export const db = getFirestore(app);