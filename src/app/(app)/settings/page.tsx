"use client";

import React, { useState } from "react";
import { Settings, User, Bell, Globe, Lock, Palette } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/language-context";
import { useAuth } from "@/contexts/auth-context";

export default function SettingsPage() {
  const { t, language, setLanguage } = useLanguage();
  const { user } = useAuth();

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [priceAlerts, setPriceAlerts] = useState(true);
  const [budgetAlerts, setBudgetAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t("settings")}</h1>
        <p className="text-slate-500">
          {language === "de"
            ? "Verwalten Sie Ihre Kontoeinstellungen"
            : "Manage your account settings"}
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            {language === "de" ? "Profil" : "Profile"}
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            {t("notifications")}
          </TabsTrigger>
          <TabsTrigger value="preferences" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            {language === "de" ? "Einstellungen" : "Preferences"}
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Lock className="h-4 w-4" />
            {language === "de" ? "Sicherheit" : "Security"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === "de" ? "Profilinformationen" : "Profile Information"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-2xl font-bold">
                  {user?.firstName[0]}
                  {user?.lastName[0]}
                </div>
                <div>
                  <Button variant="outline" size="sm">
                    {language === "de" ? "Foto ändern" : "Change Photo"}
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("firstName")}</label>
                  <Input defaultValue={user?.firstName} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("lastName")}</label>
                  <Input defaultValue={user?.lastName} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t("email")}</label>
                <Input type="email" defaultValue={user?.email} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t("role")}</label>
                <Input
                  value={
                    user?.role === "phi2_admin"
                      ? t("phi2Admin")
                      : user?.role === "client_admin"
                      ? t("clientAdmin")
                      : user?.role === "manager"
                      ? t("manager")
                      : t("viewer")
                  }
                  disabled
                />
              </div>

              <Button>{t("save")}</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === "de"
                  ? "Benachrichtigungseinstellungen"
                  : "Notification Settings"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {language === "de"
                      ? "E-Mail-Benachrichtigungen"
                      : "Email Notifications"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {language === "de"
                      ? "Erhalten Sie Alarme per E-Mail"
                      : "Receive alerts via email"}
                  </p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {language === "de"
                      ? "Push-Benachrichtigungen"
                      : "Push Notifications"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {language === "de"
                      ? "Erhalten Sie Alarme auf Ihrem Gerät"
                      : "Receive alerts on your device"}
                  </p>
                </div>
                <Switch
                  checked={pushNotifications}
                  onCheckedChange={setPushNotifications}
                />
              </div>

              <hr />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t("priceAlert")}</p>
                  <p className="text-sm text-slate-500">
                    {language === "de"
                      ? "Benachrichtigung bei Preisschwellen"
                      : "Notify when price thresholds are crossed"}
                  </p>
                </div>
                <Switch checked={priceAlerts} onCheckedChange={setPriceAlerts} />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t("budgetAlert")}</p>
                  <p className="text-sm text-slate-500">
                    {language === "de"
                      ? "Benachrichtigung bei Budgetüberschreitung"
                      : "Notify when budget is exceeded"}
                  </p>
                </div>
                <Switch
                  checked={budgetAlerts}
                  onCheckedChange={setBudgetAlerts}
                />
              </div>

              <Button>{t("save")}</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === "de" ? "Anzeigeeinstellungen" : "Display Preferences"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t("language")}</p>
                  <p className="text-sm text-slate-500">
                    {language === "de"
                      ? "Wählen Sie Ihre bevorzugte Sprache"
                      : "Choose your preferred language"}
                  </p>
                </div>
                <Select
                  options={[
                    { value: "de", label: "Deutsch" },
                    { value: "en", label: "English" },
                  ]}
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as "de" | "en")}
                  className="w-40"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {language === "de" ? "Dunkelmodus" : "Dark Mode"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {language === "de"
                      ? "Dunkles Farbschema verwenden"
                      : "Use dark color scheme"}
                  </p>
                </div>
                <Switch checked={darkMode} onCheckedChange={setDarkMode} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {language === "de" ? "Zeitzone" : "Timezone"}
                </label>
                <Select
                  options={[
                    { value: "Europe/Berlin", label: "Europe/Berlin (CET)" },
                    { value: "Europe/London", label: "Europe/London (GMT)" },
                    { value: "America/New_York", label: "America/New_York (EST)" },
                  ]}
                  defaultValue="Europe/Berlin"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {language === "de" ? "Datumsformat" : "Date Format"}
                </label>
                <Select
                  options={[
                    { value: "dd.mm.yyyy", label: "DD.MM.YYYY" },
                    { value: "mm/dd/yyyy", label: "MM/DD/YYYY" },
                    { value: "yyyy-mm-dd", label: "YYYY-MM-DD" },
                  ]}
                  defaultValue="dd.mm.yyyy"
                />
              </div>

              <Button>{t("save")}</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === "de" ? "Sicherheitseinstellungen" : "Security Settings"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium">
                  {language === "de" ? "Passwort ändern" : "Change Password"}
                </h3>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {language === "de" ? "Aktuelles Passwort" : "Current Password"}
                  </label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {language === "de" ? "Neues Passwort" : "New Password"}
                  </label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {language === "de"
                      ? "Passwort bestätigen"
                      : "Confirm Password"}
                  </label>
                  <Input type="password" />
                </div>
                <Button>
                  {language === "de" ? "Passwort aktualisieren" : "Update Password"}
                </Button>
              </div>

              <hr />

              <div className="space-y-4">
                <h3 className="font-medium">
                  {language === "de" ? "Aktive Sitzungen" : "Active Sessions"}
                </h3>
                <div className="rounded-lg border p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">
                        {language === "de" ? "Aktuelle Sitzung" : "Current Session"}
                      </p>
                      <p className="text-sm text-slate-500">
                        Chrome on Windows • Berlin, Germany
                      </p>
                    </div>
                    <span className="text-sm text-green-600">
                      {language === "de" ? "Aktiv" : "Active"}
                    </span>
                  </div>
                </div>
                <Button variant="outline">
                  {language === "de"
                    ? "Alle anderen Sitzungen beenden"
                    : "Sign out all other sessions"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
