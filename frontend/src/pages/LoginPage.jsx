import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { HelpCircle, Eye, EyeOff, User, Key, Mail, Phone, Building2, FileText, ArrowRight, Check } from 'lucide-react';
import { companyData } from '../data/mockData';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [activeTab, setActiveTab] = useState('login');
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Registration form state
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regError, setRegError] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Validation states
  const [loginEmailTouched, setLoginEmailTouched] = useState(false);
  const [loginPasswordTouched, setLoginPasswordTouched] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    
    if (!loginEmail || !loginPassword) {
      setLoginError('Compila tutti i campi');
      return;
    }

    setIsLoading(true);
    try {
      await login(loginEmail, loginPassword, rememberMe);
      navigate('/dashboard');
    } catch (error) {
      setLoginError(error.message || 'Errore durante il login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegError('');

    if (!regEmail || !regPhone || !regPassword || !regConfirmPassword) {
      setRegError('Compila tutti i campi');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setRegError('Le password non coincidono');
      return;
    }

    if (!acceptTerms) {
      setRegError('Devi accettare i Termini di Servizio');
      return;
    }

    setIsLoading(true);
    try {
      await register({ email: regEmail, phone: regPhone, password: regPassword });
      navigate('/dashboard');
    } catch (error) {
      setRegError(error.message || 'Errore durante la registrazione');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col">
        {/* Header */}
        <header className="p-6 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold">
              <span className="text-gray-800">Sepa</span>
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Flow</span>
              <span className="text-gray-400 text-lg">.it</span>
            </span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link
              to="/about"
              className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
            >
              Cos'è SepaFlow?
            </Link>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 border-gray-300"
              onClick={() => window.open('mailto:supporto@torresistudio.it', '_blank')}
            >
              <HelpCircle className="w-4 h-4" />
              Supporto
            </Button>
          </nav>
        </header>

        {/* Form Container */}
        <div className="flex-1 flex items-start justify-center px-8 pt-8 pb-16">
          <div className="w-full max-w-md">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-gray-100 p-1 rounded-lg">
                <TabsTrigger 
                  value="login" 
                  className="data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm rounded-md"
                >
                  Accedi
                </TabsTrigger>
                <TabsTrigger 
                  value="register"
                  className="data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm rounded-md"
                >
                  Registrati
                </TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login" className="mt-0">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="text-gray-700 text-sm">Email</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="login-email"
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        onBlur={() => setLoginEmailTouched(true)}
                        className="pl-10 h-12 border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        placeholder="inserisci la tua email"
                      />
                    </div>
                    {loginEmailTouched && !loginEmail && (
                      <p className="text-red-500 text-xs">Campo obbligatorio</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-gray-700 text-sm">Password</Label>
                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        onBlur={() => setLoginPasswordTouched(true)}
                        className="pl-10 pr-10 h-12 border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        placeholder="inserisci la password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {loginPasswordTouched && !loginPassword && (
                      <p className="text-red-500 text-xs">Campo obbligatorio</p>
                    )}
                    <Link
                      to="/forgot-password"
                      className="text-indigo-600 hover:text-indigo-700 text-sm inline-block"
                    >
                      Ho dimenticato la password
                    </Link>
                  </div>

                  {loginError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                      {loginError}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-12 bg-gray-600 hover:bg-gray-700 text-white flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <ArrowRight className="w-5 h-5" />
                        Accedi
                      </>
                    )}
                  </Button>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={setRememberMe}
                    />
                    <Label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">
                      Ricorda l'accesso
                    </Label>
                  </div>
                </form>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register" className="mt-0">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Inserisci i tuoi dati</h3>
                </div>
                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="reg-email" className="text-gray-700 text-sm">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="reg-email"
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="pl-10 h-12 border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        placeholder="inserisci la tua email"
                      />
                    </div>
                    <p className="text-xs text-gray-500">Questa sarà la mail con cui farai l'accesso al portale SepaFlow.</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reg-phone" className="text-gray-700 text-sm">Numero di telefono</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="reg-phone"
                        type="tel"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        className="pl-10 h-12 border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        placeholder="+39 xxx xxx xxxx"
                      />
                    </div>
                    <p className="text-xs text-gray-500">Questo numero verrà usato solo dal supporto di {companyData.shortName}.</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reg-password" className="text-gray-700 text-sm">Password</Label>
                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="reg-password"
                        type={showRegPassword ? 'text' : 'password'}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="pl-10 pr-10 h-12 border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        placeholder="crea una password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showRegPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reg-confirm" className="text-gray-700 text-sm">Conferma password</Label>
                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="reg-confirm"
                        type="password"
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        className="pl-10 h-12 border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                        placeholder="conferma la password"
                      />
                    </div>
                  </div>

                  {regError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                      {regError}
                    </div>
                  )}

                  <p className="text-xs text-gray-500">
                    Cliccando il tasto "Procedi" accetti i{' '}
                    <a href="#" className="text-indigo-600 hover:underline">Termini di Servizio</a>
                  </p>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'Procedi'
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {/* Powered by */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-xs text-gray-400">powered by</p>
              <p className="text-sm font-bold text-gray-700 flex items-center gap-1">
                <span className="text-indigo-600">*</span> {companyData.shortName}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 items-center justify-center p-12 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-300 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-lg">
          {/* Illustration */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {/* Bank Icon */}
            <div className="bg-amber-200/90 p-6 rounded-2xl shadow-lg transform -rotate-6">
              <Building2 className="w-12 h-12 text-amber-700" />
            </div>
            
            {/* Arrow */}
            <svg className="w-16 h-16 text-pink-300" viewBox="0 0 100 100" fill="none">
              <path d="M20 50 Q 50 20 80 50" stroke="currentColor" strokeWidth="4" fill="none" />
              <path d="M70 45 L 80 50 L 75 60" stroke="currentColor" strokeWidth="4" fill="none" />
            </svg>

            {/* Codes Icon */}
            <div className="bg-amber-200/90 p-6 rounded-2xl shadow-lg transform rotate-6">
              <div className="grid grid-cols-3 gap-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-3 h-3 bg-amber-700 rounded-full" />
                ))}
              </div>
            </div>
          </div>

          {/* Arrow down */}
          <div className="flex justify-center mb-8">
            <svg className="w-16 h-20 text-pink-300" viewBox="0 0 100 120" fill="none">
              <path d="M50 10 Q 30 60 50 110" stroke="currentColor" strokeWidth="4" fill="none" />
              <path d="M45 100 L 50 110 L 55 100" stroke="currentColor" strokeWidth="4" fill="none" />
            </svg>
          </div>

          {/* XML File Icon */}
          <div className="flex justify-center mb-12">
            <div className="bg-white/90 p-6 rounded-2xl shadow-lg flex items-center gap-4">
              <FileText className="w-10 h-10 text-gray-600" />
              <span className="text-pink-500 font-bold text-lg">.XML</span>
            </div>
          </div>

          {/* Tagline */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              Inizia ora a risparmiare<br />tempo sui bonifici.
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
