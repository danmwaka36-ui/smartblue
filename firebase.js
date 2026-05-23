// ========================================
// 🔥 SMARTBLUE FIREBASE CORE
// ========================================

// ========================================
// 🔥 FIREBASE SDK IMPORTS
// ========================================

import { initializeApp }

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";

import {

  getAuth,
  setPersistence,
  browserLocalPersistence,
  onAuthStateChanged

}

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

import {

  getFirestore,
  enableIndexedDbPersistence

}

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// ========================================
// 🔐 FIREBASE CONFIGURATION
// ========================================

const firebaseConfig = {

  apiKey: "AIzaSyAYQA62ui2CYanDOGKEWWqu4rG0qnZgHi4",

  authDomain: "smartblue-c11d7.firebaseapp.com",

  projectId: "smartblue-c11d7",

  storageBucket: "smartblue-c11d7.firebasestorage.app",

  messagingSenderId: "1053493814155",

  appId: "1:1053493814155:web:dd61b6e7b7d7c04764058e"

};

// ========================================
// 🚀 INITIALIZE FIREBASE
// ========================================

const app = initializeApp(firebaseConfig);

// ========================================
// 🔐 AUTHENTICATION
// ========================================

export const auth = getAuth(app);

// ========================================
// 💾 SESSION PERSISTENCE
// ========================================

setPersistence(auth, browserLocalPersistence)

.then(() => {

  console.log("✅ Session Persistence Enabled");

})

.catch((error) => {

  console.error("❌ Persistence Error:", error);

});

// ========================================
// 🗄️ FIRESTORE DATABASE
// ========================================

export const db = getFirestore(app);

// ========================================
// 💾 OFFLINE DATABASE SUPPORT
// ========================================

enableIndexedDbPersistence(db)

.then(() => {

  console.log("✅ Firestore Offline Enabled");

})

.catch((error) => {

  console.warn("⚠️ Offline Persistence:", error.code);

});

// ========================================
// 🌐 NETWORK MONITOR
// ========================================

window.addEventListener("online", () => {

  console.log("🌐 Internet Connected");

});

window.addEventListener("offline", () => {

  console.warn("⚠️ Internet Disconnected");

});

// ========================================
// 👤 AUTH STATE OBSERVER
// ========================================

onAuthStateChanged(auth, (user) => {

  if (user) {

    console.log("✅ Logged In:", user.email);

  }

  else {

    console.warn("⚠️ No Active User");

  }

});

// ========================================
// ✅ FIREBASE CORE READY
// ========================================

console.log("🔥 SmartBlue Firebase Ready");