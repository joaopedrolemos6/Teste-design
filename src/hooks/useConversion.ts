import { useState, useEffect } from 'react';
import { analytics } from '../utils/analytics';

interface ConversionData {
  planId: string;
  billingCycle: 'monthly' | 'yearly';
  price: number;
  startTime: number;
}

export function useConversion() {
  const [conversionData, setConversionData] = useState<ConversionData | null>(null);

  const startConversion = (planId: string, billingCycle: 'monthly' | 'yearly', price: number) => {
    const data: ConversionData = {
      planId,
      billingCycle,
      price,
      startTime: Date.now(),
    };
    
    setConversionData(data);
    localStorage.setItem('conversion_data', JSON.stringify(data));
    
    analytics.trackPlanSelected(planId, planId, price, billingCycle);
  };

  const completeConversion = (transactionId: string) => {
    if (conversionData) {
      const duration = Date.now() - conversionData.startTime;
      
      analytics.trackPaymentCompleted(
        conversionData.planId,
        conversionData.price,
        transactionId
      );

      // Track conversion time
      analytics.track('conversion_completed', {
        planId: conversionData.planId,
        duration: Math.round(duration / 1000), // segundos
        billingCycle: conversionData.billingCycle,
      });

      // Limpar dados de conversão
      setConversionData(null);
      localStorage.removeItem('conversion_data');
    }
  };

  const abandonConversion = (step: string) => {
    if (conversionData) {
      const duration = Date.now() - conversionData.startTime;
      
      analytics.track('conversion_abandoned', {
        planId: conversionData.planId,
        step,
        duration: Math.round(duration / 1000),
        billingCycle: conversionData.billingCycle,
      });
    }
  };

  useEffect(() => {
    // Recuperar dados de conversão se existirem
    const savedData = localStorage.getItem('conversion_data');
    if (savedData) {
      setConversionData(JSON.parse(savedData));
    }
  }, []);

  return {
    conversionData,
    startConversion,
    completeConversion,
    abandonConversion,
  };
}