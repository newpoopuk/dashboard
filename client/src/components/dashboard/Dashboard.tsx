import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Package, DollarSign, ShoppingCart, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import MetricCard from './MetricCard';
import InventoryTable from './InventoryTable';
import ChartSection from './ChartSection';
import { fetchDashboardMetrics } from '@/lib/api';

const Dashboard: React.FC = () => {
  // Fetch dashboard metrics
  const { data: metrics, isLoading, isError } = useQuery({
    queryKey: ['/api/dashboard/metrics'],
    queryFn: fetchDashboardMetrics
  });
  
  if (isLoading) {
    return <div className="p-8 text-center">Loading dashboard data...</div>;
  }
  
  if (isError || !metrics) {
    return <div className="p-8 text-center text-red-500">Error loading dashboard data.</div>;
  }
  
  const { totalInventory, weeklySales, pendingOrders, lowStockItems } = metrics;
  
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <MetricCard
          title="Total Inventory"
          value={totalInventory}
          change={<><span className="text-success">+3%</span> from last month</>}
          icon={Package}
          iconBgColor="bg-primary"
        />
        
        <MetricCard
          title="Weekly Sales"
          value={`$${weeklySales.toLocaleString()}`}
          change={<><span className="text-success">+8%</span> from last week</>}
          icon={DollarSign}
          iconBgColor="bg-success"
        />
        
        <MetricCard
          title="Pending Orders"
          value={pendingOrders}
          change={<><span className="text-warning">+2</span> since yesterday</>}
          icon={ShoppingCart}
          iconBgColor="bg-secondary"
        />
        
        <MetricCard
          title="Low Stock Items"
          value={lowStockItems}
          change={<><span className="text-destructive">+3</span> items require attention</>}
          icon={AlertTriangle}
          iconBgColor="bg-destructive"
        />
      </div>
      
      <InventoryTable />
      
      <ChartSection />
      
      {lowStockItems > 0 && (
        <Alert className="bg-yellow-50 border-yellow-200 mb-8">
          <AlertTriangle className="h-4 w-4 text-yellow-600" />
          <AlertTitle className="text-yellow-800">Low Stock Alert</AlertTitle>
          <AlertDescription className="text-yellow-700">
            {lowStockItems} items are running low and need to be restocked soon.{' '}
            <a href="/inventory" className="text-primary hover:underline">View all alerts</a>
          </AlertDescription>
        </Alert>
      )}
    </>
  );
};

export default Dashboard;
