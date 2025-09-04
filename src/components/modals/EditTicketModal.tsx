
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useNotification } from '../../contexts/NotificationContext';
import { Ticket } from '../../types';
import * as api from '../../services/api';
import { Button } from '../Button';
import { Input } from '../Input';
import { Select } from '../Select';
import { LoadingSpinner } from '../LoadingSpinner';
import { IconTrash } from '../icons';

export const EditTicketModal: React.FC = () => {
    const { closeModal, modalData, refreshData } = useAppContext();
    const { addNotification } = useNotification();
    const ticketToEdit = modalData as Ticket | null;

    const [isLoading, setIsLoading] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState<Ticket['priority']>('Medium');
    const [status, setStatus] = useState<Ticket['status']>('Open');
    
    useEffect(() => {
        if (ticketToEdit) {
            setTitle(ticketToEdit.title);
            setPriority(ticketToEdit.priority);
            setStatus(ticketToEdit.status);
        }
    }, [ticketToEdit]);

    if (!ticketToEdit) return null;

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const result = await api.updateTicket(ticketToEdit.ticketId, { title, priority, status });
            if (result.success) {
                addNotification(result.message, 'success');
                await refreshData('tickets');
                closeModal('editTicket');
            } else {
                addNotification(result.message, 'error');
            }
        } catch (err: any) {
            addNotification(err.message || 'Failed to update ticket', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete ticket ${ticketToEdit.ticketId}? This action cannot be undone.`)) {
            setIsDeleting(true);
            try {
                const result = await api.deleteTicket(ticketToEdit.ticketId);
                if (result.success) {
                    addNotification(result.message, 'success');
                    await refreshData('tickets');
                    closeModal('editTicket');
                } else {
                    addNotification(result.message, 'error');
                }
            } catch (err: any) {
                addNotification(err.message || 'Failed to delete ticket', 'error');
            } finally {
                setIsDeleting(false);
            }
        }
    };

    return (
        <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Ticket ID (read-only)" value={ticketToEdit.ticketId} readOnly disabled />
                <Input label="Customer (read-only)" value={ticketToEdit.customer} readOnly disabled />
            </div>
            <Input label="Issue Title *" value={title} onChange={e => setTitle(e.target.value)} required />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <Select label="Priority *" value={priority} onChange={e => setPriority(e.target.value as Ticket['priority'])} required>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                </Select>
                <Select label="Status *" value={status} onChange={e => setStatus(e.target.value as Ticket['status'])} required>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                </Select>
            </div>
            <div className="flex justify-between items-center pt-4">
                 <Button type="button" variant="danger" onClick={handleDelete} disabled={isDeleting} icon={<IconTrash/>}>
                    {isDeleting ? <LoadingSpinner size="sm" /> : 'Delete'}
                </Button>
                <div className="space-x-4">
                    <Button type="button" variant="secondary" onClick={() => closeModal('editTicket')}>Cancel</Button>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? <LoadingSpinner size="sm" /> : 'Save Changes'}
                    </Button>
                </div>
            </div>
        </form>
    );
};