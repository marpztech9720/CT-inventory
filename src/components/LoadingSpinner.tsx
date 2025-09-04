
import React from 'react';

export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
    const sizeClasses = { sm: 'w-6 h-6', md: 'w-16 h-16', lg: 'w-24 h-24'}[size];
    return <div className={`border-4 border-cyan-400 border-t-transparent rounded-full animate-spin ${sizeClasses}`}></div>
};