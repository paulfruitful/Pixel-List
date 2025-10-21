import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 border-b-2 border-sky-400 pb-4" style={{ borderColor: 'rgba(0, 255, 255, 0.5)' }}>
      <h1 
        className="text-5xl sm:text-6xl font-bold tracking-widest text-yellow-300 flicker"
      >
        PIXEL-TASK
      </h1>
      <p className="mt-2 text-lg text-lime-400">// YOUR TASKS, RETRO-IFIED //</p>
    </header>
  );
};

export default Header;