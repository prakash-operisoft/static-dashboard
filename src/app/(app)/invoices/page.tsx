"use client";

import React, { useState } from "react";
import {
  FileText,
  Upload,
  Download,
  Eye,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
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
import { mockInvoices, mockLocations } from "@/data/mock-data";
import { formatCurrency, formatNumber, formatDate } from "@/lib/utils";

export default function InvoicesPage() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const canUpload = user?.role !== "viewer";

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "disputed":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <Badge variant="success">{t("verified")}</Badge>;
      case "disputed":
        return <Badge variant="destructive">{t("disputed")}</Badge>;
      default:
        return <Badge variant="warning">{t("pending")}</Badge>;
    }
  };

  const locationOptions = mockLocations.map((loc) => ({
    value: loc.id,
    label: loc.name,
  }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadFile(e.target.files[0]);
    }
  };

  // Calculate totals
  const totalAmount = mockInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
  const totalConsumption = mockInvoices.reduce(
    (sum, inv) => sum + inv.consumptionKwh,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("invoices")}</h1>
          <p className="text-slate-500">
            {mockInvoices.length} {language === "de" ? "Rechnungen" : "invoices"}
          </p>
        </div>
        {canUpload && (
          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                {t("uploadInvoice")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("uploadInvoice")}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("locations")}</label>
                  <Select options={locationOptions} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("invoiceNumber")}</label>
                    <Input placeholder="2026-01-001" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("supplier")}</label>
                    <Input placeholder="E.ON Energie" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      {language === "de" ? "Zeitraum von" : "Period from"}
                    </label>
                    <Input type="date" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      {language === "de" ? "Zeitraum bis" : "Period to"}
                    </label>
                    <Input type="date" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("amount")} (€)</label>
                    <Input type="number" placeholder="10000" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      {language === "de" ? "Verbrauch (kWh)" : "Consumption (kWh)"}
                    </label>
                    <Input type="number" placeholder="50000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("selectFile")}</label>
                  <div className="rounded-lg border-2 border-dashed border-slate-200 p-6 text-center">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="hidden"
                      id="invoice-upload"
                    />
                    <label
                      htmlFor="invoice-upload"
                      className="cursor-pointer text-slate-500 hover:text-slate-700"
                    >
                      <FileText className="mx-auto mb-2 h-8 w-8" />
                      <p>{t("dragAndDrop")}</p>
                      <p className="mt-1 text-xs">{t("supportedFormats")}: PDF</p>
                    </label>
                    {uploadFile && (
                      <p className="mt-2 text-sm text-green-600">{uploadFile.name}</p>
                    )}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsUploadDialogOpen(false)}
                >
                  {t("cancel")}
                </Button>
                <Button onClick={() => setIsUploadDialogOpen(false)}>
                  {t("upload")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">
              {language === "de" ? "Gesamtbetrag" : "Total Amount"}
            </p>
            <p className="text-2xl font-bold">{formatCurrency(totalAmount)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">
              {language === "de" ? "Gesamtverbrauch" : "Total Consumption"}
            </p>
            <p className="text-2xl font-bold">
              {formatNumber(totalConsumption, 0)} kWh
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-slate-500">
              {language === "de" ? "Durchschnittspreis" : "Average Price"}
            </p>
            <p className="text-2xl font-bold">
              {formatNumber((totalAmount / totalConsumption) * 1000)} €/MWh
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            {language === "de" ? "Rechnungsübersicht" : "Invoice Overview"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("invoiceNumber")}</TableHead>
                <TableHead>{t("locations")}</TableHead>
                <TableHead>{t("supplier")}</TableHead>
                <TableHead>{t("period")}</TableHead>
                <TableHead className="text-right">{t("amount")}</TableHead>
                <TableHead className="text-right">
                  {language === "de" ? "Verbrauch" : "Consumption"}
                </TableHead>
                <TableHead>{t("status")}</TableHead>
                <TableHead className="text-right">{t("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInvoices.map((invoice) => {
                const location = mockLocations.find(
                  (l) => l.id === invoice.locationId
                );
                return (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">
                      {invoice.invoiceNumber}
                    </TableCell>
                    <TableCell>{location?.name || "-"}</TableCell>
                    <TableCell>{invoice.supplier}</TableCell>
                    <TableCell>
                      {formatDate(invoice.periodStart)} -{" "}
                      {formatDate(invoice.periodEnd)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(invoice.totalAmount)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatNumber(invoice.consumptionKwh, 0)} kWh
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(invoice.status)}
                        {getStatusBadge(invoice.status)}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                        {canUpload && invoice.status === "pending" && (
                          <Button variant="outline" size="sm">
                            {t("verifyInvoice")}
                          </Button>
                        )}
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
