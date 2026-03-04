import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { isSupabaseConfigured } from './lib/supabase';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Export from './pages/Export';
import { AlertCircle, ExternalLink } from 'lucide-react';

const SetupRequired: React.FC = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
    <div className="bg-white max-w-md w-full p-8 rounded-3xl shadow-xl border border-slate-200 text-center">
      <div className="bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <AlertCircle className="w-8 h-8 text-amber-600" />
      </div>
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Konfigurasi Diperlukan</h1>
      <p className="text-slate-600 mb-8">
        Aplikasi ini memerlukan koneksi ke Supabase. Silakan tambahkan kunci API berikut di panel <strong>Secrets</strong>:
      </p>
      <div className="space-y-3 text-left mb-8">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs">VITE_SUPABASE_URL</div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs">VITE_SUPABASE_ANON_KEY</div>
      </div>
      <a 
        href="https://supabase.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:underline"
      >
        Buka Dashboard Supabase <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return <Layout>{children}</Layout>;
};

const App: React.FC = () => {
  if (!isSupabaseConfigured) {
    return <SetupRequired />;
  }

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/transactions" element={
            <ProtectedRoute>
              <Transactions />
            </ProtectedRoute>
          } />
          
          <Route path="/export" element={
            <ProtectedRoute>
              <Export />
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
