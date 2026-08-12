"use client";

import { Badge, Button, HudCard } from "@/components/ui";

export default function CreditsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-display text-2xl font-bold text-chalk">
              Computational Credits & Billing
            </h1>
            <Badge variant="pass">PRO PLAN ACTIVE</Badge>
          </div>
          <p className="text-xs text-mist">
            Assumptr uses a predictable computation credit model for test execution, AI translation, and Playwright browser sessions.
          </p>
        </div>

        <Button variant="primary" small className="shadow-[0_0_15px_rgba(222,13,15,0.4)]">
          + Purchase Credit Package
        </Button>
      </div>

      {/* Credit Balance Gauge */}
      <HudCard className="p-6 bg-deep/90 border-strike/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-fog uppercase">Monthly Credit Allocation</span>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-4xl font-extrabold text-chalk">2,450</span>
              <span className="font-mono text-sm text-fog">/ 2,500 Credits Available</span>
            </div>
            <p className="text-xs text-mist">
              Renews automatically on August 1, 2026 &bull; 50 Credits used this cycle
            </p>
          </div>

          <div className="w-full md:w-64 space-y-2 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-fog">Burn Rate:</span>
              <span className="text-pass font-bold">2.1 Credits / Day</span>
            </div>
            <div className="w-full bg-void h-2 rounded-full overflow-hidden">
              <div className="bg-strike h-full w-[98%]" />
            </div>
          </div>
        </div>
      </HudCard>

      {/* Operational Cost Schedule Table */}
      <HudCard>
        <HudCard.Header>PRD Operational Cost Schedule</HudCard.Header>
        <HudCard.Body className="p-0">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-void/50 text-[11px] font-mono text-fog uppercase">
                <th className="p-4">Platform Operation</th>
                <th className="p-4">Engine Module</th>
                <th className="p-4">Credit Cost</th>
                <th className="p-4">Billing Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 text-xs">
              <tr className="hover:bg-elevated/40">
                <td className="p-4 font-bold text-chalk">Claude AI Assumption Parser</td>
                <td className="p-4 font-mono text-mist">assumption_parser.py</td>
                <td className="p-4 font-mono text-strike font-bold">1.0 Credit</td>
                <td className="p-4 text-fog">Per plain-English prompt translation</td>
              </tr>
              <tr className="hover:bg-elevated/40">
                <td className="p-4 font-bold text-chalk">Test Case Execution</td>
                <td className="p-4 font-mono text-mist">executors.py (18 Executors)</td>
                <td className="p-4 font-mono text-pass font-bold">0.5 Credits</td>
                <td className="p-4 text-fog">Per individual executor test case</td>
              </tr>
              <tr className="hover:bg-elevated/40">
                <td className="p-4 font-bold text-chalk">Claude API Fallback Router</td>
                <td className="p-4 font-mono text-mist">dispatcher.py</td>
                <td className="p-4 font-mono text-strike font-bold">1.0 Credit</td>
                <td className="p-4 text-fog">Triggered when static maps match no rules</td>
              </tr>
              <tr className="hover:bg-elevated/40">
                <td className="p-4 font-bold text-chalk">Playwright Browser Session</td>
                <td className="p-4 font-mono text-mist">crawler.py & auth.py</td>
                <td className="p-4 font-mono text-warn font-bold">5.0 Credits</td>
                <td className="p-4 text-fog">Per full browser headless spider session</td>
              </tr>
              <tr className="hover:bg-elevated/40">
                <td className="p-4 font-bold text-chalk">Domain Ownership Verification</td>
                <td className="p-4 font-mono text-mist">scope.py</td>
                <td className="p-4 font-mono text-pass font-bold">FREE (0 Credits)</td>
                <td className="p-4 text-fog">Cryptographic DNS & HTTP token checks</td>
              </tr>
            </tbody>
          </table>
        </HudCard.Body>
      </HudCard>
    </div>
  );
}
