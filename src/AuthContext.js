import React, { createContext, useContext, useEffect, useState } from "react";
import { auth } from "./firebase";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from "firebase/auth";

// კონტექსტის შექმნა
const AuthContext = createContext();

// ჰუკი, რომლითაც სხვა კომპონენტებიდან მარტივად გამოვიყენებთ Auth-ს
export function useAuth() {
  return useContext(AuthContext);
}

// პროვაიდერ კომპონენტი, რომელიც შემოახვევს მთლიან აპლიკაციას
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // მომხმარებლის რეგისტრაცია
  function signup(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  // სისტემაში შესვლა
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // სისტემიდან გამოსვლა
  function logout() {
    return signOut(auth);
  }

  // უსმენს მომხმარებლის სტატუსის ცვლილებას (შესვლა/გამოსვლა/რეფრეში)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}