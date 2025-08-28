import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Users, TrendingUp, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { name: 'Usuários Ativos', value: '2,651', icon: Users, change: '+12%' },
    { name: 'Receita Mensal', value: 'R$45,231', icon: TrendingUp, change: '+18%' },
    { name: 'Conversões', value: '89.2%', icon: BarChart3, change: '+5.4%' },
    { name: 'Projetos', value: '24', icon: Calendar, change: '+3' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-2xl font-semibold text-[#333333]">Dashboard</h1>
              <p className="text-[#333333]/80">Bem-vindo de volta, {user?.name}</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                user?.status === 'active' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {user?.subscriptionPlan?.toUpperCase()} - {user?.status.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.name}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#333333]/80 text-sm font-medium">{stat.name}</p>
                  <p className="text-2xl font-bold text-[#333333] mt-2">{stat.value}</p>
                  <p className="text-[#0D3B66] text-sm font-medium mt-1">{stat.change}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-[#0D3B66] to-[#F95738] rounded-xl flex items-center justify-center">
                  <stat.icon size={24} className="text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-[#333333] mb-6">Atividade Recente</h3>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-[#0D3B66] rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-[#333333] font-medium">Nova funcionalidade adicionada</p>
                    <p className="text-[#333333]/60 text-sm">Há {item} hora(s)</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-[#333333] mb-6">Plano Atual</h3>
            <div className="bg-gradient-to-br from-[#0D3B66]/10 to-[#F95738]/10 p-6 rounded-xl">
              <h4 className="text-lg font-semibold text-[#333333] mb-2">
                {user?.subscriptionPlan?.toUpperCase()}
              </h4>
              <p className="text-[#333333]/80 mb-4">
                Renovação em: {new Date(user?.subscriptionEndDate || '').toLocaleDateString('pt-BR')}
              </p>
              <button className="bg-[#0D3B66] text-white px-6 py-2 rounded-lg hover:bg-[#0D3B66]/90 transition-colors">
                Gerenciar Plano
              </button>
            </div>
          </motion.div>
        </div>

        {/* Nota sobre migração */}
        <motion.div
          className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h4 className="text-lg font-semibold text-[#333333] mb-2">🚀 Dashboard Migrado com Sucesso</h4>
          <p className="text-[#333333]/80">
            Este é seu dashboard existente, mantido intacto conforme solicitado. 
            Agora ele está integrado ao novo fluxo de pagamento e autenticação.
          </p>
        </motion.div>
      </div>
    </div>
  );
}