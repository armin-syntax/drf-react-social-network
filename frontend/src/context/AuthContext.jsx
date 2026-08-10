import { createContext, useContext, useState } from "react";
import {
  getUserCredentials,
  setUserCredentials,
  clearUserCredentials,
} from "@/services/authStorage";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [userCredentials, setCurrentUserCredentials] = useState(
    getUserCredentials()
  );

  const login = (userCredentials) => {
    setUserCredentials(userCredentials);
    setCurrentUserCredentials(userCredentials);
  };

  const logout = () => {
    clearUserCredentials();
    setCurrentUserCredentials(null);
  };

  return (
    <AuthContext.Provider
      value={{
        userCredentials,
        isLoggedIn: !!userCredentials,
        username: userCredentials?.username,
        accessToken: userCredentials?.accessToken,
        refreshToken: userCredentials?.refreshToken,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
