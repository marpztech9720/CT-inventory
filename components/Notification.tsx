

import React, { useEffect, useState } from 'react';
import { Notification as NotificationType } from '../types';
// FIX: Added missing imports for IconMinus and IconPackage.
import { IconCube, IconPlus, IconMinus, IconPackage } from './icons'; // Placeholder icons

interface NotificationProps {
  notification: NotificationType;
  onDismiss: (id: number) => void;
}

const ICONS: Record<NotificationType['type'], React.ReactNode> = {
  success: <IconPlus className="h-6 w-6" />, // Replace with check icon
  error: <IconMinus className="h-6 w-6" />, // Replace with error icon
  info: <IconCube className="h-6 w-6" />, // Replace with info icon
  warning: <IconPackage className="h-6 w-6" />, // Replace with warning icon
};

const BORDER_COLORS: Record<NotificationType['type'], string> = {
  success: 'border-green-500',
  error: 'border-red-500',
  info: 'border-cyan-500',
  warning: 'border-yellow-500',
};

const TEXT_COLORS: Record<NotificationType['type'], string> = {
    success: 'text-green-300',
    error: 'text-red-300',
    info: 'text-cyan-300',
    warning: 'text-yellow-300',
};

export const Notification: React.FC<NotificationProps> = ({ notification, onDismiss }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
        setExiting(true);
        setTimeout(() => onDismiss(notification.id), 500);
    }, 5000);

    return () => clearTimeout(timer);
  }, [notification.id, onDismiss]);

  const handleDismiss = () => {
    setExiting(true);
    setTimeout(() => onDismiss(notification.id), 500);
  };

  return (
    <div
      className={`
        w-full max-w-sm bg-gray-900/80 backdrop-blur-md rounded-lg shadow-lg pointer-events-auto overflow-hidden
        border-2 ${BORDER_COLORS[notification.type]}
        transition-all duration-500 ease-in-out
        ${exiting ? 'opacity-0 translate-x-full' : 'opacity-100 translate-x-0'}
      `}
    >
      <div className="p-4">
        <div className="flex items-start">
          <div className={`flex-shrink-0 ${TEXT_COLORS[notification.type]}`}>
            {ICONS[notification.type]}
          </div>
          <div className="ml-3 w-0 flex-1 pt-0.5">
            <p className={`text-sm font-bold font-orbitron ${TEXT_COLORS[notification.type]}`}>
              {notification.type.toUpperCase()}
            </p>
            <p className="mt-1 text-sm text-gray-300">
              {notification.message}
            </p>
          </div>
          <div className="ml-4 flex-shrink-0 flex">
            <button
              onClick={handleDismiss}
              className="inline-flex text-gray-400 rounded-md hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <span className="sr-only">Close</span>
              &times;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
