"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";
import { AuthFormData, AuthResponse } from "../types";
import { login as loginApi } from "../api/auth.api";
import { toast } from "sonner";

interface User {
  email: string;
  access_token: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: Omit<AuthFormData, "name">) => Promise<void>;
  logout: () => void;
  checkAuth: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const checkAuth = useCallback((): boolean => {
    try {
      const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("auth-token="))
        ?.split("=")[1];

      if (!token || token === "undefined" || token === "null") {
        setUser(null);
        return false;
      }

      try {
        const parts = token.split(".");
        if (parts.length !== 3) {
          setUser(null);
          return false;
        }

        const payload = JSON.parse(atob(parts[1]));
        const now = Math.floor(Date.now() / 1000);

        if (payload.exp && payload.exp < now) {
          setUser(null);
          // Clear expired token
          document.cookie =
            "auth-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
          toast.error("Session expired", {
            description: "Please sign in again to continue.",
          });
          return false;
        }

        setUser({
          email: payload.email,
          access_token: token,
        });

        return true;
      } catch (err) {
        console.error("Error parsing token:", err);
        setUser(null);
        // Clear invalid token
        document.cookie =
          "auth-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
        toast.error("Invalid session", {
          description: "Please sign in again.",
        });
        return false;
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      setUser(null);
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    document.cookie =
      "auth-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    document.cookie =
      "session-id=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";

    setUser(null);
    toast.success("Signed out successfully", {
      description: "You have been logged out of your account.",
    });
    router.push("/");
  }, [router]);

  const login = async (credentials: Omit<AuthFormData, "name">) => {
    setIsLoading(true);
    try {
      const response: AuthResponse = await loginApi({
        email: credentials.email,
        password: credentials.password,
        name: "",
      });

      if (response.data) {
        const token = response.data.access_token;
        document.cookie = `auth-token=${token}; Path=/; Secure; SameSite=Strict; Max-Age=86400`;

        setUser(response.data);

        const urlParams = new URLSearchParams(window.location.search);
        const redirect = urlParams.get("redirect");

        // Don't show toast here as it's handled in AuthForm
        router.push(redirect || "/dashboard");
      }
    } catch (error) {
      setUser(null);
      throw error; // Re-throw to be handled by AuthForm
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
