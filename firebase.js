import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from "firebase/auth";

// Firebase configuration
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

// Firebase Authentication
const auth = getAuth(app)

// Function to login
export async function loginUser(email, password) {
  try {
        const res = await signInWithEmailAndPassword(auth, email, password);
        console.log('User logged in successfully:', res);
        return true;
    } catch (error) {
        console.error('Firebase registration error:', error.code, error.message);
    return false;
  }
  
}

//function to register
export async function registerUser(email, password) {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        console.log('User registered successfully:', res);
        return true;
    } catch (error) {
        console.error('Error registering user:', error);
        return false;
    }
}

export { app, auth };