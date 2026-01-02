"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { Language } from "@/types";

// Translation strings
const translations = {
  de: {
    // Navigation
    dashboard: "Dashboard",
    locations: "Standorte",
    consumption: "Verbrauch",
    marketPrices: "Marktpreise",
    alerts: "Alarme",
    invoices: "Rechnungen",
    users: "Benutzer",
    tenants: "Mandanten",
    settings: "Einstellungen",
    aiAssistant: "KI-Assistent",

    // Auth
    login: "Anmelden",
    logout: "Abmelden",
    email: "E-Mail",
    password: "Passwort",
    forgotPassword: "Passwort vergessen?",
    resetPassword: "Passwort zurücksetzen",

    // Dashboard
    totalConsumption: "Gesamtverbrauch",
    totalCost: "Gesamtkosten",
    consumptionPerSqm: "Verbrauch pro m²",
    budgetVariance: "Budgetabweichung",
    currentPrice: "Aktueller Preis",
    activeAlerts: "Aktive Alarme",
    last24Hours: "Letzte 24 Stunden",
    last7Days: "Letzte 7 Tage",
    last30Days: "Letzte 30 Tage",

    // Common
    save: "Speichern",
    cancel: "Abbrechen",
    delete: "Löschen",
    edit: "Bearbeiten",
    add: "Hinzufügen",
    search: "Suchen",
    filter: "Filtern",
    export: "Exportieren",
    upload: "Hochladen",
    download: "Herunterladen",
    status: "Status",
    actions: "Aktionen",
    name: "Name",
    description: "Beschreibung",
    date: "Datum",
    amount: "Betrag",
    type: "Typ",
    enabled: "Aktiviert",
    disabled: "Deaktiviert",
    all: "Alle",
    none: "Keine",
    yes: "Ja",
    no: "Nein",
    loading: "Laden...",
    noData: "Keine Daten verfügbar",

    // Alerts
    alertRules: "Alarmregeln",
    alertHistory: "Alarmverlauf",
    priceAlert: "Preisalarm",
    budgetAlert: "Budgetalarm",
    consumptionAlert: "Verbrauchsalarm",
    threshold: "Schwellenwert",
    acknowledge: "Bestätigen",
    acknowledged: "Bestätigt",
    pending: "Ausstehend",

    // Invoices
    invoiceNumber: "Rechnungsnummer",
    supplier: "Lieferant",
    period: "Zeitraum",
    verified: "Verifiziert",
    disputed: "Angefochten",
    uploadInvoice: "Rechnung hochladen",
    verifyInvoice: "Rechnung prüfen",

    // Users
    firstName: "Vorname",
    lastName: "Nachname",
    role: "Rolle",
    admin: "Administrator",
    manager: "Manager",
    viewer: "Betrachter",
    active: "Aktiv",
    inactive: "Inaktiv",
    lastLogin: "Letzte Anmeldung",

    // Locations
    address: "Adresse",
    country: "Land",
    region: "Region",
    squareMeters: "Quadratmeter",
    meterId: "Zähler-ID",
    monthlyBudget: "Monatsbudget",

    // Market
    epexSpot: "EPEX SPOT",
    dayAhead: "Day-Ahead",
    priceHistory: "Preisverlauf",
    eurPerMwh: "€/MWh",

    // File upload
    selectFile: "Datei auswählen",
    dragAndDrop: "Datei hierher ziehen",
    supportedFormats: "Unterstützte Formate",
    fileSize: "Dateigröße",
    processing: "Verarbeitung...",
    uploadSuccess: "Upload erfolgreich",
    uploadError: "Upload fehlgeschlagen",

    // Roles
    phi2Admin: "Phi2 Administrator",
    clientAdmin: "Mandanten-Administrator",

    // Misc
    welcome: "Willkommen",
    overview: "Übersicht",
    details: "Details",
    configuration: "Konfiguration",
    notifications: "Benachrichtigungen",
    language: "Sprache",
    german: "Deutsch",
    english: "Englisch",
  },
  en: {
    // Navigation
    dashboard: "Dashboard",
    locations: "Locations",
    consumption: "Consumption",
    marketPrices: "Market Prices",
    alerts: "Alerts",
    invoices: "Invoices",
    users: "Users",
    tenants: "Tenants",
    settings: "Settings",
    aiAssistant: "AI Assistant",

    // Auth
    login: "Login",
    logout: "Logout",
    email: "Email",
    password: "Password",
    forgotPassword: "Forgot password?",
    resetPassword: "Reset password",

    // Dashboard
    totalConsumption: "Total Consumption",
    totalCost: "Total Cost",
    consumptionPerSqm: "Consumption per m²",
    budgetVariance: "Budget Variance",
    currentPrice: "Current Price",
    activeAlerts: "Active Alerts",
    last24Hours: "Last 24 Hours",
    last7Days: "Last 7 Days",
    last30Days: "Last 30 Days",

    // Common
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    search: "Search",
    filter: "Filter",
    export: "Export",
    upload: "Upload",
    download: "Download",
    status: "Status",
    actions: "Actions",
    name: "Name",
    description: "Description",
    date: "Date",
    amount: "Amount",
    type: "Type",
    enabled: "Enabled",
    disabled: "Disabled",
    all: "All",
    none: "None",
    yes: "Yes",
    no: "No",
    loading: "Loading...",
    noData: "No data available",

    // Alerts
    alertRules: "Alert Rules",
    alertHistory: "Alert History",
    priceAlert: "Price Alert",
    budgetAlert: "Budget Alert",
    consumptionAlert: "Consumption Alert",
    threshold: "Threshold",
    acknowledge: "Acknowledge",
    acknowledged: "Acknowledged",
    pending: "Pending",

    // Invoices
    invoiceNumber: "Invoice Number",
    supplier: "Supplier",
    period: "Period",
    verified: "Verified",
    disputed: "Disputed",
    uploadInvoice: "Upload Invoice",
    verifyInvoice: "Verify Invoice",

    // Users
    firstName: "First Name",
    lastName: "Last Name",
    role: "Role",
    admin: "Administrator",
    manager: "Manager",
    viewer: "Viewer",
    active: "Active",
    inactive: "Inactive",
    lastLogin: "Last Login",

    // Locations
    address: "Address",
    country: "Country",
    region: "Region",
    squareMeters: "Square Meters",
    meterId: "Meter ID",
    monthlyBudget: "Monthly Budget",

    // Market
    epexSpot: "EPEX SPOT",
    dayAhead: "Day-Ahead",
    priceHistory: "Price History",
    eurPerMwh: "€/MWh",

    // File upload
    selectFile: "Select File",
    dragAndDrop: "Drag and drop file here",
    supportedFormats: "Supported formats",
    fileSize: "File size",
    processing: "Processing...",
    uploadSuccess: "Upload successful",
    uploadError: "Upload failed",

    // Roles
    phi2Admin: "Phi2 Administrator",
    clientAdmin: "Client Administrator",

    // Misc
    welcome: "Welcome",
    overview: "Overview",
    details: "Details",
    configuration: "Configuration",
    notifications: "Notifications",
    language: "Language",
    german: "German",
    english: "English",
  },
};

type TranslationKey = keyof (typeof translations)["de"];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("de");

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => {
      return translations[language][key] || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
