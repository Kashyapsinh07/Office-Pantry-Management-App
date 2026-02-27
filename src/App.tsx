import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LoginScreen } from "./components/LoginScreen";
import { AdminDashboard } from "./components/AdminDashboard";
import { AddConsumptionLog } from "./components/AddConsumptionLog";
import { ReportsAnalytics } from "./components/ReportsAnalytics";
import { VendorDashboard } from "./components/VendorDashboard";
import { InvoiceGeneration } from "./components/InvoiceGeneration";
import { AppProvider } from "./components/AppProvider";

export type Screen =
  | "login"
  | "admin-dashboard"
  | "add-log"
  | "reports"
  | "vendor-dashboard"
  | "invoice";
export type UserRole = "admin" | "vendor" | null;

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  lastLogin?: Date;
}

export interface AppState {
  currentScreen: Screen;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  navigationHistory: Screen[];
}

const initialState: AppState = {
  currentScreen: "login",
  user: null,
  isLoading: false,
  error: null,
  navigationHistory: [],
};

const pageTransition = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.3, ease: "easeInOut" },
};

export default function App() {
  const [state, setState] = useState<AppState>(initialState);

  // Auto-save state to localStorage
  useEffect(() => {
    const savedState = localStorage.getItem(
      "pantrytrack-state",
    );
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        if (parsed.user) {
          setState((prev) => ({
            ...prev,
            user: parsed.user,
            currentScreen:
              parsed.user.role === "admin"
                ? "admin-dashboard"
                : "vendor-dashboard",
          }));
        }
      } catch (error) {
        console.error("Failed to restore app state:", error);
      }
    }
  }, []);

  useEffect(() => {
    if (state.user) {
      localStorage.setItem(
        "pantrytrack-state",
        JSON.stringify({
          user: state.user,
          lastSession: new Date().toISOString(),
        }),
      );
    } else {
      localStorage.removeItem("pantrytrack-state");
    }
  }, [state.user]);

  const updateState = useCallback(
    (updates: Partial<AppState>) => {
      setState((prev) => ({ ...prev, ...updates }));
    },
    [],
  );

  const navigateToScreen = useCallback((screen: Screen) => {
    setState((prev) => ({
      ...prev,
      currentScreen: screen,
      navigationHistory: [
        ...prev.navigationHistory.slice(-4),
        prev.currentScreen,
      ],
    }));
  }, []);

  const handleLogin = useCallback(
    async (userData: {
      email: string;
      role: UserRole;
      name?: string;
    }) => {
      updateState({ isLoading: true, error: null });

      try {
        // Simulate API call
        await new Promise((resolve) =>
          setTimeout(resolve, 1000),
        );

        const user: User = {
          id: `user_${Date.now()}`,
          email: userData.email,
          name: userData.name || userData.email.split("@")[0],
          role: userData.role,
          lastLogin: new Date(),
        };

        updateState({
          user,
          isLoading: false,
          currentScreen:
            userData.role === "admin"
              ? "admin-dashboard"
              : "vendor-dashboard",
        });
      } catch (error) {
        updateState({
          isLoading: false,
          error: "Failed to login. Please try again.",
        });
      }
    },
    [updateState],
  );

  const handleLogout = useCallback(() => {
    updateState({
      user: null,
      currentScreen: "login",
      navigationHistory: [],
    });
  }, [updateState]);

  const goBack = useCallback(() => {
    const previousScreen =
      state.navigationHistory[
        state.navigationHistory.length - 1
      ];
    if (previousScreen) {
      setState((prev) => ({
        ...prev,
        currentScreen: previousScreen,
        navigationHistory: prev.navigationHistory.slice(0, -1),
      }));
    } else {
      // Default back navigation
      if (state.user?.role === "admin") {
        navigateToScreen("admin-dashboard");
      } else if (state.user?.role === "vendor") {
        navigateToScreen("vendor-dashboard");
      }
    }
  }, [state.navigationHistory, state.user, navigateToScreen]);

  const clearError = useCallback(() => {
    updateState({ error: null });
  }, [updateState]);

  const appContextValue = {
    state,
    navigateToScreen,
    handleLogin,
    handleLogout,
    goBack,
    clearError,
    updateState,
  };

  return (
    <AppProvider value={appContextValue}>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
        {/* Background Effects */}
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>

        <AnimatePresence mode="wait">
          {state.currentScreen === "login" && (
            <motion.div key="login" {...pageTransition}>
              <LoginScreen />
            </motion.div>
          )}

          {state.currentScreen === "admin-dashboard" && (
            <motion.div
              key="admin-dashboard"
              {...pageTransition}
            >
              <AdminDashboard />
            </motion.div>
          )}

          {state.currentScreen === "add-log" && (
            <motion.div key="add-log" {...pageTransition}>
              <AddConsumptionLog />
            </motion.div>
          )}

          {state.currentScreen === "reports" && (
            <motion.div key="reports" {...pageTransition}>
              <ReportsAnalytics />
            </motion.div>
          )}

          {state.currentScreen === "vendor-dashboard" && (
            <motion.div
              key="vendor-dashboard"
              {...pageTransition}
            >
              <VendorDashboard />
            </motion.div>
          )}

          {state.currentScreen === "invoice" && (
            <motion.div key="invoice" {...pageTransition}>
              <InvoiceGeneration />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Loading Overlay */}
        <AnimatePresence>
          {state.isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="w-12 h-12 border-4 border-purple-400/30 rounded-full"></div>
                  <div className="absolute top-0 left-0 w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-white/90 text-sm">
                  Please wait...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Error Toast */}
        <AnimatePresence>
          {state.error && (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed top-4 left-4 right-4 z-40 max-w-md mx-auto"
            >
              <div className="bg-red-500/90 backdrop-blur-lg text-white rounded-xl p-4 shadow-2xl border border-red-400/30">
                <div className="flex items-center justify-between">
                  <p className="text-sm">{state.error}</p>
                  <button
                    onClick={clearError}
                    className="ml-4 text-white/70 hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppProvider>
  );
}