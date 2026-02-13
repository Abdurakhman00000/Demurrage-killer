 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Boxes,
  LineChart,
  Menu,
  Settings,
  Ship,
  Sparkles,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { ComingSoonProvider, useComingSoon } from "./context/coming-soon-context";

interface SidebarShellProps {
  children: ReactNode;
}

const navItems: Array<{
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { href: "/", label: "Dashboard", icon: LineChart },
  { href: "/containers", label: "Containers", icon: Boxes },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/shipping-ai", label: "Shipping AI", icon: Sparkles },
];

function SidebarShellInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const openComingSoon = useComingSoon();

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  const isActive = (href: string) => pathname === href;

  return (
    <div className="relative flex h-screen w-full bg-slate-100 text-slate-900">
      {showSplash ? (
        <div className="dk-splash-overlay">
          <div className="dk-splash-logo">
            <div className="dk-splash-logo-ring" />
            <div className="dk-wheel">
              <div className="dk-wheel-inner" />
              <div className="dk-wheel-spoke" />
              <div className="dk-wheel-spoke" />
              <div className="dk-wheel-spoke" />
              <div className="dk-wheel-spoke" />
            </div>
            <div className="mt-1 text-xs font-semibold tracking-[0.28em] text-slate-300">
              DEMURRAGE
            </div>
            <div className="text-sm font-semibold text-slate-50">
              Killer Control
            </div>
          </div>
        </div>
      ) : null}

      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-4 pb-6 pt-6 shadow-sm md:flex md:flex-col">
          <div className="flex items-center gap-3 px-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Ship className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Demurrage Killer
              </div>
              <div className="text-sm font-semibold text-slate-900">
                Control Center
              </div>
            </div>
          </div>

          <nav className="mt-8 space-y-1 text-[13px]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-colors",
                    active
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100",
                  ].join(" ")}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto space-y-3 pt-8 text-xs text-slate-500">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <div className="text-[11px] font-semibold text-slate-700">
                Shipping Guard AI
              </div>
              <p className="mt-1 text-[11px] leading-snug text-slate-500">
                Your money should not be standing in port. Morning check-in,
                clear priorities.
              </p>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-600">
                  Live
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  AIS &amp; carrier feeds
                </div>
              </div>
              <Bell className="h-4 w-4 text-slate-500" />
            </div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 text-xs shadow-sm md:px-6">
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => setIsMobileOpen((v) => !v)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700"
              >
                <Menu className="h-4 w-4" />
              </button>
              <span className="text-sm font-semibold text-slate-900">
                Demurrage Killer
              </span>
            </div>
            <div className="hidden text-[11px] text-slate-500 md:block">
              Data snapshot: updated continuously from terminals and carriers.
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  openComingSoon({
                    title: "Export loss report",
                    description:
                      "One-click PDF export for accounting is in development. You will get a clean snapshot of all active demurrage by port and shipping line — no more manual Excel work. Coming in the next release.",
                  })
                }
                className="hidden text-[11px] text-slate-500 underline hover:text-slate-700 sm:inline"
              >
                Export loss report for accounting (PDF)
              </button>
            </div>
          </header>

          {isMobileOpen ? (
            <div className="border-b border-slate-200 bg-white px-4 pb-3 pt-2 text-sm shadow-sm md:hidden">
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={[
                        "flex items-center gap-2 rounded-lg px-2 py-1.5",
                        active
                          ? "bg-slate-900 text-white"
                          : "text-slate-700 hover:bg-slate-100",
                      ].join(" ")}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          ) : null}

          <main className="flex-1 overflow-y-auto bg-slate-100 px-4 pb-8 pt-5 md:px-8 md:pt-7">
            {children}
          </main>
        </div>
    </div>
  );
}

export function SidebarShell({ children }: SidebarShellProps) {
  return (
    <ComingSoonProvider>
      <SidebarShellInner>{children}</SidebarShellInner>
    </ComingSoonProvider>
  );
}

