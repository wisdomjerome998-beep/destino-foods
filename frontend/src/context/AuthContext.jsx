import { useEffect, useState } from "react";
import {
  authenticateDemoUser,
  createDemoUser,
  seedDemoAdmin,
  updateDemoProfile,
} from "../lib/demoStore";
import { isDemoMode, requestApi } from "../lib/api";
import AuthContext from "./authContextState";

const SESSION_KEY = "destino-session";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (isDemoMode) {
      seedDemoAdmin().catch((error) => console.error("Could not prepare demo admin:", error));
    }
  }, []);

  const saveSession = (nextSession) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    setSession(nextSession);
  };

  const signUp = async (form) => {
    if (isDemoMode) {
      const user = await createDemoUser(form);
      saveSession({ user });
      return user;
    }
    const data = await requestApi("/auth/signup", {
      method: "POST",
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      }),
    });
    saveSession({ token: data.token, user: data.user });
    return data.user;
  };

  const signIn = async (credentials) => {
    if (isDemoMode) {
      await seedDemoAdmin();
      const user = await authenticateDemoUser(credentials);
      saveSession({ user });
      return user;
    }
    const data = await requestApi("/auth/signin", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
    saveSession({ token: data.token, user: data.user });
    return data.user;
  };

  const updateProfile = async (profile) => {
    let updatedUser;
    if (isDemoMode) {
      updatedUser = await updateDemoProfile({ ...profile, userId: session?.user?.id });
    } else {
      const data = await requestApi("/auth/me", {
        method: "PATCH",
        body: JSON.stringify(profile),
      });
      updatedUser = data.user;
    }
    saveSession({ ...session, user: updatedUser });
    return updatedUser;
  };

  const signOut = () => {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
  };

  const value = {
    user: session?.user ?? null,
    signUp,
    signIn,
    updateProfile,
    signOut,
    isDemoMode,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
