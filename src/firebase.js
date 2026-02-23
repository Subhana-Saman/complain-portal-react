
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAJNjHctKZzCNVFaZf3SuPSkuyMxarSm8s",
  authDomain: "hackathon-7aeee.firebaseapp.com",
  projectId: "hackathon-7aeee",
  storageBucket: "hackathon-7aeee.firebasestorage.app",
  messagingSenderId: "1068928340218",
  appId: "1:1068928340218:web:2c5888a1f2f9a69b183943",
  measurementId: "G-GXB63ES4MP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);