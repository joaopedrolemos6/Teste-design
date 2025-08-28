# Reestruturação SaaS - Fluxo Landing → Checkout → Dashboard

## 📋 Visão Geral

Este projeto implementa uma reestruturação completa de aplicação SaaS, transformando o fluxo direto de login em um funil de conversão moderno:

**Fluxo Antigo:** Login → Dashboard  
**Novo Fluxo:** Landing Page → Planos → Checkout → Criação automática de conta → Dashboard

## 🎨 Design System

### Paleta de Cores
- **Fundo:** #FFFFFF
- **Primária:** #0D3B66 (Azul petróleo)
- **Secundária:** #F95738 (Laranja queimado)
- **Texto:** #333333 (Cinza escuro)

### Estilo
- Design inspirado no Apple - limpo, moderno, minimalista
- Animations e micro-interações sutis
- Tipografia hierárquica com espaçamento generoso

## 🏗️ Arquitetura

### Estrutura de Arquivos
```
src/
├── components/
│   ├── shared/           # Componentes reutilizáveis
│   │   ├── Header.tsx
│   │   └── ProtectedRoute.tsx
│   ├── landing/          # Landing page
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   └── PricingSection.tsx
│   ├── checkout/         # Processo de pagamento
│   │   └── CheckoutForm.tsx
│   ├── auth/            # Autenticação
│   │   └── LoginPage.tsx
│   └── dashboard/       # Dashboard existente
│       └── Dashboard.tsx
├── contexts/            # Context API
│   └── AuthContext.tsx
├── pages/              # Páginas principais
│   ├── LandingPage.tsx
│   ├── CheckoutPage.tsx
│   └── DashboardPage.tsx
├── types/              # TypeScript types
│   └── user.ts
├── data/               # Dados estáticos
│   └── plans.ts
└── utils/              # Utilitários
    └── paymentService.ts
```

## 🔄 Fluxo de Usuário

### 1. Visitante (Status: visitor)
- Acessa landing page
- Visualiza recursos e preços
- Pode fazer login se já tem conta

### 2. Processo de Conversão
- Seleciona plano na seção de preços
- Redirecionado para checkout
- Preenche dados de pagamento
- Pagamento processado via Stripe

### 3. Pós-Pagamento (Status: active)
- Conta criada automaticamente
- Usuário logado automaticamente
- Redirecionado para dashboard
- Acesso completo à plataforma

## 🔐 Sistema de Autenticação

### Estados de Usuário
```typescript
type UserStatus = 'visitor' | 'pending' | 'active' | 'expired';

interface User {
  id: string;
  email: string;
  name: string;
  status: UserStatus;
  subscriptionPlan?: 'basic' | 'pro' | 'enterprise';
  subscriptionStatus?: 'active' | 'canceled' | 'past_due';
  subscriptionEndDate?: string;
  createdAt: string;
}
```

### Fluxo de Autenticação
1. **Visitante:** Sem autenticação, acesso apenas à landing
2. **Pós-Pagamento:** Criação automática de conta + login
3. **Login Existente:** Verificação de status de assinatura
4. **Roteamento Inteligente:** Redirecionamento baseado no status

## 💳 Integração de Pagamento

### Stripe Integration
```typescript
// Exemplo de configuração
const stripe = new Stripe('pk_test_...', {
  apiVersion: '2023-10-16',
});

// Criação de Payment Intent
const paymentIntent = await stripe.paymentIntents.create({
  amount: plan.price * 100, // Centavos
  currency: 'brl',
  customer: customerId,
});
```

### Webhooks Essenciais
- `payment_intent.succeeded` → Ativar conta
- `invoice.payment_failed` → Notificar falha
- `customer.subscription.deleted` → Desativar conta

## 🗄️ Banco de Dados

### Tabelas Necessárias

#### Usuários (Existente + Modificações)
```sql
-- Adicionar campos à tabela users existente
ALTER TABLE users ADD COLUMN subscription_status VARCHAR(20) DEFAULT 'inactive';
ALTER TABLE users ADD COLUMN subscription_plan VARCHAR(20);
ALTER TABLE users ADD COLUMN subscription_end_date TIMESTAMP;
ALTER TABLE users ADD COLUMN stripe_customer_id VARCHAR(50);
```

#### Nova Tabela: Assinaturas
```sql
CREATE TABLE subscriptions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  stripe_subscription_id VARCHAR(50),
  plan_id VARCHAR(20),
  status VARCHAR(20),
  current_period_start TIMESTAMP,
  current_period_end TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### Nova Tabela: Pagamentos
```sql
CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  stripe_payment_intent_id VARCHAR(50),
  amount INTEGER,
  currency VARCHAR(3),
  status VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🚀 Deploy e Configuração

### Variáveis de Ambiente
```env
# Stripe
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Database
DATABASE_URL=postgresql://...

# JWT
JWT_SECRET=your_jwt_secret
```

### Scripts de Deploy
```json
{
  "scripts": {
    "build": "vite build",
    "deploy": "npm run build && netlify deploy --prod",
    "migrate": "node scripts/migrate.js"
  }
}
```

## 📊 Analytics e Conversão

### Métricas Importantes
- Taxa de conversão landing → checkout
- Taxa de abandono no checkout
- LTV por plano
- Churn rate mensal

### Tracking Events
```javascript
// Google Analytics / Mixpanel
trackEvent('plan_selected', { plan_id, price });
trackEvent('checkout_started', { plan_id });
trackEvent('payment_completed', { plan_id, amount });
trackEvent('user_created', { plan_id, source });
```

## 🔧 Manutenção

### Monitoramento
- Status de pagamentos via Stripe Dashboard
- Health checks de assinaturas
- Alertas de falhas de pagamento
- Métricas de performance

### Backup
- Backup diário do banco de dados
- Logs de transações Stripe
- Snapshots de configuração

## 📝 Próximos Passos

1. **Configurar Stripe** com chaves de produção
2. **Implementar webhooks** no backend
3. **Configurar analytics** para tracking
4. **Testes de integração** com pagamentos reais
5. **Otimização de conversão** baseada em métricas

## 🛡️ Segurança

- PCI compliance via Stripe
- Criptografia de dados sensíveis
- Rate limiting em APIs
- Validação de webhooks Stripe
- HTTPS obrigatório em produção

---

Este sistema mantém a plataforma existente intacta while adding a modern sales funnel that converts visitors into paying customers automatically.