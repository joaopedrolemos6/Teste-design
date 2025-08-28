import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { plans } from '../../data/plans';
import { analytics } from '../../utils/analytics';
import { useConversion } from '../../hooks/useConversion';

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);
  const { startConversion } = useConversion();

  const handleSelectPlan = (planId: string) => {
    const plan = plans.find(p => p.id === planId);
    if (plan) {
      const price = isYearly ? plan.yearlyPrice : plan.price;
      
      // Iniciar tracking de conversão
      startConversion(planId, isYearly ? 'yearly' : 'monthly', price);
      
      // Analytics
      analytics.trackPlanSelected(planId, plan.name, price, isYearly ? 'yearly' : 'monthly');
      
      // Redirecionar para checkout
      window.location.href = `/checkout?plan=${planId}&billing=${isYearly ? 'yearly' : 'monthly'}`;
    }
  };

  // Track quando usuário visualiza seção de preços
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            analytics.track('pricing_section_viewed');
          }
        });
      },
      { threshold: 0.5 }
    );

    const section = document.getElementById('pricing');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const handlePlanHover = (planId: string) => {
    const plan = plans.find(p => p.id === planId);
    if (plan) {
      analytics.trackPlanViewed(
        planId, 
        plan.name, 
        isYearly ? plan.yearlyPrice : plan.price
      );
    }
  };

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-white to-gray-50/50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-gradient-to-r from-blue-400/5 to-purple-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-gradient-to-r from-purple-400/5 to-blue-400/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 relative">
          <motion.h2
            className="text-headline text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Escolha seu
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}plano ideal
            </span>
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-sf"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Transparência total, sem surpresas. Cancele quando quiser.
          </motion.p>

          {/* Toggle de billing */}
          <motion.div
            className="flex items-center justify-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <span className={`text-lg mr-4 font-sf ${!isYearly ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
              Mensal
            </span>
            <button
              onClick={() => {
                setIsYearly(!isYearly);
                analytics.track('billing_cycle_changed', { 
                  cycle: !isYearly ? 'yearly' : 'monthly' 
                });
              }}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                isYearly ? 'bg-blue-600 shadow-glow' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform shadow-apple ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-lg ml-4 font-sf ${isYearly ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
              Anual
              <span className="ml-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-apple">
                -17%
              </span>
            </span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              className={`relative bg-white rounded-2xl p-8 border-2 transition-all duration-300 hover:shadow-apple-lg cursor-pointer hover-lift group ${
                plan.popular 
                  ? 'border-blue-600 shadow-apple-lg transform scale-105 ring-1 ring-blue-600/20' 
                  : 'border-gray-200 hover:border-blue-300'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              onHoverStart={() => handlePlanHover(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1 shadow-apple">
                    <Star size={16} />
                    <span>Mais Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-sf">{plan.name}</h3>
                <p className="text-gray-600 mb-6 font-sf">{plan.description}</p>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-5xl font-bold text-gray-900 font-sf">
                    R${isYearly ? Math.floor(plan.yearlyPrice / 12) : plan.price}
                  </span>
                  <span className="text-gray-600 ml-2 font-sf">/mês</span>
                </div>
                {isYearly && (
                  <p className="text-sm text-green-600 font-semibold font-sf">
                    Economia de R${plan.price * 12 - plan.yearlyPrice}/ano
                  </p>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <div className="w-5 h-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <Check size={12} className="text-white" />
                    </div>
                    <span className="text-gray-700 font-sf">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                onClick={() => handleSelectPlan(plan.id)}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 font-sf ${
                  plan.popular
                    ? 'btn-primary shadow-apple'
                    : 'btn-secondary hover:bg-blue-600 hover:text-white hover:border-blue-600'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Escolher Plano
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16 relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center items-center space-x-8 mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">💳</span>
              </div>
              <span className="text-gray-700 font-sf">Todos os cartões</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">🔒</span>
              </div>
              <span className="text-gray-700 font-sf">100% seguro</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📞</span>
              </div>
              <span className="text-gray-700 font-sf">Suporte 24/7</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 font-sf">
            Política de reembolso de 30 dias. Sem taxas de cancelamento.
          </p>
        </motion.div>
      </div>
    </section>
  );
}