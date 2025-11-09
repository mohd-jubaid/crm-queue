import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Leads from "./pages/Leads";
import ClientConfig from "./pages/ClientConfig";
import ClientCreate from "./pages/ClientCreate";
import ClientList from "./pages/ClientList";

import { AuthProvider, useAuth } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

function Layout({ children }: { children: React.ReactNode }) {
  const { logout } = useAuth();
  return (
    <>
      <header className="p-4 border-b flex justify-end bg-white">
        <button onClick={logout} className="btn">Logout</button>
      </header>
      <div className="container-page">{children}</div>
    </>

  );
}

function RoleBasedHome() {
  const { auth } = useAuth();

  return auth.role === "admin" ? (
    <Layout>
      <ClientList />
    </Layout>
  ) : (
    <Layout>
      <Leads />
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* ROLE-BASED HOME PAGE */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <RoleBasedHome />
              </ProtectedRoute>
            }
          />

          {/* Client-only pages */}
          <Route
            path="/config"
            element={
              <ProtectedRoute>
                <Layout>
                  <ClientConfig />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Admin-only pages */}
          <Route
            path="/clients"
            element={
              <ProtectedRoute>
                <Layout>
                  <ClientList />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/clients/create"
            element={
              <ProtectedRoute>
                <Layout>
                  <ClientCreate />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
