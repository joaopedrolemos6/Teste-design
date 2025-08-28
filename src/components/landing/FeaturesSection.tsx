import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Shield, Zap, Users, Globe, Smartphone } from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Analytics Avançado',
    description: 'Dashboards intuitivos com métricas em tempo real para tomada de decisões estratégicas.',
  },
  {
    icon: Shield,
    title: 'Segurança Total',
    description: 'Criptografia de ponta e conformidade com padrões internacionais de segurança.',
  },
  {
    icon: Zap,
    title: 'Performance Otimizada',
    description: 'Velocidade excepcional com arquitetura moderna e escalável.',
  },
  {
    icon: Users,
    title: 'Colaboração Eficiente',
    description: 'Ferramentas de trabalho em equipe que conectam e produtividade.',
  },
  {
    icon: Globe,
    title: 'Acesso Global',
    description: 'Disponível em qualquer lugar, qualquer hora, em todos os dispositivos.',
  },
  {
    icon: Smartphone,
    title: 'Mobile First',
    description: 'Experiência perfeita em dispositivos móveis com design responsivo.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 relative">
          <motion.h2
            className="text-headline text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Recursos que fazem a
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}diferença
            </span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto font-sf"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Descubra como nossa plataforma pode revolucionar a forma como você trabalha
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="relative bg-white p-8 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-apple-lg transition-all duration-300 hover-lift group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-apple group-hover:shadow-glow transition-all duration-300">
                <feature.icon size={24} className="text-white" />
              </div>
              <h3 className="text-title text-gray-900 mb-4 font-sf">
                {feature.title}
              </h3>
              <p className="text-body text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}