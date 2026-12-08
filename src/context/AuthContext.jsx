import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../firebase";

import {
  createUserProfile,
  getUserProfile,
} from "../services/firestoreService";

import { logoutUser } from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
        try {
          setCurrentUser(user);

          if (user) {
            let profile = await getUserProfile(user.uid);

            if (!profile) {
              await createUserProfile(
                user.uid,
                user.email
              );

              profile = {
                email: user.email,
                role: "user",
              };
            }

            setUserProfile(profile);
          } else {
            setUserProfile(null);
          }
        } catch (error) {
          console.error(
            "Authentication state error:",
            error
          );

          setUserProfile(null);
        } finally {
          setLoadingAuth(false);
        }
      }
    );

    return () => unsubscribe();
  }, []);

  const loggedIn = !!currentUser;

  const isAdmin =
    userProfile?.role === "admin";

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userProfile,
        loggedIn,
        isAdmin,
        loadingAuth,
        logout: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};