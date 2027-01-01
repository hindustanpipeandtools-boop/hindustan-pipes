// Hindustan Pipes Fitting - Firebase & Cloudinary Configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, collection, getDocs, addDoc, setDoc, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth, signInAnonymously, signInWithEmailAndPassword, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Apna Web App apiKey aur appId Firebase Console > Project Settings > Your Apps se yahan paste karein
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "hindustan-pipes.firebaseapp.com",
  projectId: "hindustan-pipes",
  storageBucket: "hindustan-pipes.firebasestorage.app",
  messagingSenderId: "967277393237",
  appId: "YOUR_APP_ID"
};

// Cloudinary Config (already filled)
export const CLOUDINARY_CLOUD_NAME = "il4rqm1u";
export const CLOUDINARY_UPLOAD_PRESET = "hindustan_preset";

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export {
  collection, getDocs, addDoc, setDoc, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy, serverTimestamp,
  signInAnonymously, signInWithEmailAndPassword, signOut, onAuthStateChanged
};

// Cloudinary Upload Helper
export async function uploadToCloudinary(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: formData
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "Cloudinary upload failed");
  return data.secure_url;
}
