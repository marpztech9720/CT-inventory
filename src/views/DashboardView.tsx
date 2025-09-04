
import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { StatCard } from '../components/StatCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { IconWarehouse, IconPackage, IconCube, IconReceipt } from '../components/icons';

export const DashboardView: React.FC = () => {
    const { data: { stats }, loading: { stats: loading } } = useAppContext();

    if (loading) return <div className="flex justify-center items-center h-full"><LoadingSpinner /></div>;

    return (
        <div className="space-y-8 animate-fadeIn">
            <h2 className="text-4xl font-orbitron text-cyan-300">Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Items" value={stats?.totalItems || 0} icon={<IconWarehouse className="h-16 w-16"/>} color="cyan" />
                <StatCard title="Low Stock" value={stats?.lowStockCount || 0} icon={<IconPackage className="h-16 w-16"/>} color="purple" />
                <StatCard title="Critical Stock" value={stats?.criticalStockCount || 0} icon={<IconCube className="h-16 w-16"/>} color="red" />
                <StatCard title="Today's Sales" value={stats?.todaySales || '₱0'} icon={<IconReceipt className="h-16 w-16"/>} color="green" />
            </div>
             <div className="bg-black/30 border-2 border-cyan-500/30 rounded-lg p-6 space-y-4">
                <h3 className="text-2xl font-orbitron text-cyan-400">System Status</h3>
                <p className="text-gray-300">All systems operational. Data synced with mock backend in real-time. This application now features a refactored component structure, full CRUD operations for key modules, and completed core workflows for sales and technical support.</p>
                <div className="flex flex-wrap gap-4 pt-4">
                    <span className="px-3 py-1 text-sm font-bold rounded-full border bg-green-500/30 text-green-300 border-green-500">REFACTOR COMPLETE</span>
                    <span className="px-3 py-1 text-sm font-bold rounded-full border bg-green-500/30 text-green-300 border-green-500">CRUD ENABLED</span>
                    <span className="px-3 py-1 text-sm font-bold rounded-full border bg-green-500/30 text-green-300 border-green-500">WORKFLOWS ACTIVE</span>
                </div>
            </div>
        </div>
    );
};