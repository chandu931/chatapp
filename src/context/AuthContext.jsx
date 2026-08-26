import React, {
  createContext,
  useEffect,
  useState,
} from "react";

import { onAuthStateChanged } from "firebase/auth";
import auth from "../firebase/auth";

export const AuthContext = createContext();

const AuthContextProvider = ({ children }) => {

  const [currentUser, setCurrentUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {

        console.log("Auth state changed:", user);

        setCurrentUser(user);

        setLoading(false);
      }
    );

    return () => unsubscribe();

  }, []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;