import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import InventoryTable from '@/components/dashboard/InventoryTable';

const InventoryPage: React.FC = () => {
  return (
    <DashboardLayout title="Inventory Management">
      <InventoryTable />
    </DashboardLayout>
  );
};

export default InventoryPage;
