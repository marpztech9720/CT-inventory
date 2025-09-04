
import React, { useState, useMemo, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useNotification } from '../../contexts/NotificationContext';
import * as api from '../../services/api';
import { PACKAGE_DEFINITIONS } from '../../constants';
import { Button } from '../Button';
import { Select } from '../Select';
import { Input } from '../Input';
import { LoadingSpinner } from '../LoadingSpinner';

export const NewSaleModal: React.FC = () => {
    const { closeModal, refreshData, data: { customers, inventory } } = useAppContext();
    const { addNotification } = useNotification();
    const [isLoading, setIsLoading] = useState(false);

    const [customerId, setCustomerId] = useState('');
    const [saleType, setSaleType] = useState<'item' | 'package' | ''>('');
    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState(1);

    const selectedItem = useMemo(() => {
        if (!itemName) return null;
        if (saleType === 'item') {
            return inventory.find(i => i.itemName === itemName);
        }
        if (saleType === 'package') {
            // Mock price for packages
            const price = (Object.keys(PACKAGE_DEFINITIONS).indexOf(itemName) + 1) * 20000;
            return {
                itemName: itemName,
                unitPrice: price,
                stock: 99, // Assume packages can be assembled
            };
        }
        return null;
    }, [itemName, saleType, inventory]);

    const totalAmount = useMemo(() => {
        if (!selectedItem || quantity < 1) return 0;
        return selectedItem.unitPrice * quantity;
    }, [selectedItem, quantity]);

    useEffect(() => {
        setItemName('');
        setQuantity(1);
    }, [saleType]);
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!customerId || !saleType || !itemName || !selectedItem || quantity < 1) {
            addNotification('Please fill all fields correctly.', 'error');
            return;
        }

        setIsLoading(true);
        try {
            const saleData = { customerId, saleType, itemName, quantity, unitPrice: selectedItem.unitPrice };
            const result = await api.createSale(saleData);

            if(result.success) {
                addNotification(result.message, 'success');
                refreshData('sales');
                refreshData('inventory');
                refreshData('stats');
                closeModal('sales');
            } else {
                addNotification(result.message, 'error');
            }
        } catch (err: any) {
            addNotification(err.message || 'Failed to create sale.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <Select label="Customer *" value={customerId} onChange={e => setCustomerId(e.target.value)} required>
                <option value="">Select Customer</option>
                {customers.map(c => <option key={c.customerId} value={c.customerId}>{c.name}</option>)}
            </Select>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select label="Sale Type *" value={saleType} onChange={e => setSaleType(e.target.value as any)} required>
                    <option value="">Select Type</option>
                    <option value="item">Individual Item</option>
                    <option value="package">Package</option>
                </Select>
                <Select label="Item/Package *" value={itemName} onChange={e => setItemName(e.target.value)} disabled={!saleType} required>
                    <option value="">Select...</option>
                    {saleType === 'item' && inventory.filter(i => i.stock > 0).map(i => <option key={i.itemName} value={i.itemName}>{i.itemName}</option>)}
                    {saleType === 'package' && Object.keys(PACKAGE_DEFINITIONS).map(p => <option key={p} value={p}>{p}</option>)}
                </Select>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Quantity *" type="number" min="1" max={saleType === 'item' ? selectedItem?.stock : undefined} value={quantity} onChange={e => setQuantity(Number(e.target.value))} required disabled={!itemName} />
                <Input label="Unit Price" value={selectedItem ? `₱${selectedItem.unitPrice.toFixed(2)}` : 'N/A'} readOnly disabled />
            </div>
            {totalAmount > 0 && (
                <div className="text-right font-orbitron text-2xl text-green-300 pt-4">
                    Total: ₱{totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
            )}
             <div className="flex justify-end space-x-4 pt-4">
                <Button type="button" variant="secondary" onClick={() => closeModal('sales')}>Cancel</Button>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <LoadingSpinner size="sm" /> : 'Process Sale'}
                </Button>
            </div>
        </form>
    );
};