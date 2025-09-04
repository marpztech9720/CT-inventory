
import React from 'react';
import { useAuth, AuthProvider } from './contexts/AuthContext';
import { AppProvider, useAppContext } from './contexts/AppContext';
import { NotificationProvider } from './contexts/NotificationContext';

import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { LoginPage } from './components/LoginPage';
import { Modal } from './components/Modal';
import { Button } from './components/Button';
import { IconPencil, IconTrash } from './components/icons';

import { DashboardView } from './views/DashboardView';
import { InventoryView } from './views/InventoryView';
import { PackagesView } from './views/PackagesView';
import { ReportsView } from './views/ReportsView';
import { GenericDataView } from './views/GenericDataView';

import { StockInModal } from './components/modals/StockInModal';
import { StockOutModal } from './components/modals/StockOutModal';
import { NewSaleModal } from './components/modals/NewSaleModal';
import { NewCustomerModal } from './components/modals/NewCustomerModal';
import { EditCustomerModal } from './components/modals/EditCustomerModal';
import { NewTicketModal } from './components/modals/NewTicketModal';
import { EditTicketModal } from './components/modals/EditTicketModal';
import { NewUserModal } from './components/modals/NewUserModal';
import { EditUserModal } from './components/modals/EditUserModal';

import { Sale, Customer, Ticket, User } from './types';


