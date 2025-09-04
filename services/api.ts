
import { User, InventoryItem, DashboardStats, Sale, Customer, Ticket, StockOutData, StockInData, NewCustomerData, NewUserData, ReportData, NewSaleData, NewTicketData } from '../types';
import { PACKAGE_DEFINITIONS } from '../constants';

// --- MOCK DATABASE ---
let mockInventory: InventoryItem[] = [
  { itemName: 'Dafoxtech Eloading Board', category: 'Items', stock: 25, unitPrice: 2500, supplier: 'TechSupplier Inc', location: 'Warehouse A', totalValue: 62500 },
  { itemName: 'Tablet', category: 'Items', stock: 15, unitPrice: 8000, supplier: 'TabletCorp', location: 'Warehouse A', totalValue: 120000 },
  { itemName: 'Bill Acceptor', category: 'Items', stock: 8, unitPrice: 3500, supplier: 'PaymentSystems Ltd', location: 'Warehouse B', totalValue: 28000 },
  { itemName: 'Thermal Paper', category: 'Accessories', stock: 100, unitPrice: 50, supplier: 'OfficePlus', location: 'Storage Room', totalValue: 5000 },
  { itemName: 'P1 Box', category: 'Accessories', stock: 20, unitPrice: 150, supplier: 'BoxCrafters', location: 'Warehouse C', totalValue: 3000 },
  { itemName: 'P2 Box', category: 'Accessories', stock: 18, unitPrice: 150, supplier: 'BoxCrafters', location: 'Warehouse C', totalValue: 2700 },
  { itemName: 'Coin Slot', category: 'Items', stock: 12, unitPrice: 1200, supplier: 'CoinTech', location: 'Warehouse B', totalValue: 14400 },
  { itemName: 'Power Supply', category: 'Items', stock: 30, unitPrice: 800, supplier: 'PowerPlus', location: 'Warehouse A', totalValue: 24000 },
  { itemName: 'OPI 1 Board', category: 'Items', stock: 5, unitPrice: 4500, supplier: 'TechSupplier Inc', location: 'Warehouse A', totalValue: 22500 },
  { itemName: 'Alarm Lock', category: 'Accessories', stock: 50, unitPrice: 300, supplier: 'SecureCo', location: 'Storage Room', totalValue: 15000 },
];

let mockSales: Sale[] = [
    { saleId: 'S-1678886400', date: new Date('2023-03-15').toISOString(), customer: 'Cyberdyne Systems', item: 'Package 1', quantity: 2, totalAmount: 40000, status: 'Completed' },
    { saleId: 'S-1678972800', date: new Date('2023-03-16').toISOString(), customer: 'Stark Industries', item: 'Tablet', quantity: 5, totalAmount: 40000, status: 'Completed' },
];

let mockCustomers: Customer[] = [
    { customerId: 'CUST-1', name: 'Cyberdyne Systems', email: 'contact@cyberdyne.com', phone: '555-0101', businessType: 'Tech Research', status: 'Active' },
    { customerId: 'CUST-2', name: 'Stark Industries', email: 'tony@stark.com', phone: '555-0102', businessType: 'Defense Contractor', status: 'Active' },
    { customerId: 'CUST-3', name: 'Weyland-Yutani Corp', email: 'info@weyland-yutani.com', phone: '555-0103', businessType: 'Bio-Technology', status: 'Inactive' },
];

let mockTickets: Ticket[] = [
    { ticketId: 'T-001', date: new Date('2023-03-17').toISOString(), customer: 'Cyberdyne Systems', title: 'Printer not connecting', priority: 'High', status: 'Open' },
    { ticketId: 'T-002', date: new Date('2023-03-18').toISOString(), customer: 'Stark Industries', title: 'Software license expired', priority: 'Medium', status: 'In Progress' },
];

let mockUsers: User[] = [
    { email: 'admin@chrometech.com', fullName: 'System Administrator', role: 'Administrator', username: 'admin', status: 'Active' },
    { email: 'manager@chrometech.com', fullName: 'John Manager', role: 'Manager', username: 'jmanager', status: 'Active' },
    { email: 'sales@chrometech.com', fullName: 'Jane Sales', role: 'Sales', username: 'jsales', status: 'Pending' },
    { email: 'tech@chrometech.com', fullName: 'Bob Technical', role: 'Technical', username: 'btech', status: 'Inactive' },
];

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// --- API FUNCTIONS ---

