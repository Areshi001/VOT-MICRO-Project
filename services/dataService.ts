import { HealthReading, CallRecord, CallType, TimePeriod } from '../types';
import { determineTimePeriod } from '../constants';

// Generators for realistic data
const generateRandomId = () => Math.random().toString(36).substr(2, 9);

const generateReading = (date: Date): HealthReading => {
  // Simulate some daily variation
  const hour = date.getHours();
  let baseBpm = 70;
  
  // Higher BPM during day, lower at night
  if (hour >= 8 && hour <= 20) baseBpm = 80;
  if (hour >= 23 || hour <= 5) baseBpm = 60;

  // Add randomness
  const bpm = Math.floor(baseBpm + (Math.random() * 20 - 10));
  const spo2 = Math.floor(96 + Math.random() * 4); // 96-100

  return {
    id: generateRandomId(),
    timestamp: date.toISOString(),
    bpm,
    spo2: Math.min(100, spo2),
    timePeriod: determineTimePeriod(date),
  };
};

const generateCall = (date: Date): CallRecord => {
  const types = [CallType.INCOMING, CallType.OUTGOING, CallType.MISSED];
  // Specific contacts as requested
  const contacts = ['Baba', 'Maa', 'Jaed Bhai', 'Condor Frenden', 'Daughter', 'Son'];
  
  return {
    id: generateRandomId(),
    timestamp: date.toISOString(),
    duration: Math.floor(Math.random() * 300), // 0-5 mins
    contactName: contacts[Math.floor(Math.random() * contacts.length)],
    type: types[Math.floor(Math.random() * types.length)],
    timePeriod: determineTimePeriod(date),
  };
};

// Generate 24 hours of mock history
export const getInitialData = () => {
  const readings: HealthReading[] = [];
  const calls: CallRecord[] = [];
  const now = new Date();

  // Create data points every 30 minutes for the last 24 hours
  for (let i = 0; i < 48; i++) {
    const d = new Date(now.getTime() - (47 - i) * 30 * 60 * 1000);
    readings.push(generateReading(d));
    
    // Add a random call approx every 4 hours
    if (Math.random() > 0.8) {
      calls.push(generateCall(d));
    }
  }
  
  return { readings, calls };
};

// Simulation of a subscription
export const subscribeToRealTimeData = (
  onReading: (reading: HealthReading) => void,
  onCall: (call: CallRecord) => void
) => {
  const readingInterval = setInterval(() => {
    const now = new Date();
    onReading(generateReading(now));
  }, 3000); // New reading every 3 seconds for demo purposes

  const callInterval = setInterval(() => {
    const now = new Date();
    if (Math.random() > 0.7) { // 30% chance of call every 10s
        onCall(generateCall(now));
    }
  }, 10000);

  return () => {
    clearInterval(readingInterval);
    clearInterval(callInterval);
  };
};