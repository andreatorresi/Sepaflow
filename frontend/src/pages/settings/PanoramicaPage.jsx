import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { useAuth } from '../../context/AuthContext';
import { mockStats, mockBankAccounts, mockTransfers } from '../../data/mockData';
import {
  TrendingUp,
  Send,
  Building2,
  Users,
  FileCode2,
  Calendar
} from 'lucide-react';

const PanoramicaPage = () => {
  const { user } = useAuth();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const totalBalance = mockBankAccounts.reduce((sum, acc) => sum + acc.balance, 0);
  const completedTransfers = mockTransfers.filter(t => t.status === 'completed');
  const totalTransferred = completedTransfers.reduce((sum, t) => sum + t.amount, 0);

  const stats = [
    {
      title: 'Saldo totale',
      value: formatCurrency(totalBalance),
      icon: TrendingUp,
      color: 'bg-green-100 text-green-600',
      change: '+12.5%'
    },
    {
      title: 'Bonifici effettuati',
      value: mockStats.completedTransfers.toString(),
      icon: Send,
      color: 'bg-blue-100 text-blue-600',
      subtext: 'Questo mese'
    },
    {
      title: 'Conti collegati',
      value: mockBankAccounts.length.toString(),
      icon: Building2,
      color: 'bg-purple-100 text-purple-600',
      subtext: 'Attivi'
    },
    {
      title: 'Volume trasferito',
      value: formatCurrency(totalTransferred),
      icon: FileCode2,
      color: 'bg-amber-100 text-amber-600',
      subtext: 'Totale storico'
    }
  ];

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Panoramica</h1>
        <p className="text-gray-600">Riepilogo del tuo account e delle attività</p>
      </div>

      {/* Account Info */}
      <Card className="mb-6 border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg">Informazioni account</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Nome</p>
              <p className="font-medium text-gray-900">{user?.name || 'Andrea Torresi'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-900">{user?.email || 'andrea.torresi@torresistudio.it'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Azienda</p>
              <p className="font-medium text-gray-900">{user?.company || 'Torresi & Associati S.r.l.'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Ruolo</p>
              <p className="font-medium text-gray-900">{user?.role || 'Amministratore'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border-gray-200">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    {stat.change && (
                      <p className="text-sm text-green-600 mt-1">{stat.change} rispetto al mese scorso</p>
                    )}
                    {stat.subtext && (
                      <p className="text-sm text-gray-500 mt-1">{stat.subtext}</p>
                    )}
                  </div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Activity */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg">Attività recente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockTransfers.slice(0, 5).map((transfer, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                    <Send className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{transfer.beneficiary}</p>
                    <p className="text-xs text-gray-500">{new Date(transfer.date).toLocaleDateString('it-IT')}</p>
                  </div>
                </div>
                <p className="font-semibold text-gray-900">{formatCurrency(transfer.amount)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PanoramicaPage;
