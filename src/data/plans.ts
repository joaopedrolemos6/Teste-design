import { Plan } from '../types/user';

export const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Essencial',
    price: 29,
    yearlyPrice: 290,
    description: 'Perfeito para começar',
    features: [
      'Até 3 projetos',
      '5GB de armazenamento',
      'Suporte por email',
      'Relatórios básicos',
      'Integração com principais ferramentas',
    ],
  },
  {
    id: 'pro',
    name: 'Profissional',
    price: 79,
    yearlyPrice: 790,
    description: 'Para equipes em crescimento',
    popular: true,
    features: [
      'Projetos ilimitados',
      '50GB de armazenamento',
      'Suporte prioritário',
      'Analytics avançado',
      'API personalizada',
      'Integrações premium',
      'Colaboração em equipe',
    ],
  },
  {
    id: 'enterprise',
    name: 'Empresarial',
    price: 199,
    yearlyPrice: 1990,
    description: 'Para grandes organizações',
    features: [
      'Tudo do Profissional',
      'Armazenamento ilimitado',
      'Suporte 24/7 dedicado',
      'White-label disponível',
      'SLA garantido',
      'Treinamento personalizado',
      'Gerente de conta dedicado',
      'Implementação assistida',
    ],
  },
];