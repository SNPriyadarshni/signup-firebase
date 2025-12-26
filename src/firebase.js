// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBpdgL-l3KKFKxSA3XUSoId8fZFbmljZ9Y",
  authDomain: "sigin-586a6.firebaseapp.com",
  projectId: "sigin-586a6",
  storageBucket: "sigin-586a6.firebasestorage.app",
  messagingSenderId: "995942055922",
  appId: "1:995942055922:web:2c245b9acf9bb2b62d756b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
