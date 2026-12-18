// Navigation Context for hash-based routing
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type ViewType = 'home' | 'detail' | 'bom' | 'catalog' | 'compare' | 'locks';

interface NavigationContextType {
  currentView: ViewType;
  navigate: (view: ViewType) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<ViewType>('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      if (['home', 'detail', 'bom', 'catalog', 'compare', 'locks'].includes(hash)) {
        setCurrentView(hash as ViewType);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view: ViewType) => {
    window.location.hash = view;
  };

  return (
    <NavigationContext.Provider value={{ currentView, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};