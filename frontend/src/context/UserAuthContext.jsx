import { createContext, useContext, useEffect, useState } from "react";
import { userApi } from "../api/axios";

const UserAuthContext = createContext();

export const UserAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("lunex_user_token");
    if (token) {
      userApi
        .get("/users/me")
        .then((res) => setUser(res.data.user))
        .catch(() => {
          localStorage.removeItem("lunex_user_token");
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Save token + user after any successful auth response
  const setSession = (data) => {
    if (data?.token) localStorage.setItem("lunex_user_token", data.token);
    if (data?.user) setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("lunex_user_token");
    setUser(null);
  };

  return (
    <UserAuthContext.Provider value={{ user, loading, setSession, logout }}>
      {children}
    </UserAuthContext.Provider>
  );
};

export const useUserAuth = () => useContext(UserAuthContext);
