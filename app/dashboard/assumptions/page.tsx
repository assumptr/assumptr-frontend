"use client";

import { useState } from "react";
import { Badge, Button, HudCard } from "@/components/ui";
import { ASSUMPTION_TEMPLATES, type SecurityAssumption } from "@/lib/mock-data";

const CATEGORIES = [
  { id: "ALL", name: "All Categories (A-O)" },
  { id: "A", name: "Category A: Headers & Encryption" },
  { id: "B", name: "Category B: SQL & Injection" },
  { id: "C", name: "Category C: XSS Sanitization" },
  { id: "D", name: "Category D: SSRF & Metadata" },
  { id: "E", name: "Category E: File Traversal & Exposure" },
  { id: "F", name: "Category F: GraphQL & API" },
  { id: "G", name: "Category G: Auth & JWT" },
  { id: "H", name: "Category H: Rate Limiting" },
  { id: "I", name: "Category I: Network & Ports" },
  { id: "J", name: "Category J: Cloud & S3" },
  { id: "K", name: "Category K: File Upload" },
  { id: "L", name: "Category L: Webhook Integrity" },
  { id: "M", name: "Category M: Payment & Financial" },
  { id: "N", name: "Category N: Email & DMARC" },
  { id: "O", name: "Category O: Admin & Escalation" },
];

export default function IntakeAssumptionsPage() {
  const [selectedCat, setSelectedCat] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [isParsing, setIsParsing] = useState(false);
  const [parsedCase, setParsedCase] = useState<Partial<SecurityAssumption> | null>(null);
  const [selectedDomain, setSelectedDomain] = useState("api.assumptr.io");

  const filteredTemplates = ASSUMPTION_TEMPLATES.filter((t) => {
    const matchCat = selectedCat === "ALL" || t.category === selectedCat;
    const matchSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.executor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleAiTranslate = () => {
    if (!aiPrompt.trim()) return;
    setIsParsing(true);
    setTimeout(() => {
      setIsParsing(false);
      setParsedCase({
        title: "AI Translated: " + aiPrompt.slice(0, 45) + "...",
        attackType: "Claude AI Translated Test Case",
        executor: "run_web_misc",
        capabilityRequired: "CAP_HTTP",
        passCondition: "HTTP status 200 with strict control assertion",
        failCondition: "Unexpected payload exposure or unhandled exception",
        severity: "HIGH",
        creditCost: 1.0,
      });
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h1 className="font-display text-2xl font-bold text-chalk">
            Intake & Assumption Parser
          </h1>
          <Badge variant="pass">139 TEMPLATES READY</Badge>
        </div>
        <p className="text-xs text-mist">
          Browse the 139 static template library (Categories A-O) or use the Claude AI Parser (`assumption_parser.py`) to convert plain-English security claims into structured test cases.
        </p>
      </div>

      {/* AI Translation Prompt Engine */}
      <HudCard className="p-6 bg-deep/90 border-strike/40">
        <HudCard.Header className="px-0 pt-0 border-none">
          <div className="flex items-center gap-2">
            <span className="text-strike text-base"><svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span>
            <span className="font-display font-bold text-sm text-chalk">
              Claude AI Assumption Parser (`assumption_parser.py`)
            </span>
            <Badge variant="info">1 Credit / Prompt</Badge>
          </div>
        </HudCard.Header>
        <HudCard.Body className="px-0 pb-0 space-y-4">
          <p className="text-xs text-mist">
            State your organizational security assumption in plain English. The AI engine will parse it into a executable test case with structured conditions and router mappings.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="e.g. 'We assume our login endpoint rejects brute-force requests after 5 attempts and locks out IP for 15 mins'"
              className="flex-1 bg-void border border-border rounded px-4 py-2.5 text-xs text-chalk font-mono focus:outline-none focus:border-strike"
            />
            <Button
              variant="primary"
              onClick={handleAiTranslate}
              disabled={isParsing || !aiPrompt.trim()}
              className="whitespace-nowrap"
            >
              {isParsing ? "Translating..." : "Translate & Parse Case"}
            </Button>
          </div>

          {parsedCase && (
            <div className="p-4 bg-void border border-strike/40 rounded space-y-3 mt-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-xs text-chalk">
                  {parsedCase.title}
                </span>
                <Badge variant="pass">PARSED SUCCESSFULLY</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-2 bg-deep border border-border rounded">
                  <span className="text-[10px] text-fog block">EXECUTOR ROUTE</span>
                  <span className="text-strike font-bold">{parsedCase.executor}</span>
                </div>
                <div className="p-2 bg-deep border border-border rounded">
                  <span className="text-[10px] text-fog block">CAPABILITY TIER</span>
                  <span className="text-pass font-bold">{parsedCase.capabilityRequired}</span>
                </div>
                <div className="p-2 bg-deep border border-border rounded">
                  <span className="text-[10px] text-fog block">PARSER COST</span>
                  <span className="text-warn font-bold">1 Credit</span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" small onClick={() => setParsedCase(null)}>
                  Discard
                </Button>
                <Button variant="primary" small>
                  Add to Execution Queue &rarr;
                </Button>
              </div>
            </div>
          )}
        </HudCard.Body>
      </HudCard>

      {/* 139 Template Library Browser */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <h2 className="font-display text-lg font-bold text-chalk">
            139 Security Assumption Catalog
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="bg-deep border border-border rounded px-3 py-1.5 text-xs text-chalk font-mono focus:outline-none focus:border-strike cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, executor, keyword..."
              className="bg-deep border border-border rounded px-3 py-1.5 text-xs text-chalk font-mono focus:outline-none focus:border-strike"
            />
          </div>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTemplates.map((t) => (
            <HudCard key={t.id} className="p-5 flex flex-col justify-between hover:border-strike/50 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-strike font-bold bg-strike/10 px-2 py-0.5 rounded">
                    CAT {t.category}
                  </span>
                  <Badge variant={t.capabilityRequired === "CAP_HTTP" ? "pass" : "warn"}>
                    {t.capabilityRequired}
                  </Badge>
                </div>

                <h3 className="font-display font-bold text-xs text-chalk">{t.title}</h3>
                <p className="text-mist text-[11px] leading-relaxed line-clamp-3">
                  {t.description}
                </p>

                <div className="p-2.5 bg-void border border-border/60 rounded space-y-1 font-mono text-[10px]">
                  <div className="text-fog">
                    Pass: <span className="text-pass">{t.passCondition}</span>
                  </div>
                  <div className="text-fog">
                    Fail: <span className="text-fail">{t.failCondition}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between">
                <div className="font-mono text-[10px] text-fog">
                  Route: <span className="text-chalk font-bold">{t.executor}</span> (0.5 cr)
                </div>
                <Button variant="ghost" small>
                  Queue Test
                </Button>
              </div>
            </HudCard>
          ))}
        </div>
      </div>
    </div>
  );
}
