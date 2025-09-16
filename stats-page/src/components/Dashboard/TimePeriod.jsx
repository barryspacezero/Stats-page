import React, { useState } from 'react';
import { FaRegCalendarAlt, FaCrown } from 'react-icons/fa';

const TimePeriodFilter = () => {
  const [activePeriod, setActivePeriod] = useState('3M');

  const periods = [
    { key: '1M', label: '1 Month' },
    { key: '3M', label: '3 Months' },
    { key: '1Y', label: '1 Year', icon: <FaCrown className="text-purple-600" /> },
    { key: 'Custom', label: 'Custom', icon: <FaRegCalendarAlt /> },
  ];

  const getButtonClasses = (key) => {
    const baseClasses =
      'flex items-center gap-1.5 py-2 px-4 rounded-full border text-sm font-medium cursor-pointer transition-all duration-200 ease-in-out';
    if (activePeriod === key) {
      return `${baseClasses} text-purple-600 bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200 font-semibold`;
    }
    return `${baseClasses} bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300`;
  };

  return (
    <div className="font-sans max-w-md rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-semibold text-gray-500">Time Period</span>
        <span className="text-sm text-gray-400">dd:mm:yyyy - dd:mm:yyyy</span>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {periods.map((period) => (
          <button
            key={period.key}
            className={getButtonClasses(period.key)}
            onClick={() => setActivePeriod(period.key)}
          >
            {period.key === 'Custom' && <span className="text-base">{period.icon}</span>}
            {period.label}
            {period.key === '1Y' && <span className="text-base">{period.icon}</span>}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimePeriodFilter;