import { useEffect, useMemo, useState } from "react";
import { AuthContext } from "./authContext.js";
import { getMeApi } from "../../api/auth.js";

const TOKEN_KEY = "nutrition_auth_token";
const USER_KEY = "nutrition_auth_user";

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY) || "");

  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  });
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  useEffect(() => {
    const restoreSession = async () => {
      if (!token) {
        setIsBootstrapping(false);
        return;
      }

      try {
        const data = await getMeApi();
        setUser(data.user);
      } catch (error) {
        console.error("Session restore failed: ", error);
        setToken("");
        setUser(null);
      } finally {
        setIsBootstrapping(false);
      }
    };

    restoreSession();
  },[token]);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      isBootstrapping,
      login: ({ token, user }) => {
        setToken(token);
        setUser(user);
      },
      logout: () => {
        setToken("");
        setUser(null);
      },
    }),
    [token, user, isBootstrapping],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthProvider };
