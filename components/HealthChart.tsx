import React from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { HealthReading } from '../types';

interface HealthChartProps {
  data: HealthReading[];
  type: 'bpm' | 'spo2';
}

export const HealthChart: React.FC<HealthChartProps> = ({ data, type }) => {
  const isBpm = type === 'bpm';
  const color = isBpm ? '#ef4444' : '#0ea5e9'; // Red for Heart, Blue for Oxygen
  const label = isBpm ? 'Heart Rate (BPM)' : 'SpO2 (%)';
  
  // Format data for chart
  const chartData = data.slice(-20).map(d => ({
    ...d,
    time: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
  }));

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96 flex flex-col">
      <div className="flex justify-between items-center mb-4 flex-shrink-0">
        <h3 className="text-lg font-bold text-gray-800 tracking-tight">{label} History</h3>
        <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded-md">Live Data</span>
      </div>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`color${type}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="time" 
              tick={{fontSize: 11, fill: '#9ca3af', fontWeight: 500}} 
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />
            <YAxis 
              domain={isBpm ? ['dataMin - 5', 'dataMax + 5'] : [90, 100]} 
              tick={{fontSize: 11, fill: '#9ca3af', fontWeight: 500}}
              tickLine={false}
              axisLine={false}
              width={35}
            />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '12px', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                padding: '12px'
              }}
              labelStyle={{ color: '#6b7280', marginBottom: '4px', fontSize: '12px' }}
              itemStyle={{ fontWeight: 600, color: '#374151' }}
            />
            <Area 
              type="monotone" 
              dataKey={type} 
              stroke={color} 
              strokeWidth={4}
              fillOpacity={1} 
              fill={`url(#color${type})`} 
              name={isBpm ? 'BPM' : 'SpO2 %'}
              animationDuration={500}
              activeDot={{ r: 6, strokeWidth: 0, fill: color }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};