import React from 'react';

const CreateNewInvoice = () => {
  return (
    <div className="bg-gray-200 p-6 rounded-4xl shadow-md border-0 text-center">
      <div className="bg-purple-200 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-purple-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
      </div>
      <h2 className="text-2xl font-bold mb-2 bg-gradient-to-b from-pink-500 to-purple-800 text-transparent bg-clip-text">Create New Invoice</h2>
      <p className="text-gray-500">Start by creating and sending new invoice</p>
    </div>
  );
};

export default CreateNewInvoice;