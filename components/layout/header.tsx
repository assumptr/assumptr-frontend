"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge, Button } from "@/components/ui";
import { INITIAL_DOMAINS } from "@/lib/mock-data";
import { NAV_ITEMS } from "@/components/layout/sidebar";

export function Header() {
  const [selectedDomain, setSelectedDomain] = useState(INITIAL_DOMAINS[0].domain);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="h-14 bg-abyss/80 backdrop-blur-md border-b border-border px-4 md:px-6 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3 md:gap-4">
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-mist hover:text-white p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>

          {/* Active Scope Selector */}
          <div className="flex items-center gap-2 bg-void border border-border px-2 md:px-3 py-1.5 rounded">
            <span className="w-2 h-2 rounded-full bg-pass" />
            <span className="font-mono text-xs text-fog uppercase hidden sm:inline">Scope:</span>
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="bg-transparent text-chalk font-mono text-xs focus:outline-none cursor-pointer max-w-[100px] sm:max-w-none text-ellipsis"
            >
              {INITIAL_DOMAINS.map((d) => (
                <option key={d.id} value={d.domain} className="bg-deep text-chalk">
                  {d.domain} ({d.capabilities.join(", ")})
                </option>
              ))}
            </select>
          </div>

          <Badge variant="pass" className="hidden sm:inline-flex border-pass/30 bg-pass/10 text-pass text-[10px]">
            SCOPE ACTIVE (90d TTL)
          </Badge>
        </div>

        {/* Action Buttons & User Menu */}
        <div className="flex items-center gap-3">
          <Link href="/dashboard/assumptions" className="hidden sm:block">
            <Button variant="primary" small className="shadow-[0_0_12px_rgba(222,13,15,0.4)]">
              + Run Assumption Scan
            </Button>
          </Link>

          <div className="hidden sm:block h-4 w-px bg-border mx-1" />

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-deep border border-border flex items-center justify-center font-mono text-xs text-strike font-bold">
              US
            </div>
            <span className="text-xs text-chalk font-medium hidden md:inline">SecOps Admin</span>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-14 z-40 bg-abyss/95 backdrop-blur-xl border-t border-border flex flex-col justify-between overflow-y-auto animate-fadeIn">
          <nav className="p-4 space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded transition-all text-sm font-medium ${
                    isActive
                      ? "bg-deep text-chalk border-l-2 border-strike shadow-[0_0_10px_rgba(222,13,15,0.15)] font-semibold"
                      : "text-mist hover:text-chalk hover:bg-deep/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded ${
                        item.badge === "LIVE"
                          ? "bg-pass/10 text-pass border border-pass/30 animate-pulse"
                          : "bg-void text-mist border border-border"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="pt-4 mt-4 border-t border-border sm:hidden">
              <Link href="/dashboard/assumptions" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" className="w-full">
                  + Run Assumption Scan
                </Button>
              </Link>
            </div>
          </nav>
          
          {/* System Posture Footer (Mobile) */}
          <div className="p-4 border-t border-border bg-void/40 mt-auto">
            <div className="p-4 rounded bg-deep border border-border/60 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-fog uppercase">ENGINE STATUS</span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-pass">
                  <span className="w-1.5 h-1.5 rounded-full bg-pass animate-ping" />
                  ONLINE
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-mist">Monthly Credits</span>
                <span className="font-mono font-bold text-chalk">2,450 / 2,500</span>
              </div>
              <div className="w-full bg-void rounded-full h-1.5 overflow-hidden">
                <div className="bg-strike h-full w-[98%]" />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
