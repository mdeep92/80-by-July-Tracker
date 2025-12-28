import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts';
import { DailyLog } from '../types';

interface Props {
  logs: DailyLog[];
}

export const StepsHistory: React.FC<Props> = ({ logs }) => {
  // Sort logs by date to ensure correct order
  const sortedLogs = [...logs].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  // Prepare data (showing last 14 days or all if less)
  const displayData = sortedLogs.map(log => ({
    date: log.date,
    Actual: log.steps,
    Target: log.targetSteps,
    met: log.deficitMet
  }));

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-sm font-bold text-stone-500 uppercase tracking-widest">Steps History</h3>
        <div className="flex gap-4 text-xs font-medium">
             <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-brand-500"></span>
                <span className="text-stone-600">Actual Steps</span>
             </div>
             <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-stone-300"></span>
                <span className="text-stone-600">Target</span>
             </div>
        </div>
      </div>

      <div className="w-full h-[320px]">
        {displayData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={displayData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={0}>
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
                tick={{ fontSize: 11, fill: '#78716c' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                cursor={{ fill: '#f5f5f4' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                labelStyle={{ fontSize: '12px', color: '#78716c', marginBottom: '8px' }}
              />
              
              {/* Target Steps - rendered behind or distinct */}
              <Bar 
                dataKey="Target" 
                fill="#e7e5e4" 
                radius={[4, 4, 0, 0]} 
                barSize={12}
              />
              
              {/* Actual Steps - Conditional Coloring could be done via Cell but simple brand color is classy */}
              <Bar 
                dataKey="Actual" 
                fill="#6366f1" 
                radius={[4, 4, 0, 0]} 
                barSize={12}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-stone-400 text-sm">
            No step data recorded yet.
          </div>
        )}
      </div>
    </div>
  );
};