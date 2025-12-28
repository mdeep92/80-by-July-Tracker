export type WorkoutType = 'A' | 'B' | 'C' | 'D' | 'E' | null;

export interface WorkoutPreset {
  id: WorkoutType;
  label: string;
  type: 'Weights' | 'Cardio';
  burn: number;
  description: string;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  weight: number;
  steps: number;
  workoutType: WorkoutType;
  targetSteps: number;
  deficitMet: boolean;
  isPlateauBoost?: boolean;
}

export interface AppState {
  logs: DailyLog[];
  currentDate: string; // YYYY-MM-DD
}

export interface CalculationResult {
  stepBurnRate: number;
  workoutBurn: number;
  adjustedDeficit: number;
  dailyStepGoal: number;
  isPlateau: boolean;
  remainingSteps: number;
}