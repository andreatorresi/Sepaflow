import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "./components/ui/toaster";

// Layouts
import DashboardLayout from "./components/layout/DashboardLayout";

// Public Pages
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import AboutPage from "./pages/AboutPage";

// Protected Pages
import DashboardPage from "./pages/DashboardPage";
import TransfersPage from "./pages/TransfersPage";
import NewTransferPage from "./pages/NewTransferPage";
import BeneficiariesPage from "./pages/BeneficiariesPage";
import AccountsPage from "./pages/AccountsPage";
import ExportPage from "./pages/ExportPage";
import ScheduledPage from "./pages/ScheduledPage";
import HistoryPage from "./pages/HistoryPage";
import SettingsPage from "./pages/SettingsPage";

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/about" element={<AboutPage />} />
            
            {/* Protected Routes */}
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/transfers" element={<TransfersPage />} />
              <Route path="/transfer/new" element={<NewTransferPage />} />
              <Route path="/beneficiaries" element={<BeneficiariesPage />} />
              <Route path="/accounts" element={<AccountsPage />} />
              <Route path="/export" element={<ExportPage />} />
              <Route path="/scheduled" element={<ScheduledPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/profile" element={<SettingsPage />} />
            </Route>

            {/* Redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </div>
    </AuthProvider>
  );
}

export default App;
