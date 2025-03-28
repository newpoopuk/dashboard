import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  iconBgColor: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  iconBgColor
}) => {
  return (
    <Card className="p-5 flex flex-col">
      <div className="card-header flex justify-between items-center mb-4">
        <h3 className="card-title text-sm font-semibold text-foreground m-0">{title}</h3>
        <div className={`text-2xl p-2 rounded-full text-white ${iconBgColor}`}>
          <Icon size={20} />
        </div>
      </div>
      <div className="card-value text-3xl font-bold mb-1">
        {value}
      </div>
      {change && (
        <div className="card-description text-sm text-muted-foreground">
          {change}
        </div>
      )}
    </Card>
  );
};

export default MetricCard;
