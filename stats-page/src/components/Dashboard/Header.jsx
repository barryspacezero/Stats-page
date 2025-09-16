import React from 'react';

const Header = () => {
  return (
    <div className="flex items-center justify-between p-4 bg-purple-100">
      <div className="flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-purple-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </div>
      <h1 className="text-xl font-bold ml-2">Dashboard</h1>
      <div className="w-10 h-10 bg-gray-300 rounded-full">
        <img className='rounded-full object-cover w-10 h-10' src="https://resizing.flixster.com/MkNBHyvBUJE3S_DVPgZa9ykG5xE=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p7892396_i_v13_aa.jpg" alt="pfp" />
      </div>
    </div>
  );
};

export default Header;