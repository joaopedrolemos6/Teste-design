import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireSubscription?: boolean;
}

export function ProtectedRoute({ children, requireSubscription = true }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-[#0D3B66]/20 border-t-[#0D3B66] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#333333]/80">Carregando...</p>
        </div>
      </div>
    );
  }

  // Se não há usuário logado, redirecionar para login
  if (!user) {
    window.location.href = '/login';
    return null;
  }

  // Se requer assinatura ativa
  if (requireSubscription && user.status !== 'active') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <h1 className="text-2xl font-bold text-[#333333] mb-4">Assinatura Necessária</h1>
          <p className="text-[#333333]/80 mb-6">
            Para acessar esta área, você precisa de uma assinatura ativa.
          </p>
          <button
            onClick={() => window.location.href = '/#pricing'}
            className="bg-[#0D3B66] text-white px-6 py-3 rounded-lg hover:bg-[#0D3B66]/90"
          >
            Ver Planos
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}