import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  ArrowRight, 
  Building2, 
  FileCode2, 
  Clock, 
  Shield, 
  Zap,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';
import { companyData } from '../data/mockData';

const AboutPage = () => {
  const features = [
    {
      icon: FileCode2,
      title: 'Export XML SEPA',
      description: 'Genera file XML conformi agli standard SEPA per bonifici singoli e multipli'
    },
    {
      icon: Clock,
      title: 'Risparmia tempo',
      description: 'Automatizza la creazione dei bonifici e riduci gli errori manuali'
    },
    {
      icon: Building2,
      title: 'Multi-banca',
      description: 'Gestisci bonifici da più conti bancari in un\'unica piattaforma'
    },
    {
      icon: Shield,
      title: 'Sicuro e affidabile',
      description: 'I tuoi dati sono protetti con i più alti standard di sicurezza'
    },
    {
      icon: Zap,
      title: 'Veloce e intuitivo',
      description: 'Interfaccia moderna e semplice da usare, senza formazione'
    },
    {
      icon: CheckCircle2,
      title: 'Conforme CBI',
      description: 'File XML compatibili con tutti gli istituti bancari italiani'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold">
              <span className="text-gray-800">Sepa</span>
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Flow</span>
              <span className="text-gray-400 text-lg">.it</span>
            </span>
          </Link>
          <nav className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 border-gray-300"
              onClick={() => window.open('mailto:supporto@torresistudio.it', '_blank')}
            >
              <HelpCircle className="w-4 h-4" />
              Supporto
            </Button>
            <Link to="/login">
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                Accedi
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-pink-300 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Cos'è SepaFlow.it?
          </h1>
          <p className="text-xl md:text-2xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            La piattaforma che semplifica la gestione dei bonifici SEPA per professionisti e aziende.
          </p>
          <Link to="/login">
            <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50 gap-2">
              Inizia ora gratuitamente
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Tutto ciò che ti serve per i bonifici
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            SepaFlow.it ti permette di creare, gestire e esportare bonifici SEPA in formato XML pronto per l'upload sul tuo home banking.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Come funziona
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Inserisci i dati', desc: 'Inserisci i dati del beneficiario e l\'importo del bonifico' },
              { step: '2', title: 'Genera XML', desc: 'SepaFlow crea automaticamente il file XML conforme CBI' },
              { step: '3', title: 'Carica in banca', desc: 'Scarica il file e caricalo sul tuo home banking' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Pronto a risparmiare tempo?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Unisciti ai professionisti che hanno già scelto SepaFlow.it
          </p>
          <Link to="/login">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 gap-2">
              Registrati ora
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <span className="text-2xl font-bold">
                <span className="text-white">Sepa</span>
                <span className="text-indigo-400">Flow</span>
                <span className="text-gray-500 text-lg">.it</span>
              </span>
              <p className="mt-4 text-gray-400 text-sm">
                La soluzione professionale per la gestione dei bonifici SEPA.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contatti</h4>
              <p className="text-gray-400 text-sm">{companyData.email}</p>
              <p className="text-gray-400 text-sm">{companyData.phone}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Sede legale</h4>
              <p className="text-gray-400 text-sm">{companyData.name}</p>
              <p className="text-gray-400 text-sm">{companyData.address}</p>
              <p className="text-gray-400 text-sm">P.IVA: {companyData.partitaIva}</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} {companyData.name}. Tutti i diritti riservati.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;