export const authenticateUser = async (email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> => {
    await delay(500);
    const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (user && password === 'admin123') { // Simplified password check for mock
        return {
            success: true,
            message: 'Login successful',
            user
        };
    }
    return { success: false, message: 'Invalid credentials' };
};

export const getInventoryData = async (): Promise<InventoryItem[]> => {
    await delay(500);
    return mockInventory.map(item => ({ ...item, totalValue: item.stock * item.unitPrice }));
};

export const getDashboardStats = async (): Promise<DashboardStats> => {
    await delay(300);
    const inventory = await getInventoryData();
    const stats = {
        totalItems: inventory.reduce((sum, item) => sum + item.stock, 0),
        lowStockCount: inventory.filter(item => item.stock > 0 && item.stock <= 10).length,
        criticalStockCount: inventory.filter(item => item.stock <= 5).length,
        todaySales: `₱${(Math.random() * 5000).toFixed(2)}`
    };
    return stats;
};

export const getSalesData = async (): Promise<Sale[]> => {
    await delay(600);
    return mockSales;
};

export const getCustomersData = async (): Promise<Customer[]> => {
    await delay(700);
    return mockCustomers;
};

export const getTicketsData = async (): Promise<Ticket[]> => {
    await delay(800);
    return mockTickets;
};

export const getUsersData = async (): Promise<User[]> => {
    await delay(400);
    return mockUsers;
};

export const processStockIn = async (data: StockInData): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    const existingItem = mockInventory.find(item => item.itemName === data.itemName);

    if (existingItem) {
        existingItem.stock += data.quantity;
        if (data.unitPrice > 0) existingItem.unitPrice = data.unitPrice;
        if (data.supplier) existingItem.supplier = data.supplier;
        if (data.location) existingItem.location = data.location;
    } else {
        const newItem: InventoryItem = {
            itemName: data.itemName,
            category: data.category,
            stock: data.quantity,
            unitPrice: data.unitPrice,
            supplier: data.supplier,
            location: data.location,
            totalValue: data.quantity * data.unitPrice
        };
        mockInventory.unshift(newItem);
    }
    return { success: true, message: `Successfully added ${data.quantity} ${data.itemName} to inventory.` };
};

export const processStockOut = async (data: StockOutData): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    if (data.operationType === 'package') {
        const components = PACKAGE_DEFINITIONS[data.packageName];
        if (!components) return { success: false, message: 'Invalid package name.' };
        
        for (const comp of components) {
            const itemInStock = mockInventory.find(i => i.itemName === comp.item);
            const requiredQty = comp.quantity * data.quantity;
            if (!itemInStock || itemInStock.stock < requiredQty) {
                return { success: false, message: `Insufficient stock for ${comp.item}. Required: ${requiredQty}, Available: ${itemInStock?.stock || 0}` };
            }
        }
        
        for (const comp of components) {
            const itemInStock = mockInventory.find(i => i.itemName === comp.item)!;
            itemInStock.stock -= comp.quantity * data.quantity;
        }

        return { success: true, message: `Successfully processed ${data.quantity} ${data.packageName} package(s).` };

    } else { // Individual item
        const itemInStock = mockInventory.find(i => i.itemName === data.itemName);
        if (!itemInStock) return { success: false, message: 'Item not found.' };
        if (itemInStock.stock < data.quantity) {
            return { success: false, message: `Insufficient stock for ${data.itemName}.` };
        }
        itemInStock.stock -= data.quantity;
        return { success: true, message: `Successfully removed ${data.quantity} ${data.itemName} from inventory.` };
    }
};

export const createCustomer = async (customerData: NewCustomerData): Promise<{ success: boolean; message: string; customerId: string }> => {
    await delay(500);
    const existingCustomer = mockCustomers.find(c => c.email.toLowerCase() === customerData.email.toLowerCase());
    if (existingCustomer) {
        return { success: false, message: `Customer with email ${customerData.email} already exists.`, customerId: '' };
    }

    const newCustomer: Customer = {
        ...customerData,
        customerId: `CUST-${Date.now()}`,
        status: 'Active',
    };

    mockCustomers.unshift(newCustomer);
    return { success: true, message: `Customer ${newCustomer.name} created successfully.`, customerId: newCustomer.customerId };
};

export const updateCustomer = async (customerId: string, updateData: Partial<NewCustomerData & { status: Customer['status'] }>): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    const customer = mockCustomers.find(c => c.customerId === customerId);
    if (!customer) {
        return { success: false, message: 'Customer not found.' };
    }
    Object.assign(customer, updateData);
    return { success: true, message: 'Customer updated successfully.' };
};

export const deleteCustomer = async (customerId: string): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    const customerIndex = mockCustomers.findIndex(c => c.customerId === customerId);
    if (customerIndex === -1) {
        return { success: false, message: 'Customer not found.' };
    }
    mockCustomers.splice(customerIndex, 1);
    return { success: true, message: 'Customer deleted successfully.' };
};

