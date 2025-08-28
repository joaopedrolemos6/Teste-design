import React from 'react';
import { Header } from '../components/shared/Header';
import { Dashboard } from '../components/dashboard/Dashboard';
import { ProtectedRoute } from '../components/shared/ProtectedRoute';

export function DashboardPage() {
  return (
    <ProtectedRoute requireSubscription={true}>
      <div className="min-h-screen bg-gray-50">
        <Header variant="authenticated" />
        <Dashboard />
      </div>
    </ProtectedRoute>
  );
}