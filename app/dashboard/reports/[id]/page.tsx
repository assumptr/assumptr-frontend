"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge, Button, HudCard } from "@/components/ui";
import { SAMPLE_FINDINGS, type Finding } from "@/lib/mock-data";

export default function ReportDetailPage() {
  const [selectedVerdict, setSelectedVerdict] = useState<"ALL" | "PASS" | "FAIL" | "WARN" | "INFO">("ALL");
  const [activeEvidence, setActiveEvidence] = useState<Finding | null>(null);

  const filteredFindings = SAMPLE_FINDINGS.filter(
    (f) => selectedVerdict === "ALL" || f.verdict === selectedVerdict
  );

  const score = 94;
  const strokeDashoffset = 314 - (314 * score) / 100;

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/dashboard/engagements" className="text-xs text-mist hover:text-chalk">
              &larr; Engagements
            </Link>
            <span className="text-fog">/</span>
            <h1 className="font-display text-xl font-bold text-chalk">
              Report rpt_98241: Production Infrastructure Posture Check
            </h1>
          </div>
          <p className="font-mono text-xs text-mist">
            Target Domain: <span className="text-strike">api.assumptr.io</span> &bull; Completed 2026-07-23T14:04:12Z
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/r/rpt_98241" target="_blank">
            <Button variant="ghost" small>
              <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> Share Link</span>
            </Button>
          </Link>
          <Button variant="primary" small className="shadow-[0_0_12px_rgba(222,13,15,0.4)]">
            <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg> Export PDF Report</span>
          </Button>
        </div>
      </div>

      {/* SVG Score Ring & Verdict Summary Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <HudCard className="p-6 flex flex-col items-center justify-center text-center bg-deep/90">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="50"
                className="stroke-void fill-none"
                strokeWidth="10"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                className="stroke-strike fill-none transition-all duration-1000"
                strokeWidth="10"
                strokeDasharray="314"
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-display text-4xl font-extrabold text-chalk">{score}</span>
              <span className="font-mono text-[10px] text-fog uppercase">POSTURE SCORE</span>
            </div>
          </div>
          <p className="text-xs text-mist mt-3">Grade A+ &bull; Validation Paradigm Met</p>
        </HudCard>

        {/* Verdict Breakdown Card */}
        <HudCard className="md:grid-cols-2 p-6 flex flex-col justify-between">
          <HudCard.Header className="p-0 border-none">
            Verdict Summary & Claim Proof Breakdown
          </HudCard.Header>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-4">
            <div className="p-3 bg-void border border-pass/30 rounded text-center">
              <span className="font-mono text-2xl font-bold text-pass">16</span>
              <span className="block font-mono text-[10px] text-fog uppercase mt-1">PASS</span>
            </div>

            <div className="p-3 bg-void border border-fail/30 rounded text-center">
              <span className="font-mono text-2xl font-bold text-fail">1</span>
              <span className="block font-mono text-[10px] text-fog uppercase mt-1">FAIL</span>
            </div>

            <div className="p-3 bg-void border border-warn/30 rounded text-center">
              <span className="font-mono text-2xl font-bold text-warn">1</span>
              <span className="block font-mono text-[10px] text-fog uppercase mt-1">WARN</span>
            </div>

            <div className="p-3 bg-void border border-info/30 rounded text-center">
              <span className="font-mono text-2xl font-bold text-info">0</span>
              <span className="block font-mono text-[10px] text-fog uppercase mt-1">INFO</span>
            </div>
          </div>

          <div className="p-3 bg-void/50 border border-border/60 rounded font-mono text-[11px] text-mist flex items-center justify-between">
            <span>Capability Tier Used: CAP_HTTP</span>
            <span className="text-pass">100% Scope Verified</span>
          </div>
        </HudCard>
      </div>

      {/* Verdict Filter Tabs */}
      <div className="space-y-4">
        <div className="flex border-b border-border">
          {(["ALL", "FAIL", "WARN", "PASS", "INFO"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedVerdict(tab)}
              className={`px-4 py-2.5 text-xs font-mono font-bold border-b-2 transition-colors ${
                selectedVerdict === tab
                  ? "border-strike text-strike"
                  : "border-transparent text-mist hover:text-chalk"
              }`}
            >
              {tab} FINDINGS
            </button>
          ))}
        </div>

        {/* Findings List */}
        <div className="space-y-4">
          {filteredFindings.map((finding) => (
            <HudCard key={finding.id} className="p-5 hover:border-strike/40 transition-colors">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={
                        finding.verdict === "PASS"
                          ? "pass"
                          : finding.verdict === "FAIL"
                          ? "fail"
                          : "warn"
                      }
                    >
                      {finding.verdict}
                    </Badge>
                    <h3 className="font-display font-bold text-sm text-chalk">
                      {finding.title}
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-mist">{finding.endpoint}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-strike font-bold">
                    {finding.severity}
                  </span>
                  <Button
                    variant="ghost"
                    small
                    onClick={() => setActiveEvidence(finding)}
                  >
                    <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg> Inspect Raw HTTP Evidence</span>
                  </Button>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border/50 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-fog uppercase">Description</span>
                  <p className="text-mist">{finding.description}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-fog uppercase">Remediation Steps</span>
                  <p className="text-pass font-mono text-[11px]">{finding.remediation}</p>
                </div>
              </div>
            </HudCard>
          ))}
        </div>
      </div>

      {/* Raw HTTP Evidence Inspection Modal */}
      {activeEvidence && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 backdrop-blur-md p-4 overflow-y-auto">
          <div className="w-full max-w-3xl">
            <HudCard className="p-6 bg-deep">
              <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
                <div>
                  <h3 className="font-display font-bold text-sm text-chalk">
                    HTTP Proof Evidence: {activeEvidence.title}
                  </h3>
                  <p className="font-mono text-xs text-mist">
                    Executor: {activeEvidence.executor} &bull; Endpoint: {activeEvidence.endpoint}
                  </p>
                </div>
                <Button variant="ghost" small onClick={() => setActiveEvidence(null)}>
                  Close
                </Button>
              </div>

              <div className="space-y-4 font-mono text-xs">
                {/* HTTP Request */}
                <div>
                  <span className="text-fog uppercase text-[10px] block mb-1">
                    Raw HTTP Request Payload
                  </span>
                  <div className="p-3 bg-void border border-border rounded text-mist overflow-x-auto">
                    <div>
                      {activeEvidence.httpRequest.method} {activeEvidence.httpRequest.url} HTTP/1.1
                    </div>
                    {Object.entries(activeEvidence.httpRequest.headers).map(([k, v]) => (
                      <div key={k} className="text-fog">
                        {k}: {v}
                      </div>
                    ))}
                    {activeEvidence.httpRequest.body && (
                      <div className="mt-2 pt-2 border-t border-border/50 text-pass">
                        {activeEvidence.httpRequest.body}
                      </div>
                    )}
                  </div>
                </div>

                {/* HTTP Response */}
                <div>
                  <span className="text-fog uppercase text-[10px] block mb-1">
                    Raw HTTP Response Evidence
                  </span>
                  <div className="p-3 bg-void border border-border rounded text-mist overflow-x-auto">
                    <div>
                      HTTP/1.1 {activeEvidence.httpResponse.status} {activeEvidence.httpResponse.statusText}
                    </div>
                    {Object.entries(activeEvidence.httpResponse.headers).map(([k, v]) => (
                      <div key={k} className="text-fog">
                        {k}: {v}
                      </div>
                    ))}
                    <div className="mt-2 pt-2 border-t border-border/50 text-chalk">
                      {activeEvidence.httpResponse.body}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <Button variant="primary" small onClick={() => setActiveEvidence(null)}>
                  Done
                </Button>
              </div>
            </HudCard>
          </div>
        </div>
      )}
    </div>
  );
}
