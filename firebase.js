// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD9-_dhrC_LSdgO7GDIDRm0gSxPGOz_4cc",
  authDomain: "myd3m0app.firebaseapp.com",
  projectId: "myd3m0app",
  storageBucket: "myd3m0app.firebasestorage.app",
  messagingSenderId: "260971808239",
  appId: "1:260971808239:web:dee19b8a4dc9802a36221a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export { app, auth };