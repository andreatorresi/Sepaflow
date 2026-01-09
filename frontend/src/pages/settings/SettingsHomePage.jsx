import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/card';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  BarChart3,
  User,
  Key,
  Package,
  ClipboardList,
  ChevronRight
} from 'lucide-react';

const quickLinks = [
  {
    title: 'Panoramica',
    description: 'Visualizza statistiche e riepilogo account',
    icon: BarChart3,
    path: '/settings/panoramica',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    title: 'Dati personali',
    description: 'Modifica i tuoi dati personali e aziendali',
    icon: User,
    path: '/settings/dati-personali',
    color: 'bg-green-100 text-green-600'
  },
  {
    title: 'Password',
    description: 'Cambia la tua password di accesso',
    icon: Key,
    path: '/settings/password',
    color: 'bg-amber-100 text-amber-600'
  },
  {
    title: 'Piano e pagamenti',
    description: 'Gestisci il tuo abbonamento e metodi di pagamento',
    icon: Package,
    path: '/settings/piano',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    title: 'Lista ordinanti',
    description: 'Gestisci la lista degli ordinanti autorizzati',
    icon: ClipboardList,
    path: '/settings/ordinanti',
    color: 'bg-indigo-100 text-indigo-600'
  }
];

const SettingsHomePage = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Impostazioni</h1>
        <p className="text-gray-600">Gestisci il tuo account e le preferenze</p>
      </div>

      {/* Welcome Card */}
      <Card className="mb-6 border-gray-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center">
              <Home className="w-7 h-7 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Benvenuto, {user?.name || 'Andrea Torresi'}
              </h2>
              <p className="text-gray-500">{user?.email || 'andrea.torresi@torresistudio.it'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid md:grid-cols-2 gap-4">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.path} to={link.path}>
              <Card className="border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all h-full">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${link.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{link.title}</h3>
                        <p className="text-sm text-gray-500">{link.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default SettingsHomePage;
