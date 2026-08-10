import React, { useState } from 'react';
import { ShieldAlert, ArrowLeft, UserCheck } from 'lucide-react';
import { I18nProvider } from './context/I18nContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';

import { LandingView } from './components/views/LandingView';
import { AuthView } from './components/views/AuthView';
import { DashboardView } from './components/views/DashboardView';
import { ShopsView } from './components/views/ShopsView';
import { TenantsView } from './components/views/TenantsView';
import { EmployeesView } from './components/views/EmployeesView';
import { CustomersView } from './components/views/CustomersView';
import { InventoryView } from './components/views/InventoryView';
import { SalesView } from './components/views/SalesView';
import { EventsView } from './components/views/EventsView';

const AccessDeniedGuard: React.FC<{ viewName: string }> = ({ viewName }) => {
  const { user, switchRole, setActiveView } = useAuth();
  const formattedView = viewName.charAt(0).toUpperCase() + viewName.slice(1);

  return (
    <div className="max-w-2xl mx-auto my-12 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl text-center space-y-6">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-500">
        <ShieldAlert className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 text-xs font-bold uppercase tracking-wider">
          Access Restricted • Admin Privilege Required
        </span>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
          {formattedView} Management Restricted
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
          Access to the <strong className="text-slate-900 dark:text-slate-200">{formattedView}</strong> view is restricted strictly to users with <span className="text-blue-600 dark:text-blue-400 font-semibold">System Administrator</span> permissions.
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between gap-4">
        <div className="text-left">
          <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">Current Active Account</span>
          <span className="font-semibold text-slate-900 dark:text-slate-100">{user?.name || 'Guest User'}</span>
        </div>
        <div className="text-right">
          <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">Current Active Role</span>
          <span className="font-bold text-amber-600 dark:text-amber-400 capitalize">{user?.role ? user.role.replace('_', ' ') : 'None'}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <button
          onClick={() => switchRole('admin')}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all"
        >
          <UserCheck className="w-4 h-4" />
          <span>Switch to Admin Role</span>
        </button>
        <button
          onClick={() => setActiveView('dashboard')}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Dashboard</span>
        </button>
      </div>
    </div>
  );
};

const MainContent: React.FC = () => {
  const { activeView, canAccessView } = useAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const renderView = () => {
    if (!canAccessView(activeView)) {
      return <AccessDeniedGuard viewName={activeView} />;
    }

    switch (activeView) {
      case 'landing':
        return <LandingView />;
      case 'auth':
        return <AuthView />;
      case 'dashboard':
        return <DashboardView />;
      case 'shops':
        return <ShopsView />;
      case 'tenants':
        return <TenantsView />;
      case 'employees':
        return <EmployeesView />;
      case 'customers':
        return <CustomersView />;
      case 'inventory':
        return <InventoryView />;
      case 'sales':
        return <SalesView />;
      case 'events':
        return <EventsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 flex flex-col font-sans">
      <Navbar 
        onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)} 
        sidebarOpen={mobileSidebarOpen} 
      />

      <div className="flex flex-1 w-full max-w-7xl mx-auto">
        <Sidebar 
          isOpen={mobileSidebarOpen} 
          onCloseMobile={() => setMobileSidebarOpen(false)} 
        />

        <main className="flex-1 p-4 md:p-6 lg:p-8 min-w-0 overflow-hidden">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <I18nProvider>
      <ThemeProvider>
        <AuthProvider>
          <MainContent />
        </AuthProvider>
      </ThemeProvider>
    </I18nProvider>
  );
}
