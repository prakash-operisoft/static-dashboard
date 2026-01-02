import type {
  User,
  Tenant,
  Location,
  ConsumptionData,
  MarketPrice,
  AlertRule,
  Alert,
  Invoice,
  DashboardKPIs,
} from "@/types";

// Mock Tenants
export const mockTenants: Tenant[] = [
  {
    id: "tenant-1",
    name: "Müller Manufacturing GmbH",
    email: "admin@mueller-mfg.de",
    settings: {},
    createdAt: "2025-01-15T10:00:00Z",
  },
  {
    id: "tenant-2",
    name: "Schmidt Logistics AG",
    email: "energy@schmidt-logistics.de",
    settings: {},
    createdAt: "2025-02-01T08:30:00Z",
  },
  {
    id: "tenant-3",
    name: "Weber Retail Group",
    email: "facilities@weber-retail.de",
    settings: {},
    createdAt: "2025-02-15T14:00:00Z",
  },
];

// Mock Users
export const mockUsers: User[] = [
  {
    id: "user-phi2",
    email: "admin@phi2.de",
    firstName: "System",
    lastName: "Administrator",
    role: "phi2_admin",
    tenantId: "phi2",
    isActive: true,
    lastLogin: "2026-01-02T08:00:00Z",
    createdAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "user-1",
    email: "hans.mueller@mueller-mfg.de",
    firstName: "Hans",
    lastName: "Müller",
    role: "client_admin",
    tenantId: "tenant-1",
    isActive: true,
    lastLogin: "2026-01-02T07:30:00Z",
    createdAt: "2025-01-15T10:30:00Z",
  },
  {
    id: "user-2",
    email: "petra.schmidt@mueller-mfg.de",
    firstName: "Petra",
    lastName: "Schmidt",
    role: "manager",
    tenantId: "tenant-1",
    isActive: true,
    lastLogin: "2026-01-01T16:00:00Z",
    createdAt: "2025-01-20T09:00:00Z",
  },
  {
    id: "user-3",
    email: "thomas.weber@mueller-mfg.de",
    firstName: "Thomas",
    lastName: "Weber",
    role: "viewer",
    tenantId: "tenant-1",
    isActive: true,
    lastLogin: "2025-12-30T11:00:00Z",
    createdAt: "2025-02-01T14:00:00Z",
  },
];

// Mock Locations
export const mockLocations: Location[] = [
  {
    id: "loc-1",
    tenantId: "tenant-1",
    name: "Hauptwerk München",
    address: "Industriestraße 45, 80939 München",
    country: "Germany",
    region: "Bavaria",
    squareMeters: 15000,
    productionCapacity: 50000,
    meterId: "51174247234",
    monthlyBudget: 45000,
    createdAt: "2025-01-15T11:00:00Z",
  },
  {
    id: "loc-2",
    tenantId: "tenant-1",
    name: "Lager Hamburg",
    address: "Hafenweg 12, 20457 Hamburg",
    country: "Germany",
    region: "Hamburg",
    squareMeters: 8000,
    meterId: "51174247235",
    monthlyBudget: 12000,
    createdAt: "2025-01-20T09:00:00Z",
  },
  {
    id: "loc-3",
    tenantId: "tenant-1",
    name: "Büro Berlin",
    address: "Alexanderplatz 1, 10178 Berlin",
    country: "Germany",
    region: "Berlin",
    squareMeters: 2500,
    meterId: "51174247236",
    monthlyBudget: 5000,
    createdAt: "2025-02-01T10:00:00Z",
  },
];

// Generate mock consumption data for the last 7 days (15-min intervals)
export function generateMockConsumptionData(
  locationId: string,
  days = 7
): ConsumptionData[] {
  const data: ConsumptionData[] = [];
  const now = new Date();
  const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

  for (let d = 0; d < days * 24 * 4; d++) {
    const timestamp = new Date(startDate.getTime() + d * 15 * 60 * 1000);
    const hour = timestamp.getHours();

    // Simulate realistic consumption patterns
    let baseConsumption = 50;
    if (hour >= 6 && hour < 18) {
      baseConsumption = 150 + Math.random() * 100; // Higher during work hours
    } else if (hour >= 18 && hour < 22) {
      baseConsumption = 80 + Math.random() * 40;
    } else {
      baseConsumption = 30 + Math.random() * 20; // Lower at night
    }

    data.push({
      id: `consumption-${locationId}-${d}`,
      locationId,
      meterId: "51174247234",
      timestamp: timestamp.toISOString(),
      energyConsumedKwh: baseConsumption,
      energyDeliveredKwh: Math.random() * 10,
      reactiveEnergyConsumedKvarh: baseConsumption * 0.1,
      reactiveEnergyDeliveredKvarh: Math.random() * 2,
      status: Math.random() > 0.05 ? "W" : "E",
    });
  }

  return data;
}

// Generate mock market prices
export function generateMockMarketPrices(days = 7): MarketPrice[] {
  const data: MarketPrice[] = [];
  const now = new Date();
  const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

  for (let d = 0; d < days * 24 * 4; d++) {
    const timestamp = new Date(startDate.getTime() + d * 15 * 60 * 1000);
    const hour = timestamp.getHours();

    // Simulate realistic price patterns
    let basePrice = 85;
    if (hour >= 8 && hour < 12) {
      basePrice = 120 + Math.random() * 40; // Morning peak
    } else if (hour >= 17 && hour < 21) {
      basePrice = 140 + Math.random() * 50; // Evening peak
    } else if (hour >= 0 && hour < 6) {
      basePrice = 50 + Math.random() * 20; // Night low
    } else {
      basePrice = 80 + Math.random() * 30;
    }

    data.push({
      id: `price-${d}`,
      timestamp: timestamp.toISOString(),
      market: "EPEX_SPOT_DE",
      productType: "day_ahead",
      priceEurMwh: basePrice,
      volume: 1000 + Math.random() * 500,
    });
  }

  return data;
}

