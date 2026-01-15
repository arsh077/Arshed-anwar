import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { User, AttendanceRecord, LeaveRequest, Notification } from '../types';
import { MockService } from '../services/mockData';

interface DataContextType {
  notifications: Notification[];
  refreshNotifications: () => void;
  // We can add more global state here if needed
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const refreshNotifications = async () => {
    if (user) {
      const data = await MockService.getNotifications(user.id);
      setNotifications(data);
    }
  };

  useEffect(() => {
    refreshNotifications();
  }, [user]);

  return (
    <DataContext.Provider value={{ notifications, refreshNotifications }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
      throw new Error('useData must be used within a DataProvider');
    }
    return context;
  };
