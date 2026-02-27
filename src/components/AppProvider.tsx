import React, { createContext, useContext } from 'react';
import { Screen, UserRole, AppState } from '../App';

interface AppContextType {
  state: AppState;
  navigateToScreen: (screen: Screen) => void;
  handleLogin: (userData: { email: string; role: UserRole; name?: string }) => Promise<void>;
  handleLogout: () => void;
  goBack: () => void;
  clearError: () => void;
  updateState: (updates: Partial<AppState>) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ value: AppContextType; children: React.ReactNode }> = ({ 
  value, 
  children 
}) => {
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};