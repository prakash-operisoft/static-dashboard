"use client";

import React from "react";
import { Zap, Euro, SquareStack, TrendingUp, Bell, Target } from "lucide-react";
import { KPICard } from "@/components/dashboard/kpi-card";
import { ConsumptionChart } from "@/components/dashboard/consumption-chart";
import { PriceChart } from "@/components/dashboard/price-chart";
import { AlertsWidget } from "@/components/dashboard/alerts-widget";
import { useLanguage } from "@/contexts/language-context";
import { useAuth } from "@/contexts/auth-context";
import { mockDashboardKPIs } from "@/data/mock-data";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function DashboardPage() {
  const { t } = useLanguage();
  const { user, tenant } = useAuth();

  const kpis = mockDashboardKPIs;

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl font-bold">
          {t("welcome")}, {user?.firstName}!
        </h1>
        <p className="text-slate-500">
          {tenant?.name || "Phi2 Platform"} - {t("overview")}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KPICard
          title={t("totalConsumption")}
          value={`${formatNumber(kpis.totalConsumptionKwh, 0)} kWh`}
          change={5.2}
          changeLabel={t("last30Days")}
          icon={<Zap className="h-6 w-6 text-green-600" />}
          trend="up"
          trendPositive={false}
        />
        <KPICard
          title={t("totalCost")}
          value={formatCurrency(kpis.totalCostEur)}
          change={8.1}
          changeLabel={t("last30Days")}
          icon={<Euro className="h-6 w-6 text-blue-600" />}
          trend="up"
          trendPositive={false}
        />
        <KPICard
          title={t("consumptionPerSqm")}
          value={`${formatNumber(kpis.consumptionPerSqm)} kWh/m²`}
          change={-2.3}
          changeLabel={t("last30Days")}
          icon={<SquareStack className="h-6 w-6 text-purple-600" />}
          trend="down"
          trendPositive={true}
        />
        <KPICard
          title={t("currentPrice")}
          value={`${formatNumber(kpis.currentMarketPrice)} €/MWh`}
          change={kpis.priceChange24h}
          changeLabel={t("last24Hours")}
          icon={<TrendingUp className="h-6 w-6 text-orange-600" />}
          trend={kpis.priceChange24h > 0 ? "up" : "down"}
          trendPositive={kpis.priceChange24h < 0}
        />
        <KPICard
          title={t("budgetVariance")}
          value={`${kpis.budgetVariance > 0 ? "+" : ""}${formatNumber(kpis.budgetVariance)}%`}
          icon={<Target className="h-6 w-6 text-teal-600" />}
          trend={kpis.budgetVariance > 0 ? "up" : "down"}
          trendPositive={kpis.budgetVariance < 0}
        />
        <KPICard
          title={t("activeAlerts")}
          value={kpis.activeAlerts.toString()}
          icon={<Bell className="h-6 w-6 text-red-600" />}
          trend={kpis.activeAlerts > 0 ? "up" : "neutral"}
          trendPositive={false}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ConsumptionChart />
        <PriceChart />
      </div>

      {/* Alerts Widget */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {/* Additional content can go here */}
        </div>
        <AlertsWidget />
      </div>
    </div>
  );
}
