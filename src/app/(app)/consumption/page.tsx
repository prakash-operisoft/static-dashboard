"use client";

import React, { useState } from "react";
import { Upload, Download, Calendar, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { ConsumptionChart } from "@/components/dashboard/consumption-chart";
import { useLanguage } from "@/contexts/language-context";
import { useAuth } from "@/contexts/auth-context";
import { mockLocations, generateMockConsumptionData } from "@/data/mock-data";
import { formatNumber, formatDateTime } from "@/lib/utils";

export default function ConsumptionPage() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [selectedLocation, setSelectedLocation] = useState("loc-1");
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const canUpload = user?.role !== "viewer";

  const consumptionData = generateMockConsumptionData(selectedLocation, 1).slice(0, 50);

  const locationOptions = mockLocations.map((loc) => ({
    value: loc.id,
    label: loc.name,
  }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadFile(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("consumption")}</h1>
          <p className="text-slate-500">
            {language === "de"
              ? "Verbrauchsdaten und Analyse"
              : "Consumption data and analysis"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            {t("export")}
          </Button>
          {canUpload && (
            <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Upload className="mr-2 h-4 w-4" />
                  {t("upload")}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {language === "de"
                      ? "Verbrauchsdaten hochladen"
                      : "Upload Consumption Data"}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("locations")}</label>
                    <Select options={locationOptions} value={selectedLocation} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t("selectFile")}</label>
                    <div className="rounded-lg border-2 border-dashed border-slate-200 p-8 text-center">
                      <input
                        type="file"
                        accept=".csv,.xlsx,.xml"
                        onChange={handleFileChange}
                        className="hidden"
                        id="file-upload"
                      />
                      <label
                        htmlFor="file-upload"
                        className="cursor-pointer text-slate-500 hover:text-slate-700"
                      >
                        <Upload className="mx-auto mb-2 h-8 w-8" />
                        <p>{t("dragAndDrop")}</p>
                        <p className="mt-1 text-xs">
                          {t("supportedFormats")}: CSV, XLSX, MSCONS
                        </p>
                      </label>
                      {uploadFile && (
                        <p className="mt-2 text-sm text-green-600">
                          {uploadFile.name}
                        </p>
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
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="w-48">
              <Select
                options={locationOptions}
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-slate-400" />
              <Input type="date" className="w-40" />
              <span className="text-slate-400">-</span>
              <Input type="date" className="w-40" />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              {t("filter")}
            </Button>
          </div>
        </CardContent>
      </Card>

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
          <ConsumptionChart locationId={selectedLocation} days={7} />
        </TabsContent>

        <TabsContent value="table">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === "de" ? "Verbrauchsdaten (15-Min-Intervalle)" : "Consumption Data (15-min intervals)"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("date")}</TableHead>
                    <TableHead>{t("meterId")}</TableHead>
                    <TableHead className="text-right">
                      {language === "de" ? "Verbrauch (kWh)" : "Consumed (kWh)"}
                    </TableHead>
                    <TableHead className="text-right">
                      {language === "de" ? "Einspeisung (kWh)" : "Delivered (kWh)"}
                    </TableHead>
                    <TableHead className="text-right">
                      {language === "de" ? "Blindenergie (kvarh)" : "Reactive (kvarh)"}
                    </TableHead>
                    <TableHead>{t("status")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {consumptionData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{formatDateTime(item.timestamp)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.meterId}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(item.energyConsumedKwh)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(item.energyDeliveredKwh)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(item.reactiveEnergyConsumedKvarh)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={item.status === "W" ? "success" : "warning"}
                        >
                          {item.status === "W"
                            ? language === "de"
                              ? "Gültig"
                              : "Valid"
                            : language === "de"
                            ? "Geschätzt"
                            : "Estimated"}
                        </Badge>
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
