import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-400"></div>
      <p className="text-yellow-300 text-sm tracking-wider blinking-cursor">RENDERING PIXELS...</p>
    </div>
  );
};

export default Spinner;