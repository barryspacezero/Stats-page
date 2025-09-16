import React from 'react';

const getStatusColor = (status) => {
  switch (status) {
    case 'Paid':
      return 'bg-green-200 text-green-800';
    case 'Partially Paid':
      return 'bg-yellow-200 text-yellow-800';
    case 'Overdue':
      return 'bg-red-200 text-red-800';
    case 'Disputed':
      return 'bg-red-200 text-red-800';
    case 'Awaited':
      return 'bg-yellow-200 text-yellow-800';
    case 'Draft':
      return 'bg-gray-200 text-gray-800';
    case 'Unpaid':
      return 'bg-gray-200 text-gray-800';
    default:
      return 'bg-purple-200 text-purple-800';
  }
};

const InvoiceItem = ({ invoice }) => {
  const { clientName, amount, dueDate, status } = invoice;
  const statusColor = getStatusColor(status);

  return (
    <div className="bg-white p-4 rounded-xl border-2 border-gray-200 mb-4 flex justify-between items-center">
      <div>
        <p className="font-bold">{clientName}</p>
        <p className="text-gray-500">
          ₹{amount}, Due: {dueDate}
        </p>
      </div>
      <div className={`px-3 py-1 rounded-full text-sm ${statusColor}`}>
        {status}
      </div>
    </div>
  );
};

export default InvoiceItem;