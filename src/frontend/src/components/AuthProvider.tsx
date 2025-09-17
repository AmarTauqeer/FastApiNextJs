"use client";

const { createContext, useContext, useState, useEffect } = require("react");

const AuthContext = createContext(null);

const LOCAL_STORAGE_KEY = "isLoggedIn";

export function AuthProvider({ children}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [secret, setSectret]= useState(null);

  useEffect(() => {
    const storedAuthState = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (storedAuthState) {
      const storedAuthStateInt = parseInt(storedAuthState);
      setIsAuthenticated(storedAuthStateInt === 1);
    }
  }, []);
  const login = (secret:string) => {
    setIsAuthenticated(true);
    localStorage.setItem(LOCAL_STORAGE_KEY, "1");
  };
  const logout = () => {
    setIsAuthenticated(false);
    localStorage.setItem(LOCAL_STORAGE_KEY, "0");
  };
  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout}}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
