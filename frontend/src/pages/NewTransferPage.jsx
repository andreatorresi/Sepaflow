import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import {
  ArrowLeft,
  Send,
  Building2,
  User,
  CreditCard,
  FileText,
  CalendarIcon,
  Check,
  AlertCircle
} from 'lucide-react';
import { mockBankAccounts, mockBeneficiaries } from '../data/mockData';
import { cn } from '../lib/utils';

const NewTransferPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form state
  const [sourceAccount, setSourceAccount] = useState('');
  const [selectedBeneficiary, setSelectedBeneficiary] = useState('');
  const [beneficiaryName, setBeneficiaryName] = useState('');
  const [beneficiaryIban, setBeneficiaryIban] = useState('');
  const [beneficiaryBic, setBeneficiaryBic] = useState('');
  const [amount, setAmount] = useState('');
  const [causale, setCausale] = useState('');
  const [executionDate, setExecutionDate] = useState(new Date());
  const [transferType, setTransferType] = useState('SEPA');

  // Errors
  const [errors, setErrors] = useState({});

  const handleBeneficiarySelect = (value) => {
    setSelectedBeneficiary(value);
    if (value !== 'new') {
      const ben = mockBeneficiaries.find(b => b.id === value);
      if (ben) {
        setBeneficiaryName(ben.name);
        setBeneficiaryIban(ben.iban);
        setBeneficiaryBic(ben.bic);
      }
    } else {
      setBeneficiaryName('');
      setBeneficiaryIban('');
      setBeneficiaryBic('');
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!sourceAccount) newErrors.sourceAccount = 'Seleziona un conto di origine';
    if (!beneficiaryName) newErrors.beneficiaryName = 'Inserisci il nome del beneficiario';
    if (!beneficiaryIban) newErrors.beneficiaryIban = 'Inserisci l\'IBAN del beneficiario';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!amount || parseFloat(amount) <= 0) newErrors.amount = 'Inserisci un importo valido';
    if (!causale) newErrors.causale = 'Inserisci la causale';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const formatCurrency = (value) => {
    if (!value) return '';
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR'
    }).format(parseFloat(value));
  };

  const selectedAccountData = mockBankAccounts.find(a => a.id === sourceAccount);

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="border-gray-200">
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Bonifico creato!</h2>
            <p className="text-gray-600 mb-8">
              Il bonifico di {formatCurrency(amount)} a favore di {beneficiaryName} è stato creato con successo.
            </p>
            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={() => navigate('/transfers')}>
                Vai ai bonifici
              </Button>
              <Button
                className="bg-indigo-600 hover:bg-indigo-700"
                onClick={() => {
                  setIsSuccess(false);
                  setStep(1);
                  setSourceAccount('');
                  setSelectedBeneficiary('');
                  setBeneficiaryName('');
                  setBeneficiaryIban('');
                  setBeneficiaryBic('');
                  setAmount('');
                  setCausale('');
                }}
              >
                Nuovo bonifico
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          className="mb-4 gap-2 text-gray-600"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-4 h-4" />
          Indietro
        </Button>
        <h1 className="text-2xl font-bold text-gray-900">Nuovo Bonifico</h1>
        <p className="text-gray-600">Compila i dati per creare un nuovo bonifico SEPA</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center mb-8">
        {[1, 2, 3].map((s) => (
          <React.Fragment key={s}>
            <div className="flex items-center">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all',
                  step >= s
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                )}
              >
                {s}
              </div>
              <span className={cn(
                'ml-2 text-sm font-medium',
                step >= s ? 'text-gray-900' : 'text-gray-500'
              )}>
                {s === 1 ? 'Dati' : s === 2 ? 'Importo' : 'Conferma'}
              </span>
            </div>
            {s < 3 && (
              <div className={cn(
                'flex-1 h-1 mx-4 rounded',
                step > s ? 'bg-indigo-600' : 'bg-gray-200'
              )} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step 1: Account & Beneficiary */}
      {step === 1 && (
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-600" />
              Conto e Beneficiario
            </CardTitle>
            <CardDescription>Seleziona il conto di origine e i dati del beneficiario</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Source Account */}
            <div className="space-y-2">
              <Label>Conto di origine *</Label>
              <Select value={sourceAccount} onValueChange={setSourceAccount}>
                <SelectTrigger className={errors.sourceAccount ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Seleziona un conto" />
                </SelectTrigger>
                <SelectContent>
                  {mockBankAccounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{account.bankName}</span>
                        <span className="text-gray-500 ml-2 font-mono text-sm">
                          {account.iban.substring(0, 16)}...
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.sourceAccount && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.sourceAccount}
                </p>
              )}
            </div>

            {/* Beneficiary Selection */}
            <div className="space-y-2">
              <Label>Beneficiario</Label>
              <Select value={selectedBeneficiary} onValueChange={handleBeneficiarySelect}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleziona o inserisci nuovo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">+ Nuovo beneficiario</SelectItem>
                  {mockBeneficiaries.map((ben) => (
                    <SelectItem key={ben.id} value={ben.id}>
                      {ben.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Beneficiary Name */}
            <div className="space-y-2">
              <Label>Nome beneficiario *</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  value={beneficiaryName}
                  onChange={(e) => setBeneficiaryName(e.target.value)}
                  placeholder="Nome del beneficiario"
                  className={cn('pl-10', errors.beneficiaryName ? 'border-red-500' : '')}
                />
              </div>
              {errors.beneficiaryName && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.beneficiaryName}
                </p>
              )}
            </div>

            {/* IBAN */}
            <div className="space-y-2">
              <Label>IBAN beneficiario *</Label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  value={beneficiaryIban}
                  onChange={(e) => setBeneficiaryIban(e.target.value.toUpperCase())}
                  placeholder="IT60X0542411152000000123456"
                  className={cn('pl-10 font-mono', errors.beneficiaryIban ? 'border-red-500' : '')}
                />
              </div>
              {errors.beneficiaryIban && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.beneficiaryIban}
                </p>
              )}
            </div>

            {/* BIC */}
            <div className="space-y-2">
              <Label>BIC/SWIFT (opzionale)</Label>
              <Input
                value={beneficiaryBic}
                onChange={(e) => setBeneficiaryBic(e.target.value.toUpperCase())}
                placeholder="BCITITMM"
                className="font-mono"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <Button onClick={handleNext} className="bg-indigo-600 hover:bg-indigo-700 gap-2">
                Continua
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Amount & Details */}
      {step === 2 && (
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600" />
              Importo e Dettagli
            </CardTitle>
            <CardDescription>Inserisci l'importo e la causale del bonifico</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Amount */}
            <div className="space-y-2">
              <Label>Importo *</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">€</span>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0,00"
                  className={cn('pl-8 text-lg font-semibold', errors.amount ? 'border-red-500' : '')}
                />
              </div>
              {errors.amount && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.amount}
                </p>
              )}
            </div>

            {/* Causale */}
            <div className="space-y-2">
              <Label>Causale *</Label>
              <Textarea
                value={causale}
                onChange={(e) => setCausale(e.target.value)}
                placeholder="Inserisci la causale del bonifico"
                className={errors.causale ? 'border-red-500' : ''}
                rows={3}
              />
              {errors.causale && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.causale}
                </p>
              )}
            </div>

            {/* Execution Date */}
            <div className="space-y-2">
              <Label>Data di esecuzione</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {executionDate ? format(executionDate, 'PPP', { locale: it }) : 'Seleziona data'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={executionDate}
                    onSelect={setExecutionDate}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Transfer Type */}
            <div className="space-y-2">
              <Label>Tipo bonifico</Label>
              <Select value={transferType} onValueChange={setTransferType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SEPA">Bonifico SEPA</SelectItem>
                  <SelectItem value="SEPA_INSTANT">Bonifico SEPA Istantaneo</SelectItem>
                  <SelectItem value="F24">Pagamento F24</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4 flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Indietro
              </Button>
              <Button onClick={handleNext} className="bg-indigo-600 hover:bg-indigo-700 gap-2">
                Continua
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Confirmation */}
      {step === 3 && (
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Check className="w-5 h-5 text-indigo-600" />
              Conferma Bonifico
            </CardTitle>
            <CardDescription>Verifica i dati e conferma il bonifico</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Da:</span>
                <span className="font-medium">{selectedAccountData?.bankName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">IBAN origine:</span>
                <span className="font-mono text-sm">{selectedAccountData?.iban}</span>
              </div>
              <div className="border-t border-gray-200 pt-4"></div>
              <div className="flex justify-between">
                <span className="text-gray-600">Beneficiario:</span>
                <span className="font-medium">{beneficiaryName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">IBAN beneficiario:</span>
                <span className="font-mono text-sm">{beneficiaryIban}</span>
              </div>
              {beneficiaryBic && (
                <div className="flex justify-between">
                  <span className="text-gray-600">BIC/SWIFT:</span>
                  <span className="font-mono text-sm">{beneficiaryBic}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-4"></div>
              <div className="flex justify-between">
                <span className="text-gray-600">Importo:</span>
                <span className="font-bold text-xl text-indigo-600">{formatCurrency(amount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Causale:</span>
                <span className="font-medium text-right max-w-[60%]">{causale}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Data esecuzione:</span>
                <span className="font-medium">{format(executionDate, 'PPP', { locale: it })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tipo:</span>
                <span className="font-medium">{transferType}</span>
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Modifica
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 gap-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Conferma Bonifico
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default NewTransferPage;
