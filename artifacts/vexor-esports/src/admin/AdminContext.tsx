import { createContext, useContext, useState, type ReactNode } from "react";

interface AdminContextValue {
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("vexor_admin_token")
  );

  function login(t: string) {
    setToken(t);
    localStorage.setItem("vexor_admin_token", t);
  }

  function logout() {
    setToken(null);
    localStorage.removeItem("vexor_admin_token");
  }

  return (
    <AdminContext.Provider value={{ token, login, logout, isAuthenticated: !!token }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
