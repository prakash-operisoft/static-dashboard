"use client";

import React, { useState } from "react";
import { MapPin, Plus, Edit, Trash2, Search } from "lucide-react";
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
import { mockLocations } from "@/data/mock-data";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function LocationsPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const isAdmin = user?.role === "phi2_admin" || user?.role === "client_admin";
  const canEdit = user?.role !== "viewer";

  const filteredLocations = mockLocations.filter(
    (loc) =>
      loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.meterId.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("locations")}</h1>
          <p className="text-slate-500">
            {filteredLocations.length} {t("locations")}
          </p>
        </div>
        {canEdit && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                {t("add")} {t("locations")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {t("add")} {t("locations")}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("name")}</label>
                  <Input placeholder="Standortname" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("address")}</label>
                  <Input placeholder="Straße, PLZ Stadt" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("country")}</label>
                    <Input placeholder="Deutschland" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("region")}</label>
                    <Input placeholder="Bayern" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("meterId")}</label>
                    <Input placeholder="51174247234" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("squareMeters")}</label>
                    <Input type="number" placeholder="1000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("monthlyBudget")} (€)</label>
                  <Input type="number" placeholder="10000" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  {t("cancel")}
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>
                  {t("save")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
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
                <TableHead>{t("name")}</TableHead>
                <TableHead>{t("address")}</TableHead>
                <TableHead>{t("meterId")}</TableHead>
                <TableHead className="text-right">{t("squareMeters")}</TableHead>
                <TableHead className="text-right">{t("monthlyBudget")}</TableHead>
                {canEdit && <TableHead className="text-right">{t("actions")}</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLocations.map((location) => (
                <TableRow key={location.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      <span className="font-medium">{location.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{location.address}</p>
                      <p className="text-xs text-slate-500">
                        {location.region}, {location.country}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{location.meterId}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {location.squareMeters
                      ? formatNumber(location.squareMeters, 0)
                      : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(location.monthlyBudget)}
                  </TableCell>
                  {canEdit && (
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        {isAdmin && (
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
