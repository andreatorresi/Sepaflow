import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  BarChart3,
  User,
  Key,
  Package,
  ClipboardList,
  LogOut
} from 'lucide-react';

// Settings menu structure matching the original
const settingsMenu = [
  {
    section: 'main',
    items: [
      { title: 'Home', icon: Home, path: '/settings' },
      { title: 'Panoramica', icon: BarChart3, path: '/settings/panoramica' },
      { title: 'Dati personali', icon: User, path: '/settings/dati-personali' },
      { title: 'Password', icon: Key, path: '/settings/password' },
    ]
  },
  {
    section: 'billing',
    items: [
      { title: 'Piano e pagamenti', icon: Package, path: '/settings/piano' },
      { title: 'Lista ordinanti', icon: ClipboardList, path: '/settings/ordinanti' },
    ]
  }
];

const SettingsLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Settings Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-200 flex flex-col">
        {/* User Email Header */}
        <div className="p-4 border-b border-gray-200">
          <p className="text-indigo-600 font-medium text-sm">
            {user?.email || 'andrea.torresi@torresistudio.it'}
          </p>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 py-2">
          {settingsMenu.map((section, sectionIndex) => (
            <div key={section.section}>
              {sectionIndex > 0 && (
                <div className="my-2 border-t border-gray-200" />
              )}
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 text-sm transition-colors',
                      isActive
                        ? 'text-gray-900 font-semibold'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    )}
                  >
                    <Icon className={cn(
                      'w-5 h-5',
                      isActive ? 'text-indigo-600' : 'text-gray-400'
                    )} />
                    {item.title}
                  </Link>
                );
              })}
            </div>
          ))}

          {/* Logout Section */}
          <div className="mt-2 border-t border-gray-200 pt-2">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 w-full transition-colors"
            >
              <LogOut className="w-5 h-5 text-gray-400" />
              Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* Content Area */}
      <main className="flex-1 bg-gray-50 p-6">
        {children}
      </main>
    </div>
  );
};

export default SettingsLayout;
