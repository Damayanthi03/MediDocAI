import { useState, useEffect } from "react";
import { getUser, type AuthUser } from "@/lib/auth";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(getUser);

  useEffect(() => {
    const sync = () => setUser(getUser());
    window.addEventListener("medidoc_auth_change", sync);
    return () => window.removeEventListener("medidoc_auth_change", sync);
  }, []);

  return { user, isLoggedIn: user !== null };
}
