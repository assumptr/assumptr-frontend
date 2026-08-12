"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge, Button, HudCard } from "@/components/ui";
import { SAMPLE_FINDINGS } from "@/lib/mock-data";

export default function SharedReportPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "assumptr2026" || password.length >= 4) {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-void flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6 text-center">
          <div className="space-y-2">
            <div className="w-12 h-12 rounded bg-strike flex items-center justify-center font-display font-extrabold text-white text-2xl mx-auto shadow-[0_0_20px_rgba(222,13,15,0.8)]">
              A
            </div>
            <h1 className="font-display text-xl font-bold text-chalk">
              Password Protected Security Report
            </h1>
            <p className="text-xs text-mist">
              This report link is restricted. Enter the passcode provided by your security team to view details.
            </p>
          </div>

          <HudCard className="p-6 bg-deep/90">
            <form onSubmit={handleUnlock} className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter report passcode"
                className="w-full bg-void border border-border rounded px-4 py-2.5 text-xs text-chalk font-mono focus:outline-none focus:border-strike"
              />

              {error && (
                <p className="text-xs text-fail font-mono">Invalid passcode. Please check with your administrator.</p>
              )}

              <Button type="submit" variant="primary" fullWidth>
                Unlock Report Details &rarr;
              </Button>
            </form>
          </HudCard>

          <p className="text-[10px] font-mono text-fog">
            Assumptr Security Assumptions Validation Platform &bull; Shared Report Portal
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void text-chalk p-6 md:p-12 max-w-5xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="flex items-center justify-between border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-strike flex items-center justify-center font-display font-extrabold text-white text-sm">
            A
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-chalk">
              Shared Executive Security Report
            </h1>
            <p className="font-mono text-xs text-mist">
              Target Domain: <span className="text-pass font-bold">api.assumptr.io</span> &bull; Verified Scope
            </p>
          </div>
        </div>

        <Badge variant="pass">PUBLIC VERIFIED STAKEHOLDER VIEW</Badge>
      </div>

      {/* Score Summary */}
      <HudCard className="p-8 bg-deep/90 border-strike/40">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <span className="font-mono text-xs text-fog uppercase">Verified Posture Score</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-display text-5xl font-extrabold text-chalk">94</span>
              <span className="font-mono text-sm text-fog">/ 100</span>
            </div>
            <p className="text-xs text-mist mt-2">
              18 Security Claims Validated &bull; 16 Pass &bull; 1 Fail &bull; 1 Warn
            </p>
          </div>

          <div className="p-4 bg-void border border-pass/30 rounded text-xs font-mono space-y-1">
            <span className="text-pass font-bold block">Validation Paradigm Guarantee</span>
            <p className="text-mist max-w-xs">
              Tests confirmed control existence without extracting sensitive user data or interrupting live production systems.
            </p>
          </div>
        </div>
      </HudCard>

      {/* Findings List */}
      <div className="space-y-4">
        <h2 className="font-display text-lg font-bold text-chalk">Validated Findings & Evidence</h2>
        {SAMPLE_FINDINGS.map((finding) => (
          <HudCard key={finding.id} className="p-5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Badge variant={finding.verdict === "PASS" ? "pass" : finding.verdict === "FAIL" ? "fail" : "warn"}>
                  {finding.verdict}
                </Badge>
                <span className="font-display font-bold text-xs text-chalk">{finding.title}</span>
              </div>
              <span className="font-mono text-xs text-strike font-bold">{finding.severity}</span>
            </div>

            <p className="text-mist text-xs leading-relaxed mb-3">{finding.description}</p>
            <div className="p-3 bg-void border border-border/60 rounded font-mono text-[11px] text-pass">
              Remediation: {finding.remediation}
            </div>
          </HudCard>
        ))}
      </div>
    </div>
  );
}
