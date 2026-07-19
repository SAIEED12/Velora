"use client";

import { useEffect, useState } from "react";
import { clearSession, getSession } from "@/lib/local-store";

export function useAuth() {
  const [session, setSession] = useState(() => getSession());

  const user = session?.user || null;

  useEffect(() => {
    const syncSession = () => setSession(getSession());
    window.addEventListener("velora-session-change", syncSession);
    window.addEventListener("storage", syncSession);
    return () => {
      window.removeEventListener("velora-session-change", syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, []);

  return {
    user,
    session,
    isLoggedIn: !!user,
    isAdmin: user?.role === "Admin",
    isLoading: false,
    refreshSession: () => setSession(getSession()),
    signOutLocal: () => {
      clearSession();
      setSession(null);
    },
  };
}
