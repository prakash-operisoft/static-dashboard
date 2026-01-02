"use client";

import React from "react";
import { Bell, Globe, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import { useLanguage } from "@/contexts/language-context";
import { mockAlerts, mockLocations } from "@/data/mock-data";
import type { UserRole } from "@/types";

interface HeaderProps {
  sidebarCollapsed: boolean;
}

export function Header({ sidebarCollapsed }: HeaderProps) {
  const { user, tenant, switchRole } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const unacknowledgedAlerts = mockAlerts.filter((a) => !a.acknowledged).length;

  const roleOptions = [
    { value: "phi2_admin", label: t("phi2Admin") },
    { value: "client_admin", label: t("clientAdmin") },
    { value: "manager", label: t("manager") },
    { value: "viewer", label: t("viewer") },
  ];

  const languageOptions = [
    { value: "de", label: "Deutsch" },
    { value: "en", label: "English" },
  ];

  const locationOptions = [
    { value: "all", label: t("all") + " " + t("locations") },
    ...mockLocations.map((loc) => ({ value: loc.id, label: loc.name })),
  ];

  return (
    <header
      className={`fixed top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-6 transition-all duration-300 ${
        sidebarCollapsed ? "left-16" : "left-64"
      } right-0`}
    >
      <div className="flex items-center gap-4">
        {/* Location selector */}
        <Select
          options={locationOptions}
          defaultValue="all"
          className="w-48"
          aria-label={t("locations")}
        />
      </div>

      <div className="flex items-center gap-4">
        {/* Demo role switcher */}
        <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1">
          <User className="h-4 w-4 text-slate-500" />
          <Select
            options={roleOptions}
            value={user?.role || "client_admin"}
            onChange={(e) => switchRole(e.target.value as UserRole)}
            className="border-0 bg-transparent text-sm"
            aria-label={t("role")}
          />
        </div>

        {/* Language selector */}
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-slate-500" />
          <Select
            options={languageOptions}
            value={language}
            onChange={(e) => setLanguage(e.target.value as "de" | "en")}
            className="w-28"
            aria-label={t("language")}
          />
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unacknowledgedAlerts > 0 && (
            <Badge
              variant="destructive"
              className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs"
            >
              {unacknowledgedAlerts}
            </Badge>
          )}
        </Button>

        {/* Tenant info */}
        {tenant && (
          <div className="hidden text-right text-sm md:block">
            <p className="font-medium">{tenant.name}</p>
          </div>
        )}
      </div>
    </header>
  );
}
