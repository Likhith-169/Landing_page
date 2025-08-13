// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD9R1BjkCaT3rihXHiOng2zwnWM2n9v7lg",
  authDomain: "hyrilproject.firebaseapp.com",
  projectId: "hyrilproject",
  storageBucket: "hyrilproject.firebasestorage.app",
  messagingSenderId: "447808076186",
  appId: "1:447808076186:web:93719da1ab3701abb92223",
  measurementId: "G-8VKSWTFSH8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
const analytics = getAnalytics(app);