
import React, { useState, useMemo, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useNotification } from '../../contexts/NotificationContext';
import { StockInData } from '../../types';
import * as api from '../../services/api';
import { ITEM_CATEGORIES } from '../../constants';
import { Button } from '../Button';
import { Input } from '../Input';
import { Select } from '../Select';
import { LoadingSpinner } from '../LoadingSpinner';

export const StockInModal: React.FC = () => {
    const { closeModal, refreshData } = useAppContext();
    const { addNotification } = useNotification();
    const [isLoading, setIsLoading] = useState(false);
    
    const [category, setCategory] = useState('');
    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [unitPrice, setUnitPrice] = useState(0);
    const [supplier, setSupplier] = useState('');
    const [location, setLocation] = useState('');

    const itemOptions = useMemo(() => {
        if (!category) return [];
        return ITEM_CATEGORIES[category as keyof typeof ITEM_CATEGORIES] || [];
    }, [category]);

    useEffect(() => {
        setItemName('');
    }, [category]);

    const handleReset = () => {
        setCategory('');
        setItemName('');
        setQuantity(1);
        setUnitPrice(0);
        setSupplier('');
        setLocation('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const stockInData: StockInData = { category, itemName, quantity, unitPrice, supplier, location };
            const result = await api.processStockIn(stockInData);

            if (result.success) {
                addNotification(result.message, 'success');
                await refreshData('inventory');
                await refreshData('stats');
                closeModal('stockin');
            } else {
                addNotification(result.message, 'error');
            }
        } catch (err: any) {
            addNotification(err.message || 'Stock-in failed', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select label="Category *" value={category} onChange={e => setCategory(e.target.value)} required>
                    <option value="">Select Category</option>
                    {Object.keys(ITEM_CATEGORIES).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </Select>
                 <Select label="Item Name *" value={itemName} onChange={e => setItemName(e.target.value)} disabled={!category} required>
                    <option value="">Select Item</option>
                    {itemOptions.map(item => <option key={item} value={item}>{item}</option>)}
                </Select>
                 <Input label="Quantity *" type="number" min="1" value={quantity} onChange={e => setQuantity(Number(e.target.value))} required />
                <Input label="Unit Price (₱)" type="number" min="0" step="0.01" value={unitPrice} onChange={e => setUnitPrice(Number(e.target.value))} />
                <Input label="Supplier" value={supplier} onChange={e => setSupplier(e.target.value)} placeholder="e.g., TechSupplier Inc" />
                <Input label="Location" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g., Warehouse A" />
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                <Button type="button" variant="secondary" onClick={handleReset}>Reset</Button>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <LoadingSpinner size="sm"/> : 'Add to Stock'}
                </Button>
            </div>
        </form>
    );
};