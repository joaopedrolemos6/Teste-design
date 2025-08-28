import React from 'react';
import { useLocation } from 'react-router-dom';
import { CheckoutForm } from '../components/checkout/CheckoutForm';

export function CheckoutPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const selectedPlan = params.get('plan') || 'pro';
  const billingCycle = (params.get('billing') as 'monthly' | 'yearly') || 'monthly';

  return <CheckoutForm selectedPlan={selectedPlan} billingCycle={billingCycle} />;
}