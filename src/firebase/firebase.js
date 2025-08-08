// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";  // ✅ Add this line

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBLOD1bRXg76SPJjFin4C5rd8QG6KzQ_5A",
  authDomain: "codecartz-vlp-2fce4.firebaseapp.com",
  projectId: "codecartz-vlp-2fce4",
  storageBucket: "codecartz-vlp-2fce4.firebasestorage.app",
  messagingSenderId: "918142235746",
  appId: "1:918142235746:web:b076f26711f7a5c4a84d3b",
  measurementId: "G-GBCFX3GER1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);  // ✅ Add this line

// ✅ Export auth so you can use it in App.js
export { auth };
