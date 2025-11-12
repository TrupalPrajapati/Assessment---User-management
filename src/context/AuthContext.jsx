import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  // get the user data from the localstorage
  const [authUser, setAuthUser] = useState(() => {
    const saved = localStorage.getItem("authUser");
    return saved ? JSON.parse(saved) : null;
  });

  // this is for future use if we want to make some private routes
  const [isAuthenticated, setIsAuthenticated] = useState(!!authUser);

  const [loginEmail, setLoginEmail] = useState("");

  useEffect(() => {
    if (authUser) {
      localStorage.setItem("authUser", JSON.stringify(authUser));
      setIsAuthenticated(true);
    } else {
      localStorage.removeItem("authUser");
      setIsAuthenticated(false);
    }
  }, [authUser]);

  // login user data set to login state
  const login = (userData) => {
    setAuthUser(userData);
    setLoginEmail(userData.email);
  };

  // at the time of logout clear the state
  const logout = () => {
    setAuthUser(null);
    setLoginEmail("");
    localStorage.removeItem("authUser");
  };

  // rerturn this data
  return (
    <AuthContext.Provider
      value={{
        authUser,
        isAuthenticated,
        loginEmail,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);