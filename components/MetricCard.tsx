
import React from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, unit, icon, color }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md flex items-start gap-4 transition-all hover:shadow-lg hover:-translate-y-1">
      <div className={`p-3 rounded-lg ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-800">
          {value} <span className="text-lg font-medium text-slate-600">{unit}</span>
        </p>
      </div>
    </div>
  );
};

export default MetricCard;
