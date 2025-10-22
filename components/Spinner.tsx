import React from 'react';

const Spinner: React.FC<{ message?: string }> = ({ message = 'Thinking...' }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-8">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      <p className="text-lg text-gray-700 font-medium">{message}</p>
    </div>
  );
};

export default Spinner;
