"use client";

import React, { useState } from "react";
import { Users, Plus, Edit, Trash2, Search, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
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
import { mockUsers } from "@/data/mock-data";
import { formatDateTime } from "@/lib/utils";

export default function UsersPage() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const isPhi2Admin = user?.role === "phi2_admin";
  const isAdmin = user?.role === "phi2_admin" || user?.role === "client_admin";

  // Filter users based on role
  const visibleUsers = isPhi2Admin
    ? mockUsers
    : mockUsers.filter((u) => u.tenantId === user?.tenantId);

  const filteredUsers = visibleUsers.filter(
    (u) =>
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "phi2_admin":
        return <Badge variant="destructive">{t("phi2Admin")}</Badge>;
      case "client_admin":
        return <Badge variant="default">{t("clientAdmin")}</Badge>;
      case "manager":
        return <Badge variant="secondary">{t("manager")}</Badge>;
      default:
        return <Badge variant="outline">{t("viewer")}</Badge>;
    }
  };

  const roleOptions = isPhi2Admin
    ? [
        { value: "phi2_admin", label: t("phi2Admin") },
        { value: "client_admin", label: t("clientAdmin") },
        { value: "manager", label: t("manager") },
        { value: "viewer", label: t("viewer") },
      ]
    : [
        { value: "client_admin", label: t("clientAdmin") },
        { value: "manager", label: t("manager") },
        { value: "viewer", label: t("viewer") },
      ];

  if (!isAdmin) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center">
          <Shield className="mx-auto h-12 w-12 text-slate-300" />
          <h2 className="mt-4 text-lg font-medium">
            {language === "de" ? "Zugriff verweigert" : "Access Denied"}
          </h2>
          <p className="mt-2 text-slate-500">
            {language === "de"
              ? "Sie haben keine Berechtigung, diese Seite anzuzeigen."
              : "You do not have permission to view this page."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("users")}</h1>
          <p className="text-slate-500">
            {filteredUsers.length} {language === "de" ? "Benutzer" : "users"}
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              {t("add")} {language === "de" ? "Benutzer" : "User"}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {language === "de" ? "Neuer Benutzer" : "New User"}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("firstName")}</label>
                  <Input placeholder="Max" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("lastName")}</label>
                  <Input placeholder="Mustermann" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("email")}</label>
                <Input type="email" placeholder="max@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("role")}</label>
                <Select options={roleOptions} />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">{t("active")}</label>
                <Switch checked={true} />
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
                <TableHead>{t("email")}</TableHead>
                <TableHead>{t("role")}</TableHead>
                <TableHead>{t("status")}</TableHead>
                <TableHead>{t("lastLogin")}</TableHead>
                <TableHead className="text-right">{t("actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-medium">
                        {u.firstName[0]}
                        {u.lastName[0]}
                      </div>
                      <span className="font-medium">
                        {u.firstName} {u.lastName}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{getRoleBadge(u.role)}</TableCell>
                  <TableCell>
                    <Badge variant={u.isActive ? "success" : "secondary"}>
                      {u.isActive ? t("active") : t("inactive")}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {u.lastLogin ? formatDateTime(u.lastLogin) : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      {u.id !== user?.id && (
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
