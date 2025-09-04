
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Input } from './Input';
import { Button } from './Button';
import { LoadingSpinner } from './LoadingSpinner';
import { IconCube, IconLogin } from './icons';

export const LoginPage: React.FC = () => {
    const { login } = useAuth();
    const [email, setEmail] = useState('admin@chrometech.com');
    const [password, setPassword] = useState('admin123');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await login(email, password);
        } catch (err: any) {
            setError(err.message || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-grid-cyan-500/20 p-4">
             <div className="w-full max-w-md bg-black/50 border-2 border-cyan-500/50 rounded-2xl shadow-[0_0_30px_rgba(0,255,255,0.3)] backdrop-blur-lg p-8 space-y-8 animate-fadeIn">
                <div className="text-center">
                    <IconCube className="h-12 w-12 mx-auto text-cyan-400" />
                    <h2 className="mt-6 text-4xl font-orbitron text-cyan-400 tracking-widest">CHROMETECH</h2>
                    <p className="mt-2 text-purple-300">Inventory Management System v6.0</p>
                </div>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
                    <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
                    {error && <p className="text-red-400 text-center">{error}</p>}
                    <Button type="submit" disabled={isLoading} fullWidth>
                       {isLoading ? <LoadingSpinner size="sm"/> : (
                           <>
                                <IconLogin className="h-6 w-6 mr-3 text-purple-800 group-hover:animate-pulse" />
                                SECURE LOGIN
                           </>
                       )}
                    </Button>
                </form>
            </div>
        </div>
    );
};