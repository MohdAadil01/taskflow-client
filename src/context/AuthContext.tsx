import { createContext, useState, useEffect, useContext } from "react";
import { getCurrentUser } from "../services/authService"; // We will create this next

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("accessToken");
      if (token) {
        try {
          const { user } = await getCurrentUser();
          setUser(user);
        } catch (error) {
          console.error("Failed to fetch user", error);
          localStorage.removeItem("accessToken");
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const value = { user, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
