import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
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
  FileCode2,
  Download,
  Check,
  Calendar,
  FileText,
  Send,
  Building2
} from 'lucide-react';
import { mockTransfers, mockXmlBatches, mockBankAccounts, transferStatuses } from '../data/mockData';

const ExportPage = () => {
  const [selectedTransfers, setSelectedTransfers] = useState([]);
  const [exportFormat, setExportFormat] = useState('sepa_ct');
  const [sourceAccount, setSourceAccount] = useState('all');
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  // Filter only pending/scheduled transfers
  const exportableTransfers = mockTransfers.filter(
    t => t.status === 'pending' || t.status === 'scheduled'
  );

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

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('it-IT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedTransfers(exportableTransfers.map(t => t.id));
    } else {
      setSelectedTransfers([]);
    }
  };

  const handleSelectTransfer = (id, checked) => {
    if (checked) {
      setSelectedTransfers([...selectedTransfers, id]);
    } else {
      setSelectedTransfers(selectedTransfers.filter(i => i !== id));
    }
  };

  const selectedTotal = exportableTransfers
    .filter(t => selectedTransfers.includes(t.id))
    .reduce((sum, t) => sum + t.amount, 0);

  const handleExport = async () => {
    if (selectedTransfers.length === 0) return;
    
    setIsExporting(true);
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsExporting(false);
    setExportSuccess(true);

    // Generate and download mock XML file
    const xmlContent = generateMockXml();
    const blob = new Blob([xmlContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SepaFlow_Export_${new Date().toISOString().split('T')[0]}.xml`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setExportSuccess(false);
      setSelectedTransfers([]);
    }, 3000);
  };

  const generateMockXml = () => {
    return `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.03">
  <CstmrCdtTrfInitn>
    <GrpHdr>
      <MsgId>SEPAFLOW-${Date.now()}</MsgId>
      <CreDtTm>${new Date().toISOString()}</CreDtTm>
      <NbOfTxs>${selectedTransfers.length}</NbOfTxs>
      <CtrlSum>${selectedTotal.toFixed(2)}</CtrlSum>
      <InitgPty>
        <Nm>Torresi e Associati S.r.l.</Nm>
      </InitgPty>
    </GrpHdr>
    <!-- Payment Instructions -->
  </CstmrCdtTrfInitn>
</Document>`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Export XML</h1>
        <p className="text-gray-600">Genera file XML SEPA per i tuoi bonifici</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Export Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Options */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg">Opzioni di esportazione</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Formato</Label>
                  <Select value={exportFormat} onValueChange={setExportFormat}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sepa_ct">SEPA Credit Transfer (pain.001)</SelectItem>
                      <SelectItem value="sepa_dd">SEPA Direct Debit (pain.008)</SelectItem>
                      <SelectItem value="cbi">CBI XML</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Conto di origine</Label>
                  <Select value={sourceAccount} onValueChange={setSourceAccount}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tutti i conti</SelectItem>
                      {mockBankAccounts.map((acc) => (
                        <SelectItem key={acc.id} value={acc.id}>
                          {acc.bankName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transfers to Export */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg">Bonifici da esportare</CardTitle>
              <CardDescription>Seleziona i bonifici da includere nel file XML</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedTransfers.length === exportableTransfers.length && exportableTransfers.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead className="font-semibold">Beneficiario</TableHead>
                    <TableHead className="font-semibold">Importo</TableHead>
                    <TableHead className="font-semibold">Data esec.</TableHead>
                    <TableHead className="font-semibold">Stato</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {exportableTransfers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-12 text-gray-500">
                        <Send className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p>Nessun bonifico da esportare</p>
                        <p className="text-sm">Crea un nuovo bonifico per iniziare</p>
                      </TableCell>
                    </TableRow>
                  ) : (
                    exportableTransfers.map((transfer) => (
                      <TableRow key={transfer.id} className="hover:bg-gray-50">
                        <TableCell>
                          <Checkbox
                            checked={selectedTransfers.includes(transfer.id)}
                            onCheckedChange={(checked) => handleSelectTransfer(transfer.id, checked)}
                          />
                        </TableCell>
                        <TableCell>
                          <p className="font-medium text-gray-900">{transfer.beneficiary}</p>
                          <p className="text-xs text-gray-500 font-mono">{transfer.beneficiaryIban.substring(0, 20)}...</p>
                        </TableCell>
                        <TableCell>
                          <p className="font-semibold text-gray-900">{formatCurrency(transfer.amount)}</p>
                        </TableCell>
                        <TableCell>
                          <p className="text-gray-600">{formatDate(transfer.executionDate)}</p>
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

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Export Summary */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileCode2 className="w-5 h-5 text-indigo-600" />
                Riepilogo export
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Bonifici selezionati</span>
                <span className="font-semibold">{selectedTransfers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Importo totale</span>
                <span className="font-semibold text-indigo-600">{formatCurrency(selectedTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Formato</span>
                <span className="font-semibold">
                  {exportFormat === 'sepa_ct' ? 'SEPA CT' : exportFormat === 'sepa_dd' ? 'SEPA DD' : 'CBI'}
                </span>
              </div>
              <div className="pt-4 border-t">
                <Button
                  onClick={handleExport}
                  disabled={selectedTransfers.length === 0 || isExporting}
                  className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 gap-2"
                >
                  {isExporting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : exportSuccess ? (
                    <>
                      <Check className="w-5 h-5" />
                      Esportato!
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      Esporta XML
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Exports */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg">Esportazioni recenti</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockXmlBatches.map((batch) => (
                <div
                  key={batch.id}
                  className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{batch.name}</p>
                        <p className="text-xs text-gray-500">{formatDateTime(batch.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                    <span>{batch.transfersCount} bonifici</span>
                    <span className="font-medium text-gray-700">{formatCurrency(batch.totalAmount)}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ExportPage;
