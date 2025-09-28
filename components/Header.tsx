
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-[#17212b] p-3 flex items-center shadow-md z-10">
      <img
        src="https://picsum.photos/seed/shiba-bot/40/40"
        alt="Bot Avatar"
        className="w-10 h-10 rounded-full mr-4 border-2 border-sky-400"
      />
      <div>
        <h1 className="text-white font-semibold text-lg">Shiba Task Bot</h1>
        <p className="text-sky-400 text-sm">bot</p>
      </div>
    </header>
  );
};

export default Header;
