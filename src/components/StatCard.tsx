
import React from 'react';

export const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => {
    const colorClasses: Record<string, string> = {
        cyan: 'border-cyan-500/50 text-cyan-300 shadow-[0_0_15px_rgba(0,255,255,0.2)]',
        purple: 'border-purple-500/50 text-purple-300 shadow-[0_0_15px_rgba(192,132,252,0.2)]',
        red: 'border-red-500/50 text-red-300 shadow-[0_0_15px_rgba(255,0,0,0.2)]',
        green: 'border-green-500/50 text-green-300 shadow-[0_0_15px_rgba(74,222,128,0.2)]',
    };
    
    const appliedColor = colorClasses[color] || 'border-gray-500/50 text-gray-300';
    
    return (
        <div className={`bg-gray-900/50 p-6 rounded-lg border-2 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-white/50 ${appliedColor}`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-400 text-sm uppercase font-orbitron">{title}</p>
                    <p className="text-4xl font-bold font-orbitron">{value}</p>
                </div>
                <div className="text-5xl opacity-30">{icon}</div>
            </div>
        </div>
    );
};