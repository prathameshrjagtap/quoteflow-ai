import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { ToastProvider } from "./components/Toast";

import Sidebar from "./components/layout/Sidebar";
import InstallPrompt from "./components/InstallPrompt";
import Landing from "./pages/Landing";
import Pricing from "./pages/Pricing";
import { Privacy, Terms } from "./pages/Legal";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard";
import Quotes from "./pages/Quotes";
import QuoteDetails from "./pages/QuoteDetails";
import CreateQuote from "./pages/CreateQuote";
import EditQuote from "./pages/EditQuote";
import Customers from "./pages/Customers";
import CustomerDetails from "./pages/CustomerDetails";
import Settings from "./pages/Settings";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// "/" is the public landing page; signed-in users go straight to dashboard.
function HomeRoute() {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  return user ? <Navigate to="/dashboard" replace /> : <Landing />;
}

function AppShell() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      <Sidebar />
      {/* pt-14 on mobile offsets the fixed top bar height; no offset needed on md+ */}
      <main className="flex-1 p-4 md:p-8 pt-16 md:pt-8 overflow-y-auto min-w-0">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomeRoute />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected app */}
          <Route
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/quotes" element={<Quotes />} />
            <Route path="/quotes/:id" element={<QuoteDetails />} />
            <Route path="/quotes/:id/edit" element={<EditQuote />} />
            <Route path="/create-quote" element={<CreateQuote />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/:id" element={<CustomerDetails />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/admin" element={<Admin />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
        <InstallPrompt />
      </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
