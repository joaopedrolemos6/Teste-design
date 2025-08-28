import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="pt-24 pb-20 bg-gradient-to-b from-white via-gray-50/30 to-white relative overflow-hidden">
      {/* Futuristic Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-400/10 to-blue-400/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto relative">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center px-6 py-3 glass-card text-blue-600 rounded-full text-sm font-medium mb-12 holographic"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles size={16} className="mr-2" />
            Nova versão disponível - Experimente gratuitamente
          </motion.div>

          {/* Título Principal */}
          <motion.h1
            className="text-display text-gray-900 mb-8 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Transforme sua
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent animate-pulse-glow">
              {' '}gestão{' '}
            </span>
            em resultados
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed font-sf max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            A plataforma mais intuitiva para otimizar processos, 
            aumentar produtividade e acelerar o crescimento do seu negócio
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.button
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-4 text-lg font-semibold flex items-center space-x-3 shadow-apple-lg hover-lift"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Começar Agora</span>
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              className="btn-secondary px-8 py-4 text-lg font-medium flex items-center space-x-3 hover-lift"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-5 h-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <Play size={12} className="text-white ml-0.5" />
              </div>
              <span>Ver Demo</span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 border-t border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="text-center group">
              <div className="text-4xl font-bold text-blue-600 mb-3 font-sf">+50K</div>
              <div className="text-gray-600 font-medium">Usuários Ativos</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-green-500 mb-3 font-sf">98%</div>
              <div className="text-gray-600 font-medium">Satisfação</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-blue-600 mb-3 font-sf">24/7</div>
              <div className="text-gray-600 font-medium">Suporte</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}