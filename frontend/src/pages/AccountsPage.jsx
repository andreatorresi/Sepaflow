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
  PlusCircle,
  Building2,
  Edit,
  Trash2,
  Star,
  CreditCard,
  MoreHorizontal
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import { mockBankAccounts } from '../data/mockData';

const AccountsPage = () => {
  const [accounts, setAccounts] = useState(mockBankAccounts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);

  // Form state
  const [formBankName, setFormBankName] = useState('');
  const [formIban, setFormIban] = useState('');
  const [formBic, setFormBic] = useState('');

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const resetForm = () => {
    setFormBankName('');
    setFormIban('');
    setFormBic('');
    setEditingAccount(null);
  };

  const handleOpenDialog = (acc = null) => {
    if (acc) {
      setEditingAccount(acc);
      setFormBankName(acc.bankName);
      setFormIban(acc.iban);
      setFormBic(acc.bic);
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formBankName || !formIban) return;

    if (editingAccount) {
      setAccounts(accounts.map(a =>
        a.id === editingAccount.id
          ? { ...a, bankName: formBankName, iban: formIban, bic: formBic }
          : a
      ));
    } else {
      const newAcc = {
        id: `acc_${Date.now()}`,
        bankName: formBankName,
        iban: formIban,
        bic: formBic,
        balance: 0,
        currency: 'EUR',
        isDefault: accounts.length === 0,
        status: 'active'
      };
      setAccounts([...accounts, newAcc]);
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id) => {
    setAccounts(accounts.filter(a => a.id !== id));
  };

  const handleSetDefault = (id) => {
    setAccounts(accounts.map(a => ({
      ...a,
      isDefault: a.id === id
    })));
  };

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Conti Bancari</h1>
          <p className="text-gray-600">Gestisci i tuoi conti collegati</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 gap-2"
              onClick={() => handleOpenDialog()}
            >
              <PlusCircle className="w-5 h-5" />
              Aggiungi Conto
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingAccount ? 'Modifica Conto' : 'Nuovo Conto Bancario'}
              </DialogTitle>
              <DialogDescription>
                {editingAccount ? 'Modifica i dati del conto' : 'Inserisci i dati del nuovo conto'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Nome Banca *</Label>
                <Input
                  value={formBankName}
                  onChange={(e) => setFormBankName(e.target.value)}
                  placeholder="Es. Banca Intesa Sanpaolo"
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
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Annulla
              </Button>
              <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700">
                {editingAccount ? 'Salva modifiche' : 'Aggiungi'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary */}
      <Card className="border-gray-200 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-100 mb-1">Saldo totale</p>
              <p className="text-3xl font-bold">{formatCurrency(totalBalance)}</p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <CreditCard className="w-8 h-8" />
            </div>
          </div>
          <p className="text-indigo-100 mt-4 text-sm">
            {accounts.length} {accounts.length === 1 ? 'conto collegato' : 'conti collegati'}
          </p>
        </CardContent>
      </Card>

      {/* Accounts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {accounts.map((account) => (
          <Card key={account.id} className="border-gray-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="flex items-center gap-2">
                  {account.isDefault && (
                    <Badge className="bg-amber-100 text-amber-700 gap-1">
                      <Star className="w-3 h-3" />
                      Default
                    </Badge>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-5 h-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {!account.isDefault && (
                        <DropdownMenuItem onClick={() => handleSetDefault(account.id)}>
                          <Star className="w-4 h-4 mr-2" />
                          Imposta come default
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => handleOpenDialog(account)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Modifica
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-red-600"
                        onClick={() => handleDelete(account.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Elimina
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{account.bankName}</h3>
              <p className="font-mono text-sm text-gray-500 mb-4">{account.iban}</p>
              <div className="pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500">Saldo disponibile</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(account.balance)}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {accounts.length === 0 && (
        <Card className="border-gray-200">
          <CardContent className="p-12 text-center">
            <Building2 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Nessun conto collegato</h3>
            <p className="text-gray-600 mb-6">Aggiungi il tuo primo conto bancario per iniziare</p>
            <Button
              className="bg-indigo-600 hover:bg-indigo-700"
              onClick={() => handleOpenDialog()}
            >
              <PlusCircle className="w-5 h-5 mr-2" />
              Aggiungi Conto
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AccountsPage;
