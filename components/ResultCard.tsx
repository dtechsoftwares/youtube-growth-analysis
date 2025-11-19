import React from 'react';

interface ResultCardProps {
  title: string;
  // Fix: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
  children: React.ReactNode;
}

export const ResultCard: React.FC<ResultCardProps> = ({ title, icon, children }) => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 backdrop-blur-sm shadow-lg transform transition-all hover:border-fuchsia-500/50 hover:shadow-fuchsia-500/10">
      <div className="flex items-center mb-4">
        <span className="text-fuchsia-400 mr-3">{icon}</span>
        <h3 className="text-xl font-bold text-gray-100">{title}</h3>
      </div>
      <div className="text-gray-300 space-y-3">
        {children}
      </div>
    </div>
  );
};
