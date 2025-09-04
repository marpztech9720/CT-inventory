
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, id, ...props }) => {
  return (
    <div className="w-full">
      {label && <label htmlFor={id} className="block mb-2 text-sm font-medium text-purple-300 font-orbitron">{label}</label>}
      <input
        id={id}
        className="w-full bg-gray-900/50 border-2 border-purple-500/50 rounded-md p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-colors"
        {...props}
      />
    </div>
  );
};
