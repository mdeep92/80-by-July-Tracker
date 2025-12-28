import React, { useState, useEffect } from 'react';
import { DailyLog, WorkoutType, CalculationResult } from '../types';
import { calculateDailyTargets } from '../utils/calculations';
import { WorkoutSelector } from './WorkoutSelector';
import { Activity, Scale, CheckCircle2, AlertCircle, TrendingUp, AlertTriangle, Lock } from 'lucide-react';
import { START_WEIGHT } from '../constants';

interface Props {
  currentDate: string;
  onDateChange: (date: string) => void;
  existingLog?: DailyLog;
  pastLogs: DailyLog[];
  onSave: (log: DailyLog) => void;
}

export const DailyTracker: React.FC<Props> = ({ 
  currentDate, 
  onDateChange, 
  existingLog, 
  pastLogs,
  onSave 
}) => {
  // Local state for inputs
  const [weight, setWeight] = useState<string>('');
  const [steps, setSteps] = useState<string>('');
  const [workoutType, setWorkoutType] = useState<WorkoutType>(null);
  
  // Derived calculation state
  const [result, setResult] = useState<CalculationResult | null>(null);

  // Determine if editable
  // Simple comparison: if currentDate < today's local date YYYY-MM-DD
  const today = new Date();
  const todayStr = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
  const isReadOnly = currentDate < todayStr;

  // Initialize from existing log when date changes
  useEffect(() => {
    if (existingLog) {
      setWeight(existingLog.weight.toString());
      setSteps(existingLog.steps.toString());
      setWorkoutType(existingLog.workoutType);
    } else {
      const sortedLogs = [...pastLogs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      const lastLog = sortedLogs[0];
      setWeight(lastLog ? lastLog.weight.toString() : START_WEIGHT.toString());
      setSteps('');
      setWorkoutType(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentDate]); 

  // Recalculate and Autosave
  useEffect(() => {
    const w = parseFloat(weight);
    const s = parseInt(steps) || 0;
    
    if (!isNaN(w) && w > 0) {
      const calc = calculateDailyTargets(w, workoutType, s, pastLogs, currentDate);
      setResult(calc);
      
      const log: DailyLog = {
        date: currentDate,
        weight: w,
        steps: s,
        workoutType,
        targetSteps: calc.dailyStepGoal,
        deficitMet: s >= calc.dailyStepGoal,
        isPlateauBoost: calc.isPlateau
      };
      
      // Only save if the data is valid
      onSave(log);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weight, steps, workoutType, currentDate]);

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => setWeight(e.target.value);
  const handleStepsChange = (e: React.ChangeEvent<HTMLInputElement>) => setSteps(e.target.value);

  const parsedSteps = parseInt(steps) || 0;
  const isDeficitMet = result && parsedSteps >= result.dailyStepGoal;
  const progressPercent = result ? Math.min(100, (parsedSteps / result.dailyStepGoal) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Date & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-stone-800">Daily Log</h2>
          <p className="text-stone-500 text-sm">Track your metabolic efficiency inputs.</p>
        </div>
        <div className="flex items-center gap-3">
          {isReadOnly && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
              <Lock size={12} />
              Read Only
            </span>
          )}
          <input 
            type="date" 
            value={currentDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="px-4 py-2 rounded-lg border border-stone-300 bg-stone-50 text-stone-700 font-medium focus:ring-2 focus:ring-brand-500 outline-none hover:border-brand-300 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Inputs */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Metrics Input Card */}
            <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-8 relative overflow-hidden">
                {isReadOnly && <div className="absolute top-0 left-0 w-full h-1 bg-stone-100" />}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Weight Input */}
                    <div className="space-y-3">
                        <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest">Morning Weight</label>
                        <div className={`relative group ${isReadOnly ? 'opacity-70' : ''}`}>
                            <input 
                                type="number" 
                                step="0.1" 
                                value={weight} 
                                onChange={handleWeightChange}
                                disabled={isReadOnly}
                                placeholder="0.0"
                                className={`w-full pl-12 pr-4 py-4 text-3xl font-bold rounded-xl border outline-none transition-all placeholder:text-stone-200
                                  ${isReadOnly 
                                    ? 'bg-stone-50 border-stone-100 text-stone-500 cursor-not-allowed' 
                                    : 'bg-white border-stone-200 text-stone-800 focus:border-brand-500 focus:ring-4 focus:ring-brand-50/50'
                                  }`}
                            />
                            <Scale className={`absolute left-4 top-1/2 -translate-y-1/2 ${isReadOnly ? 'text-stone-300' : 'text-stone-400 group-focus-within:text-brand-500'}`} size={24} />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 font-medium text-sm">KG</span>
                        </div>
                    </div>

                    {/* Steps Input */}
                    <div className="space-y-3">
                        <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest">Evening Steps</label>
                        <div className={`relative group ${isReadOnly ? 'opacity-70' : ''}`}>
                            <input 
                                type="number" 
                                value={steps} 
                                onChange={handleStepsChange}
                                disabled={isReadOnly}
                                placeholder="0"
                                className={`w-full pl-12 pr-4 py-4 text-3xl font-bold rounded-xl border outline-none transition-all placeholder:text-stone-200
                                  ${isReadOnly 
                                    ? 'bg-stone-50 border-stone-100 text-stone-500 cursor-not-allowed' 
                                    : 'bg-white border-stone-200 text-stone-800 focus:border-brand-500 focus:ring-4 focus:ring-brand-50/50'
                                  }`}
                            />
                            <Activity className={`absolute left-4 top-1/2 -translate-y-1/2 ${isReadOnly ? 'text-stone-300' : 'text-stone-400 group-focus-within:text-brand-500'}`} size={24} />
                        </div>
                    </div>
                </div>

                <div className="border-t border-stone-100 pt-6">
                   <WorkoutSelector selected={workoutType} onSelect={setWorkoutType} disabled={isReadOnly} />
                </div>
            </div>

            {/* Warning / Plateau Alert */}
            {result?.isPlateau && (
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-4 shadow-sm">
                    <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                      <AlertTriangle size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-stone-800">Metabolic Boost Active</h4>
                        <p className="text-sm text-stone-600 mt-1 leading-relaxed">
                            Weight loss has slowed (&lt;0.5kg in 7 days). Step target increased by 10% to break the plateau.
                        </p>
                    </div>
                </div>
            )}
        </div>

        {/* Right Column: Live Status */}
        <div className="lg:col-span-1">
            {result ? (
                <div className="bg-stone-900 text-white p-6 rounded-2xl shadow-xl h-full flex flex-col justify-between relative overflow-hidden ring-1 ring-white/10">
                    {/* Decorative background blob */}
                    <div className="absolute -top-20 -right-20 w-72 h-72 bg-brand-600 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-stone-950/50 to-transparent pointer-events-none"></div>

                    <div className="space-y-8 relative z-10">
                        <div>
                            <h3 className="text-stone-400 text-xs font-bold uppercase tracking-widest mb-2">Target Deficit</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold text-white tracking-tight">{result.adjustedDeficit}</span>
                                <span className="text-sm text-stone-400 font-medium">kcal</span>
                            </div>
                        </div>

                        <div>
                             <h3 className="text-stone-400 text-xs font-bold uppercase tracking-widest mb-2">Step Burn Rate</h3>
                             <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 backdrop-blur-sm">
                                <TrendingUp size={18} className="text-emerald-400" />
                                <div>
                                  <span className="block text-lg font-bold text-emerald-400">{(result.stepBurnRate * 1000).toFixed(2)} <span className="text-xs font-normal text-emerald-400/70">kcal / 1k</span></span>
                                </div>
                             </div>
                        </div>

                        <div className="h-px bg-white/10"></div>

                        <div>
                            <div className="flex justify-between items-end mb-3">
                                <h3 className="text-stone-300 font-medium">Daily Goal</h3>
                                <span className="text-3xl font-bold tracking-tight">{result.dailyStepGoal.toLocaleString()}</span>
                            </div>
                            
                            {/* Progress Bar */}
                            <div className="w-full bg-stone-800 rounded-full h-3 overflow-hidden shadow-inner">
                                <div 
                                    className={`h-full transition-all duration-700 ease-out shadow-lg ${isDeficitMet ? 'bg-emerald-500 shadow-emerald-500/20' : 'bg-brand-500 shadow-brand-500/20'}`}
                                    style={{ width: `${progressPercent}%` }}
                                ></div>
                            </div>
                            <div className="flex justify-between mt-3 text-xs font-medium">
                                <span className="text-stone-500">Current: {parsedSteps.toLocaleString()}</span>
                                <span className={isDeficitMet ? 'text-emerald-400' : 'text-stone-400'}>
                                    {Math.round(progressPercent)}%
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className={`mt-8 p-4 rounded-xl flex items-center gap-4 transition-colors relative overflow-hidden ${isDeficitMet ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-200 border border-rose-500/20'}`}>
                        <div className={`p-2 rounded-full shrink-0 ${isDeficitMet ? 'bg-emerald-500/20' : 'bg-rose-500/20'}`}>
                           {isDeficitMet ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                        </div>
                        <div>
                            <h4 className="font-bold text-base">{isDeficitMet ? 'Deficit Achieved' : 'Keep Moving'}</h4>
                            <p className="text-xs opacity-80 mt-1 leading-relaxed">
                                {isDeficitMet 
                                    ? "Great work! You've hit your metabolic target." 
                                    : `${result.remainingSteps.toLocaleString()} more steps to close the gap.`}
                            </p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-stone-50 h-full rounded-2xl flex flex-col items-center justify-center p-8 text-center border-2 border-stone-200 border-dashed gap-4">
                    <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-300">
                      <Scale size={24} />
                    </div>
                    <div>
                      <h4 className="text-stone-900 font-bold mb-1">Awaiting Data</h4>
                      <p className="text-stone-500 text-sm">Enter weight to initialize the calculation engine.</p>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};