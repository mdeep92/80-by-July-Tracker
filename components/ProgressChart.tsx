import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Area
} from 'recharts';
import { DailyLog } from '../types';
import { generateIdealPath } from '../utils/calculations';

interface Props {
  logs: DailyLog[];
}

export const ProgressChart: React.FC<Props> = ({ logs }) => {
  const chartData = useMemo(() => {
    const idealPath = generateIdealPath();
    const logMap = new Map(logs.map(l => [l.date, l.weight]));
    
    return idealPath.map(point => ({
      date: point.date,
      Ideal: point.idealWeight,
      Actual: logMap.get(point.date) || null
    }));
  }, [logs]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 h-[400px]">
      <h3 className="text-sm font-bold text-stone-500 uppercase tracking-widest mb-6">Weight Trajectory</h3>
      <div className="w-full h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
            <XAxis 
              dataKey="date" 
              tickFormatter={(date) => {
                const d = new Date(date);
                return `${d.getDate()}/${d.getMonth() + 1}`;
              }}
              minTickGap={30}
              tick={{ fontSize: 11, fill: '#78716c' }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis 
              domain={['dataMin - 1', 'dataMax + 1']} 
              tick={{ fontSize: 11, fill: '#78716c' }}
              axisLine={false}
              tickLine={false}
              unit="kg"
            />
            <Tooltip 
              cursor={{ stroke: '#d6d3d1', strokeWidth: 1 }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
              itemStyle={{ fontSize: '12px', fontWeight: 500 }}
              labelStyle={{ fontSize: '12px', color: '#78716c', marginBottom: '8px' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} iconType="circle" />
            
            {/* Ideal Line - Dashed Grey */}
            <Line 
              type="monotone" 
              dataKey="Ideal" 
              stroke="#a8a29e" 
              strokeDasharray="4 4" 
              dot={false} 
              strokeWidth={2}
              activeDot={false}
              name="Ideal Path"
            />
            
            {/* Actual Weight - Solid Brand Color Area */}
            <Area 
              type="monotone" 
              dataKey="Actual" 
              stroke="#6366f1" 
              fillOpacity={1} 
              fill="url(#colorActual)" 
              strokeWidth={3}
              name="Current Weight"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};