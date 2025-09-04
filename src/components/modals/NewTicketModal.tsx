
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useNotification } from '../../contexts/NotificationContext';
import * as api from '../../services/api';
import { Ticket } from '../../types';
import { Button } from '../Button';
import { Select } from '../Select';
import { Input } from '../Input';
import { Textarea } from '../Textarea';
import { LoadingSpinner } from '../LoadingSpinner';

export const NewTicketModal: React.FC = () => {
    const { closeModal, refreshData, data: { customers } } = useAppContext();
    const { addNotification } = useNotification();
    const [isLoading, setIsLoading] = useState(false);

    const [customerId, setCustomerId] = useState('');
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState<Ticket['priority']>('Medium');
    const [description, setDescription] = useState('');
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const result = await api.createTicket({ customerId, title, priority, description });
             if (result.success) {
                addNotification(result.message, 'success');
                refreshData('tickets');
                closeModal('technical');
            } else {
                addNotification(result.message, 'error');
            }
        } catch (err: any) {
            addNotification(err.message || 'Failed to create ticket.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select label="Customer *" value={customerId} onChange={e => setCustomerId(e.target.value)} required>
                    <option value="">Select Customer</option>
                    {customers.map(c => <option key={c.customerId} value={c.customerId}>{c.name}</option>)}
                </Select>
                <Select label="Priority *" value={priority} onChange={e => setPriority(e.target.value as Ticket['priority'])} required>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                </Select>
            </div>
            <Input label="Issue Title *" value={title} onChange={e => setTitle(e.target.value)} required placeholder="e.g., Printer not connecting" />
            <Textarea label="Description" value={description} onChange={e => setDescription(e.target.value)} placeholder="Provide a detailed description of the issue..." />
            
             <div className="flex justify-end space-x-4 pt-4">
                <Button type="button" variant="secondary" onClick={() => closeModal('technical')}>Cancel</Button>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <LoadingSpinner size="sm" /> : 'Create Ticket'}
                </Button>
            </div>
        </form>
    );
};