import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import API_URL from "../lib/api.js";

const AuthContext = createContext(null);

const getStoredToken = () => localStorage.getItem("token");

const clearStoredSession = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("organization");
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [organization, setOrganization] = useState(null);
  const [membershipId, setMembershipId] = useState(null);
  const [status, setStatus] = useState("loading");

  const establishSession = useCallback((data) => {
    if (!data?.token || !data?.user || !data?.organization) {
      throw new Error("Invalid authentication response.");
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("organization", JSON.stringify(data.organization));

    setUser(data.user);
    setOrganization(data.organization);
    setMembershipId(data.membershipId ?? null);
    setStatus("authenticated");
  }, []);

  const logout = useCallback(() => {
    clearStoredSession();
    setUser(null);
    setOrganization(null);
    setMembershipId(null);
    setStatus("unauthenticated");
  }, []);

  const refreshSession = useCallback(async () => {
    const token = getStoredToken();

    if (!token) {
      logout();
      return false;
    }

    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.status === 401 || response.status === 403) {
        logout();
        return false;
      }

      if (!response.ok) {
        setStatus("error");
        return false;
      }

      const body = await response.json();
      const data = body.data;

      if (!data?.user || !data?.organization) {
        logout();
        return false;
      }

      setUser(data.user);
      setOrganization(data.organization);
      setMembershipId(data.membershipId ?? null);

      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("organization", JSON.stringify(data.organization));

      setStatus("authenticated");
      return true;
    } catch {
      setStatus("error");
      return false;
    }
  }, [logout]);

  useEffect(() => {
    let active = true;

    const initialiseSession = async () => {
      const token = getStoredToken();

      if (!token) {
        if (active) setStatus("unauthenticated");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!active) return;

        if (response.status === 401 || response.status === 403) {
          clearStoredSession();
          setUser(null);
          setOrganization(null);
          setMembershipId(null);
          setStatus("unauthenticated");
          return;
        }

        if (!response.ok) {
          setStatus("error");
          return;
        }

        const body = await response.json();
        const data = body.data;

        if (!data?.user || !data?.organization) {
          clearStoredSession();
          setStatus("unauthenticated");
          return;
        }

        setUser(data.user);
        setOrganization(data.organization);
        setMembershipId(data.membershipId ?? null);

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("organization", JSON.stringify(data.organization));

        setStatus("authenticated");
      } catch {
        if (active) setStatus("error");
      }
    };

    initialiseSession();

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      organization,
      membershipId,
      status,
      isAuthenticated: status === "authenticated",
      isLoading: status === "loading",
      establishSession,
      refreshSession,
      logout,
    }),
    [
      user,
      organization,
      membershipId,
      status,
      establishSession,
      refreshSession,
      logout,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }

  return context;
}
