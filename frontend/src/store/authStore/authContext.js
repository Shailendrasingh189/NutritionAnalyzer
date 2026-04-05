import { createContext, useContext } from "react";

const AuthContext = createContext(null);

const useAuthStore = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthStore must be used within AuthProvider");
  return ctx;
}

export { AuthContext, useAuthStore };