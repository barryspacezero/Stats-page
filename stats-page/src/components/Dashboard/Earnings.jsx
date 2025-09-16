import React from 'react';

const Earnings = () => {
  return (
    <div className="my-4">
      <div className="bg-white p-4 rounded-xl mb-4 border-2 border-gray-200">
        <p className="text-gray-500">Total Earnings</p>
        <p className="text-2xl text-purple-700 font-bold">$1,25,000</p>
      </div>
      <div className="flex space-x-4">
        <div className="bg-white p-4 rounded-xl flex-1 border-2 border-gray-200">
          <p className="text-gray-500">Payment Awaited</p>
          <p className="text-2xl text-purple-700 font-bold">$25,000</p>
        </div>
        <div className="bg-white p-4 rounded-xl flex-1 border-2 border-gray-200">
          <p className="text-gray-500">Payment Overdue</p>
          <p className="text-2xl text-purple-700 font-bold">$25,000</p>
        </div>
      </div>
    </div>
  );
};

export default Earnings;