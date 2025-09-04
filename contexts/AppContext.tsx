
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppContextType, View, ModalView, InventoryItem, Sale, Customer, Ticket, User, DashboardStats } from '../types';
import * as api from '../services/api';

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [activeView, setActiveView] = useState<View>('dashboard');
    const [modalState, setModalState] = useState<Record<ModalView, boolean>>({
        stockin: false, stockout: false, sales: false, customers: false,
        technical: false, usermanagement: false, reports: false, editUser: false,
        editCustomer: false, editTicket: false
    });
    
    const [modalData, setModalData] = useState<any>(null);
    
    const [data, setData] = useState({
        inventory: [] as InventoryItem[],
        sales: [] as Sale[],
        customers: [] as Customer[],
        tickets: [] as Ticket[],
        users: [] as User[],
        stats: null as DashboardStats | null,
    });

    const [loading, setLoading] = useState({
        inventory: true, sales: true, customers: true,
        tickets: true, users: true, stats: true
    });

    const openModal = (modal: ModalView, data: any = null) => {
        setModalData(data);
        setModalState(s => ({ ...s, [modal]: true }));
    }

    const closeModal = (modal: ModalView) => {
        setModalData(null);
        setModalState(s => ({ ...s, [modal]: false }));
    }

    const refreshData = useCallback(async (dataType: keyof typeof data) => {
        setLoading(s => ({ ...s, [dataType]: true }));
        try {
            let result;
            switch (dataType) {
                case 'inventory': result = await api.getInventoryData(); break;
                case 'sales': result = await api.getSalesData(); break;
                case 'customers': result = await api.getCustomersData(); break;
                case 'tickets': result = await api.getTicketsData(); break;
                case 'users': result = await api.getUsersData(); break;
                case 'stats': result = await api.getDashboardStats(); break;
                default: throw new Error('Invalid data type');
            }
            setData(d => ({ ...d, [dataType]: result }));
        } catch (error) {
            console.error(`Failed to refresh ${dataType}:`, error);
        } finally {
            setLoading(s => ({ ...s, [dataType]: false }));
        }
    }, []);

    useEffect(() => {
        refreshData('stats');
        refreshData('inventory');
        refreshData('sales');
        refreshData('customers');
        refreshData('tickets');
        refreshData('users');
    }, [refreshData]);

    const value: AppContextType = {
        activeView,
        setActiveView,
        modalState,
        openModal,
        closeModal,
        modalData,
        data,
        loading,
        refreshData,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
