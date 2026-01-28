import React, { useState } from 'react';
import { Wifi, Bluetooth, RefreshCw, CheckCircle, Smartphone, Lock, Signal } from 'lucide-react';

export const EspConnectionPanel: React.FC = () => {
  const [activeMethod, setActiveMethod] = useState<'wifi' | 'bluetooth'>('wifi');
  const [status, setStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [scannedDevices, setScannedDevices] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const handleConnect = () => {
    setStatus('connecting');
    // Simulate connection delay
    setTimeout(() => {
      setStatus('connected');
    }, 2000);
  };

  const handleScan = () => {
    setIsScanning(true);
    setScannedDevices([]);
    setTimeout(() => {
      setScannedDevices(['ESP32-VitalSync-v2', 'Unknown Device', 'Living Room TV']);
      setIsScanning(false);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden max-w-2xl mx-auto">
      <div className="bg-gray-900 p-6 text-white">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Smartphone className="w-5 h-5" />
          ESP Module Configuration
        </h2>
        <p className="text-gray-400 text-sm mt-1">Configure your wrist device connectivity</p>
      </div>

      <div className="p-6">
        {/* Method Toggles */}
        <div className="flex bg-gray-100 p-1 rounded-lg mb-8">
          <button
            onClick={() => { setActiveMethod('wifi'); setStatus('disconnected'); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all ${
              activeMethod === 'wifi' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Wifi className="w-4 h-4" />
            WiFi Provisioning
          </button>
          <button
            onClick={() => { setActiveMethod('bluetooth'); setStatus('disconnected'); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all ${
              activeMethod === 'bluetooth' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Bluetooth className="w-4 h-4" />
            Bluetooth (BLE)
          </button>
        </div>

        {/* Status Indicator */}
        <div className="mb-6 flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
           <div className={`w-3 h-3 rounded-full ${
             status === 'connected' ? 'bg-green-500' : status === 'connecting' ? 'bg-yellow-500 animate-pulse' : 'bg-red-500'
           }`} />
           <span className="text-sm font-medium text-gray-700">
             Status: {status === 'connected' ? 'Connected' : status === 'connecting' ? 'Establishing Connection...' : 'Disconnected'}
           </span>
        </div>

        {activeMethod === 'wifi' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Network SSID</label>
              <div className="relative">
                <input
                  type="text"
                  value={ssid}
                  onChange={(e) => setSsid(e.target.value)}
                  placeholder="Your WiFi Name"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />
                <Wifi className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="WiFi Password"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>
            <button
              onClick={handleConnect}
              disabled={status === 'connecting' || status === 'connected' || !ssid}
              className={`w-full py-3 rounded-lg font-medium text-white transition-colors ${
                status === 'connected' 
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed'
              }`}
            >
              {status === 'connecting' ? 'Sending Credentials...' : status === 'connected' ? 'Device Online' : 'Connect Device to WiFi'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
             <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium text-gray-700">Available Devices</h3>
                <button 
                  onClick={handleScan}
                  disabled={isScanning}
                  className="text-xs flex items-center gap-1 text-indigo-600 font-medium hover:text-indigo-800"
                >
                  <RefreshCw className={`w-3 h-3 ${isScanning ? 'animate-spin' : ''}`} />
                  {isScanning ? 'Scanning...' : 'Scan'}
                </button>
             </div>
             
             <div className="space-y-2 min-h-[200px]">
               {scannedDevices.length === 0 && !isScanning && (
                 <div className="text-center py-10 text-gray-400 text-sm">
                   No devices found. Ensure device is in pairing mode.
                 </div>
               )}
               {isScanning && (
                 <div className="text-center py-10 text-gray-400 text-sm animate-pulse">
                   Searching for nearby BLE devices...
                 </div>
               )}
               {scannedDevices.map((device, idx) => (
                 <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded-full"><Bluetooth className="w-4 h-4 text-gray-600" /></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{device}</p>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Signal className="w-3 h-3" /> Strong Signal
                        </div>
                      </div>
                    </div>
                    {status === 'connected' && idx === 0 ? (
                      <span className="text-green-600 flex items-center gap-1 text-sm font-medium"><CheckCircle className="w-4 h-4" /> Paired</span>
                    ) : (
                      <button 
                        onClick={() => handleConnect()}
                        className="px-3 py-1.5 text-xs font-medium bg-indigo-50 text-indigo-700 rounded-md hover:bg-indigo-100"
                      >
                        Pair
                      </button>
                    )}
                 </div>
               ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};