// User roles
export type UserRole = "phi2_admin" | "client_admin" | "manager" | "viewer";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  tenantId: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  settings: Record<string, unknown>;
  createdAt: string;
}

export interface Location {
  id: string;
  tenantId: string;
  name: string;
  address: string;
  country: string;
  region: string;
  squareMeters?: number;
  productionCapacity?: number;
  meterId: string;
  monthlyBudget: number;
  createdAt: string;
}

export interface ConsumptionData {
  id: string;
  locationId: string;
  meterId: string;
  timestamp: string;
  energyConsumedKwh: number;
  energyDeliveredKwh: number;
  reactiveEnergyConsumedKvarh: number;
  reactiveEnergyDeliveredKvarh: number;
  status: "W" | "E"; // W = valid, E = estimated
}

export interface MarketPrice {
  id: string;
  timestamp: string;
  market: string;
  productType: string;
  priceEurMwh: number;
  volume: number;
}

export interface AlertRule {
  id: string;
  tenantId: string;
  userId: string;
  name: string;
  alertType: "price" | "consumption" | "budget";
  thresholdMin?: number;
  thresholdMax?: number;
  notificationChannels: string[];
  enabled: boolean;
  createdAt: string;
}

export interface Alert {
  id: string;
  tenantId: string;
  userId: string;
  alertRuleId: string;
  title: string;
  message: string;
  severity: "info" | "warning" | "critical";
  triggeredAt: string;
  acknowledged: boolean;
  acknowledgedAt?: string;
}

export interface Invoice {
  id: string;
  tenantId: string;
  locationId: string;
  invoiceNumber: string;
  supplier: string;
  commodity: "power" | "gas";
  periodStart: string;
  periodEnd: string;
  totalAmount: number;
  consumptionKwh: number;
  fileUrl: string;
  status: "pending" | "verified" | "disputed";
  createdAt: string;
}

export interface DashboardKPIs {
  totalConsumptionKwh: number;
  totalCostEur: number;
  consumptionPerSqm: number;
  consumptionPerUnit?: number;
  budgetVariance: number;
  currentMarketPrice: number;
  priceChange24h: number;
  activeAlerts: number;
}

export interface ChartDataPoint {
  timestamp: string;
  value: number;
  label?: string;
}

// Auth context
export interface AuthState {
  user: User | null;
  tenant: Tenant | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Language
export type Language = "de" | "en";
