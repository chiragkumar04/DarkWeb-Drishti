import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import BreachScannerPage from './pages/BreachScannerPage';
import AlertsPage from './pages/AlertsPage';
import { BreachProvider } from './context/BreachContext';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const pages = {
    dashboard: <Dashboard />,
    scanner: <BreachScannerPage />,
    alerts: <AlertsPage />,
  };

  return (
    <BreachProvider>
      <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header activePage={activePage} />
          <main className="flex-1 overflow-y-auto p-6">
            {pages[activePage]}
          </main>
        </div>
      </div>
    </BreachProvider>
  );
}
