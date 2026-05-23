// ========================================
// 🔐 SMARTBLUE AUTHENTICATION SYSTEM
// ========================================

import { auth, db }

from "./firebase.js";

import {

  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged

}

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

import {

  doc,
  getDoc

}

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// ========================================
// 🔐 LOGIN USER
// ========================================

export async function loginUser(

  email,
  password,
  errorCallback

) {

  try {

    // ====================================
    // VALIDATION
    // ====================================

    if (!email || !password) {

      throw new Error(
        "Email and password required"
      );

    }

    // ====================================
    // FIREBASE LOGIN
    // ====================================

    const userCredential =

      await signInWithEmailAndPassword(

        auth,
        email,
        password

      );

    const user = userCredential.user;

    console.log(
      "✅ Login Success:",
      user.email
    );

    // ====================================
    // LOAD USER PROFILE
    // ====================================

    try {

      const userRef = doc(
        db,
        "users",
        user.uid
      );

      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {

        const userData = userSnap.data();

        localStorage.setItem(
          "userRole",
          userData.role || "viewer"
        );

        localStorage.setItem(
          "userName",
          userData.name || "Unknown User"
        );

      }

      else {

        localStorage.setItem(
          "userRole",
          "viewer"
        );

        localStorage.setItem(
          "userName",
          "Unknown User"
        );

      }

    }

    catch (profileError) {

      console.warn(
        "⚠️ Profile Load Error:",
        profileError
      );

    }

    // ====================================
    // REDIRECT
    // ====================================

    window.location.href =
      "dashboard.html";

  }

  catch (error) {

    console.error(
      "❌ Login Error:",
      error
    );

    let message =
      "Authentication failed";

    // ====================================
    // FRIENDLY ERRORS
    // ====================================

    switch (error.code) {

      case "auth/user-not-found":

        message = "User not found";
        break;

      case "auth/wrong-password":

        message = "Wrong password";
        break;

      case "auth/invalid-email":

        message = "Invalid email";
        break;

      case "auth/invalid-credential":

        message =
          "Invalid login credentials";
        break;

      case "auth/too-many-requests":

        message =
          "Too many attempts. Try later.";
        break;

      default:

        message = error.message;

    }

    if (errorCallback) {

      errorCallback(message);

    }

  }

}

// ========================================
// 🚪 LOGOUT USER
// ========================================

export async function logoutUser() {

  try {

    await signOut(auth);

    // ====================================
    // CLEAR SESSION
    // ====================================

    localStorage.removeItem(
      "userRole"
    );

    localStorage.removeItem(
      "userName"
    );

    console.log("✅ Logout Success");

    // ====================================
    // REDIRECT
    // ====================================

    window.location.href =
      "index.html";

  }

  catch (error) {

    console.error(
      "❌ Logout Error:",
      error
    );

  }

}

// ========================================
// 🔒 PROTECT ROUTES
// ========================================

export function protectRoute() {

  onAuthStateChanged(

    auth,

    (user) => {

      const path =
        window.location.pathname;

      const isDashboard =
        path.includes("dashboard");

      // ================================
      // NOT LOGGED IN
      // ================================

      if (!user && isDashboard) {

        console.warn(
          "⛔ Unauthorized Access"
        );

        window.location.href =
          "index.html";

      }

      // ================================
      // ALREADY LOGGED IN
      // ================================

      if (user && path.includes("index")) {

        window.location.href =
          "dashboard.html";

      }

    }

  );

}

// ========================================
// 👤 GET USER ROLE
// ========================================

export function getUserRole() {

  return (

    localStorage.getItem(
      "userRole"
    ) || "viewer"

  );

}

// ========================================
// 👤 GET USER NAME
// ========================================

export function getUserName() {

  return (

    localStorage.getItem(
      "userName"
    ) || "Unknown User"

  );

}

// ========================================
// 🔐 CHECK ROLE
// ========================================

export function hasRole(role) {

  return getUserRole() === role;

}

// ========================================
// 🔐 CHECK MULTIPLE ROLES
// ========================================

export function hasAnyRole(

  roles = []

) {

  return roles.includes(
    getUserRole()
  );

}

// ========================================
// 🔥 AUTH SYSTEM READY
// ========================================

console.log(
  "🔐 SmartBlue Auth Ready"
);