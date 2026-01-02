"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language-context";
import { generateMockMarketPrices } from "@/data/mock-data";

interface PriceChartProps {
  days?: number;
}

export function PriceChart({ days = 2 }: PriceChartProps) {
  const { t, language } = useLanguage();

  const rawData = generateMockMarketPrices(days);

  // Aggregate to hourly data
  const hourlyData = rawData.reduce((acc, item) => {
    const date = new Date(item.timestamp);
    const hourKey = `${date.toLocaleDateString(language === "de" ? "de-DE" : "en-US", {
      month: "short",
      day: "numeric",
    })} ${date.getHours()}:00`;

    if (!acc[hourKey]) {
      acc[hourKey] = { time: hourKey, prices: [], count: 0 };
    }
    acc[hourKey].prices.push(item.priceEurMwh);
    acc[hourKey].count += 1;
    return acc;
  }, {} as Record<string, { time: string; prices: number[]; count: number }>);

  const chartData = Object.values(hourlyData)
    .map((item) => ({
      time: item.time,
      price: Math.round(item.prices.reduce((a, b) => a + b, 0) / item.prices.length),
    }))
    .slice(-48);

  const avgPrice =
    chartData.reduce((sum, item) => sum + item.price, 0) / chartData.length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {t("epexSpot")} {t("dayAhead")} ({t("eurPerMwh")})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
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
                domain={["auto", "auto"]}
                tickFormatter={(value) => `€${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`€${value}/MWh`, t("currentPrice")]}
              />
              <ReferenceLine
                y={avgPrice}
                stroke="#94a3b8"
                strokeDasharray="5 5"
                label={{
                  value: `Ø €${Math.round(avgPrice)}`,
                  position: "right",
                  fill: "#64748b",
                  fontSize: 12,
                }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
