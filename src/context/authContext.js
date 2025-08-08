// src/context/authContext.js

import { createContext, useContext, useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/firebase";

// 1. Create context
const AuthContext = createContext();

// 2. Custom hook to use context
export const useAuth = () => useContext(AuthContext);

// 3. Provider component
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isNewUser, setIsNewUser] = useState(false); // ✅ Track new users

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
        setUserLoggedIn(true);

        // ✅ If account was just created (check metadata)
        const creationTime = user.metadata.creationTime;
        const lastSignInTime = user.metadata.lastSignInTime;

        const isNew = creationTime === lastSignInTime;
        setIsNewUser(isNew);
      } else {
        setCurrentUser(null);
        setUserLoggedIn(false);
        setIsNewUser(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 🔑 Email login
  const loginWithEmail = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  // 🔐 Email signup
  const signupWithEmail = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  // 🌐 Google login
  const loginWithGoogle = () =>
    signInWithPopup(auth, new GoogleAuthProvider());

  // 💻 GitHub login
  const loginWithGitHub = () =>
    signInWithPopup(auth, new GithubAuthProvider());

  // 🔓 Logout
  const logout = () => signOut(auth);

  // 🌟 Export everything needed in components
  const value = {
    currentUser,
    userLoggedIn,
    loading,
    isNewUser, // ✅ expose to App.js
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
    loginWithGitHub,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
