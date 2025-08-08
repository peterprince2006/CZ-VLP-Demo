import { auth } from "./firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updatePassword,
  sendEmailVerification,
} from "firebase/auth";

// REGISTER
export const doCreateUser = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

// LOGIN (email/password)
export const doSignIn = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

// LOGIN (Google)
export const doSignInWithGoogle = () => {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
};

// LOGOUT
export const doSignOut = () => signOut(auth);

// (OPTIONAL) RESET PASSWORD
export const doPasswordReset = (email) =>
  sendPasswordResetEmail(auth, email);

// (OPTIONAL) CHANGE PASSWORD
export const doPasswordUpdate = (newPassword) =>
  updatePassword(auth.currentUser, newPassword);

// (OPTIONAL) SEND VERIFICATION
export const doEmailVerification = () =>
  sendEmailVerification(auth.currentUser);