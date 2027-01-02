import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/Api";
const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function login(data) {
    try {
      const { email, password } = data;
      const response = await api.post("/login", { email, password });
      setUser(response.data.data);
      return response.data;
    } catch (err) {
      return {
        success: false,
        message: err.message,
      };
    }
  }

  async function register(data) {
    try {
      const { name, email, password } = data;
      const response = await api.post("/register", { name, email, password });
      setUser(response.data.data);
      return response.data;
    } catch (err) {
      return {
        success: false,
        message: err.message,
      };
    }
  }

  async function logout() {
    try {
      const response = await api.post("/logout");
      setUser(null);
      return response.data;
    } catch (err) {
      return {
        success: false,
        message: err.message,
      };
    }
  }

  async function getMe() {
    setLoading(true);
    try {
      const response = await api.get("/me");
      if (response.data.success) {
        setUser(response.data.data);
      }
    } catch (err) {
      return {
        success: false,
        message: err.message,
      };
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getMe();
  }, []);
  return (
    <UserContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </UserContext.Provider>
  );
}

function useUser() {
  return useContext(UserContext);
}

export { UserProvider, useUser };
