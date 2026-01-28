import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend
} from 'recharts';
import { HealthReading, PeriodStats, TimePeriod } from '../types';
import { PERIOD_ORDER, PERIOD_COLORS } from '../constants';

interface PeriodStatsChartProps {
  readings: HealthReading[];
}

export const PeriodStatsChart: React.FC<PeriodStatsChartProps> = ({ readings }) => {
  
  const stats = useMemo(() => {
    const map = new Map<TimePeriod, { bpmSum: number; spo2Sum: number; count: number }>();

    // Initialize map
    PERIOD_ORDER.forEach(p => map.set(p, { bpmSum: 0, spo2Sum: 0, count: 0 }));

    readings.forEach(r => {
      const current = map.get(r.timePeriod);
      if (current) {
        current.bpmSum += r.bpm;
        current.spo2Sum += r.spo2;
        current.count += 1;
      }
    });

    return PERIOD_ORDER.map(period => {
      const data = map.get(period)!;
      return {
        name: period.split(' ')[0], // Short name
        fullName: period,
        avgBpm: data.count ? Math.round(data.bpmSum / data.count) : 0,
        avgSpo2: data.count ? Math.round(data.spo2Sum / data.count) : 0,
        count: data.count
      };
    });
  }, [readings]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96 flex flex-col">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex-shrink-0">Average Vitals by Time of Day</h3>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart
            data={stats}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="name" 
              tick={{fontSize: 12, fill: '#6b7280'}} 
              axisLine={false} 
              tickLine={false}
            />
            <YAxis 
              yAxisId="left" 
              orientation="left" 
              stroke="#ef4444" 
              label={{ value: 'BPM', angle: -90, position: 'insideLeft', fill: '#ef4444' }}
              tick={{fontSize: 12}}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              stroke="#0ea5e9"
              domain={[80, 100]}
              label={{ value: 'SpO2 %', angle: 90, position: 'insideRight', fill: '#0ea5e9' }}
              tick={{fontSize: 12}}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip 
              cursor={{fill: '#f9fafb'}}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            />
            <Legend />
            <Bar yAxisId="left" dataKey="avgBpm" name="Avg BPM" radius={[4, 4, 0, 0]}>
               {stats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PERIOD_COLORS[entry.fullName as TimePeriod] || '#ef4444'} opacity={0.8} />
                ))}
            </Bar>
            <Bar yAxisId="right" dataKey="avgSpo2" name="Avg SpO2" radius={[4, 4, 0, 0]} fill="#0ea5e9" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};