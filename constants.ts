import { TimePeriod } from './types';

export const PERIOD_ORDER = [
  TimePeriod.MIDNIGHT,
  TimePeriod.MORNING,
  TimePeriod.NOON,
  TimePeriod.AFTERNOON,
  TimePeriod.EVENING,
  TimePeriod.NIGHT,
];

export const PERIOD_COLORS: Record<TimePeriod, string> = {
  [TimePeriod.MIDNIGHT]: '#6366f1', // Indigo
  [TimePeriod.MORNING]: '#f59e0b', // Amber
  [TimePeriod.NOON]: '#10b981', // Emerald
  [TimePeriod.AFTERNOON]: '#3b82f6', // Blue
  [TimePeriod.EVENING]: '#f43f5e', // Rose
  [TimePeriod.NIGHT]: '#8b5cf6', // Violet
};

export const determineTimePeriod = (date: Date): TimePeriod => {
  const hour = date.getHours();

  if (hour >= 0 && hour < 6) return TimePeriod.MIDNIGHT;
  if (hour >= 6 && hour < 11) return TimePeriod.MORNING;
  if (hour >= 11 && hour < 14) return TimePeriod.NOON;
  if (hour >= 14 && hour < 17) return TimePeriod.AFTERNOON;
  if (hour >= 17 && hour < 20) return TimePeriod.EVENING;
  return TimePeriod.NIGHT;
};

export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};
