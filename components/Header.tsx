
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 md:mb-12">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-400 mb-2">
        YouTube Growth Analyzer
      </h1>
      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
        Unleash your channel's potential. Let our AI provide an expert growth plan in seconds.
      </p>
    </header>
  );
};
