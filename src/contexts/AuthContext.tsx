
import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthContextType, User } from '../types';
import * as api from '../services/api';

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Here you might check for a stored session token in a real app
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string): Promise<void> => {
        const result = await api.authenticateUser(email, password);
        if (result.success && result.user) {
            setUser(result.user);
        } else {
            throw new Error(result.message);
        }
    };

    const logout = () => {
        // Here you would clear the session token in a real app
        setUser(null);
    };

    const value = { user, login, logout, isAuthenticated: !!user };

    return (
        <AuthContext.Provider value={value}>
            {!isLoading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};