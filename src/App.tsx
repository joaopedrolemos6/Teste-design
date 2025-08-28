import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ErrorBoundary } from './components/shared/ErrorBoundary';
import { LoadingSpinner } from './components/shared/LoadingSpinner';
import { LandingPage } from './pages/LandingPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './components/auth/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { analytics } from './utils/analytics';

// Componente para roteamento inteligente da raiz
function RootRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" message="Carregando..." />
      </div>
    );
  }

  // Se usuário logado com assinatura ativa, vai para dashboard
  if (user && user.status === 'active') {
    return <Navigate to="/dashboard" replace />;
  }

  // Caso contrário, mostra landing page
  return <LandingPage />;
}

function AppContent() {
  React.useEffect(() => {
    // Inicializar analytics
    analytics.trackPageView(window.location.pathname);
    
    // Track inicial do usuário
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      analytics.setUserId(user.id);
      analytics.track('app_loaded', { 
        userStatus: user.status,
        subscriptionPlan: user.subscriptionPlan 
      });
    } else {
      analytics.track('app_loaded', { userStatus: 'visitor' });
    }
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<RootRoute />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        
        {/* Rota catch-all - redireciona para raiz */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;