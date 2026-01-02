"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { User, Tenant, AuthState, UserRole } from "@/types";
import {
  getMockUserByRole,
  getMockTenantForUser,
  mockTenants,
} from "@/data/mock-data";

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  allTenants: Tenant[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    tenant: null,
    isAuthenticated: false,
    isLoading: false,
  });

  const login = useCallback(
    async (email: string, _password: string): Promise<boolean> => {
      setState((prev) => ({ ...prev, isLoading: true }));

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Demo: determine role from email
      let role: UserRole = "client_admin";
      if (email.includes("phi2") || email.includes("admin@phi2")) {
        role = "phi2_admin";
      } else if (email.includes("manager")) {
        role = "manager";
      } else if (email.includes("viewer")) {
        role = "viewer";
      }

      const user = getMockUserByRole(role);
      const tenant = getMockTenantForUser(user);

      setState({
        user,
        tenant,
        isAuthenticated: true,
        isLoading: false,
      });

      return true;
    },
    []
  );

  const logout = useCallback(() => {
    setState({
      user: null,
      tenant: null,
      isAuthenticated: false,
      isLoading: false,
    });
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    const user = getMockUserByRole(role);
    const tenant = getMockTenantForUser(user);
    setState((prev) => ({
      ...prev,
      user,
      tenant,
    }));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        switchRole,
        allTenants: mockTenants,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
