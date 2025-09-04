

import React from 'react';
import { View } from './types';
import { IconDashboard, IconPlus, IconMinus, IconWarehouse, IconPackage, IconReceipt, IconUsers, IconTicket, IconUser, IconChartBar } from './components/icons';

// FIX: Replaced JSX syntax `<Icon... />` with `React.createElement(Icon..., ...)` to be compatible with a .ts file extension.
export const SIDENAV_ITEMS: { view: View; label: string; icon: React.ReactNode; adminOnly?: boolean; isModal?: boolean }[] = [
    { view: 'dashboard', label: 'Dashboard', icon: React.createElement(IconDashboard, { className: "h-6 w-6" }) },
    { view: 'stockin', label: 'Stock In', icon: React.createElement(IconPlus, { className: "h-6 w-6" }), isModal: true },
    { view: 'stockout', label: 'Stock Out', icon: React.createElement(IconMinus, { className: "h-6 w-6" }), isModal: true },
    { view: 'inventory', label: 'Inventory', icon: React.createElement(IconWarehouse, { className: "h-6 w-6" }) },
    { view: 'packages', label: 'Packages', icon: React.createElement(IconPackage, { className: "h-6 w-6" }) },
    { view: 'sales', label: 'Sales', icon: React.createElement(IconReceipt, { className: "h-6 w-6" }) },
    { view: 'customers', label: 'Customers', icon: React.createElement(IconUsers, { className: "h-6 w-6" }) },
    { view: 'technical', label: 'Technical', icon: React.createElement(IconTicket, { className: "h-6 w-6" }) },
    { view: 'usermanagement', label: 'Users', icon: React.createElement(IconUser, { className: "h-6 w-6" }), adminOnly: true },
    { view: 'reports', label: 'Reports', icon: React.createElement(IconChartBar, { className: "h-6 w-6" }), adminOnly: true },
];

export const STOCK_STATUS_THRESHOLDS = {
    CRITICAL: 5,
    LOW: 10,
};

export const ITEM_CATEGORIES: { [key: string]: string[] } = {
    'Items': [
        'Dafoxtech Eloading Board',
        'Tablet',
        'Bill Acceptor',
        'Coin Slot',
        'Power Supply',
        'Thermal Printer',
        'OPI 1 Board',
    ],
    'Accessories': [
        'Thermal Paper',
        'P1 Box',
        'P2 Box',
        'P3 Box',
        'P4 Box',
        'Alarm Lock',
    ]
};

export const PACKAGE_DEFINITIONS: { [key: string]: { item: string, quantity: number }[] } = {
    'Package 1': [
      {item: 'Tablet', quantity: 1},
      {item: 'Dafoxtech Eloading Board', quantity: 1},
      {item: 'Bill Acceptor', quantity: 1},
      {item: 'Coin Slot', quantity: 1},
      {item: 'Power Supply', quantity: 1},
      {item: 'Thermal Printer', quantity: 1},
      {item: 'P1 Box', quantity: 1},
      {item: 'Thermal Paper', quantity: 5}
    ],
    'Package 2': [
      {item: 'Tablet', quantity: 1},
      {item: 'Dafoxtech Eloading Board', quantity: 1},
      {item: 'Bill Acceptor', quantity: 1},
      {item: 'Coin Slot', quantity: 1},
      {item: 'Power Supply', quantity: 1},
      {item: 'Thermal Printer', quantity: 1},
      {item: 'P2 Box', quantity: 1},
      {item: 'Thermal Paper', quantity: 5}
    ],
    'Package 3': [
      {item: 'Tablet', quantity: 1},
      {item: 'Dafoxtech Eloading Board', quantity: 1},
      {item: 'Bill Acceptor', quantity: 1},
      {item: 'Coin Slot', quantity: 2},
      {item: 'Power Supply', quantity: 2},
      {item: 'Thermal Printer', quantity: 1},
      {item: 'OPI 1 Board', quantity: 1},
      {item: 'P3 Box', quantity: 1},
      {item: 'Thermal Paper', quantity: 5}
    ],
    'Package 4': [
      {item: 'Tablet', quantity: 1},
      {item: 'Dafoxtech Eloading Board', quantity: 1},
      {item: 'Bill Acceptor', quantity: 1},
      {item: 'Coin Slot', quantity: 2},
      {item: 'Power Supply', quantity: 2},
      {item: 'Thermal Printer', quantity: 1},
      {item: 'OPI 1 Board', quantity: 1},
      {item: 'P4 Box', quantity: 1},
      {item: 'Alarm Lock', quantity: 1},
      {item: 'Thermal Paper', quantity: 5}
    ]
};