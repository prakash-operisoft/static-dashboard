"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  trendPositive?: boolean;
}

export function KPICard({
  title,
  value,
  change,
  changeLabel,
  icon,
  trend = "neutral",
  trendPositive = true,
}: KPICardProps) {
  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="h-4 w-4" />;
    if (trend === "down") return <TrendingDown className="h-4 w-4" />;
    return <Minus className="h-4 w-4" />;
  };

  const getTrendColor = () => {
    if (trend === "neutral") return "text-slate-500";
    if (trend === "up") return trendPositive ? "text-green-600" : "text-red-600";
    return trendPositive ? "text-red-600" : "text-green-600";
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="mt-2 text-2xl font-bold">{value}</p>
            {change !== undefined && (
              <div className={cn("mt-2 flex items-center gap-1 text-sm", getTrendColor())}>
                {getTrendIcon()}
                <span>
                  {change > 0 ? "+" : ""}
                  {change.toFixed(1)}%
                </span>
                {changeLabel && (
                  <span className="text-slate-400">{changeLabel}</span>
                )}
              </div>
            )}
          </div>
          <div className="rounded-lg bg-slate-100 p-3">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}
