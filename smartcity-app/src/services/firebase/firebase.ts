import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, signOut as firebaseSignOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAYQA62ui2CYanDOGKEWWqu4rG0qnZgHi4",
  authDomain: "smartblue-c11d7.firebaseapp.com",
  projectId: "smartblue-c11d7",
  storageBucket: "smartblue-c11d7.firebasestorage.app",
  messagingSenderId: "1053493814155",
  appId: "1:1053493814155:web:dd61b6e7b7d7c04764058e",
};

const app = getApps().length > 0
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

export const signOut = () => firebaseSignOut(auth);
