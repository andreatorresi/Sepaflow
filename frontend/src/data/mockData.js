// Mock Data per SepaFlow.it
// Dati societari: Torresi & Associati S.r.l.

export const companyData = {
  name: "Torresi & Associati S.r.l.",
  shortName: "Torresi & Associati",
  sede: "Civitanova Marche (MC)",
  codiceFiscale: "02050980438",
  partitaIva: "02050980438",
  cciaa: "Camera di Commercio delle Marche al n° 02050980438",
  email: "info@torresistudio.it",
  phone: "+39 0733 123456",
  address: "Via Roma, 123 - 62012 Civitanova Marche (MC)"
};

export const mockUser = {
  id: "usr_001",
  email: "andrea.torresi@torresistudio.it",
  name: "Andrea Torresi",
  role: "Amministratore",
  company: "Torresi & Associati S.r.l.",
  avatar: null,
  lastLogin: "2025-01-09T10:30:00Z"
};

export const mockBankAccounts = [
  {
    id: "acc_001",
    bankName: "Banca Intesa Sanpaolo",
    iban: "IT60X0542411152000000123456",
    bic: "BCITITMM",
    balance: 125430.50,
    currency: "EUR",
    isDefault: true,
    status: "active"
  },
  {
    id: "acc_002",
    bankName: "UniCredit",
    iban: "IT40L0200811770000012345678",
    bic: "UNCRITM1",
    balance: 45230.00,
    currency: "EUR",
    isDefault: false,
    status: "active"
  },
  {
    id: "acc_003",
    bankName: "BNL - BNP Paribas",
    iban: "IT28W0100503400000000123456",
    bic: "BNLIITRR",
    balance: 78900.25,
    currency: "EUR",
    isDefault: false,
    status: "active"
  }
];

export const mockBeneficiaries = [
  {
    id: "ben_001",
    name: "Fornitore Alfa S.r.l.",
    iban: "IT60X0542411152000000654321",
    bic: "BCITITMM",
    address: "Via Milano, 45 - 20100 Milano",
    fiscalCode: "12345678901",
    category: "Fornitori"
  },
  {
    id: "ben_002",
    name: "Studio Legale Rossi",
    iban: "IT40L0200811770000098765432",
    bic: "UNCRITM1",
    address: "Piazza Duomo, 10 - 50100 Firenze",
    fiscalCode: "RSSMRA80A01H501Z",
    category: "Consulenti"
  },
  {
    id: "ben_003",
    name: "Agenzia Entrate",
    iban: "IT07X0100003245350008100001",
    bic: "BITAITRRENT",
    address: "Via Cristoforo Colombo, 426 - 00145 Roma",
    fiscalCode: "06363391001",
    category: "Enti"
  },
  {
    id: "ben_004",
    name: "INPS",
    iban: "IT47Y0100003245350010001001",
    bic: "BITAITRRENT",
    address: "Via Ciro il Grande, 21 - 00144 Roma",
    fiscalCode: "80078750587",
    category: "Enti"
  },
  {
    id: "ben_005",
    name: "Beta Consulting S.p.A.",
    iban: "IT28W0100503400000000789012",
    bic: "BNLIITRR",
    address: "Corso Vittorio Emanuele, 100 - 10100 Torino",
    fiscalCode: "98765432109",
    category: "Consulenti"
  }
];

export const mockTransfers = [
  {
    id: "trf_001",
    date: "2025-01-09",
    executionDate: "2025-01-10",
    beneficiary: "Fornitore Alfa S.r.l.",
    beneficiaryIban: "IT60X0542411152000000654321",
    amount: 15000.00,
    currency: "EUR",
    causale: "Fattura n. 2025/001 - Fornitura materiali",
    status: "completed",
    type: "SEPA",
    sourceAccount: "IT60X0542411152000000123456"
  },
  {
    id: "trf_002",
    date: "2025-01-08",
    executionDate: "2025-01-09",
    beneficiary: "Studio Legale Rossi",
    beneficiaryIban: "IT40L0200811770000098765432",
    amount: 3500.00,
    currency: "EUR",
    causale: "Consulenza legale dicembre 2024",
    status: "completed",
    type: "SEPA",
    sourceAccount: "IT60X0542411152000000123456"
  },
  {
    id: "trf_003",
    date: "2025-01-08",
    executionDate: "2025-01-15",
    beneficiary: "Agenzia Entrate",
    beneficiaryIban: "IT07X0100003245350008100001",
    amount: 8750.00,
    currency: "EUR",
    causale: "F24 - IVA IV trimestre 2024",
    status: "pending",
    type: "F24",
    sourceAccount: "IT40L0200811770000012345678"
  },
  {
    id: "trf_004",
    date: "2025-01-07",
    executionDate: "2025-01-07",
    beneficiary: "INPS",
    beneficiaryIban: "IT47Y0100003245350010001001",
    amount: 12300.00,
    currency: "EUR",
    causale: "Contributi dipendenti dicembre 2024",
    status: "completed",
    type: "F24",
    sourceAccount: "IT60X0542411152000000123456"
  },
  {
    id: "trf_005",
    date: "2025-01-06",
    executionDate: "2025-01-06",
    beneficiary: "Beta Consulting S.p.A.",
    beneficiaryIban: "IT28W0100503400000000789012",
    amount: 5200.00,
    currency: "EUR",
    causale: "Fattura n. 2024/089 - Servizi IT",
    status: "completed",
    type: "SEPA",
    sourceAccount: "IT28W0100503400000000123456"
  },
  {
    id: "trf_006",
    date: "2025-01-05",
    executionDate: "2025-01-20",
    beneficiary: "Fornitore Alfa S.r.l.",
    beneficiaryIban: "IT60X0542411152000000654321",
    amount: 22500.00,
    currency: "EUR",
    causale: "Fattura n. 2024/120 - Merce",
    status: "scheduled",
    type: "SEPA",
    sourceAccount: "IT60X0542411152000000123456"
  }
];

export const mockStats = {
  totalTransfersThisMonth: 45,
  totalAmountThisMonth: 187500.00,
  pendingTransfers: 3,
  scheduledTransfers: 5,
  completedTransfers: 37,
  savedTimeHours: 12.5
};

export const mockXmlBatches = [
  {
    id: "batch_001",
    name: "Bonifici_Gennaio_2025_Lotto1.xml",
    createdAt: "2025-01-09T09:30:00Z",
    transfersCount: 5,
    totalAmount: 46500.00,
    status: "exported",
    format: "SEPA CT"
  },
  {
    id: "batch_002",
    name: "F24_Gennaio_2025.xml",
    createdAt: "2025-01-08T14:20:00Z",
    transfersCount: 2,
    totalAmount: 21050.00,
    status: "exported",
    format: "F24"
  },
  {
    id: "batch_003",
    name: "Bonifici_Dicembre_2024_Lotto3.xml",
    createdAt: "2024-12-28T11:00:00Z",
    transfersCount: 8,
    totalAmount: 78200.00,
    status: "exported",
    format: "SEPA CT"
  }
];

export const transferStatuses = {
  pending: { label: "In attesa", color: "bg-yellow-100 text-yellow-800" },
  scheduled: { label: "Programmato", color: "bg-blue-100 text-blue-800" },
  completed: { label: "Completato", color: "bg-green-100 text-green-800" },
  failed: { label: "Fallito", color: "bg-red-100 text-red-800" },
  cancelled: { label: "Annullato", color: "bg-gray-100 text-gray-800" }
};
