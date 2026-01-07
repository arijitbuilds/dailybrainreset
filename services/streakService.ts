
import { UserStats } from '../types';

const STORAGE_KEY = 'daily_brain_reset_stats';

export const getStats = (): UserStats => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return { streak: 0, lastCompletedDate: null };
  
  const stats: UserStats = JSON.parse(data);
  const today = new Date().toISOString().split('T')[0];
  
  if (stats.lastCompletedDate) {
    const lastDate = new Date(stats.lastCompletedDate);
    const currentDate = new Date(today);
    const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    // If more than 1 day missed (2 days or more difference), reset streak
    if (diffDays > 1) {
      // We don't modify LocalStorage here to allow recovery if user hasn't finished today yet
      return { ...stats, streak: 0 };
    }
  }
  
  return stats;
};

export const updateStatsAfterCompletion = (): UserStats => {
  const current = getStats();
  const today = new Date().toISOString().split('T')[0];
  
  // If already completed today, don't increase
  if (current.lastCompletedDate === today) return current;

  let newStreak = 1;
  if (current.lastCompletedDate) {
    const lastDate = new Date(current.lastCompletedDate);
    const currentDate = new Date(today);
    const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    // If completed yesterday, increase streak
    if (diffDays === 1) {
      newStreak = current.streak + 1;
    } else if (diffDays === 0) {
      // Case where they completed earlier today (handled by first check but just in case)
      newStreak = current.streak;
    } else {
      // Missed one or more days
      newStreak = 1;
    }
  }

  const newStats: UserStats = {
    ...current,
    streak: newStreak,
    lastCompletedDate: today
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newStats));
  return newStats;
};

export const isCompletedToday = (): boolean => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return false;
  const stats: UserStats = JSON.parse(data);
  const today = new Date().toISOString().split('T')[0];
  return stats.lastCompletedDate === today;
};
