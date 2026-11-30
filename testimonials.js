// Testimonials, stored in Firebase Firestore (project: nhs-portfolio-testimonials).
// Visitors can submit; a testimonial only shows once you set `approved` to true
// in the Firebase console. Approved ones appear live, without a page refresh.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {
  getFirestore, collection, query, where, onSnapshot, addDoc, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

// This config is public by design; access is controlled by firestore.rules.
const app = initializeApp({
  apiKey: "AIzaSyAUEZNSEnWTWGg6SqVLAPqC3VRUTjxsngs",
  authDomain: "nhs-portfolio-testimonials.firebaseapp.com",
  projectId: "nhs-portfolio-testimonials",
  storageBucket: "nhs-portfolio-testimonials.firebasestorage.app",
  messagingSenderId: "276743611087",
  appId: "1:276743611087:web:90685b1c9d94e50702cdba",
});
const db = getFirestore(app);
const testimonials = collection(db, "testimonials");

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const grid = $("testimonialsGrid");

// Live list of approved testimonials, newest first.
onSnapshot(
  query(testimonials, where("approved", "==", true)),
  (snap) => {
    const items = snap.docs
      .map((doc) => doc.data())
      .sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0));
    grid.innerHTML = items.length
      ? items.map((t) => `<figure class="card testimonial">
          <blockquote>“${esc(t.message)}”</blockquote>
          <figcaption><strong>${esc(t.name)}</strong>${t.role ? `<span>${esc(t.role)}</span>` : ""}</figcaption>
        </figure>`).join("")
      : `<p class="form-note">No testimonials yet. Be the first!</p>`;
  },
  () => { grid.innerHTML = `<p class="form-note">Testimonials couldn't be loaded right now.</p>`; }
);

// Submission form.
const form = $("testimonialForm");
const note = $("testimonialNote");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(form);
  if (f.get("website")) return; // spam bot filled the hidden field
  const name = String(f.get("name") || "").trim();
  const role = String(f.get("role") || "").trim();
  const message = String(f.get("message") || "").trim();
  if (!name) { note.textContent = "Please enter your name."; return; }
  if (message.length < 10) { note.textContent = "Please write at least 10 characters."; return; }

  const btn = form.querySelector("button");
  btn.disabled = true;
  note.textContent = "Sending…";
  try {
    await addDoc(testimonials, {
      name: name.slice(0, 60),
      role: role.slice(0, 80),
      message: message.slice(0, 600),
      approved: false,
      createdAt: serverTimestamp(),
    });
    form.reset();
    note.textContent = "Thank you! Your testimonial will appear here once it's approved.";
  } catch (err) {
    note.textContent = "Sorry, something went wrong. Please try again later.";
  } finally {
    btn.disabled = false;
  }
});
