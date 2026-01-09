import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Separator } from '../../components/ui/separator';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { useAuth } from '../../context/AuthContext';
import { companyData } from '../../data/mockData';
import { Save, Check, Upload } from 'lucide-react';

const DatiPersonaliPage = () => {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Personal data state
  const [nome, setNome] = useState(user?.name?.split(' ')[0] || 'Andrea');
  const [cognome, setCognome] = useState(user?.name?.split(' ')[1] || 'Torresi');
  const [email, setEmail] = useState(user?.email || 'andrea.torresi@torresistudio.it');
  const [telefono, setTelefono] = useState('+39 333 1234567');

  // Company data state
  const [ragioneSociale, setRagioneSociale] = useState(companyData.name);
  const [partitaIva, setPartitaIva] = useState(companyData.partitaIva);
  const [codiceFiscale, setCodiceFiscale] = useState(companyData.codiceFiscale);
  const [sedeLegale, setSedeLegale] = useState(companyData.address);

  const getInitials = (name) => {
    if (!name) return 'AT';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dati personali</h1>
        <p className="text-gray-600">Gestisci le tue informazioni personali e aziendali</p>
      </div>

      {/* Profile Photo */}
      <Card className="mb-6 border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg">Foto profilo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-indigo-100 text-indigo-700 text-2xl">
                {getInitials(`${nome} ${cognome}`)}
              </AvatarFallback>
            </Avatar>
            <div>
              <Button variant="outline" size="sm" className="gap-2">
                <Upload className="w-4 h-4" />
                Carica foto
              </Button>
              <p className="text-xs text-gray-500 mt-2">JPG, PNG o GIF. Max 2MB</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card className="mb-6 border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg">Informazioni personali</CardTitle>
          <CardDescription>I tuoi dati di contatto</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome</Label>
              <Input
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cognome">Cognome</Label>
              <Input
                id="cognome"
                value={cognome}
                onChange={(e) => setCognome(e.target.value)}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="telefono">Telefono</Label>
              <Input
                id="telefono"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Company Information */}
      <Card className="mb-6 border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg">Dati aziendali</CardTitle>
          <CardDescription>Informazioni sulla tua azienda</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="ragioneSociale">Ragione sociale</Label>
            <Input
              id="ragioneSociale"
              value={ragioneSociale}
              onChange={(e) => setRagioneSociale(e.target.value)}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="partitaIva">Partita IVA</Label>
              <Input
                id="partitaIva"
                value={partitaIva}
                onChange={(e) => setPartitaIva(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="codiceFiscale">Codice Fiscale</Label>
              <Input
                id="codiceFiscale"
                value={codiceFiscale}
                onChange={(e) => setCodiceFiscale(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="sedeLegale">Sede legale</Label>
            <Input
              id="sedeLegale"
              value={sedeLegale}
              onChange={(e) => setSedeLegale(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="bg-indigo-600 hover:bg-indigo-700 gap-2"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : saved ? (
            <Check className="w-4 h-4" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saved ? 'Salvato!' : 'Salva modifiche'}
        </Button>
      </div>
    </div>
  );
};

export default DatiPersonaliPage;
