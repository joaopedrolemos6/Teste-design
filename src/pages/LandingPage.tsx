import React from 'react';
import { Header } from '../components/shared/Header';
import { HeroSection } from '../components/landing/HeroSection';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { PricingSection } from '../components/landing/PricingSection';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="landing" />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      
      {/* Footer */}
      <footer className="bg-[#333333] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-[#0D3B66] to-[#F95738] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="text-xl font-semibold">Plataforma</span>
          </div>
          <p className="text-white/80 mb-6">
            Transformando a forma como você trabalha, um processo de cada vez.
          </p>
          <div className="flex justify-center space-x-8 text-white/60">
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">Termos</a>
            <a href="#" className="hover:text-white">Suporte</a>
          </div>
          <p className="text-white/40 mt-8 text-sm">
            © 2025 Plataforma. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}