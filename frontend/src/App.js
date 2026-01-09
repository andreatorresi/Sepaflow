import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "./components/ui/toaster";

// Layouts
import DashboardLayout from "./components/layout/DashboardLayout";
import SettingsLayout from "./components/layout/SettingsLayout";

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

// Settings Pages
import SettingsHomePage from "./pages/settings/SettingsHomePage";
import PanoramicaPage from "./pages/settings/PanoramicaPage";
import DatiPersonaliPage from "./pages/settings/DatiPersonaliPage";
import PasswordPage from "./pages/settings/PasswordPage";
import PianoPage from "./pages/settings/PianoPage";
import OrdinantiPage from "./pages/settings/OrdinantiPage";

// Settings wrapper component
const SettingsWrapper = ({ children }) => {
  return (
    <SettingsLayout>
      {children}
    </SettingsLayout>
  );
};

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
              
              {/* Settings Routes with Settings Layout */}
              <Route path="/settings" element={<SettingsWrapper><SettingsHomePage /></SettingsWrapper>} />
              <Route path="/settings/panoramica" element={<SettingsWrapper><PanoramicaPage /></SettingsWrapper>} />
              <Route path="/settings/dati-personali" element={<SettingsWrapper><DatiPersonaliPage /></SettingsWrapper>} />
              <Route path="/settings/password" element={<SettingsWrapper><PasswordPage /></SettingsWrapper>} />
              <Route path="/settings/piano" element={<SettingsWrapper><PianoPage /></SettingsWrapper>} />
              <Route path="/settings/ordinanti" element={<SettingsWrapper><OrdinantiPage /></SettingsWrapper>} />
              <Route path="/profile" element={<SettingsWrapper><DatiPersonaliPage /></SettingsWrapper>} />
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
