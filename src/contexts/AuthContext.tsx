import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '../types/user';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  createUserFromPayment: (paymentData: any) => Promise<User>;
  updateUserStatus: (status: User['status']) => void;
  isLoading: boolean;
  checkSubscriptionStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar se há usuário logado no localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      // Verificar status da assinatura se necessário
      checkUserSubscription(parsedUser);
    }
    setIsLoading(false);
  }, []);

  const checkUserSubscription = async (currentUser: User) => {
    // Verificar se a assinatura expirou
    if (currentUser.subscriptionEndDate) {
      const endDate = new Date(currentUser.subscriptionEndDate);
      const now = new Date();
      
      if (now > endDate && currentUser.status === 'active') {
        const updatedUser = { ...currentUser, status: 'expired' as const };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Em produção, integrar com seu backend/API
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      }).catch(() => {
        // Fallback para desenvolvimento - simular login
        return {
          ok: email === 'admin@test.com',
          json: () => Promise.resolve({
            user: {
              id: '1',
              email,
              name: 'Usuário Teste',
              status: 'active',
              subscriptionPlan: 'pro',
              subscriptionStatus: 'active',
              subscriptionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
              createdAt: new Date().toISOString(),
            }
          })
        };
      });
      
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Erro no login:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const createUserFromPayment = async (paymentData: any): Promise<User> => {
    const newUser: User = {
      id: Date.now().toString(),
      email: paymentData.email,
      name: paymentData.name,
      status: 'active',
      subscriptionPlan: paymentData.planId,
      subscriptionStatus: 'active',
      subscriptionEndDate: paymentData.billingCycle === 'yearly' 
        ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
        : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    };

    // Em produção, enviar para backend
    try {
      await fetch('/api/users/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user: newUser,
          paymentData,
        }),
      }).catch(() => {
        // Fallback para desenvolvimento
        console.log('Usuário criado localmente (desenvolvimento)');
      });
    } catch (error) {
      console.error('Erro ao criar usuário no backend:', error);
    }

    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return newUser;
  };

  const updateUserStatus = (status: User['status']) => {
    if (user) {
      const updatedUser = { ...user, status };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Sincronizar com backend
      fetch('/api/users/update-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId: user.id, status }),
      }).catch(() => {
        console.log('Status atualizado localmente (desenvolvimento)');
      });
    }
  };

  const checkSubscriptionStatus = async () => {
    if (user) {
      try {
        const response = await fetch(`/api/subscriptions/status/${user.id}`);
        if (response.ok) {
          const data = await response.json();
          if (data.status !== user.status) {
            updateUserStatus(data.status);
          }
        }
      } catch (error) {
        console.error('Erro ao verificar status da assinatura:', error);
      }
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    // Limpar outros dados do usuário se necessário
    localStorage.removeItem('cart');
    localStorage.removeItem('preferences');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      createUserFromPayment, 
      updateUserStatus,
      checkSubscriptionStatus,
      isLoading 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}