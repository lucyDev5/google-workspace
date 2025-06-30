import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SupplierManagement from './components/SupplierManagement';
import MasterProductSheet from './components/MasterProductSheet';
import QuoteSheet from './components/QuoteSheet';
import Configuration from './components/Configuration';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'suppliers':
        return <SupplierManagement />;
      case 'products':
        return <MasterProductSheet />;
      case 'quotes':
        return <QuoteSheet />;
      case 'config':
        return <Configuration />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;