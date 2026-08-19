"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Badge, Button, HudCard } from "@/components/ui";
import { SAMPLE_ENGAGEMENTS } from "@/lib/mock-data";

export default function EngagementsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-chalk">
            Security Validation Engagements
          </h1>
          <p className="text-xs text-mist">
            History of automated validation scans, target domains, security scores, and verdict summaries.
          </p>
        </div>

        <Link href="/dashboard/assumptions">
          <Button variant="primary" small>
            + Start New Scan
          </Button>
        </Link>
      </div>

      <HudCard>
        <HudCard.Header actions={<Button variant="ghost" small>Export CSV</Button>}>
          Historical Engagements & Scans
        </HudCard.Header>
        <HudCard.Body className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-void/50 text-[11px] font-mono text-fog uppercase">
                  <th className="p-4">Engagement Title</th>
                  <th className="p-4">Target Domain</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Assumptions</th>
                  <th className="p-4">Pass / Fail / Warn</th>
                  <th className="p-4">Score</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-xs">
                {SAMPLE_ENGAGEMENTS.map((eng) => (
                  <tr key={eng.id} className="hover:bg-elevated/40 transition-colors">
                    <td className="p-4">
                      <Link
                        href={`/dashboard/reports/${eng.id}`}
                        className="font-display font-semibold text-chalk hover:text-strike block"
                      >
                        {eng.title}
                      </Link>
                      <span className="font-mono text-[10px] text-fog">
                        ID: {eng.id} &bull; {mounted ? new Date(eng.startedAt).toLocaleString() : "Loading..."}
                      </span>
                    </td>

                    <td className="p-4 font-mono text-mist">{eng.domain}</td>

                    <td className="p-4">
                      <Badge
                        variant={
                          eng.status === "COMPLETED"
                            ? "pass"
                            : eng.status === "RUNNING"
                            ? "warn"
                            : "info"
                        }
                      >
                        {eng.status}
                      </Badge>
                    </td>

                    <td className="p-4 font-mono text-chalk font-bold">
                      {eng.assumptionsTested} Tested
                    </td>

                    <td className="p-4 font-mono">
                      <span className="text-pass">{eng.passCount} PASS</span> /{" "}
                      <span className="text-fail">{eng.failCount} FAIL</span> /{" "}
                      <span className="text-warn">{eng.warnCount} WARN</span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-extrabold text-sm text-chalk">
                          {eng.score}
                        </span>
                        <span className="text-[10px] font-mono text-fog">/ 100</span>
                      </div>
                    </td>

                    <td className="p-4">
                      <Link href={`/dashboard/reports/${eng.id}`}>
                        <Button variant="ghost" small>
                          View Report &rarr;
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </HudCard.Body>
      </HudCard>
    </div>
  );
}
