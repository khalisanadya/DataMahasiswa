// firebase/auth.js
import { auth } from "./firebaseconfig";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { saveSession, clearSession } from "./storage";

export const loginAdmin = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    saveSession(res.user);
    return { success: true, user: res.user };
  } catch (e) {
    return { success: false, message: e.message };
  }
};

export const logoutAdmin = async () => {
  await signOut(auth);
  clearSession();
};
