# 📐 Arquitetura da Aplicação SaaS

## 🎯 Visão Geral

Esta aplicação implementa um funil de conversão moderno para SaaS, transformando visitantes em usuários pagantes através de um fluxo otimizado:

**Fluxo Principal:** Landing Page → Planos → Checkout → Conta Automática → Dashboard

## 🏗️ Arquitetura de Componentes

### 1. Camada de Contexto (Context Layer)
```
AuthContext
├── Gerenciamento de estado do usuário
├── Autenticação e autorização  
├── Criação automática de contas pós-pagamento
└── Verificação de status de assinatura
```

### 2. Camada de Páginas (Pages Layer)
```
src/pages/
├── LandingPage.tsx     → Ponto de entrada principal
├── CheckoutPage.tsx    → Processo de pagamento
└── DashboardPage.tsx   → Plataforma existente (protegida)
```

### 3. Camada de Componentes (Components Layer)
```
src/components/
├── shared/             → Componentes reutilizáveis
│   ├── Header.tsx
│   ├── ProtectedRoute.tsx
│   ├── LoadingSpinner.tsx
│   └── ErrorBoundary.tsx
├── landing/            → Landing page específicos
│   ├── HeroSection.tsx
│   ├── FeaturesSection.tsx
│   └── PricingSection.tsx
├── checkout/           → Processo de pagamento
│   └── CheckoutForm.tsx
├── auth/               → Autenticação
│   └── LoginPage.tsx
└── dashboard/          → Dashboard existente (mantido)
    └── Dashboard.tsx
```

### 4. Camada de Utilitários (Utils Layer)
```
src/utils/
├── analytics.ts        → Tracking e métricas
└── paymentService.ts   → Integração com Stripe
```

### 5. Camada de Hooks (Hooks Layer)
```
src/hooks/
└── useConversion.ts    → Tracking do funil de conversão
```

## 🔄 Fluxo de Estados do Usuário

### Estados Possíveis
```typescript
type UserStatus = 'visitor' | 'pending' | 'active' | 'expired';
```

### Transições de Estado
```
visitor ──► checkout ──► payment ──► active
   │                                    │
   └── login ──────────────────────────► │
                                        │
                                        ▼
                                    expired
                                        │
                                        ▼
                                  renew/upgrade
```

## 📊 Sistema de Analytics

### Eventos Trackados
```typescript
// Funil de conversão
'page_view'           → Visualização de página
'pricing_section_viewed' → Usuário viu preços
'plan_viewed'         → Hover/foco em plano
'plan_selected'       → Clique para comprar
'checkout_started'    → Início do checkout
'payment_processing_started' → Processamento iniciado
'payment_completed'   → Pagamento aprovado
'user_created'        → Conta criada automaticamente

// Abandono
'conversion_abandoned' → Saída do funil
'checkout_validation_error' → Erro no formulário
'payment_failed'      → Falha no pagamento

// Engajamento
'feature_used'        → Uso de funcionalidades
'subscription_cancelled' → Cancelamento
```

## 🔒 Sistema de Autenticação

### Fluxos de Autenticação

#### 1. Novo Usuário (Conversão)
```
Landing → Select Plan → Checkout → Payment → Auto Account Creation → Dashboard
```

#### 2. Usuário Existente
```
Login → Status Check → Dashboard (if active) | Pricing (if expired/inactive)
```

#### 3. Roteamento Inteligente
```typescript
// Lógica de roteamento na raiz
if (user && user.status === 'active') {
  redirect('/dashboard');
} else {
  show(LandingPage);
}
```

## 💳 Integração de Pagamento

### Stripe Integration
```typescript
// Fluxo de pagamento
1. User selects plan → Track plan_selected
2. Redirect to checkout → Track checkout_started  
3. Process payment → Track payment_processing_started
4. Payment success → Track payment_completed
5. Create user account → Track user_created
6. Auto login → Redirect to dashboard
```

### Webhook Handling
```typescript
'payment_intent.succeeded' → Ativar conta
'invoice.payment_failed'   → Notificar falha
'customer.subscription.deleted' → Desativar conta
```

## 🗄️ Estrutura de Dados

### Usuário (User)
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  status: 'visitor' | 'pending' | 'active' | 'expired';
  subscriptionPlan?: 'basic' | 'pro' | 'enterprise';
  subscriptionStatus?: 'active' | 'canceled' | 'past_due';
  subscriptionEndDate?: string;
  createdAt: string;
}
```

### Planos (Plans)
```typescript
interface Plan {
  id: string;
  name: string;
  price: number;           // Preço mensal
  yearlyPrice: number;     // Preço anual
  features: string[];
  popular?: boolean;
  description: string;
}
```

## 🚀 Performance e Otimização

### Code Splitting
```typescript
// Lazy loading de páginas não-críticas
const Dashboard = lazy(() => import('./pages/DashboardPage'));
const Checkout = lazy(() => import('./pages/CheckoutPage'));
```

### Bundle Optimization
```typescript
// Vite config otimizada
optimizeDeps: {
  exclude: ['lucide-react'], // Evita bundling desnecessário
}
```

### Image Optimization
- Uso de stock photos via URLs (Pexels)
- Lazy loading de imagens não-críticas
- Formatos WebP quando possível

## 📱 Responsividade

### Breakpoints
```css
mobile:   < 768px   → Layout em coluna única
tablet:   768-1024px → Layout híbrido
desktop:  > 1024px   → Layout completo
```

### Design System
```typescript
// Cores principais
primary:   #0D3B66  → Azul petróleo
secondary: #F95738  → Laranja queimado
text:      #333333  → Cinza escuro
background: #FFFFFF → Branco
```

## 🔧 Desenvolvimento e Deploy

### Scripts Importantes
```json
{
  "dev": "vite",              // Desenvolvimento
  "build": "vite build",      // Build de produção
  "preview": "vite preview"   // Preview local
}
```

### Variáveis de Ambiente
```env
VITE_STRIPE_PUBLIC_KEY=pk_test_...
VITE_ANALYTICS_ID=GA_...
VITE_API_URL=https://api...
```

## 🧪 Testing Strategy

### Áreas Críticas para Teste
1. **Fluxo de conversão completo**
2. **Validação de formulários**  
3. **Estados de erro e recuperação**
4. **Proteção de rotas**
5. **Analytics tracking**

### Testes Recomendados
```typescript
// E2E Tests
- Landing → Pricing → Checkout → Dashboard
- Login flow
- Payment failures
- Subscription management

// Unit Tests  
- Form validations
- State management
- Analytics events
- Route protection
```

## 📈 Métricas de Sucesso

### KPIs Principais
- **Conversion Rate:** Landing → Checkout → Payment
- **Abandonment Rate:** Por etapa do funil
- **Time to Conversion:** Duração do processo
- **LTV/CAC Ratio:** Lifetime Value vs Customer Acquisition Cost

### Dashboards Sugeridos
- Funil de conversão em tempo real
- Performance por plano
- Análise de abandono
- Cohort analysis

Esta arquitetura garante escalabilidade, manutenibilidade e uma experiência de usuário otimizada para conversão.