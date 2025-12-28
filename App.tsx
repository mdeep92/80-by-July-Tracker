import React from 'react';
import { useDataStore } from './hooks/useDataStore';
import { DailyTracker } from './components/DailyTracker';
import { ProgressChart } from './components/ProgressChart';
import { StepsHistory } from './components/StepsHistory';
import { TARGET_WEIGHT, START_WEIGHT, START_DATE, END_DATE } from './constants';
import { Calendar, Target, Weight, TrendingDown } from 'lucide-react';

const App: React.FC = () => {
  const { logs, currentDate, setCurrentDate, addOrUpdateLog, getLogForDate } = useDataStore();
  
  const currentLog = getLogForDate(currentDate);

  // Quick stats for header
  const latestLog = logs.length > 0 ? logs.reduce((prev, current) => (prev.date > current.date) ? prev : current) : null;
  const currentWeight = latestLog ? latestLog.weight : START_WEIGHT;
  const lostWeight = START_WEIGHT - currentWeight;
  const progressToGoal = Math.min(100, (lostWeight / (START_WEIGHT - TARGET_WEIGHT)) * 100);

  return (
    <div className="min-h-screen bg-stone-50 pb-20 font-sans text-stone-900">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-white/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md shadow-brand-500/20">
                80
            </div>
            <div>
                <h1 className="text-lg font-bold text-stone-900 leading-none tracking-tight">Project 80-By-July</h1>
                <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest mt-1">Metabolic Tracker</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-50 border border-stone-100">
                <Target size={14} className="text-brand-600" />
                <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Goal: <span className="text-stone-900 ml-1">{TARGET_WEIGHT}kg</span></span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-50 border border-stone-100">
                <Weight size={14} className="text-emerald-600" />
                <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Current: <span className="text-stone-900 ml-1">{currentWeight}kg</span></span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Progress Overview (Mobile Visible) */}
        <div className="md:hidden bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex justify-between items-center">
             <div>
                <p className="text-xs text-stone-400 uppercase font-bold tracking-widest mb-1">Current</p>
                <p className="text-3xl font-bold text-stone-900">{currentWeight} <span className="text-sm font-normal text-stone-400">kg</span></p>
             </div>
             <div className="h-10 w-px bg-stone-100 mx-4"></div>
             <div className="text-right">
                <p className="text-xs text-stone-400 uppercase font-bold tracking-widest mb-1">Goal</p>
                <p className="text-3xl font-bold text-brand-600">{TARGET_WEIGHT} <span className="text-sm font-normal text-stone-400">kg</span></p>
             </div>
        </div>

        {/* Input Section */}
        <section>
             <DailyTracker 
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              existingLog={currentLog}
              pastLogs={logs}
              onSave={addOrUpdateLog}
            />
        </section>

        {/* Analytics Section */}
        <section className="space-y-6">
            <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-stone-900">Analytics & Trends</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ProgressChart logs={logs} />
                <StepsHistory logs={logs} />
            </div>
            
            {/* Status Card */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex-1 space-y-6">
                         <h3 className="text-sm font-bold text-stone-500 uppercase tracking-widest">Campaign Progress</h3>
                         
                         <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-stone-600 font-medium">Total Weight Lost</span>
                                <span className="font-bold text-stone-900">{lostWeight.toFixed(1)} kg</span>
                            </div>
                            <div className="w-full bg-stone-100 rounded-full h-2.5">
                                <div className="bg-brand-500 h-2.5 rounded-full shadow-sm shadow-brand-500/30" style={{ width: `${progressToGoal}%` }}></div>
                            </div>
                        </div>

                         <div className="grid grid-cols-2 gap-4 pt-2">
                            <div className="bg-stone-50 p-4 rounded-xl border border-stone-100">
                                <span className="text-xs text-stone-400 uppercase font-bold tracking-wider">Active Days</span>
                                <p className="text-2xl font-bold text-stone-800 mt-1">{logs.length}</p>
                            </div>
                            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                                <span className="text-xs text-emerald-600/70 uppercase font-bold tracking-wider">Consistency</span>
                                <p className="text-2xl font-bold text-emerald-700 mt-1">
                                    {Math.round((logs.filter(l => l.deficitMet).length / (logs.length || 1)) * 100)}%
                                </p>
                            </div>
                         </div>
                    </div>
                    
                    <div className="md:w-1/3 flex flex-col justify-center border-t md:border-t-0 md:border-l border-stone-100 md:pl-8 pt-6 md:pt-0">
                        <blockquote className="text-stone-500 italic text-sm leading-relaxed border-l-4 border-brand-200 pl-4 py-2">
                            "The Metabolic Efficiency Tax means the lighter you get, the harder you must work to burn the same calories. Precision beats motivation."
                        </blockquote>
                    </div>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
};

export default App;