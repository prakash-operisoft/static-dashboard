"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language-context";
import { generateMockConsumptionData } from "@/data/mock-data";

interface ConsumptionChartProps {
  locationId?: string;
  days?: number;
}

export function ConsumptionChart({
  locationId = "loc-1",
  days = 7,
}: ConsumptionChartProps) {
  const { t, language } = useLanguage();

  const rawData = generateMockConsumptionData(locationId, days);

  // Aggregate to hourly data for better visualization
  const hourlyData = rawData.reduce((acc, item) => {
    const date = new Date(item.timestamp);
    const hourKey = `${date.toLocaleDateString(language === "de" ? "de-DE" : "en-US", {
      month: "short",
      day: "numeric",
    })} ${date.getHours()}:00`;

    if (!acc[hourKey]) {
      acc[hourKey] = { time: hourKey, consumption: 0, count: 0 };
    }
    acc[hourKey].consumption += item.energyConsumedKwh;
    acc[hourKey].count += 1;
    return acc;
  }, {} as Record<string, { time: string; consumption: number; count: number }>);

  const chartData = Object.values(hourlyData)
    .map((item) => ({
      time: item.time,
      consumption: Math.round(item.consumption),
    }))
    .slice(-48); // Last 48 hours

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("consumption")} (kWh)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`${value} kWh`, t("consumption")]}
              />
              <Area
                type="monotone"
                dataKey="consumption"
                stroke="#22c55e"
                strokeWidth={2}
                fill="url(#colorConsumption)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
