import React from 'react';
import { 
  LayoutDashboard, Store, Users, UserCheck, HeartHandshake, 
  Boxes, Receipt, Calendar, Compass, ShieldCheck, ChevronRight, 
  Sparkles, CheckCircle2, Lock 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../context/I18nContext';

interface SidebarProps {
  isOpen: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onCloseMobile }) => {
  const { activeView, setActiveView, canAccessView } = useAuth();
  const { t } = useI18n();

  const navItems = [
    { id: 'landing', labelKey: 'nav.landing', icon: Compass, badge: 'Home' },
    { id: 'dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard, badge: 'Live' },
    { id: 'shops', labelKey: 'nav.shops', icon: Store, count: '10' },
    { id: 'tenants', labelKey: 'nav.tenants', icon: Users, count: '5' },
    { id: 'employees', labelKey: 'nav.employees', icon: UserCheck, count: '5' },
    { id: 'customers', labelKey: 'nav.customers', icon: HeartHandshake, count: '3' },
    { id: 'inventory', labelKey: 'nav.inventory', icon: Boxes, count: '4' },
    { id: 'sales', labelKey: 'nav.sales', icon: Receipt, count: '5' },
    { id: 'events', labelKey: 'nav.events', icon: Calendar, count: '3' },
    { id: 'auth', labelKey: 'nav.auth', icon: ShieldCheck, badge: 'Portal' },
  ];

  const handleNavClick = (id: string) => {
    setActiveView(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <aside
      className={`fixed lg:sticky top-16 z-30 h-[calc(100vh-4rem)] w-64 bg-slate-900/95 dark:bg-slate-950/95 backdrop-blur-2xl border-r border-slate-800/80 text-slate-300 flex flex-col justify-between p-4 transition-all duration-300 ${
        isOpen ? 'left-0' : '-left-64 lg:left-0'
      }`}
    >
      <div className="space-y-6 overflow-y-auto pr-1 custom-scrollbar">
        {/* Navigation Group Header */}
        <div>
          <div className="px-3 mb-2 flex items-center justify-between text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            <span>Core Modules</span>
            <Sparkles className="w-3 h-3 text-teal-400" />
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              const isAllowed = canAccessView(item.id);

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 group ${
                    isActive
                      ? isAllowed
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 font-semibold'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
                      : 'hover:bg-slate-800/80 text-slate-300 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      isActive ? (isAllowed ? 'text-white' : 'text-amber-400') : 'text-slate-400 group-hover:text-teal-400'
                    }`} />
                    <span>{t(item.labelKey)}</span>
                  </div>

                  {!isAllowed ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      <Lock className="w-2.5 h-2.5" />
                      <span>Admin</span>
                    </span>
                  ) : item.badge ? (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      isActive 
                        ? 'bg-white/20 text-white' 
                        : 'bg-slate-800 text-teal-400 border border-teal-500/30'
                    }`}>
                      {item.badge}
                    </span>
                  ) : item.count ? (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      isActive 
                        ? 'bg-white/20 text-white font-bold' 
                        : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                    }`}>
                      {item.count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer System Status Banner */}
      <div className="pt-4 border-t border-slate-800/80">
        <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-800 text-left">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-[11px] font-semibold text-slate-200">Mall Engine Online</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-snug">
            Role-based access control enabled across all modules.
          </p>
        </div>
      </div>
    </aside>
  );
};
