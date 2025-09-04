
import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { SIDENAV_ITEMS } from '../constants';
import { View, ModalView } from '../types';

export const Sidebar: React.FC = () => {
    const { user } = useAuth();
    const { activeView, setActiveView, openModal } = useAppContext();
    const isAdmin = user?.role === 'Administrator';

    const handleNavClick = (view: View, isModal?: boolean) => {
        if (isModal) {
            openModal(view as ModalView);
        } else {
            setActiveView(view);
        }
    };

    const NavItem: React.FC<{ item: typeof SIDENAV_ITEMS[0] }> = ({ item }) => {
        if (item.adminOnly && !isAdmin) return null;
        
        const isActive = activeView === item.view;
        return (
            <li>
                <button
                    onClick={() => handleNavClick(item.view, item.isModal)}
                    className={`flex items-center p-3 w-full text-lg rounded-md transition-all duration-300 group ${
                        isActive 
                        ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_10px_rgba(0,255,255,0.3)]' 
                        : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                    }`}
                >
                    <span className={`transition-colors duration-300 ${isActive ? 'text-cyan-400' : 'text-gray-400 group-hover:text-white'}`}>{item.icon}</span>
                    <span className="ml-4">{item.label}</span>
                </button>
            </li>
        );
    };
    
    return (
        <aside className="w-64 bg-black/30 p-4 border-r-2 border-purple-500/50 shadow-[0_0_20px_rgba(128,0,128,0.2)] hidden md:block">
            <nav>
                <ul className="space-y-2">
                    {SIDENAV_ITEMS.map(item => <NavItem key={item.view} item={item} />)}
                </ul>
            </nav>
        </aside>
    );
};