// --- MAIN APP COMPONENT ---
const AppContent: React.FC = () => {
    const { isAuthenticated } = useAuth();
    const { activeView, modalState, closeModal, openModal } = useAppContext();

    if (!isAuthenticated) return <LoginPage />;

    const renderView = () => {
        const customerActions = (customer: Customer) => (
            <div className="space-x-2">
                <Button variant="secondary" size="sm" onClick={() => openModal('editCustomer', customer)} icon={<IconPencil/>}>Edit</Button>
            </div>
        );

        const ticketActions = (ticket: Ticket) => (
            <div className="space-x-2">
                <Button variant="secondary" size="sm" onClick={() => openModal('editTicket', ticket)} icon={<IconPencil/>}>Edit</Button>
            </div>
        );
        
        const userActions = (user: User) => (
            <div className="space-x-2">
                <Button variant="secondary" size="sm" onClick={() => openModal('editUser', user)} icon={<IconPencil/>}>Edit</Button>
            </div>
        );

        switch (activeView) {
            case 'dashboard': return <DashboardView />;
            case 'inventory': return <InventoryView />;
            case 'packages': return <PackagesView />;
            case 'sales': return <GenericDataView view="sales" title="Sales" iconColor="green" newItemModal="sales" columns={[
                { header: 'Sale ID', accessor: (item: Sale) => <span className="font-bold">{item.saleId}</span>, sortKey: 'saleId' },
                { header: 'Date', accessor: (item: Sale) => new Date(item.date).toLocaleDateString(), sortKey: 'date' },
                { header: 'Customer', accessor: (item: Sale) => item.customer, sortKey: 'customer' },
                { header: 'Total Amount', accessor: (item: Sale) => `₱${item.totalAmount.toFixed(2)}`, sortKey: 'totalAmount' },
                { header: 'Status', accessor: (item: Sale) => <span className="px-3 py-1 text-sm font-bold rounded-full border bg-green-500/30 text-green-300 border-green-500">{item.status}</span>, sortKey: 'status' },
            ]} />;
            case 'customers': return <GenericDataView view="customers" title="Customers" iconColor="cyan" newItemModal="customers" columns={[
                { header: 'Customer ID', accessor: (item: Customer) => item.customerId, sortKey: 'customerId' },
                { header: 'Name', accessor: (item: Customer) => <span className="font-bold">{item.name}</span>, sortKey: 'name' },
                { header: 'Email', accessor: (item: Customer) => item.email, sortKey: 'email' },
                { header: 'Phone', accessor: (item: Customer) => item.phone, sortKey: 'phone' },
                { header: 'Status', accessor: (item: Customer) => <span className={`px-3 py-1 text-sm font-bold rounded-full border ${item.status === 'Active' ? 'bg-green-500/30 text-green-300 border-green-500' : 'bg-red-500/30 text-red-300 border-red-500'}`}>{item.status}</span>, sortKey: 'status' },
                { header: 'Actions', accessor: customerActions }
            ]} />;
            case 'technical': return <GenericDataView view="tickets" title="Technical Tickets" iconColor="purple" newItemModal="technical" columns={[
                 { header: 'Ticket ID', accessor: (item: Ticket) => item.ticketId, sortKey: 'ticketId' },
                 { header: 'Date', accessor: (item: Ticket) => new Date(item.date).toLocaleDateString(), sortKey: 'date' },
                 { header: 'Customer', accessor: (item: Ticket) => item.customer, sortKey: 'customer' },
                 { header: 'Title', accessor: (item: Ticket) => <span className="font-bold">{item.title}</span>, sortKey: 'title' },
                 { header: 'Status', accessor: (item: Ticket) => {
                     const statusStyles: Record<Ticket['status'], string> = {
                        Open: 'bg-red-500/30 text-red-300 border-red-500',
                        'In Progress': 'bg-yellow-500/30 text-yellow-300 border-yellow-500',
                        Closed: 'bg-green-500/30 text-green-300 border-green-500',
                     };
                     return <span className={`px-3 py-1 text-sm font-bold rounded-full border ${statusStyles[item.status]}`}>{item.status}</span>
                 }, sortKey: 'status' },
                 { header: 'Actions', accessor: ticketActions }
            ]} />;
             case 'usermanagement': 
                return <GenericDataView 
                    view="users" 
                    title="User Management" 
                    iconColor="red" 
                    newItemModal="usermanagement" 
                    columns={[
                        { header: 'Full Name', accessor: (item: User) => <span className="font-bold">{item.fullName}</span>, sortKey: 'fullName' },
                        { header: 'Email', accessor: (item: User) => item.email, sortKey: 'email' },
                        { header: 'Role', accessor: (item: User) => item.role, sortKey: 'role' },
                        { header: 'Status', accessor: (item: User) => {
                            const statusStyles: Record<User['status'], string> = {
                                Active: 'bg-green-500/30 text-green-300 border-green-500',
                                Inactive: 'bg-red-500/30 text-red-300 border-red-500',
                                Pending: 'bg-yellow-500/30 text-yellow-300 border-yellow-500',
                            };
                            return <span className={`px-3 py-1 text-sm font-bold rounded-full border ${statusStyles[item.status]}`}>{item.status}</span>
                        }, sortKey: 'status'},
                        { header: 'Actions', accessor: userActions }
                    ]} 
                />;
            case 'reports': return <ReportsView />;
            default: return <div className="text-center p-8 text-2xl text-purple-400 font-orbitron">Select a view</div>;
        }
    };
    
    return (
        <div className="min-h-screen bg-black text-white bg-grid-purple-500/10">
            <Header />
            <div className="flex">
                <Sidebar/>
                <main className="flex-1 p-8 overflow-y-auto" style={{height: 'calc(100vh - 80px)'}}>
                    {renderView()}
                </main>
            </div>
            
            <Modal isOpen={modalState.stockin} onClose={() => closeModal('stockin')} title="Stock In">
                <StockInModal />
            </Modal>
            <Modal isOpen={modalState.stockout} onClose={() => closeModal('stockout')} title="Stock Out">
                <StockOutModal />
            </Modal>
            <Modal isOpen={modalState.sales} onClose={() => closeModal('sales')} title="New Sale Transaction">
                <NewSaleModal />
            </Modal>
             <Modal isOpen={modalState.customers} onClose={() => closeModal('customers')} title="New Customer">
                <NewCustomerModal />
            </Modal>
            <Modal isOpen={modalState.editCustomer} onClose={() => closeModal('editCustomer')} title="Edit Customer">
                <EditCustomerModal />
            </Modal>
            <Modal isOpen={modalState.technical} onClose={() => closeModal('technical')} title="New Technical Ticket">
                <NewTicketModal />
            </Modal>
            <Modal isOpen={modalState.editTicket} onClose={() => closeModal('editTicket')} title="Edit Technical Ticket">
                <EditTicketModal />
            </Modal>
             <Modal isOpen={modalState.usermanagement} onClose={() => closeModal('usermanagement')} title="Add New User">
                <NewUserModal />
            </Modal>
            <Modal isOpen={modalState.editUser} onClose={() => closeModal('editUser')} title="Edit User">
                <EditUserModal />
            </Modal>
        </div>
    );
};


export default function App() {
    return (
        <AuthProvider>
            <NotificationProvider>
              <AppProvider>
                <AppContent />
              </AppProvider>
            </NotificationProvider>
        </AuthProvider>
    );
}