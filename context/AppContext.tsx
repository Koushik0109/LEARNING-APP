
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';

interface AppContextType {
  points: number;
  addPoints: (amount: number) => void;
  spendPoints: (amount: number) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [points, setPoints] = useState(1000); // Starting points

  const addPoints = useCallback((amount: number) => {
    setPoints(prevPoints => prevPoints + amount);
    // Here you could also trigger a notification
  }, []);

  const spendPoints = useCallback((amount: number) => {
    if (points >= amount) {
      setPoints(prevPoints => prevPoints - amount);
      return true;
    }
    return false;
  }, [points]);

  const value = { points, addPoints, spendPoints };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
};
