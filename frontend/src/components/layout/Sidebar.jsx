import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import {
  LayoutDashboard,
  Send,
  Users,
  Building2,
  FileText,
  History,
  Settings,
  FileCode2,
  CalendarClock,
  PlusCircle
} from 'lucide-react';
import { Button } from '../ui/button';

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard'
  },
  {
    title: 'Nuovo Bonifico',
    icon: PlusCircle,
    path: '/transfer/new',
    highlight: true
  },
  {
    title: 'Bonifici',
    icon: Send,
    path: '/transfers'
  },
  {
    title: 'Programmati',
    icon: CalendarClock,
    path: '/scheduled'
  },
  {
    title: 'Beneficiari',
    icon: Users,
    path: '/beneficiaries'
  },
  {
    title: 'Conti Bancari',
    icon: Building2,
    path: '/accounts'
  },
  {
    title: 'Export XML',
    icon: FileCode2,
    path: '/export'
  },
  {
    title: 'Storico',
    icon: History,
    path: '/history'
  }
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)] flex flex-col">
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
                          (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
          
          if (item.highlight) {
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  className="w-full justify-start gap-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white mb-4"
                >
                  <Icon className="w-5 h-5" />
                  {item.title}
                </Button>
              </Link>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <Icon className={cn('w-5 h-5', isActive ? 'text-indigo-600' : 'text-gray-500')} />
              {item.title}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <Link
          to="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200"
        >
          <Settings className="w-5 h-5 text-gray-500" />
          Impostazioni
        </Link>
        <div className="mt-4 px-3 py-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500">Powered by</p>
          <p className="text-sm font-semibold text-gray-700">Torresi & Associati</p>
          <p className="text-xs text-gray-400">S.r.l.</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
