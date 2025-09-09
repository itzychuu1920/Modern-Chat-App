// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth'
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDN3XWa6jjwueYk6HD8iUAuJBDec_8JKEM",
  authDomain: "chat-app-313ec.firebaseapp.com",
  projectId: "chat-app-313ec",
  storageBucket: "chat-app-313ec.firebasestorage.app",
  messagingSenderId: "32434591253",
  appId: "1:32434591253:web:aea556f76047be42e6e01c",
  measurementId: "G-L5Q0R2RRNM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);