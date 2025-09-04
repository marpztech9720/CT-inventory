
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useNotification } from '../../contexts/NotificationContext';
import { User } from '../../types';
import * as api from '../../services/api';
import { Button } from '../Button';
import { Input } from '../Input';
import { Select } from '../Select';
import { LoadingSpinner } from '../LoadingSpinner';

export const EditUserModal: React.FC = () => {
    const { closeModal, modalData, refreshData } = useAppContext();
    const { addNotification } = useNotification();
    const userToEdit = modalData as User | null;

    const [isLoading, setIsLoading] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const [fullName, setFullName] = useState(userToEdit?.fullName || '');
    const [role, setRole] = useState<User['role']>(userToEdit?.role || 'Viewer');
    const [status, setStatus] = useState<User['status']>(userToEdit?.status || 'Active');
    
    useEffect(() => {
        if (userToEdit) {
            setFullName(userToEdit.fullName);
            setRole(userToEdit.role);
            setStatus(userToEdit.status);
        }
    }, [userToEdit]);

    if (!userToEdit) return null;

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const result = await api.updateUser(userToEdit.email, { fullName, role, status });
            if (result.success) {
                addNotification(result.message, 'success');
                await refreshData('users');
                closeModal('editUser');
            } else {
                addNotification(result.message, 'error');
            }
        } catch (err: any) {
            addNotification(err.message || 'Failed to update user', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete user ${userToEdit.fullName}? This action cannot be undone.`)) {
            setIsDeleting(true);
            try {
                const result = await api.deleteUser(userToEdit.email);
                if (result.success) {
                    addNotification(result.message, 'success');
                    await refreshData('users');
                    closeModal('editUser');
                } else {
                    addNotification(result.message, 'error');
                }
            } catch (err: any) {
                addNotification(err.message || 'Failed to delete user', 'error');
            } finally {
                setIsDeleting(false);
            }
        }
    };

    return (
        <form onSubmit={handleSave} className="space-y-6">
            <Input label="Email Address (read-only)" type="email" value={userToEdit.email} readOnly disabled />
            <Input label="Full Name *" value={fullName} onChange={e => setFullName(e.target.value)} required />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select label="Role *" value={role} onChange={e => setRole(e.target.value as User['role'])} required>
                    <option value="Administrator">Administrator</option>
                    <option value="Manager">Manager</option>
                    <option value="Sales">Sales</option>
                    <option value="Technical">Technical</option>
                    <option value="Inventory">Inventory</option>
                    <option value="Viewer">Viewer</option>
                </Select>
                <Select label="Status *" value={status} onChange={e => setStatus(e.target.value as User['status'])} required>
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Inactive">Inactive</option>
                </Select>
            </div>
            <div className="flex justify-between items-center pt-4">
                <Button type="button" variant="danger" onClick={handleDelete} disabled={isDeleting}>
                    {isDeleting ? <LoadingSpinner size="sm" /> : 'Delete User'}
                </Button>
                <div className="space-x-4">
                    <Button type="button" variant="secondary" onClick={() => closeModal('editUser')}>Cancel</Button>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? <LoadingSpinner size="sm" /> : 'Save Changes'}
                    </Button>
                </div>
            </div>
        </form>
    );
};