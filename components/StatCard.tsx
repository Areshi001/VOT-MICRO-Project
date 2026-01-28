import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  colorClass: string;
}

export const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  unit, 
  icon, 
  trend, 
  trendValue, 
  colorClass 
}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900">
            {value} <span className="text-lg text-gray-400 font-normal">{unit}</span>
          </h3>
        </div>
        <div className={`p-3 rounded-full ${colorClass} bg-opacity-10 text-opacity-100`}>
          {icon}
        </div>
      </div>
      
      {trend && trendValue && (
        <div className="flex items-center text-sm">
          <span className={`font-medium ${
            trend === 'up' ? 'text-green-600' : 
            trend === 'down' ? 'text-red-600' : 'text-gray-600'
          }`}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
          </span>
          <span className="text-gray-400 ml-2">vs last hour</span>
        </div>
      )}
    </div>
  );
};
