import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Dashboard from '@/components/dashboard/Dashboard';

const DashboardPage: React.FC = () => {
  return (
    <DashboardLayout title="Dashboard">
      <Dashboard />
    </DashboardLayout>
  );
};

export default DashboardPage;
