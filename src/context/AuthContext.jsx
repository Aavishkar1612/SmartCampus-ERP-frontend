import { createContext, useContext, useState, useEffect } from "react";
import { MOCK_USERS } from "../auth/mockUsers";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("smartcampus_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (role, email, password) => {
    const validUser = MOCK_USERS[role];

    if (
      validUser &&
      validUser.email === email &&
      validUser.password === password
    ) {
      const userData = { role, email };
      setUser(userData);
      localStorage.setItem(
        "smartcampus_user",
        JSON.stringify(userData)
      );
      return { success: true };
    }

    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("smartcampus_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
