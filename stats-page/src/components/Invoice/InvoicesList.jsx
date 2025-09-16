import React from 'react';
import { invoices } from '../../data/mockData';
import InvoiceItem from './InvoiceItem';

const InvoicesList = () => {
  return (
    <div className="my-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">Your Invoices</h2>
        <div className="flex items-center">
          <span className="mr-2">Update Status</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
      <div>
        {invoices.map((invoice) => (
          <InvoiceItem key={invoice.id} invoice={invoice} />
        ))}
      </div>
    </div>
  );
};

export default InvoicesList;