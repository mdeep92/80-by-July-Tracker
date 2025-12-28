import { DAILY_TARGET_DEFICIT, KCAL_PER_STEP_FACTOR, WORKOUT_PRESETS, START_DATE, END_DATE, START_WEIGHT, TARGET_WEIGHT } from '../constants';
import { DailyLog, WorkoutType, CalculationResult } from '../types';

export const calculateDailyTargets = (
  currentWeight: number,
  workoutType: WorkoutType,
  currentSteps: number,
  pastLogs: DailyLog[],
  currentDate: string
): CalculationResult => {
  // 1. Calculate Step Burn Rate
  // Formula: CurrentWeight * 0.00052
  const stepBurnRate = currentWeight * KCAL_PER_STEP_FACTOR;

  // 2. Determine Workout Burn
  let workoutBurn = 0;
  if (workoutType && WORKOUT_PRESETS[workoutType]) {
    workoutBurn = WORKOUT_PRESETS[workoutType].burn;
  }

  // 3. Check for Plateau (Phase 2 Logic)
  // Logic: If Weight Loss < 0.5 kg for last 7 days
  let isPlateau = false;
  // Sort logs by date descending to find recent entries
  const sortedLogs = [...pastLogs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  // Need at least 7 days of data to determine plateau accurately, 
  // but we can look at the weight 7 days ago if it exists.
  const sevenDaysAgoDate = new Date(currentDate);
  sevenDaysAgoDate.setDate(sevenDaysAgoDate.getDate() - 7);
  
  const sevenDaysAgoLog = sortedLogs.find(log => log.date === sevenDaysAgoDate.toISOString().split('T')[0]);
  
  if (sevenDaysAgoLog) {
    const weightDifference = sevenDaysAgoLog.weight - currentWeight;
    // If we lost less than 0.5kg in the last week, it's a plateau (or gain)
    if (weightDifference < 0.5) {
      isPlateau = true;
    }
  }

  // 4. Calculate Adjusted Deficit
  const adjustedDeficit = DAILY_TARGET_DEFICIT - workoutBurn;

  // 5. Calculate Target Steps
  let dailyStepGoal = adjustedDeficit / stepBurnRate;

  // Apply Plateau Boost (10% increase)
  if (isPlateau) {
    dailyStepGoal = dailyStepGoal * 1.10;
  }

  const remainingSteps = Math.max(0, Math.round(dailyStepGoal - currentSteps));

  return {
    stepBurnRate,
    workoutBurn,
    adjustedDeficit,
    dailyStepGoal: Math.round(dailyStepGoal),
    isPlateau,
    remainingSteps
  };
};

// Helper to generate the ideal weight loss line
export const generateIdealPath = () => {
  const start = new Date(START_DATE).getTime();
  const end = new Date(END_DATE).getTime();
  const totalDays = (end - start) / (1000 * 3600 * 24);
  const totalLoss = START_WEIGHT - TARGET_WEIGHT;
  const lossPerDay = totalLoss / totalDays;

  const data = [];
  let current = start;
  let weight = START_WEIGHT;

  while (current <= end) {
    data.push({
      date: new Date(current).toISOString().split('T')[0],
      idealWeight: Number(weight.toFixed(2))
    });
    weight -= lossPerDay;
    current += 1000 * 3600 * 24;
  }
  return data;
};