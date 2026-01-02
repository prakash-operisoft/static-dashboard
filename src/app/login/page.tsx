"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { useLanguage } from "@/contexts/language-context";
import { Select } from "@/components/ui/select";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const { t, language, setLanguage } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError(language === "de" ? "Bitte alle Felder ausfüllen" : "Please fill in all fields");
      return;
    }

    const success = await login(email, password);
    if (success) {
      router.push("/dashboard");
    } else {
      setError(language === "de" ? "Anmeldung fehlgeschlagen" : "Login failed");
    }
  };

  const demoLogins = [
    { email: "admin@phi2.de", label: "Phi2 Admin", role: "phi2_admin" },
    { email: "hans.mueller@mueller-mfg.de", label: "Client Admin", role: "client_admin" },
    { email: "manager@mueller-mfg.de", label: "Manager", role: "manager" },
    { email: "viewer@mueller-mfg.de", label: "Viewer", role: "viewer" },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-green-900 p-4">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMjI4MzEiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZ2LTRoLTJ2NGgyek0zNCAyNGgtMnYtNGgydjR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
      
      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="rounded-xl bg-green-500 p-3">
              <Zap className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white">BAE</h1>
          <p className="mt-2 text-lg text-slate-300">
            {language === "de"
              ? "Energie-Intelligenz-Plattform"
              : "Energy Intelligence Platform"}
          </p>
        </div>

        <Card className="border-0 shadow-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-center text-xl">{t("login")}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">{t("email")}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">{t("password")}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? t("loading") : t("login")}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  className="text-sm text-green-600 hover:text-green-700 hover:underline"
                >
                  {t("forgotPassword")}
                </button>
              </div>
            </form>

            {/* Demo logins */}
            <div className="mt-6 border-t border-slate-200 pt-6">
              <p className="mb-3 text-center text-sm text-slate-500">
                {language === "de" ? "Demo-Anmeldungen:" : "Demo Logins:"}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {demoLogins.map((demo) => (
                  <Button
                    key={demo.role}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEmail(demo.email);
                      setPassword("demo123");
                    }}
                    className="text-xs"
                  >
                    {demo.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Language selector */}
            <div className="mt-4 flex justify-center">
              <Select
                options={[
                  { value: "de", label: "🇩🇪 Deutsch" },
                  { value: "en", label: "🇬🇧 English" },
                ]}
                value={language}
                onChange={(e) => setLanguage(e.target.value as "de" | "en")}
                className="w-36"
              />
            </div>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-sm text-slate-400">
          © 2026 BAE Platform - Phi2 Energy Solutions
        </p>
      </div>
    </div>
  );
}
