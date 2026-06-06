"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    async function loadSession() {
      const response = await fetch("/api/auth/me");
      const data = await response.json();
      setUser(data.user);
      setIsReady(true);
    }

    loadSession();
  }, []);

  const value = useMemo(
    () => ({
      user,
      isReady,
      isAdmin: user?.role === "admin",
      async signIn(email, password) {
        const response = await fetch("/api/auth/signin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await response.json();

        if (!response.ok) {
          return { ok: false, message: data.message };
        }

        setUser(data.user);
        return { ok: true, user: data.user };
      },
      async signUp({ name, email, password }) {
        const response = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await response.json();

        if (!response.ok) {
          return { ok: false, message: data.message };
        }

        setUser(data.user);
        return { ok: true, user: data.user };
      },
      async signOut() {
        await fetch("/api/auth/signout", { method: "POST" });
        setUser(null);
      },
    }),
    [isReady, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
