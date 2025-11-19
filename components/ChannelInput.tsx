
import React, { useState } from 'react';

interface ChannelInputProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

export const ChannelInput: React.FC<ChannelInputProps> = ({ onSubmit, isLoading }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(url);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://www.youtube.com/yourchannel"
        required
        className="flex-grow w-full px-5 py-3 bg-gray-800 border-2 border-gray-700 rounded-full text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-fuchsia-500/50 focus:border-fuchsia-500 transition-all duration-300"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="px-8 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-fuchsia-500/50 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100"
      >
        {isLoading ? 'Analyzing...' : 'Analyze Channel'}
      </button>
    </form>
  );
};
