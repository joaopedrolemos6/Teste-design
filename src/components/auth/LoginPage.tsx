import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function LoginPage() {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const success = await login(formData.email, formData.password);
    if (success) {
      window.location.href = '/dashboard';
    } else {
      alert('Credenciais inválidas');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-400/5 to-purple-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-gradient-to-r from-purple-400/5 to-blue-400/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-md w-full">
        <motion.div
          className="text-center mb-10 relative"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={() => window.location.href = '/'}
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 font-sf font-medium transition-colors duration-200"
          >
            <ArrowLeft size={20} className="mr-2" />
            Voltar ao site
          </button>
          
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-apple-lg">
            <User size={28} className="text-white" />
          </div>
          <h1 className="text-headline text-gray-900 mb-3 font-sf">Entrar na Plataforma</h1>
          <p className="text-gray-600 font-sf">Acesse sua conta para continuar</p>
        </motion.div>

        <motion.div
          className="glass-card p-8 shadow-apple-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3 font-sf">
                <Mail size={16} className="inline mr-2" />
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="input-apple"
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3 font-sf">
                <Lock size={16} className="inline mr-2" />
                Senha
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="input-apple"
                placeholder="Sua senha"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                <span className="text-sm text-gray-600 font-sf">Lembrar-me</span>
              </label>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-sf transition-colors duration-200">
                Esqueceu a senha?
              </a>
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-4 font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-apple-lg"
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Entrando...</span>
                </div>
              ) : (
                'Entrar'
              )}
            </motion.button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600 font-sf">
              Ainda não tem uma conta?{' '}
              <a href="/#pricing" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-200">
                Escolha seu plano
              </a>
            </p>
          </div>
        </motion.div>

        <motion.div
          className="text-center mt-8 text-sm text-gray-500 font-sf"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center justify-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
              <Lock size={12} className="text-white" />
            </div>
            <span>Login seguro e criptografado</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}