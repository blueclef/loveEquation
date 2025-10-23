import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-6 mb-8">
      <h1 className="text-4xl font-bold text-red-400">3D Lorenz 'Love Equation' Explorer</h1>
      <p className="text-lg text-gray-400 mt-2">The chaotic dynamics of love, passion, and the butterfly effect.</p>
    </header>
  );
};

export default Header;
