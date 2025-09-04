
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { InventoryItem, SortConfig, ColumnDef } from '../types';
import { STOCK_STATUS_THRESHOLDS } from '../constants';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { IconPlus, IconMinus, IconPencil, IconSortAsc, IconSortDesc } from '../components/icons';

export const InventoryView: React.FC = () => {
    const { data: { inventory }, loading: { inventory: loading }, openModal } = useAppContext();
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<SortConfig<InventoryItem>>({ key: 'itemName', direction: 'asc' });

    const getStatus = (stock: number) => {
        if (stock <= STOCK_STATUS_THRESHOLDS.CRITICAL) return { label: 'Critical', color: 'bg-red-500/30 text-red-300 border-red-500' };
        if (stock <= STOCK_STATUS_THRESHOLDS.LOW) return { label: 'Low', color: 'bg-yellow-500/30 text-yellow-300 border-yellow-500' };
        return { label: 'Normal', color: 'bg-green-500/30 text-green-300 border-green-500' };
    };

    const handleSort = (key: keyof InventoryItem) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedAndFilteredInventory = useMemo(() => {
        let sortedItems = [...inventory];
        
        sortedItems.sort((a, b) => {
            const valA = a[sortConfig.key];
            const valB = b[sortConfig.key];

            if (typeof valA === 'string' && typeof valB === 'string') {
                 return sortConfig.direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
            }
            if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
            if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });

        if (!searchTerm) {
            return sortedItems;
        }
        return sortedItems.filter(item => 
            Object.values(item).some(value => 
                String(value).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );

    }, [inventory, searchTerm, sortConfig]);
    
    const columns: ColumnDef<InventoryItem>[] = [
        { header: 'Item Name', sortKey: 'itemName' },
        { header: 'Category', sortKey: 'category' },
        { header: 'Stock', sortKey: 'stock' },
        { header: 'Unit Price', sortKey: 'unitPrice' },
        { header: 'Total Value', sortKey: 'totalValue' },
        { header: 'Status' },
        { header: 'Actions' },
    ];
    
    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
                <h2 className="text-4xl font-orbitron text-purple-300">Inventory</h2>
                <div className="space-x-4 flex items-center">
                    <Input placeholder="Search inventory..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <Button onClick={() => openModal('stockin')} icon={<IconPlus />}>Stock In</Button>
                    <Button onClick={() => openModal('stockout')} variant="secondary" icon={<IconMinus />}>Stock Out</Button>
                </div>
            </div>
            <div className="bg-black/30 border-2 border-purple-500/30 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-900/50 border-b-2 border-purple-500/30">
                            <tr>
                                {columns.map(col => (
                                    <th key={col.header} className="p-4 text-purple-300 uppercase tracking-wider font-orbitron">
                                        {col.sortKey ? (
                                            <button onClick={() => handleSort(col.sortKey as keyof InventoryItem)} className="flex items-center space-x-2 group">
                                                <span>{col.header}</span>
                                                <span className="opacity-50 group-hover:opacity-100">
                                                {sortConfig.key === col.sortKey && (
                                                    sortConfig.direction === 'asc' ? <IconSortAsc className="h-4 w-4" /> : <IconSortDesc className="h-4 w-4" />
                                                )}
                                                </span>
                                            </button>
                                        ) : col.header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {loading ? (
                                <tr><td colSpan={columns.length} className="text-center p-8"><LoadingSpinner/></td></tr>
                            ) : sortedAndFilteredInventory.map(item => {
                                const status = getStatus(item.stock);
                                return (
                                    <tr key={item.itemName} className="hover:bg-purple-500/10 transition-colors">
                                        <td className="p-4 text-white font-bold">{item.itemName}</td>
                                        <td className="p-4 text-gray-300">{item.category}</td>
                                        <td className="p-4 text-white">{item.stock}</td>
                                        <td className="p-4 text-gray-300">₱{item.unitPrice.toFixed(2)}</td>
                                        <td className="p-4 text-gray-300">₱{item.totalValue.toFixed(2)}</td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 text-sm font-bold rounded-full border ${status.color}`}>
                                                {status.label}
                                            </span>
                                        </td>
                                        <td className="p-4"><Button variant="secondary" size="sm" onClick={() => {}} icon={<IconPencil/>}>Edit</Button></td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};