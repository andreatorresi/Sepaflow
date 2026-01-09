import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  ArrowUpRight,
  ArrowDownRight,
  Send,
  Building2,
  Users,
  FileCode2,
  Clock,
  TrendingUp,
  PlusCircle,
  Calendar
} from 'lucide-react';
import { mockStats, mockTransfers, mockBankAccounts, transferStatuses } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user } = useAuth();
  const recentTransfers = mockTransfers.slice(0, 5);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('it-IT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const totalBalance = mockBankAccounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Benvenuto, {user?.name?.split(' ')[0]}!</h1>
          <p className="text-gray-600">Ecco un riepilogo della tua attività</p>
        </div>
        <Link to="/transfer/new">
          <Button className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 gap-2">
            <PlusCircle className="w-5 h-5" />
            Nuovo Bonifico
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Saldo Totale</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalBalance)}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-green-600">
              <ArrowUpRight className="w-4 h-4 mr-1" />
              <span>+12.5% rispetto al mese scorso</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Bonifici questo mese</p>
                <p className="text-2xl font-bold text-gray-900">{mockStats.totalTransfersThisMonth}</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Send className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-gray-500">
              <span>Per un totale di {formatCurrency(mockStats.totalAmountThisMonth)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">In attesa</p>
                <p className="text-2xl font-bold text-gray-900">{mockStats.pendingTransfers}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-yellow-600">
              <span>{mockStats.scheduledTransfers} programmati</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Tempo risparmiato</p>
                <p className="text-2xl font-bold text-gray-900">{mockStats.savedTimeHours}h</p>
              </div>
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-violet-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-violet-600">
              <span>Questo mese</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Transfers */}
        <div className="lg:col-span-2">
          <Card className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Bonifici recenti</CardTitle>
              <Link to="/transfers">
                <Button variant="ghost" size="sm" className="text-indigo-600">
                  Vedi tutti
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransfers.map((transfer) => (
                  <div
                    key={transfer.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <Send className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{transfer.beneficiary}</p>
                        <p className="text-sm text-gray-500">{transfer.causale.substring(0, 40)}...</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">-{formatCurrency(transfer.amount)}</p>
                      <Badge className={transferStatuses[transfer.status].color}>
                        {transferStatuses[transfer.status].label}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Accounts */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Azioni rapide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/transfer/new" className="block">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Send className="w-5 h-5 text-indigo-600" />
                  Nuovo bonifico
                </Button>
              </Link>
              <Link to="/beneficiaries" className="block">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Users className="w-5 h-5 text-indigo-600" />
                  Gestisci beneficiari
                </Button>
              </Link>
              <Link to="/export" className="block">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <FileCode2 className="w-5 h-5 text-indigo-600" />
                  Esporta XML
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Bank Accounts */}
          <Card className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">I tuoi conti</CardTitle>
              <Link to="/accounts">
                <Button variant="ghost" size="sm" className="text-indigo-600">
                  Gestisci
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockBankAccounts.slice(0, 3).map((account) => (
                <div
                  key={account.id}
                  className="p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-gray-900 text-sm">{account.bankName}</p>
                    {account.isDefault && (
                      <Badge variant="secondary" className="text-xs">Default</Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 font-mono">{account.iban}</p>
                  <p className="text-sm font-semibold text-gray-900 mt-1">
                    {formatCurrency(account.balance)}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
