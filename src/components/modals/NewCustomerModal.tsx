
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useNotification } from '../../contexts/NotificationContext';
import * as api from '../../services/api';
import { Button } from '../Button';
import { Input } from '../Input';
import { Select } from '../Select';
import { LoadingSpinner } from '../LoadingSpinner';

export const NewCustomerModal: React.FC = () => {
    const { closeModal, refreshData } = useAppContext();
    const { addNotification } = useNotification();
    const [isLoading, setIsLoading] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [businessType, setBusinessType] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const result = await api.createCustomer({ name, email, phone, businessType });
            if (result.success) {
                addNotification(result.message, 'success');
                await refreshData('customers');
                closeModal('customers');
            } else {
                addNotification(result.message, 'error');
            }
        } catch (err: any) {
            addNotification(err.message || 'Failed to create customer', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Customer Name *" value={name} onChange={e => setName(e.target.value)} required placeholder="e.g., John Doe" />
                <Input label="Email Address *" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="e.g., john.doe@example.com" />
                <Input label="Phone Number *" type="tel" value={phone} onChange={e => setPhone(e.target.value)} required placeholder="e.g., +639171234567" />
                <Select label="Business Type *" value={businessType} onChange={e => setBusinessType(e.target.value)} required>
                    <option value="">Select Business Type</option>
                    <option value="Retail Store">Retail Store</option>
                    <option value="Restaurant">Restaurant</option>
                    <option value="Internet Cafe">Internet Cafe</option>
                    <option value="Convenience Store">Convenience Store</option>
                    <option value="Other">Other</option>
                </Select>
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                <Button type="button" variant="secondary" onClick={() => closeModal('customers')}>Cancel</Button>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <LoadingSpinner size="sm" /> : 'Create Customer'}
                </Button>
            </div>
        </form>
    );
};