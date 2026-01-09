import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  CalendarClock,
  Send
} from 'lucide-react';
import { mockTransfers, transferStatuses } from '../data/mockData';

const ScheduledPage = () => {
  const scheduledTransfers = mockTransfers.filter(t => t.status === 'scheduled');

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Bonifici Programmati</h1>
        <p className="text-gray-600">Visualizza i bonifici programmati per il futuro</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Bonifici programmati</p>
                <p className="text-2xl font-bold text-gray-900">{scheduledTransfers.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <CalendarClock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Importo totale</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(scheduledTransfers.reduce((sum, t) => sum + t.amount, 0))}
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Send className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Prossimo bonifico</p>
                <p className="text-2xl font-bold text-gray-900">
                  {scheduledTransfers.length > 0 
                    ? formatDate(scheduledTransfers[0].executionDate)
                    : '-'
                  }
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CalendarClock className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg">Elenco bonifici programmati</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold">Data esecuzione</TableHead>
                <TableHead className="font-semibold">Beneficiario</TableHead>
                <TableHead className="font-semibold">Causale</TableHead>
                <TableHead className="font-semibold">Importo</TableHead>
                <TableHead className="font-semibold">Stato</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scheduledTransfers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-gray-500">
                    <CalendarClock className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>Nessun bonifico programmato</p>
                  </TableCell>
                </TableRow>
              ) : (
                scheduledTransfers.map((transfer) => (
                  <TableRow key={transfer.id} className="hover:bg-gray-50">
                    <TableCell>
                      <p className="font-medium text-gray-900">{formatDate(transfer.executionDate)}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-gray-900">{transfer.beneficiary}</p>
                    </TableCell>
                    <TableCell>
                      <p className="text-gray-600 truncate max-w-[250px]">{transfer.causale}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-semibold text-gray-900">{formatCurrency(transfer.amount)}</p>
                    </TableCell>
                    <TableCell>
                      <Badge className={transferStatuses[transfer.status].color}>
                        {transferStatuses[transfer.status].label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ScheduledPage;
