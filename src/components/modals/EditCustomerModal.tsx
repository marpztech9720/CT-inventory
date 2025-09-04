
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useNotification } from '../../contexts/NotificationContext';
import { Customer } from '../../types';
import * as api from '../../services/api';
import { Button } from '../Button';
import { Input } from '../Input';
import { Select } from '../Select';
import { LoadingSpinner } from '../LoadingSpinner';
import { IconTrash } from '../icons';

export const EditCustomerModal: React.FC = () => {
    const { closeModal, modalData, refreshData } = useAppContext();
    const { addNotification } = useNotification();
    const customerToEdit = modalData as Customer | null;

    const [isLoading, setIsLoading] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [businessType, setBusinessType] = useState('');
    const [status, setStatus] = useState<Customer['status']>('Active');
    
    useEffect(() => {
        if (customerToEdit) {
            setName(customerToEdit.name);
            setEmail(customerToEdit.email);
            setPhone(customerToEdit.phone);
            setBusinessType(customerToEdit.businessType);
            setStatus(customerToEdit.status);
        }
    }, [customerToEdit]);

    if (!customerToEdit) return null;

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const result = await api.updateCustomer(customerToEdit.customerId, { name, email, phone, businessType, status });
            if (result.success) {
                addNotification(result.message, 'success');
                await refreshData('customers');
                closeModal('editCustomer');
            } else {
                addNotification(result.message, 'error');
            }
        } catch (err: any) {
            addNotification(err.message || 'Failed to update customer', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete customer ${customerToEdit.name}? This action cannot be undone.`)) {
            setIsDeleting(true);
            try {
                const result = await api.deleteCustomer(customerToEdit.customerId);
                if (result.success) {
                    addNotification(result.message, 'success');
                    await refreshData('customers');
                    await refreshData('sales'); // Refresh sales in case they are linked
                    await refreshData('tickets'); // Refresh tickets
                    closeModal('editCustomer');
                } else {
                    addNotification(result.message, 'error');
                }
            } catch (err: any) {
                addNotification(err.message || 'Failed to delete customer', 'error');
            } finally {
                setIsDeleting(false);
            }
        }
    };

    return (
        <form onSubmit={handleSave} className="space-y-6">
            <Input label="Customer ID (read-only)" value={customerToEdit.customerId} readOnly disabled />
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Customer Name *" value={name} onChange={e => setName(e.target.value)} required />
                <Input label="Email Address *" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                <Input label="Phone Number *" type="tel" value={phone} onChange={e => setPhone(e.target.value)} required />
                <Select label="Business Type *" value={businessType} onChange={e => setBusinessType(e.target.value)} required>
                    <option value="">Select Business Type</option>
                    <option value="Retail Store">Retail Store</option>
                    <option value="Restaurant">Restaurant</option>
                    <option value="Internet Cafe">Internet Cafe</option>
                    <option value="Convenience Store">Convenience Store</option>
                    <option value="Other">Other</option>
                </Select>
                <Select label="Status *" value={status} onChange={e => setStatus(e.target.value as Customer['status'])} required>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </Select>
            </div>
            <div className="flex justify-between items-center pt-4">
                 <Button type="button" variant="danger" onClick={handleDelete} disabled={isDeleting} icon={<IconTrash/>}>
                    {isDeleting ? <LoadingSpinner size="sm" /> : 'Delete'}
                </Button>
                <div className="space-x-4">
                    <Button type="button" variant="secondary" onClick={() => closeModal('editCustomer')}>Cancel</Button>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? <LoadingSpinner size="sm" /> : 'Save Changes'}
                    </Button>
                </div>
            </div>
        </form>
    );
};