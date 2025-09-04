
import React, { useState, useEffect } from 'react';
import * as api from '../services/api';
import { ReportData } from '../types';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { StatCard } from '../components/StatCard';
import { IconReceipt, IconUsers, IconTicket, IconPackage } from '../components/icons';

export const ReportsView: React.FC = () => {
    const [reportData, setReportData] = useState<ReportData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            setLoading(true);
            try {
                const data = await api.getReportData();
                setReportData(data);
            } catch (error) {
                console.error("Failed to fetch report data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchReports();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-full"><LoadingSpinner /></div>;
    if (!reportData) return <div className="text-center text-red-400">Could not load report data.</div>;
    
    const maxChartValue = Math.max(...reportData.inventoryValueByCategory.map(d => d.value), 0);

    return (
        <div className="space-y-8 animate-fadeIn">
            <h2 className="text-4xl font-orbitron text-green-300">Reports & Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value={`₱${reportData.kpis.totalRevenue.toLocaleString()}`} icon={<IconReceipt className="h-16 w-16"/>} color="green" />
                <StatCard title="New Customers" value={reportData.kpis.newCustomers} icon={<IconUsers className="h-16 w-16"/>} color="cyan" />
                <StatCard title="Open Tickets" value={reportData.kpis.openTickets} icon={<IconTicket className="h-16 w-16"/>} color="purple" />
                <StatCard title="Items Sold" value={reportData.kpis.itemsSold} icon={<IconPackage className="h-16 w-16"/>} color="red" />
            </div>
            <div className="bg-black/30 border-2 border-green-500/30 rounded-lg p-6">
                <h3 className="text-2xl font-orbitron text-green-400 mb-6">Inventory Value by Category</h3>
                <div className="h-80 flex items-end space-x-4 p-4">
                    {reportData.inventoryValueByCategory.map(data => (
                        <div key={data.category} className="flex-1 flex flex-col items-center group h-full justify-end">
                            <div className="text-green-300 font-bold font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs md:text-sm mb-1">
                                ₱{data.value.toLocaleString()}
                            </div>
                             <div className="w-full bg-green-500/20 rounded-t-md hover:bg-green-500/50 transition-all duration-300 relative"
                                 style={{ height: `${maxChartValue > 0 ? (data.value / maxChartValue) * 100 : 0}%` }}>
                                <div className="absolute -inset-px bg-green-400/80 rounded-t-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_15px_rgba(74,222,128,0.5)] animate-bar-grow"
                                     style={{ transformOrigin: 'bottom' }}>
                                </div>
                             </div>
                            <div className="mt-2 text-sm text-gray-400 text-center">{data.category}</div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                @keyframes bar-grow {
                    from { transform: scaleY(0); }
                    to { transform: scaleY(1); }
                }
                .animate-bar-grow {
                    animation: bar-grow 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};