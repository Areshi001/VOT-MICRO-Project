import React from 'react';
import { CallRecord, CallType } from '../types';
import { formatDuration } from '../constants';
import { PhoneIncoming, PhoneOutgoing, PhoneMissed } from 'lucide-react';

interface CallLogTableProps {
  calls: CallRecord[];
}

export const CallLogTable: React.FC<CallLogTableProps> = ({ calls }) => {
  const getIcon = (type: CallType) => {
    switch (type) {
      case CallType.INCOMING: return <PhoneIncoming className="w-4 h-4 text-green-500" />;
      case CallType.OUTGOING: return <PhoneOutgoing className="w-4 h-4 text-blue-500" />;
      case CallType.MISSED: return <PhoneMissed className="w-4 h-4 text-red-500" />;
    }
  };

  const sortedCalls = [...calls].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800">Recent Call Activity</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Period</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {sortedCalls.length === 0 ? (
               <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No recent calls recorded.</td></tr>
            ) : (
              sortedCalls.map((call) => (
                <tr key={call.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {getIcon(call.type)}
                      <span className="text-sm text-gray-700 font-medium">{call.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{call.contactName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(call.timestamp).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {call.type === CallType.MISSED ? '-' : formatDuration(call.duration)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700">
                      {call.timePeriod.split(' ')[0]}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
