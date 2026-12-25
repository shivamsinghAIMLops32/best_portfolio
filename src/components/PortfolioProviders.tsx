"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";

export type ThemeMode = "light" | "dark";
export type LensMode = "brief" | "deep";

export interface ToastState {
  id: number;
  message: string;
  detail?: string;
}

export interface PortfolioContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
  lens: LensMode;
  setLens: (next: LensMode, announce?: boolean) => void;
  toggleLens: (announce?: boolean) => void;
  blueprint: boolean;
  setBlueprint: (next: boolean) => void;
  toggleBlueprint: () => void;
  shortcutsOpen: boolean;
  setShortcutsOpen: (next: boolean) => void;
  toggleShortcuts: () => void;
  email: string | null;
  registerEmail: (email: string) => void;
  copyEmail: (overrideEmail?: string) => Promise<boolean>;
  toast: ToastState | null;
  showToast: (message: string, detail?: string) => void;
  dismissToast: () => void;
}

const THEME_STORAGE_KEY = "portfolio-theme";
const LENS_STORAGE_KEY = "portfolio-lens";
const TOAST_DURATION_MS = 2800;

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function applyThemeClass(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", mode === "dark");
}

function applyBlueprintClass(active: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("blueprint-active", active);
}

export function PortfolioProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [lens, setLensState] = useState<LensMode>("deep");
  const [blueprint, setBlueprintState] = useState<boolean>(false);
  const [shortcutsOpen, setShortcutsOpen] = useState<boolean>(false);
  const [email, setEmail] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const toastSeqRef = useRef<number>(0);

  const showToast = useCallback((message: string, detail?: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastSeqRef.current += 1;
    setToast({ id: toastSeqRef.current, message, detail });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, TOAST_DURATION_MS);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  // Sync persisted preferences after hydration without blocking initial paint
  useEffect(() => {
    const syncRaf = window.requestAnimationFrame(() => {
      try {
        const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (storedTheme === "dark" || storedTheme === "light") {
          setThemeState(storedTheme);
          applyThemeClass(storedTheme);
        } else {
          const domIsDark = document.documentElement.classList.contains("dark");
          setThemeState(domIsDark ? "dark" : "light");
        }

        const storedLens = window.localStorage.getItem(LENS_STORAGE_KEY);
        if (storedLens === "brief" || storedLens === "deep") {
          setLensState(storedLens);
        }
      } catch {
        // Ignore storage errors (private browsing, restricted storage)
      }
    });

    return () => {
      window.cancelAnimationFrame(syncRaf);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    applyThemeClass(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      applyThemeClass(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const setLens = useCallback(
    (next: LensMode, announce = false) => {
      setLensState(next);
      try {
        window.localStorage.setItem(LENS_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      if (announce) {
        showToast(
          next === "brief" ? "Lens: 30s Brief" : "Lens: Deep Dive",
          next === "brief"
            ? "Executive summary & condensed ledger"
            : "Full schematics & margin annotations"
        );
      }
    },
    [showToast]
  );

  const toggleLens = useCallback(
    (announce = false) => {
      setLensState((prev) => {
        const next: LensMode = prev === "brief" ? "deep" : "brief";
        try {
          window.localStorage.setItem(LENS_STORAGE_KEY, next);
        } catch {
          // Ignore storage write errors
        }
        if (announce) {
          showToast(
            next === "brief" ? "Lens: 30s Brief" : "Lens: Deep Dive",
            next === "brief"
              ? "Executive summary & condensed ledger"
              : "Full schematics & margin annotations"
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const setBlueprint = useCallback((next: boolean) => {
    setBlueprintState(next);
    applyBlueprintClass(next);
  }, []);

  const toggleBlueprint = useCallback(() => {
    setBlueprintState((prev) => {
      const next = !prev;
      applyBlueprintClass(next);
      showToast(
        next ? "X-Ray Blueprint: On" : "X-Ray Blueprint: Off",
        next ? "Showing grid & component bounds" : "Overlay hidden"
      );
      return next;
    });
  }, [showToast]);

  const toggleShortcuts = useCallback(() => {
    setShortcutsOpen((prev) => !prev);
  }, []);

  const registerEmail = useCallback((value: string) => {
    setEmail(value);
  }, []);

  const copyEmail = useCallback(
    async (overrideEmail?: string): Promise<boolean> => {
      const target = (overrideEmail ?? email)?.trim();
      if (!target) {
        showToast("No email configured");
        return false;
      }

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(target);
        } else {
          const area = document.createElement("textarea");
          area.value = target;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.top = "-9999px";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }
        showToast("Email copied", target);
        return true;
      } catch {
        showToast("Copy failed", target);
        return false;
      }
    },
    [email, showToast]
  );

  const value = useMemo<PortfolioContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      lens,
      setLens,
      toggleLens,
      blueprint,
      setBlueprint,
      toggleBlueprint,
      shortcutsOpen,
      setShortcutsOpen,
      toggleShortcuts,
      email,
      registerEmail,
      copyEmail,
      toast,
      showToast,
      dismissToast,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      lens,
      setLens,
      toggleLens,
      blueprint,
      setBlueprint,
      toggleBlueprint,
      shortcutsOpen,
      toggleShortcuts,
      email,
      registerEmail,
      copyEmail,
      toast,
      showToast,
      dismissToast,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside <PortfolioProviders>.");
  }
  return ctx;
}
