import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client";

interface AuthState {
  token?: string;
  role?: "admin" | "client";
  clientId?: string;
}

const AuthCtx = createContext<{
  auth: AuthState;
  login: (
    email: string,
    password: string
  ) => Promise<{ token: string; role: string; clientId: string }>;
  logout: () => void;
  clientConfig: any;
  refreshClientConfig: () => Promise<void>;
}>({} as any);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [auth, setAuth] = useState<AuthState>(() => {
    const token = localStorage.getItem("token") || undefined;
    const role = localStorage.getItem("role") as any;
    const clientId = localStorage.getItem("clientId") || undefined;
    return { token, role, clientId };
  });

  const [clientConfig, setClientConfig] = useState<any>(null);

  useEffect(() => {
    if (auth.clientId && auth.role === "client") {
      api.get(`/clients/${auth.clientId}`).then((res) => {
        setClientConfig(res.data);
      });
    }
  }, [auth.clientId, auth.role]);

  const login = async (email: string, password: string) => {
    const { data } = await api.post("/auth/login", { email, password });

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("clientId", data.clientId);

    setAuth({ token: data.token, role: data.role, clientId: data.clientId });

    return data;
  };

  const logout = () => {
    localStorage.clear();
    setAuth({});
    setClientConfig(null);
  };

  const refreshClientConfig = async () => {
    if (auth.clientId && auth.role === "client") {
      const {data} = await api.get(`/clients/${auth.clientId}`);
      setClientConfig(data);
    }
  };

  return (
    <AuthCtx.Provider value={{ auth, login, logout, clientConfig, refreshClientConfig }}>
      {children}
    </AuthCtx.Provider>
  );
};

export const useAuth = () => useContext(AuthCtx);
