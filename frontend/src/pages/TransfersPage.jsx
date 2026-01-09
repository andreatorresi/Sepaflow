import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import {
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  Copy,
  Trash2,
  PlusCircle,
  Send
} from 'lucide-react';
import { mockTransfers, transferStatuses } from '../data/mockData';

const TransfersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [transfers, setTransfers] = useState(mockTransfers);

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

  const filteredTransfers = transfers.filter((transfer) => {
    const matchesSearch =
      transfer.beneficiary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.causale.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.beneficiaryIban.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || transfer.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id) => {
    setTransfers(transfers.filter(t => t.id !== id));
  };

  const handleDuplicate = (transfer) => {
    const newTransfer = {
      ...transfer,
      id: `trf_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setTransfers([newTransfer, ...transfers]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bonifici</h1>
          <p className="text-gray-600">Gestisci tutti i tuoi bonifici SEPA</p>
        </div>
        <Link to="/transfer/new">
          <Button className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 gap-2">
            <PlusCircle className="w-5 h-5" />
            Nuovo Bonifico
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="border-gray-200">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Cerca per beneficiario, causale o IBAN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Stato" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutti gli stati</SelectItem>
                <SelectItem value="pending">In attesa</SelectItem>
                <SelectItem value="scheduled">Programmati</SelectItem>
                <SelectItem value="completed">Completati</SelectItem>
                <SelectItem value="failed">Falliti</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Esporta
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-gray-200">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold">Data</TableHead>
                <TableHead className="font-semibold">Beneficiario</TableHead>
                <TableHead className="font-semibold">IBAN</TableHead>
                <TableHead className="font-semibold">Importo</TableHead>
                <TableHead className="font-semibold">Tipo</TableHead>
                <TableHead className="font-semibold">Stato</TableHead>
                <TableHead className="font-semibold text-right">Azioni</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransfers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 text-gray-500">
                    <Send className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>Nessun bonifico trovato</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredTransfers.map((transfer) => (
                  <TableRow key={transfer.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div>
                        <p className="font-medium text-gray-900">{formatDate(transfer.date)}</p>
                        <p className="text-xs text-gray-500">Esec: {formatDate(transfer.executionDate)}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-gray-900">{transfer.beneficiary}</p>
                      <p className="text-xs text-gray-500 truncate max-w-[200px]">{transfer.causale}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-mono text-sm text-gray-600">{transfer.beneficiaryIban.substring(0, 16)}...</p>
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
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-5 h-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            Dettagli
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDuplicate(transfer)}>
                            <Copy className="w-4 h-4 mr-2" />
                            Duplica
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => handleDelete(transfer.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Elimina
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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

export default TransfersPage;
