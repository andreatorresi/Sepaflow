import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import {
  Search,
  PlusCircle,
  MoreHorizontal,
  Edit,
  Trash2,
  Send,
  Users,
  Building2
} from 'lucide-react';
import { mockBeneficiaries } from '../data/mockData';

const BeneficiariesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [beneficiaries, setBeneficiaries] = useState(mockBeneficiaries);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBeneficiary, setEditingBeneficiary] = useState(null);

  // Form state
  const [formName, setFormName] = useState('');
  const [formIban, setFormIban] = useState('');
  const [formBic, setFormBic] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formFiscalCode, setFormFiscalCode] = useState('');
  const [formCategory, setFormCategory] = useState('Fornitori');

  const categories = ['Fornitori', 'Consulenti', 'Enti', 'Dipendenti', 'Altro'];

  const filteredBeneficiaries = beneficiaries.filter((ben) => {
    const matchesSearch =
      ben.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ben.iban.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || ben.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const resetForm = () => {
    setFormName('');
    setFormIban('');
    setFormBic('');
    setFormAddress('');
    setFormFiscalCode('');
    setFormCategory('Fornitori');
    setEditingBeneficiary(null);
  };

  const handleOpenDialog = (ben = null) => {
    if (ben) {
      setEditingBeneficiary(ben);
      setFormName(ben.name);
      setFormIban(ben.iban);
      setFormBic(ben.bic);
      setFormAddress(ben.address);
      setFormFiscalCode(ben.fiscalCode);
      setFormCategory(ben.category);
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formName || !formIban) return;

    if (editingBeneficiary) {
      setBeneficiaries(beneficiaries.map(b =>
        b.id === editingBeneficiary.id
          ? { ...b, name: formName, iban: formIban, bic: formBic, address: formAddress, fiscalCode: formFiscalCode, category: formCategory }
          : b
      ));
    } else {
      const newBen = {
        id: `ben_${Date.now()}`,
        name: formName,
        iban: formIban,
        bic: formBic,
        address: formAddress,
        fiscalCode: formFiscalCode,
        category: formCategory
      };
      setBeneficiaries([newBen, ...beneficiaries]);
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id) => {
    setBeneficiaries(beneficiaries.filter(b => b.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Beneficiari</h1>
          <p className="text-gray-600">Gestisci l'anagrafica dei tuoi beneficiari</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 gap-2"
              onClick={() => handleOpenDialog()}
            >
              <PlusCircle className="w-5 h-5" />
              Nuovo Beneficiario
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingBeneficiary ? 'Modifica Beneficiario' : 'Nuovo Beneficiario'}
              </DialogTitle>
              <DialogDescription>
                {editingBeneficiary ? 'Modifica i dati del beneficiario' : 'Inserisci i dati del nuovo beneficiario'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Nome/Ragione sociale *</Label>
                <Input
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Es. Fornitore ABC S.r.l."
                />
              </div>
              <div className="space-y-2">
                <Label>IBAN *</Label>
                <Input
                  value={formIban}
                  onChange={(e) => setFormIban(e.target.value.toUpperCase())}
                  placeholder="IT60X0542411152000000123456"
                  className="font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label>BIC/SWIFT</Label>
                <Input
                  value={formBic}
                  onChange={(e) => setFormBic(e.target.value.toUpperCase())}
                  placeholder="BCITITMM"
                  className="font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label>Indirizzo</Label>
                <Input
                  value={formAddress}
                  onChange={(e) => setFormAddress(e.target.value)}
                  placeholder="Via Roma, 1 - 00100 Roma"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Codice Fiscale/P.IVA</Label>
                  <Input
                    value={formFiscalCode}
                    onChange={(e) => setFormFiscalCode(e.target.value.toUpperCase())}
                    placeholder="12345678901"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Categoria</Label>
                  <Select value={formCategory} onValueChange={setFormCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Annulla
              </Button>
              <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700">
                {editingBeneficiary ? 'Salva modifiche' : 'Aggiungi'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="border-gray-200">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Cerca per nome o IBAN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutte le categorie</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-gray-200">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold">Nome</TableHead>
                <TableHead className="font-semibold">IBAN</TableHead>
                <TableHead className="font-semibold">Categoria</TableHead>
                <TableHead className="font-semibold">Cod. Fiscale</TableHead>
                <TableHead className="font-semibold text-right">Azioni</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBeneficiaries.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-gray-500">
                    <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>Nessun beneficiario trovato</p>
                  </TableCell>
                </TableRow>
              ) : (
                filteredBeneficiaries.map((ben) => (
                  <TableRow key={ben.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{ben.name}</p>
                          <p className="text-xs text-gray-500">{ben.address}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="font-mono text-sm text-gray-600">{ben.iban}</p>
                      {ben.bic && <p className="font-mono text-xs text-gray-400">{ben.bic}</p>}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{ben.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <p className="font-mono text-sm text-gray-600">{ben.fiscalCode}</p>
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
                            <Send className="w-4 h-4 mr-2" />
                            Nuovo bonifico
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleOpenDialog(ben)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Modifica
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => handleDelete(ben.id)}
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

export default BeneficiariesPage;
