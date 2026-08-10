import React, { createContext, useContext, useState } from 'react';
import { User, Role } from '../types';

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  canAccessView: (view: string) => boolean;
  hasRole: (roles: Role | Role[]) => boolean;
  login: (email: string, role?: Role) => void;
  logout: () => void;
  switchRole: (role: Role) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  accessDeniedView: string | null;
  clearAccessDenied: () => void;
}

const ADMIN_ONLY_VIEWS = ['employees', 'sales'];

const defaultUser: User = {
  id: 'usr_9981',
  name: 'Prince Ganza',
  email: 'prince.ganza@mallflow.io',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  mallName: 'Kigali City Tower & Promenade',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(defaultUser);
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [accessDeniedView, setAccessDeniedView] = useState<string | null>(null);

  const isAdmin = user?.role === 'admin';

  const canAccessView = (viewName: string): boolean => {
    const normalized = viewName.toLowerCase();
    if (ADMIN_ONLY_VIEWS.includes(normalized)) {
      return user?.role === 'admin';
    }
    return true;
  };

  const hasRole = (roles: Role | Role[]): boolean => {
    if (!user) return false;
    const roleList = Array.isArray(roles) ? roles : [roles];
    return roleList.includes(user.role);
  };

  const handleSetActiveView = (view: string) => {
    const normalized = view.toLowerCase();
    if (ADMIN_ONLY_VIEWS.includes(normalized) && user?.role !== 'admin') {
      setAccessDeniedView(view);
      setActiveView(view);
      return;
    }
    setAccessDeniedView(null);
    setActiveView(view);
  };

  const login = (email: string, role: Role = 'admin') => {
    setUser({
      id: `usr_${Math.floor(Math.random() * 9000) + 1000}`,
      name: email.split('@')[0].replace('.', ' ').toUpperCase(),
      email,
      role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      mallName: 'Kigali City Tower & Promenade',
    });
    setAccessDeniedView(null);
    setActiveView('dashboard');
  };

  const logout = () => {
    setUser(null);
    setAccessDeniedView(null);
    setActiveView('auth');
  };

  const switchRole = (newRole: Role) => {
    if (user) {
      setUser({ ...user, role: newRole });
      const normalized = activeView.toLowerCase();
      if (ADMIN_ONLY_VIEWS.includes(normalized) && newRole !== 'admin') {
        setAccessDeniedView(activeView);
      } else {
        setAccessDeniedView(null);
      }
    }
  };

  const clearAccessDenied = () => {
    setAccessDeniedView(null);
    setActiveView('dashboard');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin,
        canAccessView,
        hasRole,
        login,
        logout,
        switchRole,
        activeView,
        setActiveView: handleSetActiveView,
        accessDeniedView,
        clearAccessDenied,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

