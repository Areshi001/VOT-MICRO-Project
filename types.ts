export enum TimePeriod {
  MIDNIGHT = 'Midnight (12-6 AM)',
  MORNING = 'Morning (6-11 AM)',
  NOON = 'Noon (11 AM-2 PM)',
  AFTERNOON = 'Afternoon (2-5 PM)',
  EVENING = 'Evening (5-8 PM)',
  NIGHT = 'Night (8 PM-12 AM)',
}

export interface HealthReading {
  id: string;
  timestamp: string; // ISO String
  bpm: number;
  spo2: number;
  timePeriod: TimePeriod;
}

export enum CallType {
  INCOMING = 'Incoming',
  OUTGOING = 'Outgoing',
  MISSED = 'Missed',
}

export interface CallRecord {
  id: string;
  timestamp: string;
  duration: number; // in seconds
  contactName: string;
  type: CallType;
  timePeriod: TimePeriod;
}

export interface PeriodStats {
  period: TimePeriod;
  avgBpm: number;
  avgSpo2: number;
  totalCalls: number;
  readingCount: number;
}
