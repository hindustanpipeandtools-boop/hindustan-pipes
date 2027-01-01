// Hindustan Pipes & Tools - Store Backend & Media Configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, collection, getDocs, addDoc, setDoc, updateDoc, deleteDoc, doc,
  onSnapshot, query, orderBy, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth, signInAnonymously, signInWithEmailAndPassword, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyB-frmR8pkC17Xq_J7Wtw9rsFVp9w2LoTI",
  authDomain: "hindustan-pipes.firebaseapp.com",
  projectId: "hindustan-pipes",
  storageBucket: "hindustan-pipes.firebasestorage.app",
  messagingSenderId: "967277393237",
  appId: "1:967277393237:web:44aa59858b7b40408febdc"
};

export const CLOUDINARY_CLOUD_NAME = "il4rqm1u";
export const CLOUDINARY_UPLOAD_PRESET = "hindustan_preset";
export const ADMIN_WHATSAPP = "918840364550";
export const ADMIN_PHONE_TEL = "+918840364550";

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export {
  collection, getDocs, addDoc, setDoc, updateDoc, deleteDoc, doc,
  onSnapshot, query, orderBy, serverTimestamp,
  signInAnonymously, signInWithEmailAndPassword, signOut, onAuthStateChanged
};

export async function uploadToCloudinary(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: formData
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "Image upload failed");
  return data.secure_url;
}

export function openWhatsAppEnquiry(product) {
  const lines = [
    "Hello Hindustan Pipes & Tools, mujhe iski enquiry karni hai:",
    "",
    `Item: ${product.name || ""}`,
    `Category: ${product.category || "Hardware"}`,
    `Price: ₹${product.price || 0}${product.unit ? " (" + product.unit + ")" : ""}`,
  ];
  if (product.image) lines.push(`Image: ${product.image}`);
  const msg = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${msg}`, "_blank");
}

export function getCart() {
  return JSON.parse(localStorage.getItem("hpf_cart") || "[]");
}
export function saveCart(cart) {
  localStorage.setItem("hpf_cart", JSON.stringify(cart));
  updateCartBadge();
}
export function addToCart(product) {
  const cart = getCart();
  const idx = cart.findIndex(x => x.id === product.id);
  if (idx >= 0) cart[idx].qty += 1;
  else cart.push({
    id: product.id,
    name: product.name,
    price: Number(product.price) || 0,
    unit: product.unit || "Per piece",
    image: product.image || "",
    qty: 1
  });
  saveCart(cart);
}
export function updateCartBadge() {
  const count = getCart().reduce((s, i) => s + (i.qty || 1), 0);
  document.querySelectorAll(".js-cart-count").forEach(el => { el.textContent = count; });
}
export function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => t.classList.remove("show"), 2200);
}
export function startCountdown(endTimeIso, elIds) {
  function tick() {
    const end = new Date(endTimeIso).getTime();
    let diff = Math.max(0, end - Date.now());
    const d = Math.floor(diff / 86400000); diff %= 86400000;
    const h = Math.floor(diff / 3600000); diff %= 3600000;
    const m = Math.floor(diff / 60000); diff %= 60000;
    const s = Math.floor(diff / 1000);
    const pad = n => String(n).padStart(2, "0");
    if (document.getElementById(elIds.d)) document.getElementById(elIds.d).textContent = pad(d);
    if (document.getElementById(elIds.h)) document.getElementById(elIds.h).textContent = pad(h);
    if (document.getElementById(elIds.m)) document.getElementById(elIds.m).textContent = pad(m);
    if (document.getElementById(elIds.s)) document.getElementById(elIds.s).textContent = pad(s);
  }
  tick();
  return setInterval(tick, 1000);
}
