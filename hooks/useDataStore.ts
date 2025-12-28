import { useState, useEffect } from 'react';
import { DailyLog, AppState } from '../types';
import { INITIAL_MOCK_DATA, START_DATE } from '../constants';

const STORAGE_KEY = '80-by-july-data-v1';

export const useDataStore = () => {
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [currentDate, setCurrentDate] = useState<string>(START_DATE);

  // Load from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setLogs(parsed);
      } catch (e) {
        console.error("Failed to parse stored data", e);
        setLogs(INITIAL_MOCK_DATA);
      }
    } else {
      setLogs(INITIAL_MOCK_DATA);
    }
  }, []);

  // Save to local storage whenever logs change
  useEffect(() => {
    if (logs.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    }
  }, [logs]);

  const addOrUpdateLog = (log: DailyLog) => {
    setLogs(prev => {
      const existingIndex = prev.findIndex(l => l.date === log.date);
      if (existingIndex >= 0) {
        const newLogs = [...prev];
        newLogs[existingIndex] = log;
        return newLogs;
      }
      return [...prev, log];
    });
  };

  const getLogForDate = (date: string) => {
    return logs.find(l => l.date === date);
  };

  return {
    logs,
    currentDate,
    setCurrentDate,
    addOrUpdateLog,
    getLogForDate
  };
};