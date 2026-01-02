"use client";

import React, { useState } from "react";
import { TrendingUp, TrendingDown, RefreshCw, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PriceChart } from "@/components/dashboard/price-chart";
import { useLanguage } from "@/contexts/language-context";
import { generateMockMarketPrices } from "@/data/mock-data";
import { formatNumber, formatDateTime } from "@/lib/utils";

export default function MarketPricesPage() {
  const { t, language } = useLanguage();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const priceData = generateMockMarketPrices(7);
  const currentPrice = priceData[priceData.length - 1];
  const previousPrice = priceData[priceData.length - 5];
  const priceChange = currentPrice
    ? ((currentPrice.priceEurMwh - previousPrice.priceEurMwh) /
        previousPrice.priceEurMwh) *
      100
    : 0;

  // Calculate daily stats
  const today = new Date();
  const todayPrices = priceData.filter((p) => {
    const d = new Date(p.timestamp);
    return d.toDateString() === today.toDateString();
  });

  const avgPrice =
    todayPrices.reduce((sum, p) => sum + p.priceEurMwh, 0) / todayPrices.length || 0;
  const minPrice = Math.min(...todayPrices.map((p) => p.priceEurMwh)) || 0;
  const maxPrice = Math.max(...todayPrices.map((p) => p.priceEurMwh)) || 0;

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("marketPrices")}</h1>
          <p className="text-slate-500">
            {t("epexSpot")} {t("dayAhead")} - Germany
          </p>
        </div>
        <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
          <RefreshCw
            className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
          />
          {language === "de" ? "Aktualisieren" : "Refresh"}
        </Button>
      </div>

      {/* Current Price Card */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="md:col-span-2">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{t("currentPrice")}</p>
                <p className="text-4xl font-bold">
                  €{formatNumber(currentPrice?.priceEurMwh || 0)}/MWh
                </p>
                <div className="mt-2 flex items-center gap-2">
                  {priceChange > 0 ? (
                    <TrendingUp className="h-4 w-4 text-red-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-green-500" />
                  )}
                  <span
                    className={priceChange > 0 ? "text-red-500" : "text-green-500"}
                  >
                    {priceChange > 0 ? "+" : ""}
                    {formatNumber(priceChange)}%
                  </span>
                  <span className="text-slate-400">
                    {language === "de" ? "vs. vor 1h" : "vs. 1h ago"}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-sm text-slate-500">
                  <Clock className="h-4 w-4" />
                  {language === "de" ? "Aktualisiert alle 15 Min" : "Updates every 15 min"}
                </div>
                <Badge variant="success" className="mt-2">
                  Live
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">
              {language === "de" ? "Tagesdurchschnitt" : "Daily Average"}
            </p>
            <p className="text-2xl font-bold">€{formatNumber(avgPrice)}/MWh</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">
              {language === "de" ? "Tagesspanne" : "Daily Range"}
            </p>
            <p className="text-2xl font-bold">
              €{formatNumber(minPrice)} - €{formatNumber(maxPrice)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="chart">
        <TabsList>
          <TabsTrigger value="chart">
            {language === "de" ? "Diagramm" : "Chart"}
          </TabsTrigger>
          <TabsTrigger value="table">
            {language === "de" ? "Tabelle" : "Table"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chart">
          <PriceChart days={7} />
        </TabsContent>

        <TabsContent value="table">
          <Card>
            <CardHeader>
              <CardTitle>{t("priceHistory")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("date")}</TableHead>
                    <TableHead>Market</TableHead>
                    <TableHead>{t("type")}</TableHead>
                    <TableHead className="text-right">
                      {language === "de" ? "Preis (€/MWh)" : "Price (€/MWh)"}
                    </TableHead>
                    <TableHead className="text-right">
                      {language === "de" ? "Volumen (MWh)" : "Volume (MWh)"}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {priceData.slice(-50).reverse().map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{formatDateTime(item.timestamp)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.market}</Badge>
                      </TableCell>
                      <TableCell>{item.productType}</TableCell>
                      <TableCell className="text-right font-medium">
                        €{formatNumber(item.priceEurMwh)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(item.volume, 0)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
