

// firebase.init.js
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCVAQ9vYItTM6rpLluRk99SMJObL1NI9ng",
  authDomain: "event-discovery-7571a.firebaseapp.com",
  projectId: "event-discovery-7571a",
  storageBucket: "event-discovery-7571a.firebasestorage.app",
  messagingSenderId: "371076759893",
  appId: "1:371076759893:web:2c740904521c2da8cfefdc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const storage = getStorage(app);
