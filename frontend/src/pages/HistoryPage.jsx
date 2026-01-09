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
  History,
  Send
} from 'lucide-react';
import { mockTransfers, mockXmlBatches, transferStatuses } from '../data/mockData';

const HistoryPage = () => {
  const completedTransfers = mockTransfers.filter(t => t.status === 'completed');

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
        <h1 className="text-2xl font-bold text-gray-900">Storico</h1>
        <p className="text-gray-600">Cronologia di tutti i bonifici completati</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Bonifici completati</p>
                <p className="text-2xl font-bold text-gray-900">{completedTransfers.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Send className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Volume totale</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(completedTransfers.reduce((sum, t) => sum + t.amount, 0))}
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <History className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">File XML generati</p>
                <p className="text-2xl font-bold text-gray-900">{mockXmlBatches.length}</p>
              </div>
              <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                <History className="w-6 h-6 text-violet-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg">Bonifici completati</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold">Data</TableHead>
                <TableHead className="font-semibold">Beneficiario</TableHead>
                <TableHead className="font-semibold">Causale</TableHead>
                <TableHead className="font-semibold">Importo</TableHead>
                <TableHead className="font-semibold">Tipo</TableHead>
                <TableHead className="font-semibold">Stato</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {completedTransfers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-gray-500">
                    <History className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>Nessun bonifico nello storico</p>
                  </TableCell>
                </TableRow>
              ) : (
                completedTransfers.map((transfer) => (
                  <TableRow key={transfer.id} className="hover:bg-gray-50">
                    <TableCell>
                      <p className="font-medium text-gray-900">{formatDate(transfer.date)}</p>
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
                      <Badge variant="outline">{transfer.type}</Badge>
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

export default HistoryPage;
