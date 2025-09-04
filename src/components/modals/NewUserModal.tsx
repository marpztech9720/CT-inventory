
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useNotification } from '../../contexts/NotificationContext';
import { User } from '../../types';
import * as api from '../../services/api';
import { Button } from '../Button';
import { Input } from '../Input';
import { Select } from '../Select';
import { LoadingSpinner } from '../LoadingSpinner';

export const NewUserModal: React.FC = () => {
    const { closeModal, refreshData } = useAppContext();
    const { addNotification } = useNotification();
    const [isLoading, setIsLoading] = useState(false);
    
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<User['role']>('Viewer');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            addNotification('Passwords do not match.', 'error');
            return;
        }
        setIsLoading(true);
        try {
            const result = await api.createUser({ fullName, email, role, password });
            if (result.success) {
                addNotification(result.message, 'success');
                await refreshData('users');
                closeModal('usermanagement');
            } else {
                addNotification(result.message, 'error');
            }
        } catch (err: any) {
            addNotification(err.message || 'Failed to create user', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Full Name *" value={fullName} onChange={e => setFullName(e.target.value)} required />
                <Input label="Email Address *" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                <Select label="Role *" value={role} onChange={e => setRole(e.target.value as User['role'])} required>
                    <option value="Administrator">Administrator</option>
                    <option value="Manager">Manager</option>
                    <option value="Sales">Sales</option>
                    <option value="Technical">Technical</option>
                    <option value="Inventory">Inventory</option>
                    <option value="Viewer">Viewer</option>
                </Select>
                <div></div> {/* Spacer */}
                <Input label="Password *" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                <Input label="Confirm Password *" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
            </div>
             <div className="flex justify-end space-x-4 pt-4">
                <Button type="button" variant="secondary" onClick={() => closeModal('usermanagement')}>Cancel</Button>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <LoadingSpinner size="sm" /> : 'Create User'}
                </Button>
            </div>
        </form>
    );
};