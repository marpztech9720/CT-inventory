
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useNotification } from '../../contexts/NotificationContext';
import { StockOutData, StockOutReason } from '../../types';
import * as api from '../../services/api';
import { PACKAGE_DEFINITIONS } from '../../constants';
import { Button } from '../Button';
import { Input } from '../Input';
import { Select } from '../Select';
import { LoadingSpinner } from '../LoadingSpinner';

export const StockOutModal: React.FC = () => {
    const { closeModal, data: { inventory }, refreshData } = useAppContext();
    const { addNotification } = useNotification();
    const [isLoading, setIsLoading] = useState(false);
    
    const [operationType, setOperationType] = useState<'package' | 'individual' | ''>('');
    
    // Package state
    const [packageName, setPackageName] = useState('');
    const [packageQuantity, setPackageQuantity] = useState(1);

    // Individual state
    const [itemName, setItemName] = useState('');
    const [itemQuantity, setItemQuantity] = useState(1);
    const [reason, setReason] = useState<StockOutReason>('sale');

    const inventoryMap = useMemo(() => 
        new Map<string, number>(inventory.map(item => [item.itemName, item.stock])), 
        [inventory]
    );

    const packageComponentsStatus = useMemo(() => {
        if (operationType !== 'package' || !packageName) return { available: false, components: [] };
        
        const components = PACKAGE_DEFINITIONS[packageName as keyof typeof PACKAGE_DEFINITIONS];
        if (!components) return { available: false, components: [] };

        let allAvailable = true;
        const componentDetails = components.map(comp => {
            const required = comp.quantity * packageQuantity;
            const available = inventoryMap.get(comp.item) || 0;
            const hasEnough = available >= required;
            if (!hasEnough) allAvailable = false;
            return { ...comp, required, available, hasEnough };
        });

        return { available: allAvailable, components: componentDetails };
    }, [packageName, packageQuantity, inventoryMap, operationType]);
    
    const availableStockIndividual = useMemo(() => {
        if (operationType !== 'individual' || !itemName) return 0;
        return inventoryMap.get(itemName) || 0;
    }, [itemName, inventoryMap, operationType]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            let stockOutData: StockOutData;
            if (operationType === 'package') {
                if (!packageName || packageQuantity < 1) {
                    addNotification('Please select a package and quantity.', 'error');
                    setIsLoading(false);
                    return;
                }
                if (!packageComponentsStatus.available) {
                    addNotification('Insufficient stock for package assembly.', 'error');
                    setIsLoading(false);
                    return;
                }
                stockOutData = { operationType, packageName, quantity: packageQuantity };
            } else if (operationType === 'individual') {
                 if (!itemName || itemQuantity < 1) {
                    addNotification('Please select an item and quantity.', 'error');
                    setIsLoading(false);
                    return;
                }
                if (itemQuantity > availableStockIndividual) {
                    addNotification(`Insufficient stock for ${itemName}.`, 'error');
                    setIsLoading(false);
                    return;
                }
                stockOutData = { operationType, itemName, quantity: itemQuantity, reason };
            } else {
                 addNotification('Please select an operation type.', 'error');
                 setIsLoading(false);
                 return;
            }

            const result = await api.processStockOut(stockOutData);
            if(result.success) {
                addNotification(result.message, 'success');
                await refreshData('inventory');
                await refreshData('stats');
                closeModal('stockout');
            } else {
                addNotification(result.message, 'error');
            }

        } catch (err: any) {
            addNotification(err.message || 'Stock-out failed', 'error');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <Select label="Operation Type" value={operationType} onChange={e => setOperationType(e.target.value as any)} required>
                <option value="">Select Operation</option>
                <option value="package">Package Assembly</option>
                <option value="individual">Individual Item</option>
            </Select>

            {operationType === 'package' && (
                <div className="space-y-4 p-4 border-2 border-cyan-500/30 rounded-md animate-fadeIn">
                    <div className="grid grid-cols-2 gap-4">
                        <Select label="Package Name" value={packageName} onChange={e => setPackageName(e.target.value)} required>
                            <option value="">Select Package</option>
                            {Object.keys(PACKAGE_DEFINITIONS).map(name => <option key={name} value={name}>{name}</option>)}
                        </Select>
                        <Input label="Quantity" type="number" min="1" value={packageQuantity} onChange={e => setPackageQuantity(Number(e.target.value))} required />
                    </div>
                    {packageName && (
                        <div>
                            <h4 className="text-cyan-300 font-orbitron mb-2">Required Components:</h4>
                            <ul className="space-y-2 max-h-48 overflow-y-auto p-2 bg-gray-900 rounded-md">
                                {packageComponentsStatus.components.map(c => (
                                    <li key={c.item} className={`flex justify-between text-sm p-1 rounded ${c.hasEnough ? 'text-gray-300' : 'text-red-400 bg-red-500/20'}`}>
                                        <span>{c.item}</span>
                                        <span>Need: {c.required} (Have: {c.available})</span>
                                    </li>
                                ))}
                            </ul>
                            {!packageComponentsStatus.available && <p className="text-red-400 text-sm mt-2">Warning: Insufficient stock for one or more items.</p>}
                        </div>
                    )}
                </div>
            )}
            
             {operationType === 'individual' && (
                <div className="space-y-4 p-4 border-2 border-cyan-500/30 rounded-md animate-fadeIn">
                     <Select label="Item Name" value={itemName} onChange={e => setItemName(e.target.value)} required>
                         <option value="">Select Item</option>
                         {inventory.filter(i => i.stock > 0).map(item => (
                            <option key={item.itemName} value={item.itemName}>{item.itemName} ({item.stock} available)</option>
                         ))}
                     </Select>
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Quantity to Remove" type="number" min="1" max={availableStockIndividual > 0 ? availableStockIndividual : undefined} value={itemQuantity} onChange={e => setItemQuantity(Number(e.target.value))} required />
                        <Select label="Reason" value={reason} onChange={e => setReason(e.target.value as StockOutReason)} required>
                            <option value="sale">Sale</option>
                            <option value="damage">Damage/Defect</option>
                            <option value="transfer">Transfer</option>
                            <option value="other">Other</option>
                        </Select>
                    </div>
                </div>
            )}
            
            <div className="flex justify-end space-x-4 pt-4">
                <Button type="button" variant="secondary" onClick={() => closeModal('stockout')}>Cancel</Button>
                <Button type="submit" disabled={isLoading || !operationType}>
                    {isLoading ? <LoadingSpinner size="sm"/> : 'Process Stock-Out'}
                </Button>
            </div>
        </form>
    );
};