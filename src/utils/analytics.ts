// Analytics e Tracking para conversão
interface AnalyticsEvent {
  event: string;
  properties: Record<string, any>;
  userId?: string;
}

class Analytics {
  private static instance: Analytics;
  private userId: string | null = null;

  private constructor() {}

  static getInstance(): Analytics {
    if (!Analytics.instance) {
      Analytics.instance = new Analytics();
    }
    return Analytics.instance;
  }

  setUserId(userId: string) {
    this.userId = userId;
  }

  track(event: string, properties: Record<string, any> = {}) {
    const eventData: AnalyticsEvent = {
      event,
      properties: {
        ...properties,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        userAgent: navigator.userAgent,
      },
      userId: this.userId || undefined,
    };

    // Enviar para Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('event', event, properties);
    }

    // Enviar para Mixpanel
    if (typeof mixpanel !== 'undefined') {
      mixpanel.track(event, properties);
    }

    // Log para desenvolvimento
    console.log('📊 Analytics Event:', eventData);

    // Enviar para backend
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(eventData),
    }).catch(() => {
      // Falha silenciosa em desenvolvimento
    });
  }

  // Eventos específicos do funil de conversão
  trackPageView(page: string) {
    this.track('page_view', { page });
  }

  trackPlanViewed(planId: string, planName: string, price: number) {
    this.track('plan_viewed', { planId, planName, price });
  }

  trackPlanSelected(planId: string, planName: string, price: number, billingCycle: string) {
    this.track('plan_selected', { planId, planName, price, billingCycle });
  }

  trackCheckoutStarted(planId: string, amount: number) {
    this.track('checkout_started', { planId, amount });
  }

  trackPaymentCompleted(planId: string, amount: number, transactionId: string) {
    this.track('payment_completed', { planId, amount, transactionId });
  }

  trackUserCreated(planId: string, source: string = 'checkout') {
    this.track('user_created', { planId, source });
  }

  trackUserLogin(method: string = 'email') {
    this.track('user_login', { method });
  }

  trackFeatureUsed(feature: string, context?: string) {
    this.track('feature_used', { feature, context });
  }

  trackSubscriptionCancelled(planId: string, reason?: string) {
    this.track('subscription_cancelled', { planId, reason });
  }
}

export const analytics = Analytics.getInstance();