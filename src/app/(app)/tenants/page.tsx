"use client";

import React, { useState } from "react";
import { Building2, Plus, Edit, Trash2, Search, Users, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/language-context";
import { useAuth } from "@/contexts/auth-context";
import { mockTenants, mockUsers, mockLocations } from "@/data/mock-data";
import { formatDate } from "@/lib/utils";

export default function TenantsPage() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const isPhi2Admin = user?.role === "phi2_admin";

  if (!isPhi2Admin) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center">
          <Shield className="mx-auto h-12 w-12 text-slate-300" />
          <h2 className="mt-4 text-lg font-medium">
            {language === "de" ? "Zugriff verweigert" : "Access Denied"}
          </h2>
          <p className="mt-2 text-slate-500">
            {language === "de"
              ? "Nur Phi2 Administratoren können Mandanten verwalten."
              : "Only Phi2 administrators can manage tenants."}
          </p>
        </div>
      </div>
    );
  }

  const filteredTenants = mockTenants.filter(
    (tenant) =>
      tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTenantStats = (tenantId: string) => {
    const users = mockUsers.filter((u) => u.tenantId === tenantId).length;
    const locations = mockLocations.filter((l) => l.tenantId === tenantId).length;
    return { users, locations };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("tenants")}</h1>
          <p className="text-slate-500">
            {filteredTenants.length} {language === "de" ? "Mandanten" : "tenants"}
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              {t("add")} {language === "de" ? "Mandant" : "Tenant"}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {language === "de" ? "Neuer Mandant" : "New Tenant"}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {language === "de" ? "Firmenname" : "Company Name"}
                </label>
                <Input placeholder="Musterfirma GmbH" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("email")}</label>
                <Input type="email" placeholder="kontakt@musterfirma.de" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {language === "de" ? "Admin E-Mail" : "Admin Email"}
                </label>
                <Input type="email" placeholder="admin@musterfirma.de" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {language === "de" ? "Admin Vorname" : "Admin First Name"}
                  </label>
                  <Input placeholder="Max" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {language === "de" ? "Admin Nachname" : "Admin Last Name"}
                  </label>
                  <Input placeholder="Mustermann" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                {t("cancel")}
              </Button>
              <Button onClick={() => setIsAddDialogOpen(false)}>{t("save")}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-100 p-3">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">
                  {language === "de" ? "Gesamt Mandanten" : "Total Tenants"}
                </p>
                <p className="text-2xl font-bold">{mockTenants.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-green-100 p-3">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">
                  {language === "de" ? "Gesamt Benutzer" : "Total Users"}
                </p>
                <p className="text-2xl font-bold">
                  {mockUsers.filter((u) => u.role !== "phi2_admin").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-purple-100 p-3">
                <Building2 className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">
                  {language === "de" ? "Gesamt Standorte" : "Total Locations"}
                </p>
                <p className="text-2xl font-bold">{mockLocations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder={`${t("search")}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{language === "de" ? "Firma" : "Company"}</TableHead>
                <TableHead>{t("email")}</TableHead>
                <TableHead className="text-center">{t("users")}</TableHead>
                <TableHead className="text-center">{t("locations")}</TableHead>
                <TableHead>
                  {language === "de" ? "Erstellt am" : "Created"}
                </TableHead>
                <TableHead className="text-right">{t("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTenants.map((tenant) => {
                const stats = getTenantStats(tenant.id);
                return (
                  <TableRow key={tenant.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-slate-400" />
                        <span className="font-medium">{tenant.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{tenant.email}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{stats.users}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{stats.locations}</Badge>
                    </TableCell>
                    <TableCell>{formatDate(tenant.createdAt)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
