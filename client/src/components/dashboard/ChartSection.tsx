import React, { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from '@tanstack/react-query';
import { fetchInventoryItems, fetchInventoryByCategory } from '@/lib/api';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

// Define chart colors
const COLORS = ['#d9534f', '#f0ad4e', '#5cb85c', '#5bc0de', '#428bca', '#6f42c1'];

const ChartSection: React.FC = () => {
  // Fetch inventory data for charts
  const { data: inventoryItems = [], isLoading: isLoadingInventory } = useQuery({
    queryKey: ['/api/inventory'],
    queryFn: fetchInventoryItems
  });
  
  // Fetch category data
  const { data: categoryData, isLoading: isLoadingCategories } = useQuery({
    queryKey: ['/api/inventory/categories'],
    queryFn: fetchInventoryByCategory
  });
  
  // Generate mock usage data for demonstration
  const usageData = [
    { month: 'Jan', usage: 65 },
    { month: 'Feb', usage: 59 },
    { month: 'Mar', usage: 80 },
    { month: 'Apr', usage: 81 },
    { month: 'May', usage: 56 },
    { month: 'Jun', usage: 55 }
  ];
  
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
  
    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };
  
  // Transform category data for pie chart
  const pieData = categoryData ? categoryData.labels.map((label, index) => ({
    name: label,
    value: categoryData.data[index]
  })) : [];
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
      <Card className="min-h-[300px] flex flex-col">
        <CardContent className="pt-6 flex-1">
          <h3 className="text-lg font-semibold mb-4">Inventory by Category</h3>
          {isLoadingCategories ? (
            <div className="flex items-center justify-center h-56">Loading chart data...</div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomizedLabel}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
      
      <Card className="min-h-[300px] flex flex-col">
        <CardContent className="pt-6 flex-1">
          <h3 className="text-lg font-semibold mb-4">Stock Usage Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={usageData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#d9534f"
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChartSection;