// Mock Alert Rules
export const mockAlertRules: AlertRule[] = [
  {
    id: "rule-1",
    tenantId: "tenant-1",
    userId: "user-1",
    name: "Hoher Strompreis",
    alertType: "price",
    thresholdMax: 150,
    notificationChannels: ["email"],
    enabled: true,
    createdAt: "2025-01-20T10:00:00Z",
  },
  {
    id: "rule-2",
    tenantId: "tenant-1",
    userId: "user-1",
    name: "Niedriger Strompreis",
    alertType: "price",
    thresholdMin: 50,
    notificationChannels: ["email"],
    enabled: true,
    createdAt: "2025-01-20T10:05:00Z",
  },
  {
    id: "rule-3",
    tenantId: "tenant-1",
    userId: "user-1",
    name: "Budget Überschreitung",
    alertType: "budget",
    thresholdMax: 110,
    notificationChannels: ["email"],
    enabled: true,
    createdAt: "2025-01-25T14:00:00Z",
  },
];

// Mock Alerts
export const mockAlerts: Alert[] = [
  {
    id: "alert-1",
    tenantId: "tenant-1",
    userId: "user-1",
    alertRuleId: "rule-1",
    title: "Strompreis über 150 €/MWh",
    message:
      "Der aktuelle EPEX SPOT Preis liegt bei 165.50 €/MWh und überschreitet Ihren Schwellenwert von 150 €/MWh.",
    severity: "warning",
    triggeredAt: "2026-01-02T09:15:00Z",
    acknowledged: false,
  },
  {
    id: "alert-2",
    tenantId: "tenant-1",
    userId: "user-1",
    alertRuleId: "rule-2",
    title: "Günstiger Strompreis",
    message:
      "Der aktuelle EPEX SPOT Preis liegt bei 42.30 €/MWh - ein guter Zeitpunkt für energieintensive Prozesse.",
    severity: "info",
    triggeredAt: "2026-01-02T03:00:00Z",
    acknowledged: true,
    acknowledgedAt: "2026-01-02T07:30:00Z",
  },
  {
    id: "alert-3",
    tenantId: "tenant-1",
    userId: "user-1",
    alertRuleId: "rule-3",
    title: "Budget-Warnung: Hauptwerk München",
    message:
      "Die Energiekosten für Hauptwerk München haben 95% des Monatsbudgets erreicht.",
    severity: "critical",
    triggeredAt: "2026-01-01T18:00:00Z",
    acknowledged: false,
  },
];

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: "inv-1",
    tenantId: "tenant-1",
    locationId: "loc-1",
    invoiceNumber: "2025-12-001",
    supplier: "E.ON Energie Deutschland GmbH",
    commodity: "power",
    periodStart: "2025-12-01",
    periodEnd: "2025-12-31",
    totalAmount: 42850.0,
    consumptionKwh: 285670,
    fileUrl: "/invoices/2025-12-001.pdf",
    status: "verified",
    createdAt: "2026-01-05T10:00:00Z",
  },
  {
    id: "inv-2",
    tenantId: "tenant-1",
    locationId: "loc-2",
    invoiceNumber: "2025-12-002",
    supplier: "Vattenfall Europe Sales GmbH",
    commodity: "power",
    periodStart: "2025-12-01",
    periodEnd: "2025-12-31",
    totalAmount: 11250.0,
    consumptionKwh: 75000,
    fileUrl: "/invoices/2025-12-002.pdf",
    status: "pending",
    createdAt: "2026-01-06T14:30:00Z",
  },
  {
    id: "inv-3",
    tenantId: "tenant-1",
    locationId: "loc-1",
    invoiceNumber: "2025-11-001",
    supplier: "E.ON Energie Deutschland GmbH",
    commodity: "power",
    periodStart: "2025-11-01",
    periodEnd: "2025-11-30",
    totalAmount: 38920.0,
    consumptionKwh: 259470,
    fileUrl: "/invoices/2025-11-001.pdf",
    status: "verified",
    createdAt: "2025-12-05T09:00:00Z",
  },
];

// Mock Dashboard KPIs
export const mockDashboardKPIs: DashboardKPIs = {
  totalConsumptionKwh: 285670,
  totalCostEur: 42850,
  consumptionPerSqm: 19.04,
  consumptionPerUnit: 5.71,
  budgetVariance: -4.8,
  currentMarketPrice: 98.5,
  priceChange24h: 12.3,
  activeAlerts: 2,
};

// Get current user based on role for demo
export function getMockUserByRole(role: string): User {
  const roleMap: Record<string, User> = {
    phi2_admin: mockUsers[0],
    client_admin: mockUsers[1],
    manager: mockUsers[2],
    viewer: mockUsers[3],
  };
  return roleMap[role] || mockUsers[1];
}

// Get tenant for user
export function getMockTenantForUser(user: User): Tenant | null {
  if (user.role === "phi2_admin") {
    return null; // Phi2 admin sees all tenants
  }
  return mockTenants.find((t) => t.id === user.tenantId) || null;
}
