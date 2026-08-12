"use client";

import { Badge, HudCard } from "@/components/ui";

export default function AnalyticsGraphsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h1 className="font-display text-2xl font-bold text-chalk">
            Security Posture Analytics Grid
          </h1>
          <Badge variant="pass">90-DAY TRENDS ACTIVE</Badge>
        </div>
        <p className="text-xs text-mist">
          Continuous trends, score history, finding severity distribution, and executor verdict ratios across all verified scope assets.
        </p>
      </div>

      {/* 2x2 Grid of SVG Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Chart 1: 90-Day Posture Score Trend */}
        <HudCard className="p-6">
          <HudCard.Header className="px-0 pt-0">
            90-Day Security Score Trend
          </HudCard.Header>
          <HudCard.Body className="px-0 pb-0 space-y-4">
            <div className="h-48 w-full flex items-end justify-between gap-2 pt-6 px-2 border-b border-l border-border">
              {[82, 85, 84, 88, 90, 89, 92, 94, 94].map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <div
                    style={{ height: `${(val / 100) * 160}px` }}
                    className="w-full bg-gradient-to-t from-strike/30 to-strike rounded-t group-hover:brightness-125 transition-all relative"
                  >
                    <span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 font-mono text-[10px] text-chalk bg-deep px-1 rounded border border-border">
                      {val}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-fog">W{idx + 1}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-fog">Baseline: 82</span>
              <span className="text-pass font-bold">Current: 94 (+14.6%)</span>
            </div>
          </HudCard.Body>
        </HudCard>

        {/* Chart 2: Finding Severity Breakdown */}
        <HudCard className="p-6">
          <HudCard.Header className="px-0 pt-0">
            Finding Severity Breakdown
          </HudCard.Header>
          <HudCard.Body className="px-0 pb-0 space-y-4">
            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-fail">Critical Severity</span>
                  <span className="text-chalk font-bold">0 Active</span>
                </div>
                <div className="w-full bg-void h-2 rounded-full overflow-hidden">
                  <div className="bg-fail h-full w-[0%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-strike">High Severity</span>
                  <span className="text-chalk font-bold">1 Active</span>
                </div>
                <div className="w-full bg-void h-2 rounded-full overflow-hidden">
                  <div className="bg-strike h-full w-[25%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-warn">Medium Severity</span>
                  <span className="text-chalk font-bold">1 Active</span>
                </div>
                <div className="w-full bg-void h-2 rounded-full overflow-hidden">
                  <div className="bg-warn h-full w-[25%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-info">Low / Info Severity</span>
                  <span className="text-chalk font-bold">2 Active</span>
                </div>
                <div className="w-full bg-void h-2 rounded-full overflow-hidden">
                  <div className="bg-info h-full w-[50%]" />
                </div>
              </div>
            </div>
            <p className="text-[11px] text-mist">
              Zero Critical Findings detected across current active scope.
            </p>
          </HudCard.Body>
        </HudCard>

        {/* Chart 3: Continuous Threat & Vector Coverage */}
        <HudCard className="p-6">
          <HudCard.Header className="px-0 pt-0">
            Vector & Capability Coverage
          </HudCard.Header>
          <HudCard.Body className="px-0 pb-0 space-y-4">
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 bg-void border border-border rounded">
                <span className="text-fog text-[10px] block">HTTP VECTOR</span>
                <span className="text-pass font-bold text-sm">100% Covered</span>
                <span className="text-[10px] text-mist block mt-1">11 Core Executors</span>
              </div>

              <div className="p-3 bg-void border border-border rounded">
                <span className="text-fog text-[10px] block">NETWORK VECTOR</span>
                <span className="text-warn font-bold text-sm">66% Covered</span>
                <span className="text-[10px] text-mist block mt-1">2 Core Executors</span>
              </div>

              <div className="p-3 bg-void border border-border rounded">
                <span className="text-fog text-[10px] block">STATE CHANGING</span>
                <span className="text-strike font-bold text-sm">33% Covered</span>
                <span className="text-[10px] text-mist block mt-1">3 Core Executors</span>
              </div>

              <div className="p-3 bg-void border border-border rounded">
                <span className="text-fog text-[10px] block">BROWSER SPIDER</span>
                <span className="text-info font-bold text-sm">Playwright Ready</span>
                <span className="text-[10px] text-mist block mt-1">Token Capture</span>
              </div>
            </div>
          </HudCard.Body>
        </HudCard>

        {/* Chart 4: Executor Verdict Ratio */}
        <HudCard className="p-6">
          <HudCard.Header className="px-0 pt-0">
            Executor Verdict Ratio
          </HudCard.Header>
          <HudCard.Body className="px-0 pb-0 space-y-4">
            <div className="flex items-center justify-around py-4">
              <div className="text-center">
                <span className="font-display text-3xl font-bold text-pass">88.8%</span>
                <span className="block font-mono text-[10px] text-fog uppercase mt-1">PASS RATE</span>
              </div>
              <div className="h-10 w-px bg-border" />
              <div className="text-center">
                <span className="font-display text-3xl font-bold text-fail">5.5%</span>
                <span className="block font-mono text-[10px] text-fog uppercase mt-1">FAIL RATE</span>
              </div>
              <div className="h-10 w-px bg-border" />
              <div className="text-center">
                <span className="font-display text-3xl font-bold text-warn">5.7%</span>
                <span className="block font-mono text-[10px] text-fog uppercase mt-1">WARN RATE</span>
              </div>
            </div>
          </HudCard.Body>
        </HudCard>
      </div>
    </div>
  );
}
