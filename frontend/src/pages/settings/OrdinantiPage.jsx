import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import {
  ClipboardList,
  PlusCircle,
  MoreHorizontal,
  Edit,
  Trash2,
  User,
  Building2
} from 'lucide-react';

const mockOrdinanti = [
  {
    id: 'ord_001',
    nome: 'Andrea Torresi',
    codiceFiscale: 'TRRNDR85M15C770K',
    ruolo: 'Amministratore',
    status: 'Attivo',
    dataCreazione: '2024-01-15'
  },
  {
    id: 'ord_002',
    nome: 'Maria Rossi',
    codiceFiscale: 'RSSMRA80A41H501Z',
    ruolo: 'Delegato',
    status: 'Attivo',
    dataCreazione: '2024-03-20'
  },
  {
    id: 'ord_003',
    nome: 'Luigi Bianchi',
    codiceFiscale: 'BNCLGU75D10F205X',
    ruolo: 'Delegato',
    status: 'Sospeso',
    dataCreazione: '2024-06-10'
  }
];

const OrdinantiPage = () => {
  const [ordinanti, setOrdinanti] = useState(mockOrdinanti);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingOrdinante, setEditingOrdinante] = useState(null);

  // Form state
  const [formNome, setFormNome] = useState('');
  const [formCF, setFormCF] = useState('');
  const [formRuolo, setFormRuolo] = useState('Delegato');

  const resetForm = () => {
    setFormNome('');
    setFormCF('');
    setFormRuolo('Delegato');
    setEditingOrdinante(null);
  };

  const handleOpenDialog = (ordinante = null) => {
    if (ordinante) {
      setEditingOrdinante(ordinante);
      setFormNome(ordinante.nome);
      setFormCF(ordinante.codiceFiscale);
      setFormRuolo(ordinante.ruolo);
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formNome || !formCF) return;

    if (editingOrdinante) {
      setOrdinanti(ordinanti.map(o =>
        o.id === editingOrdinante.id
          ? { ...o, nome: formNome, codiceFiscale: formCF, ruolo: formRuolo }
          : o
      ));
    } else {
      const newOrdinante = {
        id: `ord_${Date.now()}`,
        nome: formNome,
        codiceFiscale: formCF,
        ruolo: formRuolo,
        status: 'Attivo',
        dataCreazione: new Date().toISOString().split('T')[0]
      };
      setOrdinanti([...ordinanti, newOrdinante]);
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id) => {
    setOrdinanti(ordinanti.filter(o => o.id !== id));
  };

  const toggleStatus = (id) => {
    setOrdinanti(ordinanti.map(o =>
      o.id === id
        ? { ...o, status: o.status === 'Attivo' ? 'Sospeso' : 'Attivo' }
        : o
    ));
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Lista ordinanti</h1>
        <p className="text-gray-600">Gestisci gli ordinanti autorizzati per i bonifici</p>
      </div>

      {/* Info Card */}
      <Card className="mb-6 border-gray-200 bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <ClipboardList className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900">Cosa sono gli ordinanti?</p>
              <p className="text-sm text-blue-700">
                Gli ordinanti sono le persone fisiche autorizzate a disporre bonifici per conto dell'azienda. 
                Ogni ordinante deve essere registrato con il proprio codice fiscale.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ordinanti Table */}
      <Card className="border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg">Ordinanti registrati</CardTitle>
            <CardDescription>{ordinanti.length} ordinanti configurati</CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="bg-indigo-600 hover:bg-indigo-700 gap-2"
                onClick={() => handleOpenDialog()}
              >
                <PlusCircle className="w-4 h-4" />
                Aggiungi ordinante
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[450px]">
              <DialogHeader>
                <DialogTitle>
                  {editingOrdinante ? 'Modifica ordinante' : 'Nuovo ordinante'}
                </DialogTitle>
                <DialogDescription>
                  Inserisci i dati della persona autorizzata a disporre bonifici
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Nome e cognome *</Label>
                  <Input
                    value={formNome}
                    onChange={(e) => setFormNome(e.target.value)}
                    placeholder="Es. Mario Rossi"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Codice Fiscale *</Label>
                  <Input
                    value={formCF}
                    onChange={(e) => setFormCF(e.target.value.toUpperCase())}
                    placeholder="Es. RSSMRA80A41H501Z"
                    className="font-mono"
                    maxLength={16}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Ruolo</Label>
                  <select
                    value={formRuolo}
                    onChange={(e) => setFormRuolo(e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                  >
                    <option value="Amministratore">Amministratore</option>
                    <option value="Delegato">Delegato</option>
                    <option value="Procuratore">Procuratore</option>
                  </select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Annulla
                </Button>
                <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700">
                  {editingOrdinante ? 'Salva modifiche' : 'Aggiungi'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold">Nome</TableHead>
                <TableHead className="font-semibold">Codice Fiscale</TableHead>
                <TableHead className="font-semibold">Ruolo</TableHead>
                <TableHead className="font-semibold">Stato</TableHead>
                <TableHead className="font-semibold text-right">Azioni</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ordinanti.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-gray-500">
                    <User className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>Nessun ordinante registrato</p>
                  </TableCell>
                </TableRow>
              ) : (
                ordinanti.map((ordinante) => (
                  <TableRow key={ordinante.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-indigo-600" />
                        </div>
                        <span className="font-medium text-gray-900">{ordinante.nome}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-sm text-gray-600">{ordinante.codiceFiscale}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-gray-700">{ordinante.ruolo}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={ordinante.status === 'Attivo' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}>
                        {ordinante.status}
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
                          <DropdownMenuItem onClick={() => handleOpenDialog(ordinante)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Modifica
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toggleStatus(ordinante.id)}>
                            {ordinante.status === 'Attivo' ? 'Sospendi' : 'Riattiva'}
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => handleDelete(ordinante.id)}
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

export default OrdinantiPage;
