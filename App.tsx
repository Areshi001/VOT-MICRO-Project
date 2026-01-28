import React, { useEffect, useState, useRef } from 'react';
import { 
  Heart, 
  Activity, 
  Phone, 
  Clock, 
  LayoutDashboard, 
  PieChart,
  Settings,
  Camera,
  User
} from 'lucide-react';
import { HealthReading, CallRecord } from './types';
import { getInitialData, subscribeToRealTimeData } from './services/dataService';
import { StatCard } from './components/StatCard';
import { HealthChart } from './components/HealthChart';
import { PeriodStatsChart } from './components/PeriodStatsChart';
import { CallLogTable } from './components/CallLogTable';
import { EspConnectionPanel } from './components/EspConnectionPanel';

const App: React.FC = () => {
  // Application State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics' | 'settings'>('dashboard');
  const [readings, setReadings] = useState<HealthReading[]>([]);
  const [calls, setCalls] = useState<CallRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Profile Picture State
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load initial data and subscribe to updates
  useEffect(() => {
    // 1. Load mock history
    const { readings: initialReadings, calls: initialCalls } = getInitialData();
    setReadings(initialReadings);
    setCalls(initialCalls);
    setIsLoading(false);

    // 2. Subscribe to real-time updates (simulating Firebase onValue)
    const unsubscribe = subscribeToRealTimeData(
      (newReading) => {
        setReadings(prev => [...prev.slice(-99), newReading]); // Keep last 100 for performance
      },
      (newCall) => {
        setCalls(prev => [...prev.slice(-49), newCall]); // Keep last 50
      }
    );

    return () => unsubscribe();
  }, []);

  // Handle Image Upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Derived State
  const latestReading = readings[readings.length - 1];
  const lastCall = calls[calls.length - 1];

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex h-screen items-center justify-center bg-gray-50">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      );
    }

    if (activeTab === 'dashboard') {
      return (
        <div className="space-y-6 animate-in fade-in duration-500">
          {/* Top Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Heart Rate" 
              value={latestReading?.bpm || '--'} 
              unit="bpm" 
              icon={<Heart className="text-red-500 w-6 h-6" />}
              colorClass="bg-red-500 text-red-500"
              trend={latestReading?.bpm > 80 ? 'up' : 'neutral'}
              trendValue="2%"
            />
            <StatCard 
              title="SpO2 Level" 
              value={latestReading?.spo2 || '--'} 
              unit="%" 
              icon={<Activity className="text-blue-500 w-6 h-6" />}
              colorClass="bg-blue-500 text-blue-500"
              trend="neutral"
              trendValue="0%"
            />
            <StatCard 
              title="Last Call" 
              value={lastCall ? lastCall.contactName : 'None'} 
              unit="" 
              icon={<Phone className="text-green-500 w-6 h-6" />}
              colorClass="bg-green-500 text-green-500"
            />
             <StatCard 
              title="Current Period" 
              value={latestReading?.timePeriod.split(' ')[0] || '--'} 
              unit="" 
              icon={<Clock className="text-indigo-500 w-6 h-6" />}
              colorClass="bg-indigo-500 text-indigo-500"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <HealthChart data={readings} type="bpm" />
            <HealthChart data={readings} type="spo2" />
          </div>

          {/* Call Logs */}
          <CallLogTable calls={calls.slice(-5)} />
        </div>
      );
    }

    if (activeTab === 'analytics') {
      return (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Time-Segmented Analysis</h2>
            <p className="text-gray-500">Aggregated health data and call records grouped by time of day.</p>
          </div>
          
          <PeriodStatsChart readings={readings} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">Period Definitions</h3>
              <ul className="space-y-3">
                <li className="flex justify-between p-3 bg-gray-50 rounded-lg"><span className="font-medium text-gray-700">Morning</span> <span className="text-gray-500">06:00 - 11:00</span></li>
                <li className="flex justify-between p-3 bg-gray-50 rounded-lg"><span className="font-medium text-gray-700">Noon</span> <span className="text-gray-500">11:00 - 14:00</span></li>
                <li className="flex justify-between p-3 bg-gray-50 rounded-lg"><span className="font-medium text-gray-700">Afternoon</span> <span className="text-gray-500">14:00 - 17:00</span></li>
                <li className="flex justify-between p-3 bg-gray-50 rounded-lg"><span className="font-medium text-gray-700">Evening</span> <span className="text-gray-500">17:00 - 20:00</span></li>
                <li className="flex justify-between p-3 bg-gray-50 rounded-lg"><span className="font-medium text-gray-700">Night</span> <span className="text-gray-500">20:00 - 24:00</span></li>
                <li className="flex justify-between p-3 bg-gray-50 rounded-lg"><span className="font-medium text-gray-700">Midnight</span> <span className="text-gray-500">00:00 - 06:00</span></li>
              </ul>
            </div>
             <CallLogTable calls={calls} />
          </div>
        </div>
      );
    }
    
    // Settings / ESP Panel
    return (
       <div className="animate-in fade-in duration-500 space-y-6">
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Device Management</h2>
            <p className="text-gray-500">Configure your VitalSync wrist device and connectivity.</p>
         </div>
         <EspConnectionPanel />
       </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 flex-shrink-0 z-20 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
             <Activity className="w-8 h-8" />
             <span>VitalSync</span>
          </div>
        </div>

        {/* User Profile Section */}
        <div className="p-6 border-b border-gray-100 text-center">
          <div className="relative inline-block group cursor-pointer" onClick={triggerFileInput}>
             <input 
               type="file" 
               ref={fileInputRef} 
               className="hidden" 
               accept="image/*" 
               onChange={handleImageUpload}
             />
             <div className="w-20 h-20 rounded-full bg-indigo-100 mx-auto overflow-hidden border-2 border-indigo-200 shadow-inner flex items-center justify-center">
               {profilePic ? (
                 <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
               ) : (
                 <User className="w-10 h-10 text-indigo-400" />
               )}
             </div>
             <div className="absolute bottom-0 right-0 bg-white rounded-full p-1.5 shadow-md border border-gray-200 group-hover:bg-gray-100 transition-colors">
               <Camera className="w-3 h-3 text-gray-600" />
             </div>
          </div>
          <h3 className="mt-3 font-semibold text-gray-800">User Profile</h3>
          <p className="text-xs text-gray-500">Click avatar to upload</p>
        </div>

        <nav className="p-4 space-y-2 flex-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'analytics' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <PieChart className="w-5 h-5" />
            Analytics
          </button>
           <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'settings' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Settings className="w-5 h-5" />
            Device Settings
          </button>
        </nav>

        <div className="p-4 text-center">
            <span className="text-xs text-gray-400">VitalSync App v1.2</span>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10 flex justify-between items-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-800 capitalize tracking-tight">{activeTab === 'settings' ? 'Device Settings' : activeTab}</h1>
          <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
             <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
             <span className="text-xs font-semibold text-green-700">System Online</span>
          </div>
        </header>
        <div className="p-6 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;