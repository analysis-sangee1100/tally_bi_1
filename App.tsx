
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import InventoryView from './components/InventoryView';
import GstView from './components/GstView';
import DataModelView from './components/DataModelView';
import SetupGuide from './components/SetupGuide';
import ExecutiveOverview from './components/ExecutiveOverview';
import SupplierPerformanceView from './components/SupplierPerformanceView';
import LogisticsView from './components/LogisticsView';
import PredictiveSalesView from './components/PredictiveSalesView';
import SalesTrackerMapView from './components/SalesTrackerMapView';
import DjangoBridgeView from './components/DjangoBridgeView';
import { ViewMode } from './types';
import { RootState, startSync, endSync } from './store';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewMode>(ViewMode.EXECUTIVE);
  const dispatch = useDispatch();
  const { isSyncing, lastSyncTime } = useSelector((state: RootState) => state.app);

  const handleRefresh = () => {
    dispatch(startSync());
    setTimeout(() => {
      dispatch(endSync(new Date().toLocaleTimeString()));
    }, 1500);
  };

  const renderContent = () => {
    switch (activeView) {
      case ViewMode.EXECUTIVE:
        return <ExecutiveOverview />;
      case ViewMode.PREDICTIVE_SALES:
        return <PredictiveSalesView />;
      case ViewMode.SALES_TRACKER:
        return <SalesTrackerMapView />;
      case ViewMode.DASHBOARD:
        return <DashboardView />;
      case ViewMode.INVENTORY:
        return <InventoryView />;
      case ViewMode.SUPPLIERS:
        return <SupplierPerformanceView />;
      case ViewMode.LOGISTICS:
        return <LogisticsView />;
      case ViewMode.GST:
        return <GstView />;
      case ViewMode.DATA_MODEL:
        return <DataModelView />;
      case ViewMode.DJANGO_BRIDGE:
        return <DjangoBridgeView />;
      case ViewMode.SETUP_GUIDE:
        return <SetupGuide />;
      default:
        return <ExecutiveOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          activeView={activeView} 
          isRefreshing={isSyncing} 
          lastSync={lastSyncTime || 'Never'}
          onRefresh={handleRefresh}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
