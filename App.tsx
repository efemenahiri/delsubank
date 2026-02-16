
import React, { useState, createContext, useContext, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import TransferPage from './pages/TransferPage';
import SpendPage from './pages/SpendPage';
import SavePage from './pages/SavePage';
import BorrowPage from './pages/BorrowPage';
import InvestPage from './pages/InvestPage';
import SecurityPage from './pages/SecurityPage';
import AirtimePage from './pages/AirtimePage';
import InternetPage from './pages/InternetPage';
import ElectricityPage from './pages/ElectricityPage';
import BettingPage from './pages/BettingPage';
import ProfilePage from './pages/ProfilePage';
import CardsPage from './pages/CardsPage';
import Layout from './components/Layout';

// Two-Factor Authentication Context
interface TwoFactorContextType {
  is2faEnabled: boolean;
  setIs2faEnabled: (enabled: boolean) => void;
  currentTotpCode: string;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  failedAttempts: number;
  incrementFailedAttempts: () => void;
  isAccountLocked: boolean;
  unlockAccount: () => void;
  recoveryCodes: string[];
  generateRecoveryCodes: () => void;
}

const TwoFactorContext = createContext<TwoFactorContextType | undefined>(undefined);

export const use2FA = () => {
  const context = useContext(TwoFactorContext);
  if (!context) throw new Error("use2FA must be used within a TwoFactorProvider");
  return context;
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isAccountLocked } = use2FA();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isAccountLocked) return (
    <div className="min-h-screen bg-[#0A0E17] flex items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500 border border-red-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <h1 className="text-3xl font-black">Account Locked</h1>
        <p className="text-slate-400">Your account has been temporarily locked due to too many failed 2FA attempts. Please contact support to recover your access.</p>
        <button onClick={() => window.location.reload()} className="gradient-bg px-8 py-3 rounded-xl font-bold">Try Again</button>
      </div>
    </div>
  );
  return <Layout>{children}</Layout>;
};

const App: React.FC = () => {
  const [is2faEnabled, setIs2faEnabled] = useState(() => localStorage.getItem('delsu_2fa_enabled') === 'true');
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('delsu_auth') === 'true');
  const [currentTotpCode, setCurrentTotpCode] = useState('123456');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isAccountLocked, setIsAccountLocked] = useState(false);
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>(() => {
    const saved = localStorage.getItem('delsu_recovery_codes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('delsu_2fa_enabled', is2faEnabled.toString());
  }, [is2faEnabled]);

  useEffect(() => {
    localStorage.setItem('delsu_auth', isAuthenticated.toString());
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('delsu_recovery_codes', JSON.stringify(recoveryCodes));
  }, [recoveryCodes]);

  const login = () => setIsAuthenticated(true);
  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('delsu_auth');
  };

  const incrementFailedAttempts = () => {
    setFailedAttempts(prev => {
      const next = prev + 1;
      if (next >= 3) setIsAccountLocked(true);
      return next;
    });
  };

  const unlockAccount = () => {
    setFailedAttempts(0);
    setIsAccountLocked(false);
  };

  const generateRecoveryCodes = () => {
    const codes = Array.from({ length: 8 }, () => Math.random().toString(36).substring(2, 10).toUpperCase());
    setRecoveryCodes(codes);
  };

  useEffect(() => {
    const generateCode = () => {
      const timeStep = Math.floor(Date.now() / 30000);
      const code = ((timeStep * 123456789) % 900000 + 100000).toString();
      setCurrentTotpCode(code);
    };
    generateCode();
    const interval = setInterval(generateCode, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <TwoFactorContext.Provider value={{ 
      is2faEnabled, setIs2faEnabled, currentTotpCode, isAuthenticated, login, logout,
      failedAttempts, incrementFailedAttempts, isAccountLocked, unlockAccount,
      recoveryCodes, generateRecoveryCodes
    }}>
      <div className="bg-[#0A0E17] text-white min-h-screen">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/transfer" element={<ProtectedRoute><TransferPage /></ProtectedRoute>} />
          <Route path="/spend" element={<ProtectedRoute><SpendPage /></ProtectedRoute>} />
          <Route path="/save" element={<ProtectedRoute><SavePage /></ProtectedRoute>} />
          <Route path="/borrow" element={<ProtectedRoute><BorrowPage /></ProtectedRoute>} />
          <Route path="/invest" element={<ProtectedRoute><InvestPage /></ProtectedRoute>} />
          <Route path="/security" element={<ProtectedRoute><SecurityPage /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><SecurityPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/cards" element={<ProtectedRoute><CardsPage /></ProtectedRoute>} />
          <Route path="/airtime" element={<ProtectedRoute><AirtimePage /></ProtectedRoute>} />
          <Route path="/internet" element={<ProtectedRoute><InternetPage /></ProtectedRoute>} />
          <Route path="/electricity" element={<ProtectedRoute><ElectricityPage /></ProtectedRoute>} />
          <Route path="/betting" element={<ProtectedRoute><BettingPage /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </TwoFactorContext.Provider>
  );
};

export default App;
