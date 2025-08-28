export interface User {
  id: string;
  email: string;
  name: string;
  status: 'visitor' | 'pending' | 'active' | 'expired';
  subscriptionPlan?: 'basic' | 'pro' | 'enterprise';
  subscriptionStatus?: 'active' | 'canceled' | 'past_due';
  subscriptionEndDate?: string;
  createdAt: string;
}

export interface PaymentData {
  planId: string;
  planName: string;
  price: number;
  billingCycle: 'monthly' | 'yearly';
  email: string;
  name: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  yearlyPrice: number;
  features: string[];
  popular?: boolean;
  description: string;
}