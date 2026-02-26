import { createContext, useContext, useState, useEffect } from "react";
import { MOCK_USERS } from "../auth/mockUsers";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Check saved login on app load
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("smartcampus_user");

      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);

        // Basic validation
        if (parsedUser?.role && parsedUser?.email) {
          setUser(parsedUser);
        } else {
          localStorage.removeItem("smartcampus_user");
        }
      }
    } catch (error) {
      localStorage.removeItem("smartcampus_user");
    } finally {
      setLoading(false);
    }
  }, []);

  // 🔹 Login Function
  const login = (role, email, password) => {
    const validUser = MOCK_USERS[role];

    if (!validUser) {
      return { success: false, message: "Invalid role selected" };
    }

    if (
      validUser.email === email &&
      validUser.password === password
    ) {
      const userData = {
        id: validUser.id || Date.now(),
        role,
        email,
        name: validUser.name || "User",
        loginTime: Date.now()
      };

      setUser(userData);
      localStorage.setItem(
        "smartcampus_user",
        JSON.stringify(userData)
      );

      return { success: true };
    }

    return { success: false, message: "Invalid email or password" };
  };

  // 🔹 Logout Function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("smartcampus_user");
  };

  // 🔹 Optional: Auto Logout After 8 Hours
  useEffect(() => {
    if (!user) return;

    const SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 hours
    const currentTime = Date.now();

    if (currentTime - user.loginTime > SESSION_DURATION) {
      logout();
    }
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);