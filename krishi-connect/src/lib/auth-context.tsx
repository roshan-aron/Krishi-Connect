"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { User } from "@/lib/db";

interface AuthContextType {
  user: User | null;
  login: (phone: string, password: string, role: "farmer" | "buyer") => Promise<boolean>;
  signup: (data: Partial<User> & { password: string }) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "krishi_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
    setIsLoading(false);
  }, []);

  const login = async (phone: string, _password: string, role: "farmer" | "buyer"): Promise<boolean> => {
    setIsLoading(true);
    // Demo: accept any credentials, create a session
    const demoUser: User = {
      id: role === "farmer" ? "farmer_1" : "buyer_1",
      name: role === "farmer" ? "Ramesh Kumar" : "Anil Sharma",
      phone,
      role,
      location: role === "farmer" ? "Nashik, Maharashtra" : "Mumbai, Maharashtra",
      createdAt: new Date().toISOString(),
    };
    setUser(demoUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoUser));
    setIsLoading(false);
    return true;
  };

  const signup = async (data: Partial<User> & { password: string }): Promise<boolean> => {
    setIsLoading(true);
    const newUser: User = {
      id: `${data.role}_${Date.now()}`,
      name: data.name || "New User",
      phone: data.phone || "",
      email: data.email,
      role: data.role || "buyer",
      location: data.location,
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
