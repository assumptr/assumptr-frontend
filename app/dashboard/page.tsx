"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Badge, Button, HudCard } from "@/components/ui";
import { SAMPLE_ENGAGEMENTS, SAMPLE_FINDINGS, INITIAL_DOMAINS } from "@/lib/mock-data";

export default function DashboardOverview() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Metric Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-display text-2xl font-bold text-chalk">
              Security Posture Overview
            </h1>
            <Badge variant="pass" className="border-pass/30 bg-pass/10 text-pass">
              ENGINE OPERATIONAL
            </Badge>
          </div>
          <p className="text-xs text-mist">
            Continuous Security Assumptions Validation Pipeline &bull; Active Scope:{" "}
            <span className="font-mono text-strike font-semibold">api.assumptr.io</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/dashboard/scope">
            <Button variant="ghost" small>
              <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg> Manage Scope ({INITIAL_DOMAINS.length})</span>
            </Button>
          </Link>
          <Link href="/dashboard/assumptions">
            <Button variant="primary" small className="shadow-[0_0_15px_rgba(222,13,15,0.4)]">
              <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg> New Assumption Test</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Core Posture Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <HudCard className="p-5 bg-deep/80">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-fog uppercase">Overall Security Score</span>
            <span className="text-pass text-xs font-bold">+2.4% 90d</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold text-chalk">94</span>
            <span className="font-mono text-xs text-fog">/ 100</span>
          </div>
          <p className="text-[11px] text-mist mt-2">18 Assumptions Validated</p>
        </HudCard>

        <HudCard className="p-5 bg-deep/80">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-fog uppercase">Verified Domains</span>
            <Badge variant="pass">ACTIVE</Badge>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold text-chalk">3</span>
            <span className="font-mono text-xs text-fog">/ 5 Limit</span>
          </div>
          <p className="text-[11px] text-mist mt-2">90-day Verification TTL active</p>
        </HudCard>

        <HudCard className="p-5 bg-deep/80">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-fog uppercase">Executor Findings</span>
            <Badge variant="fail">1 CRITICAL</Badge>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold text-chalk">2</span>
            <span className="font-mono text-xs text-fog">Actionable</span>
          </div>
          <p className="text-[11px] text-mist mt-2">1 Fail &bull; 1 Warn &bull; 16 Pass</p>
        </HudCard>

        <HudCard className="p-5 bg-deep/80">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-fog uppercase">Monthly Credits</span>
            <span className="font-mono text-xs text-strike font-bold">2,450</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold text-chalk">98%</span>
            <span className="font-mono text-xs text-fog">Remaining</span>
          </div>
          <p className="text-[11px] text-mist mt-2">50 Credits Used This Month</p>
        </HudCard>
      </div>

      {/* 2-Column Grid: Recent Engagements & Live Findings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Engagements Panel */}
        <HudCard className="lg:col-span-2">
          <HudCard.Header
            actions={
              <Link href="/dashboard/engagements">
                <Button variant="ghost" small>
                  View All &rarr;
                </Button>
              </Link>
            }
          >
            Recent Security Validation Engagements
          </HudCard.Header>
          <HudCard.Body className="p-0">
            <div className="divide-y divide-border/60">
              {SAMPLE_ENGAGEMENTS.map((eng) => (
                <div key={eng.id} className="p-4 flex items-center justify-between hover:bg-elevated/30 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Link href={`/dashboard/reports/${eng.id}`} className="font-display font-semibold text-xs text-chalk hover:text-strike">
                        {eng.title}
                      </Link>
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
                    </div>
                    <p className="font-mono text-[11px] text-mist">
                      {eng.domain} &bull; {mounted ? new Date(eng.startedAt).toLocaleString() : "Loading..."}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right font-mono">
                      <span className="text-xs text-chalk font-bold">{eng.score} Score</span>
                      <p className="text-[10px] text-fog">{eng.assumptionsTested} tests</p>
                    </div>
                    <Link href={`/dashboard/reports/${eng.id}`}>
                      <Button variant="ghost" small>
                        Report
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </HudCard.Body>
        </HudCard>

        {/* Live Findings Feed */}
        <HudCard>
          <HudCard.Header>Active Posture Findings</HudCard.Header>
          <HudCard.Body className="p-4 space-y-4">
            {SAMPLE_FINDINGS.map((finding) => (
              <div
                key={finding.id}
                className="p-3.5 bg-void border border-border/80 rounded space-y-2 hover:border-strike/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display font-semibold text-xs text-chalk">
                    {finding.title}
                  </span>
                  <Badge variant={finding.verdict === "PASS" ? "pass" : finding.verdict === "FAIL" ? "fail" : "warn"}>
                    {finding.verdict}
                  </Badge>
                </div>
                <p className="font-mono text-[10px] text-mist truncate">{finding.endpoint}</p>
                <div className="flex items-center justify-between text-[10px] font-mono text-fog pt-1 border-t border-border/40">
                  <span>Executor: {finding.executor}</span>
                  <span className="text-strike">{finding.severity}</span>
                </div>
              </div>
            ))}
          </HudCard.Body>
        </HudCard>
      </div>
    </div>
  );
}
