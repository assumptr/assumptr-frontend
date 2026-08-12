"use client";

import { useState } from "react";
import { Badge, Button, HudCard } from "@/components/ui";
import { type VerifiedDomain } from "@/lib/mock-data";

interface VerificationGateProps {
  mode?: "fullscreen" | "modal";
  onClose?: () => void;
  onVerified?: (domain: VerifiedDomain) => void;
}

export function VerificationGate({ mode = "fullscreen", onClose, onVerified }: VerificationGateProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [domainInput, setDomainInput] = useState("");
  const [verifyMethod, setVerifyMethod] = useState<"dns" | "http">("dns");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [roeRef, setRoeRef] = useState("");
  const [roeGranted, setRoeGranted] = useState(false);

  const dnsChallenge = `_assumptr-challenge.${domainInput || "target.example.com"} TXT a8f9c1b203e4d5f6`;
  const httpChallenge = `https://${domainInput || "target.example.com"}/.well-known/assumptr-challenge.txt`;

  const handleStartVerification = () => {
    if (!domainInput.trim()) return;
    setStep(2);
  };

  const handlePerformCheck = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationSuccess(true);
      setStep(3);

      const newDomain: VerifiedDomain = {
        id: `dom_${Date.now()}`,
        domain: domainInput,
        verifiedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
        daysRemaining: 90,
        capabilities: roeGranted
          ? ["CAP_HTTP", "CAP_NETWORK", "CAP_STATE_CHANGING"]
          : ["CAP_HTTP"],
        dnsToken: dnsChallenge,
        httpToken: httpChallenge,
        roeReference: roeRef || undefined,
        status: roeGranted ? "VERIFIED" : "PENDING_ROE",
      };

      if (onVerified) {
        onVerified(newDomain);
      }
    }, 1200);
  };

  const handleGrantRoe = () => {
    if (!roeRef.trim()) return;
    setRoeGranted(true);
  };

  const content = (
    <div className="w-full max-w-2xl mx-auto">
      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-8 border-b border-border/60 pb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-strike font-bold">THE GATE</span>
          <span className="text-fog">/</span>
          <span className="text-chalk text-xs font-semibold">
            {step === 1 && "1. Target Asset Setup"}
            {step === 2 && "2. Cryptographic Proof"}
            {step === 3 && "3. Authorization & Capabilities"}
          </span>
        </div>
        <div className="flex gap-1">
          <div className={`h-1.5 w-8 rounded-full ${step >= 1 ? "bg-strike" : "bg-border"}`} />
          <div className={`h-1.5 w-8 rounded-full ${step >= 2 ? "bg-strike" : "bg-border"}`} />
          <div className={`h-1.5 w-8 rounded-full ${step >= 3 ? "bg-strike" : "bg-border"}`} />
        </div>
      </div>

      <HudCard className="p-6 md:p-8 backdrop-blur-xl bg-deep/90">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold font-display text-chalk mb-2">
                Verify Domain Ownership
              </h2>
              <p className="text-mist text-xs leading-relaxed">
                Assumptr operates strictly on verified scope (`scope.py`). Provide your root or sub-domain endpoint to initiate verification.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono text-mist uppercase tracking-wider">
                Target Domain Name
              </label>
              <input
                type="text"
                value={domainInput}
                onChange={(e) => setDomainInput(e.target.value)}
                placeholder="e.g. api.yourcompany.com"
                className="w-full bg-void border border-border rounded px-4 py-3 text-chalk font-mono text-sm focus:outline-none focus:border-strike transition-colors"
              />
            </div>

            <div className="p-4 bg-void/50 border border-border/50 rounded text-xs space-y-2">
              <div className="flex items-center gap-2 text-warn">
                <span className="font-bold">Notice:</span> Validated assets grant a 90-day verification TTL.
              </div>
              <p className="text-fog">
                Tests against unverified domains are blocked immediately by `scope.assert_in_scope()`.
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              {mode === "modal" && onClose && (
                <Button variant="ghost" onClick={onClose}>
                  Cancel
                </Button>
              )}
              <Button
                variant="primary"
                onClick={handleStartVerification}
                disabled={!domainInput.trim()}
              >
                Continue to Verification &rarr;
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold font-display text-chalk">
                  Cryptographic Challenge
                </h2>
                <Badge variant="warn">Pending Proof</Badge>
              </div>
              <p className="text-mist text-xs">
                Target: <span className="font-mono text-chalk">{domainInput}</span>
              </p>
            </div>

            {/* Method Tabs */}
            <div className="flex border-b border-border">
              <button
                onClick={() => setVerifyMethod("dns")}
                className={`px-4 py-2 text-xs font-mono border-b-2 transition-colors ${
                  verifyMethod === "dns"
                    ? "border-strike text-strike font-bold"
                    : "border-transparent text-mist hover:text-chalk"
                }`}
              >
                Option A: DNS TXT Record
              </button>
              <button
                onClick={() => setVerifyMethod("http")}
                className={`px-4 py-2 text-xs font-mono border-b-2 transition-colors ${
                  verifyMethod === "http"
                    ? "border-strike text-strike font-bold"
                    : "border-transparent text-mist hover:text-chalk"
                }`}
              >
                Option B: HTTP Well-Known File
              </button>
            </div>

            {verifyMethod === "dns" ? (
              <div className="space-y-3">
                <p className="text-xs text-mist">
                  Add the following TXT record to your domain's DNS zone file:
                </p>
                <div className="p-3 bg-void border border-border font-mono text-xs text-pass select-all rounded break-all">
                  {dnsChallenge}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-mist">
                  Serve a text file containing the token at the following URL:
                </p>
                <div className="p-3 bg-void border border-border font-mono text-xs text-pass select-all rounded break-all">
                  {httpChallenge}
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pt-4">
              <Button variant="ghost" onClick={() => setStep(1)}>
                &larr; Back
              </Button>
              <Button
                variant="primary"
                onClick={handlePerformCheck}
                disabled={isVerifying}
              >
                {isVerifying ? "Verifying Token..." : "Verify Ownership Now"}
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center py-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-pass/10 border border-pass/30 text-pass mb-3">
                &#10003;
              </div>
              <h2 className="text-xl font-bold font-display text-chalk">
                Ownership Verified!
              </h2>
              <p className="text-xs text-mist mt-1">
                Domain <span className="font-mono text-pass">{domainInput}</span> is now active.
              </p>
            </div>

            {/* Capability Tier Breakdown */}
            <div className="space-y-4">
              <div className="p-4 bg-void border border-pass/30 rounded flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs text-pass font-bold">CAP_HTTP Tier</p>
                  <p className="text-xs text-mist">Read-only HTTP inspection, headers, SQLi & XSS validation</p>
                </div>
                <Badge variant="pass">UNLOCKED</Badge>
              </div>

              <div className="p-4 bg-void border border-border rounded space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-xs text-chalk font-bold">CAP_NETWORK & CAP_STATE_CHANGING</p>
                    <p className="text-xs text-fog">Port scanning, S3 probe, File Upload, Webhook & Payment tests</p>
                  </div>
                  <Badge variant={roeGranted ? "pass" : "warn"}>
                    {roeGranted ? "ELEVATED" : "REQUIRES ROE"}
                  </Badge>
                </div>

                {!roeGranted && (
                  <div className="pt-2 border-t border-border/50 space-y-3">
                    <p className="text-xs text-mist">
                      Attach a Rules-of-Engagement (RoE) Authorization reference ID to grant elevated capabilities:
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g. ROE-2026-SECURITY-GRANT-01"
                        value={roeRef}
                        onChange={(e) => setRoeRef(e.target.value)}
                        className="flex-1 bg-deep border border-border rounded px-3 py-1.5 text-xs text-chalk font-mono focus:outline-none focus:border-strike"
                      />
                      <Button variant="ghost" small onClick={handleGrantRoe}>
                        Submit RoE
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
              {mode === "modal" && onClose && (
                <Button variant="primary" onClick={onClose}>
                  Done & Close
                </Button>
              )}
              {mode === "fullscreen" && (
                <a href="/dashboard">
                  <Button variant="primary">Enter Dashboard &rarr;</Button>
                </a>
              )}
            </div>
          </div>
        )}
      </HudCard>
    </div>
  );

  if (mode === "modal") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 backdrop-blur-md p-4 overflow-y-auto">
        {content}
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-void flex items-center justify-center p-6 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-strike/10 blur-[140px] rounded-full pointer-events-none" />
      {content}
    </div>
  );
}
