import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X, User, Sparkles } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface HeaderProps {
  variant?: 'landing' | 'authenticated';
}

export function Header({ variant = 'landing' }: HeaderProps) {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleAuth = () => {
    if (user) {
      logout();
    } else {
      // Redirecionar para login ou mostrar modal
      window.location.href = '/login';
    }
  };

  return (
    <header className="fixed top-0 w-full glass-card border-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-apple holographic">
              <Sparkles size={20} className="text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900 font-sf">Plataforma</span>
          </motion.div>

          {/* Navigation - Desktop */}
          {variant === 'landing' && (
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-body text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">
                Recursos
              </a>
              <a href="#pricing" className="text-body text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">
                Preços
              </a>
              <a href="#about" className="text-body text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">
                Sobre
              </a>
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-xl">
                  <User size={16} className="text-gray-600" />
                  <span className="text-sm text-gray-900 font-medium">{user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="text-sm text-gray-600 hover:text-red-500 transition-colors duration-200"
                >
                  Sair
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => window.location.href = '/login'}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  Entrar
                </button>
                <motion.button
                  onClick={() => window.location.href = '/#pricing'}
                  className="btn-primary text-sm px-4 py-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Começar Agora
                </motion.button>
              </>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} className="text-gray-700" /> : <Menu size={24} className="text-gray-700" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && variant === 'landing' && (
          <motion.div 
            className="md:hidden py-6 border-t border-gray-100"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <nav className="flex flex-col space-y-4 px-2">
              <a href="#features" className="text-body text-gray-700 hover:text-blue-600 py-2 px-3 rounded-xl hover:bg-gray-50 transition-all duration-200">
                Recursos
              </a>
              <a href="#pricing" className="text-body text-gray-700 hover:text-blue-600 py-2 px-3 rounded-xl hover:bg-gray-50 transition-all duration-200">
                Preços
              </a>
              <a href="#about" className="text-body text-gray-700 hover:text-blue-600 py-2 px-3 rounded-xl hover:bg-gray-50 transition-all duration-200">
                Sobre
              </a>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  );
}