import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDaMCQh0J2lJLI5wkVDTTwjGXG3R4stjIk",
  authDomain: "my-frist-project1-14b05.firebaseapp.com",
  projectId: "my-frist-project1-14b05",
  storageBucket: "my-frist-project1-14b05.firebasestorage.app",
  messagingSenderId: "419061113193",
  appId: "1:419061113193:web:2f2dc0f3f23116195d5df8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);  
export const auth = getAuth(app); 
export const provider = new GoogleAuthProvider()

