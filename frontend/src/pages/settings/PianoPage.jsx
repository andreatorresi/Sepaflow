import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
import {
  Package,
  Check,
  CreditCard,
  Calendar,
  Zap,
  ArrowRight
} from 'lucide-react';

const PianoPage = () => {
  const currentPlan = {
    name: 'Professional',
    price: '29,90',
    period: 'mese',
    nextBilling: '15 Febbraio 2025',
    features: [
      'Bonifici illimitati',
      'Export XML SEPA',
      '5 conti bancari',
      '100 beneficiari',
      'Supporto prioritario',
      'API access'
    ]
  };

  const paymentMethod = {
    type: 'Carta di credito',
    last4: '4242',
    expiry: '12/26',
    brand: 'Visa'
  };

  const invoices = [
    { id: 'INV-2025-001', date: '15/01/2025', amount: '29,90 €', status: 'Pagata' },
    { id: 'INV-2024-012', date: '15/12/2024', amount: '29,90 €', status: 'Pagata' },
    { id: 'INV-2024-011', date: '15/11/2024', amount: '29,90 €', status: 'Pagata' },
  ];

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Piano e pagamenti</h1>
        <p className="text-gray-600">Gestisci il tuo abbonamento e i metodi di pagamento</p>
      </div>

      {/* Current Plan */}
      <Card className="mb-6 border-gray-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Piano attuale</CardTitle>
                <CardDescription>Il tuo abbonamento SepaFlow</CardDescription>
              </div>
            </div>
            <Badge className="bg-green-100 text-green-700">Attivo</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl p-6 text-white mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-indigo-200 text-sm">Piano</p>
                <h3 className="text-2xl font-bold">{currentPlan.name}</h3>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">€{currentPlan.price}</p>
                <p className="text-indigo-200 text-sm">/{currentPlan.period}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-indigo-200">
              <Calendar className="w-4 h-4" />
              Prossimo rinnovo: {currentPlan.nextBilling}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {currentPlan.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          <Separator className="my-6" />

          <div className="flex gap-3">
            <Button variant="outline">Cambia piano</Button>
            <Button variant="outline" className="text-red-600 hover:text-red-700">
              Annulla abbonamento
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card className="mb-6 border-gray-200">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-lg">Metodo di pagamento</CardTitle>
              <CardDescription>Come paghi il tuo abbonamento</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                {paymentMethod.brand}
              </div>
              <div>
                <p className="font-medium text-gray-900">•••• •••• •••• {paymentMethod.last4}</p>
                <p className="text-sm text-gray-500">Scade {paymentMethod.expiry}</p>
              </div>
            </div>
            <Button variant="outline" size="sm">Modifica</Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoices */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg">Storico fatture</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div>
                  <p className="font-medium text-gray-900">{invoice.id}</p>
                  <p className="text-sm text-gray-500">{invoice.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-medium text-gray-900">{invoice.amount}</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">{invoice.status}</Badge>
                  <Button variant="ghost" size="sm">
                    Scarica
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PianoPage;
