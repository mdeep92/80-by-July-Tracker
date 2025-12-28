import React from 'react';
import { WORKOUT_PRESETS } from '../constants';
import { WorkoutType } from '../types';
import { Dumbbell, Zap } from 'lucide-react';

interface Props {
  selected: WorkoutType;
  onSelect: (type: WorkoutType) => void;
  disabled?: boolean;
}

export const WorkoutSelector: React.FC<Props> = ({ selected, onSelect, disabled = false }) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest">Today's Workout</label>
        {selected && !disabled && (
            <button 
                onClick={() => onSelect(null)}
                className="text-xs text-rose-500 hover:text-rose-700 font-medium"
            >
                Clear Selection
            </button>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {Object.values(WORKOUT_PRESETS).map((preset) => {
          const isSelected = selected === preset.id;
          const Icon = preset.type === 'Weights' ? Dumbbell : Zap;
          
          return (
            <button
              key={preset.id}
              onClick={() => !disabled && onSelect(preset.id as WorkoutType)}
              disabled={disabled}
              className={`
                relative p-4 rounded-xl border-2 text-left transition-all duration-200 group
                ${isSelected 
                  ? 'border-brand-500 bg-brand-50 shadow-sm ring-1 ring-brand-500' 
                  : disabled 
                    ? 'border-stone-100 bg-stone-50 opacity-60 cursor-not-allowed'
                    : 'border-stone-200 bg-white hover:border-stone-300 hover:shadow-md'
                }
              `}
            >
              <div className="flex justify-between items-start mb-2">
                <div className={`
                  p-2 rounded-lg 
                  ${isSelected 
                    ? 'bg-brand-200 text-brand-700' 
                    : disabled 
                        ? 'bg-stone-200 text-stone-400' 
                        : 'bg-stone-100 text-stone-500 group-hover:bg-stone-200'}
                `}>
                  <Icon size={20} />
                </div>
                <div className={`text-xs font-bold px-2 py-1 rounded-full ${disabled ? 'bg-stone-200 text-stone-400' : 'bg-stone-100 text-stone-600'}`}>
                  {preset.burn} kcal
                </div>
              </div>
              
              <h3 className={`font-bold ${isSelected ? 'text-brand-900' : disabled ? 'text-stone-400' : 'text-stone-800'}`}>
                {preset.label}
              </h3>
              <p className={`text-xs mt-1 line-clamp-2 ${disabled ? 'text-stone-400' : 'text-stone-500'}`}>
                {preset.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};