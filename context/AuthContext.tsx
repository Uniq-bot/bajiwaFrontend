import { createContext, createElement, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface AuthContextType {
  isAuthenticated: boolean;
  isOnBoarded: boolean;
  isLoading: boolean;
  signUp: (data: any) => Promise<void>;
  login: (data: any) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthDataContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnBoarded, setIsOnBoarded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

 useEffect(() => {
  const checkAuth = async () => {
    console.log("1. checkAuth started");
    try {
      const userData = await AsyncStorage.getItem("userData");
      console.log("2. userData:", userData); // null if nothing saved
      if (userData) {
        const parsed = JSON.parse(userData);
        setIsAuthenticated(true);
        setIsOnBoarded(parsed.isOnBoarded ?? false);
      }
    } catch (error) {
      console.log("3. ERROR:", error); // 👈 what does this say?
    } finally {
      console.log("4. setIsLoading(false)");
      setIsLoading(false);
    }
  };

  checkAuth();
}, []);
  const signUp = async (data: any) => {
    const profileData = { ...data, isOnBoarded: false };
    await AsyncStorage.setItem("userData", JSON.stringify(profileData));
    setIsAuthenticated(true);
    setIsOnBoarded(false);
  };

  const login = async (data: any) => {
    await AsyncStorage.setItem("userData", JSON.stringify(data));
    setIsAuthenticated(true);
    setIsOnBoarded(data.isOnBoarded ?? false);
  };

  const logout = async () => {
    await AsyncStorage.removeItem("userData");
    setIsAuthenticated(false);
    setIsOnBoarded(false);
  };

  return createElement(
    AuthDataContext.Provider,
    { value: { isAuthenticated, isOnBoarded, isLoading, signUp, login, logout } },
    children
  );
};