export const createSale = async (saleData: NewSaleData): Promise<{ success: boolean, message: string }> => {
    await delay(600);
    const customer = mockCustomers.find(c => c.customerId === saleData.customerId);
    if (!customer) return { success: false, message: 'Customer not found.' };

    const stockOutData: StockOutData = saleData.saleType === 'item' 
        ? { operationType: 'individual', itemName: saleData.itemName, quantity: saleData.quantity, reason: 'sale' }
        : { operationType: 'package', packageName: saleData.itemName, quantity: saleData.quantity };
    
    const stockResult = await processStockOut(stockOutData);
    if (!stockResult.success) {
        return { success: false, message: stockResult.message };
    }

    const newSale: Sale = {
        saleId: `S-${Date.now()}`,
        date: new Date().toISOString(),
        customer: customer.name,
        item: saleData.itemName,
        quantity: saleData.quantity,
        totalAmount: saleData.quantity * saleData.unitPrice,
        status: 'Completed',
    };
    mockSales.unshift(newSale);
    return { success: true, message: `Sale ${newSale.saleId} created successfully.` };
};

export const createTicket = async (ticketData: NewTicketData): Promise<{ success: boolean, message: string }> => {
    await delay(500);
    const customer = mockCustomers.find(c => c.customerId === ticketData.customerId);
    if (!customer) return { success: false, message: 'Customer not found.' };

    const newTicket: Ticket = {
        ticketId: `T-${Date.now()}`,
        date: new Date().toISOString(),
        customer: customer.name,
        title: ticketData.title,
        priority: ticketData.priority,
        status: 'Open',
    };
    mockTickets.unshift(newTicket);
    return { success: true, message: `Ticket ${newTicket.ticketId} created.` };
};

export const updateTicket = async (ticketId: string, updateData: Partial<Pick<Ticket, 'title' | 'priority' | 'status'>>): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    const ticket = mockTickets.find(t => t.ticketId === ticketId);
    if (!ticket) {
        return { success: false, message: 'Ticket not found.' };
    }
    Object.assign(ticket, updateData);
    return { success: true, message: 'Ticket updated successfully.' };
};

export const deleteTicket = async (ticketId: string): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    const ticketIndex = mockTickets.findIndex(t => t.ticketId === ticketId);
    if (ticketIndex === -1) {
        return { success: false, message: 'Ticket not found.' };
    }
    mockTickets.splice(ticketIndex, 1);
    return { success: true, message: 'Ticket deleted successfully.' };
};

export const createUser = async (userData: NewUserData): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    const existingUser = mockUsers.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existingUser) {
        return { success: false, message: `User with email ${userData.email} already exists.` };
    }

    const newUser: User = {
        ...userData,
        username: userData.email.split('@')[0],
        status: 'Active',
    };

    mockUsers.push(newUser);
    return { success: true, message: `User ${newUser.fullName} created successfully.` };
};

export const updateUser = async (email: string, updateData: Partial<Pick<User, 'fullName' | 'role' | 'status'>>): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    const user = mockUsers.find(u => u.email === email);
    if (!user) {
        return { success: false, message: 'User not found.' };
    }
    Object.assign(user, updateData);
    return { success: true, message: 'User updated successfully.' };
};

export const deleteUser = async (email: string): Promise<{ success: boolean; message: string }> => {
    await delay(500);
    const userIndex = mockUsers.findIndex(u => u.email === email);
    if (userIndex === -1) {
        return { success: false, message: 'User not found.' };
    }
    if (mockUsers[userIndex].email === 'admin@chrometech.com') {
        return { success: false, message: 'Cannot delete the main administrator account.'}
    }
    mockUsers.splice(userIndex, 1);
    return { success: true, message: 'User deleted successfully.' };
};

export const getReportData = async (): Promise<ReportData> => {
    await delay(1000);
    const kpis = {
        totalRevenue: mockSales.reduce((sum, sale) => sum + sale.totalAmount, 0),
        newCustomers: mockCustomers.length, 
        openTickets: mockTickets.filter(t => t.status !== 'Closed').length,
        itemsSold: mockSales.reduce((sum, sale) => sum + sale.quantity, 0),
    };

    const inventoryValueByCategory = mockInventory.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = 0;
        }
        acc[item.category] += item.stock * item.unitPrice;
        return acc;
    }, {} as Record<string, number>);

    return {
        kpis,
        inventoryValueByCategory: Object.entries(inventoryValueByCategory).map(([category, value]) => ({ category, value })),
    };
};
