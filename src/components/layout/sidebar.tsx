"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MapPin,
  Zap,
  TrendingUp,
  Bell,
  FileText,
  Users,
  Building2,
  Settings,
  Bot,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/auth-context";
import { useLanguage } from "@/contexts/language-context";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  const isPhi2Admin = user?.role === "phi2_admin";
  const isAdmin = user?.role === "phi2_admin" || user?.role === "client_admin";

  const navItems = [
    {
      href: "/dashboard",
      icon: LayoutDashboard,
      label: t("dashboard"),
      show: true,
    },
    {
      href: "/locations",
      icon: MapPin,
      label: t("locations"),
      show: true,
    },
    {
      href: "/consumption",
      icon: Zap,
      label: t("consumption"),
      show: true,
    },
    {
      href: "/market-prices",
      icon: TrendingUp,
      label: t("marketPrices"),
      show: true,
    },
    {
      href: "/alerts",
      icon: Bell,
      label: t("alerts"),
      show: true,
    },
    {
      href: "/invoices",
      icon: FileText,
      label: t("invoices"),
      show: true,
    },
    {
      href: "/ai-assistant",
      icon: Bot,
      label: t("aiAssistant"),
      show: true,
    },
    {
      href: "/users",
      icon: Users,
      label: t("users"),
      show: isAdmin,
    },
    {
      href: "/tenants",
      icon: Building2,
      label: t("tenants"),
      show: isPhi2Admin,
    },
    {
      href: "/settings",
      icon: Settings,
      label: t("settings"),
      show: true,
    },
  ];

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-slate-900 text-white transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-slate-700 px-4">
          {!collapsed && (
            <Link href="/dashboard" className="flex items-center gap-2">
              <Zap className="h-8 w-8 text-green-400" />
              <span className="text-xl font-bold">BAE</span>
            </Link>
          )}
          {collapsed && (
            <Link href="/dashboard" className="mx-auto">
              <Zap className="h-8 w-8 text-green-400" />
            </Link>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-2">
          {navItems
            .filter((item) => item.show)
            .map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-green-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
        </nav>

        {/* User section */}
        <div className="border-t border-slate-700 p-2">
          {!collapsed && user && (
            <div className="mb-2 rounded-lg bg-slate-800 p-3">
              <p className="text-sm font-medium">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-slate-400">{user.email}</p>
              <p className="mt-1 text-xs text-green-400">
                {user.role === "phi2_admin"
                  ? t("phi2Admin")
                  : user.role === "client_admin"
                  ? t("clientAdmin")
                  : user.role === "manager"
                  ? t("manager")
                  : t("viewer")}
              </p>
            </div>
          )}
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start text-slate-300 hover:bg-slate-800 hover:text-white",
              collapsed && "justify-center"
            )}
            onClick={logout}
          >
            <LogOut className="h-5 w-5" />
            {!collapsed && <span className="ml-3">{t("logout")}</span>}
          </Button>
        </div>

        {/* Toggle button */}
        <button
          onClick={onToggle}
          className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border border-slate-600 bg-slate-800 text-slate-300 hover:bg-slate-700"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>
    </aside>
  );
}
