import React, { useState, useMemo } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { AppContextType, ModalView, SortConfig, ColumnDef } from '../types';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { IconPlus, IconSortAsc, IconSortDesc } from '../components/icons';

type GenericDataViewProps<T> = {
    view: Exclude<keyof AppContextType['data'], 'stats'>;
    title: string;
    columns: ColumnDef<T>[];
    iconColor: 'cyan' | 'purple' | 'green' | 'red';
    newItemModal: ModalView;
};

export const GenericDataView = <T extends { [key: string]: any }>({
    view,
    title,
    columns,
    iconColor,
    newItemModal,
}: GenericDataViewProps<T>) => {
    const { data, loading, openModal } = useAppContext();
    const tableData = data[view] || [];
    const tableLoading = loading[view];

    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<SortConfig<T> | null>(null);

    const handleSort = (key: keyof T) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedAndFilteredData = useMemo(() => {
        // FIX: Cast tableData to unknown first, then to T[] to satisfy TypeScript. This is safe because the `view` prop determines the data type, and the `columns` prop infers the generic type T, and they are always matched at the call site.
        let items = [...(tableData as unknown as T[])];

        if (searchTerm) {
            items = items.filter(item =>
                Object.values(item).some(value =>
                    String(value).toLowerCase().includes(searchTerm.toLowerCase())
                )
            );
        }

        if (sortConfig !== null) {
            items.sort((a, b) => {
                const valA = a[sortConfig.key];
                const valB = b[sortConfig.key];

                if (typeof valA === 'string' && typeof valB === 'string') {
                    return sortConfig.direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
                }
                if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
                if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        }
        
        return items;
    }, [tableData, searchTerm, sortConfig]);

    const colorClass = {
        cyan: 'text-cyan-300 border-cyan-500/30',
        purple: 'text-purple-300 border-purple-500/30',
        green: 'text-green-300 border-green-500/30',
        red: 'text-red-300 border-red-500/30',
    }[iconColor];
    
    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
                <h2 className={`text-4xl font-orbitron ${colorClass}`}>{title}</h2>
                <div className="flex items-center space-x-4">
                    <Input placeholder={`Search ${title.toLowerCase()}...`} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <Button onClick={() => openModal(newItemModal)} icon={<IconPlus />}>New {title.slice(0, -1)}</Button>
                </div>
            </div>
            <div className={`bg-black/30 border-2 ${colorClass} rounded-lg overflow-hidden`}>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className={`bg-gray-900/50 border-b-2 ${colorClass}`}>
                            <tr>
                                {columns.map(c => (
                                    <th key={c.header} className={`p-4 ${colorClass.split(' ')[0]} uppercase tracking-wider font-orbitron`}>
                                        {c.sortKey ? (
                                            <button onClick={() => handleSort(c.sortKey as keyof T)} className="flex items-center space-x-2 group">
                                                <span>{c.header}</span>
                                                <span className="opacity-50 group-hover:opacity-100">
                                                {sortConfig?.key === c.sortKey && (
                                                    sortConfig.direction === 'asc' ? <IconSortAsc className="h-4 w-4" /> : <IconSortDesc className="h-4 w-4" />
                                                )}
                                                </span>
                                            </button>
                                        ) : c.header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {tableLoading ? (
                                <tr><td colSpan={columns.length} className="text-center p-8"><LoadingSpinner/></td></tr>
                            ) : sortedAndFilteredData.map((item: T, index: number) => (
                                <tr key={item['id'] || item['saleId'] || item['customerId'] || item['ticketId'] || item['email'] || index} className="hover:bg-gray-500/10 transition-colors">
                                    {columns.map(col => <td key={col.header} className="p-4 text-white">{col.accessor ? col.accessor(item) : (item as any)[col.sortKey as string]}</td>)}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};