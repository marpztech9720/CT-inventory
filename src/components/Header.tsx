
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { IconCube, IconLogout } from './icons';

export const Header: React.FC = () => {
    const { user, logout } = useAuth();
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const clock = time.toLocaleTimeString('en-US', { hour12: true, timeZone: 'Asia/Manila' });

    return (
        <header className="bg-black/50 border-b-2 border-cyan-500/50 backdrop-blur-lg sticky top-0 z-30 shadow-[0_0_20px_rgba(0,255,255,0.2)]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <IconCube className="h-8 w-8 text-cyan-400" />
                        <h1 className="ml-4 text-2xl font-orbitron text-cyan-400 tracking-widest">CHROMETECH</h1>
                    </div>
                    <div className="flex items-center space-x-6">
                        <div className="hidden md:block bg-gray-900/50 border border-purple-500/50 rounded-md px-4 py-2 text-purple-300 font-mono text-lg">
                            {clock}
                        </div>
                        <div className="flex items-center space-x-3">
                            <span className="text-white hidden sm:inline">{user?.fullName}</span>
                            <button onClick={logout} className="p-2 rounded-full hover:bg-red-500/20 text-red-400 transition-colors duration-300" title="Logout">
                                <IconLogout className="h-6 w-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};