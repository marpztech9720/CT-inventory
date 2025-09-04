
import React from 'react';

export type View = 
  | 'dashboard'
  | 'stockin'
  | 'stockout'
  | 'inventory'
  | 'packages'
  | 'sales'
  | 'customers'
  | 'technical'
  | 'usermanagement'
  | 'reports';

export interface User {
    email: string;
    fullName: string;
    role: 'Administrator' | 'Manager' | 'Sales' | 'Technical' | 'Inventory' | 'Viewer';
    username: string;
    status: 'Active' | 'Inactive' | 'Pending';
}

export interface NewUserData {
    email: string;
    fullName: string;
    role: User['role'];
    password?: string;
}

export interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

export interface InventoryItem {
    itemName: string;
    category: string;
    stock: number;
    unitPrice: number;
    totalValue: number;
    supplier: string;
    location: string;
}

export interface DashboardStats {
    totalItems: number;
    lowStockCount: number;
    criticalStockCount: number;
    todaySales: string;
}

export interface Sale {
    saleId: string;
    date: string;
    customer: string;
    item: string;
    quantity: number;
    totalAmount: number;
    status: 'Completed' | 'Pending';
}

export interface NewSaleData {
    customerId: string;
    saleType: 'item' | 'package';
    itemName: string;
    quantity: number;
    unitPrice: number;
}

export interface Customer {
    customerId: string;
    name: string;
    email: string;
    phone: string;
    businessType: string;
    status: 'Active' | 'Inactive';
}

export interface NewCustomerData {
    name: string;
    email: string;
    phone: string;
    businessType: string;
}

export interface Ticket {
    ticketId: string;
    date: string;
    customer: string;
    title: string;
    priority: 'Low' | 'Medium' | 'High' | 'Critical';
    status: 'Open' | 'Closed' | 'In Progress';
}

export interface NewTicketData {
    customerId: string;
    title: string;
    priority: Ticket['priority'];
    description: string;
}

export interface PackageComponent {
    item: string;
    quantity: number;
}

export interface PackageDefinition {
    [key: string]: PackageComponent[];
}

// --- STOCK IN TYPES ---
export interface StockInData {
    category: string;
    itemName: string;
    quantity: number;
    unitPrice: number;
    supplier: string;
    location: string;
}

// --- STOCK OUT TYPES ---
export type StockOutReason = 'sale' | 'damage' | 'transfer' | 'other';

interface PackageStockOut {
    operationType: 'package';
    packageName: string;
    quantity: number;
}

interface IndividualStockOut {
    operationType: 'individual';
    itemName: string;
    quantity: number;
    reason: StockOutReason;
}

export type StockOutData = PackageStockOut | IndividualStockOut;


// --- NOTIFICATION TYPES ---
export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
  id: number;
  message: string;
  type: NotificationType;
}

export interface NotificationContextType {
  addNotification: (message: string, type: NotificationType) => void;
}


// --- APP CONTEXT TYPES ---
export type ModalView = 'stockin' | 'stockout' | 'sales' | 'customers' | 'technical' | 'usermanagement' | 'reports' | 'editUser' | 'editCustomer' | 'editTicket';

export interface AppContextType {
    activeView: View;
    setActiveView: (view: View) => void;
    modalState: Record<ModalView, boolean>;
    openModal: (modal: ModalView, data?: any) => void;
    closeModal: (modal: ModalView) => void;
    modalData: any;
    data: {
        inventory: InventoryItem[],
        sales: Sale[],
        customers: Customer[],
        tickets: Ticket[],
        users: User[],
        stats: DashboardStats | null,
    };
    loading: Record<keyof AppContextType['data'], boolean>;
    refreshData: (dataType: keyof AppContextType['data']) => Promise<void>;
}

// --- REPORTS ---
export interface ReportData {
    kpis: {
        totalRevenue: number;
        newCustomers: number;
        openTickets: number;
        itemsSold: number;
    };
    inventoryValueByCategory: { category: string; value: number }[];
}

// --- TABLE SORTING & COLUMNS ---
export interface SortConfig<T> {
  key: keyof T;
  direction: 'asc' | 'desc';
}

export interface ColumnDef<T> {
  header: string;
  accessor?: (item: T) => React.ReactNode;
  sortKey?: keyof T;
}
