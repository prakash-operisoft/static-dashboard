"use client";

import React, { useState } from "react";
import {
  Bell,
  Plus,
  Edit,
  Trash2,
  Check,
  AlertTriangle,
  AlertCircle,
  Info,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select } from "@/components/ui/select";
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
import { useLanguage } from "@/contexts/language-context";
import { useAuth } from "@/contexts/auth-context";
import { mockAlertRules, mockAlerts } from "@/data/mock-data";
import { formatDateTime } from "@/lib/utils";

export default function AlertsPage() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [isAddRuleDialogOpen, setIsAddRuleDialogOpen] = useState(false);
  const [alerts, setAlerts] = useState(mockAlerts);

  const canEdit = user?.role !== "viewer";

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default:
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>;
      case "warning":
        return <Badge variant="warning">Warning</Badge>;
      default:
        return <Badge variant="info">Info</Badge>;
    }
  };

  const getAlertTypeBadge = (type: string) => {
    switch (type) {
      case "price":
        return <Badge variant="secondary">{t("priceAlert")}</Badge>;
      case "budget":
        return <Badge variant="secondary">{t("budgetAlert")}</Badge>;
      default:
        return <Badge variant="secondary">{t("consumptionAlert")}</Badge>;
    }
  };

  const handleAcknowledge = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === alertId
          ? { ...a, acknowledged: true, acknowledgedAt: new Date().toISOString() }
          : a
      )
    );
  };

  const alertTypeOptions = [
    { value: "price", label: t("priceAlert") },
    { value: "budget", label: t("budgetAlert") },
    { value: "consumption", label: t("consumptionAlert") },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("alerts")}</h1>
          <p className="text-slate-500">
            {alerts.filter((a) => !a.acknowledged).length}{" "}
            {language === "de" ? "unbestätigte Alarme" : "unacknowledged alerts"}
          </p>
        </div>
      </div>

      <Tabs defaultValue="history">
        <TabsList>
          <TabsTrigger value="history">{t("alertHistory")}</TabsTrigger>
          <TabsTrigger value="rules">{t("alertRules")}</TabsTrigger>
        </TabsList>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>{t("alertHistory")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`flex items-start gap-4 rounded-lg border p-4 ${
                      !alert.acknowledged ? "bg-slate-50" : ""
                    }`}
                  >
                    {getSeverityIcon(alert.severity)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{alert.title}</h4>
                        {getSeverityBadge(alert.severity)}
                        {!alert.acknowledged && (
                          <Badge variant="outline">{t("pending")}</Badge>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-slate-600">{alert.message}</p>
                      <p className="mt-2 text-xs text-slate-400">
                        {formatDateTime(alert.triggeredAt)}
                        {alert.acknowledged && alert.acknowledgedAt && (
                          <span className="ml-2">
                            • {t("acknowledged")}: {formatDateTime(alert.acknowledgedAt)}
                          </span>
                        )}
                      </p>
                    </div>
                    {!alert.acknowledged && canEdit && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleAcknowledge(alert.id)}
                      >
                        <Check className="mr-1 h-4 w-4" />
                        {t("acknowledge")}
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t("alertRules")}</CardTitle>
              {canEdit && (
                <Dialog
                  open={isAddRuleDialogOpen}
                  onOpenChange={setIsAddRuleDialogOpen}
                >
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      {t("add")}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>
                        {language === "de" ? "Neue Alarmregel" : "New Alert Rule"}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">{t("name")}</label>
                        <Input placeholder={language === "de" ? "Regelname" : "Rule name"} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">{t("type")}</label>
                        <Select options={alertTypeOptions} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">
                            {language === "de" ? "Min. Schwellenwert" : "Min Threshold"}
                          </label>
                          <Input type="number" placeholder="50" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">
                            {language === "de" ? "Max. Schwellenwert" : "Max Threshold"}
                          </label>
                          <Input type="number" placeholder="150" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">{t("enabled")}</label>
                        <Switch checked={true} />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setIsAddRuleDialogOpen(false)}
                      >
                        {t("cancel")}
                      </Button>
                      <Button onClick={() => setIsAddRuleDialogOpen(false)}>
                        {t("save")}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("name")}</TableHead>
                    <TableHead>{t("type")}</TableHead>
                    <TableHead>{t("threshold")}</TableHead>
                    <TableHead>{t("status")}</TableHead>
                    {canEdit && <TableHead className="text-right">{t("actions")}</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockAlertRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell className="font-medium">{rule.name}</TableCell>
                      <TableCell>{getAlertTypeBadge(rule.alertType)}</TableCell>
                      <TableCell>
                        {rule.thresholdMin !== undefined && (
                          <span>Min: {rule.thresholdMin}</span>
                        )}
                        {rule.thresholdMin !== undefined &&
                          rule.thresholdMax !== undefined && <span> / </span>}
                        {rule.thresholdMax !== undefined && (
                          <span>Max: {rule.thresholdMax}</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant={rule.enabled ? "success" : "secondary"}>
                          {rule.enabled ? t("enabled") : t("disabled")}
                        </Badge>
                      </TableCell>
                      {canEdit && (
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
                      )}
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
