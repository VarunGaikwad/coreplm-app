// Main App Component with Routing
import React from 'react';
import { 
  HomeView,
  ItemDetailView,
  BOMWorkspace, 
  ItemCatalogView, 
  BOMCompareView, 
  LocksAuditView 
} from './views';
import { NavigationProvider, useNavigation } from './context/NavigationContext';

const AppContent: React.FC = () => {
  const { currentView } = useNavigation();

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'detail':
        return <ItemDetailView />;
      case 'bom':
        return <BOMWorkspace />;
      case 'catalog':
        return <ItemCatalogView />;
      case 'compare':
        return <BOMCompareView />;
      case 'locks':
        return <LocksAuditView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-light-background">
      {renderView()}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
};

export default App;