import { WorkoutPreset, WorkoutType } from './types';

export const START_DATE = '2026-01-01';
export const END_DATE = '2026-07-31';
export const START_WEIGHT = 108;
export const TARGET_WEIGHT = 80;
export const DAILY_TARGET_DEFICIT = 1003;
export const KCAL_PER_STEP_FACTOR = 0.00052;

export const WORKOUT_PRESETS: Record<string, WorkoutPreset> = {
  A: { id: 'A', label: 'Preset A', type: 'Weights', burn: 350, description: 'Upper Body: Bench, Rows, Shoulder Press, Plank' },
  B: { id: 'B', label: 'Preset B', type: 'Weights', burn: 350, description: 'Lower Body: Squats, RDLs, Lunges, Leg Press' },
  C: { id: 'C', label: 'Preset C', type: 'Weights', burn: 350, description: 'Full Body: Deadlifts, Incline Press, KB Swings' },
  D: { id: 'D', label: 'Preset D', type: 'Cardio', burn: 300, description: 'LISS: 30m Steady State (120-135 BPM)' },
  E: { id: 'E', label: 'Preset E', type: 'Cardio', burn: 300, description: 'HIIT: 30m Intervals (30s Sprint / 90s Recovery)' },
};

// Initial mock data to populate the chart for visualization purposes
export const INITIAL_MOCK_DATA = [
  { date: '2026-01-01', weight: 108.0, steps: 8000, workoutType: 'A' as WorkoutType, targetSteps: 8500, deficitMet: false },
  { date: '2026-01-02', weight: 107.8, steps: 12000, workoutType: 'D' as WorkoutType, targetSteps: 11500, deficitMet: true },
  { date: '2026-01-03', weight: 107.5, steps: 10000, workoutType: 'B' as WorkoutType, targetSteps: 9800, deficitMet: true },
  { date: '2026-01-04', weight: 107.4, steps: 5000, workoutType: null, targetSteps: 15000, deficitMet: false },
];