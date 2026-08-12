"use client";

import { useState } from "react";
import { Badge, Button, HudCard } from "@/components/ui";
import { INITIAL_DOMAINS, type VerifiedDomain } from "@/lib/mock-data";
import { VerificationGate } from "@/components/gate/verification-gate";

export default function ScopeManagerPage() {
  const [domains, setDomains] = useState<VerifiedDomain[]>(INITIAL_DOMAINS);
  const [showGateModal, setShowGateModal] = useState(false);

  const handleDomainVerified = (newDomain: VerifiedDomain) => {
    setDomains((prev) => [newDomain, ...prev]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-display text-2xl font-bold text-chalk">
              Scope & Domain Inventory (`scope.py`)
            </h1>
            <Badge variant="pass">CHOKEPOINT ENFORCED</Badge>
          </div>
          <p className="text-xs text-mist">
            Assumptr strictly enforces a fail-closed scope check (`scope.assert_in_scope()`). Only verified assets with valid 90-day TTLs can be scanned.
          </p>
        </div>

        <Button
          variant="primary"
          small
          onClick={() => setShowGateModal(true)}
          className="shadow-[0_0_15px_rgba(222,13,15,0.4)]"
        >
          + Verify New Domain
        </Button>
      </div>

      {/* Verified Domains Inventory Table */}
      <HudCard>
        <HudCard.Header actions={<span className="font-mono text-xs text-mist">{domains.length} / 5 Plan Domains Used</span>}>
          Verified Scope Inventory
        </HudCard.Header>
        <HudCard.Body className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-void/50 text-[11px] font-mono text-fog uppercase">
                  <th className="p-4">Domain Endpoint</th>
                  <th className="p-4">Verification Status</th>
                  <th className="p-4">Capability Tier Grants</th>
                  <th className="p-4">90-Day TTL Expiration</th>
                  <th className="p-4">RoE Reference ID</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-xs">
                {domains.map((dom) => (
                  <tr key={dom.id} className="hover:bg-elevated/40 transition-colors">
                    <td className="p-4 font-mono font-bold text-chalk">
                      {dom.domain}
                    </td>

                    <td className="p-4">
                      <Badge variant={dom.status === "VERIFIED" ? "pass" : "warn"}>
                        {dom.status}
                      </Badge>
                    </td>

                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {dom.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className={`font-mono text-[9px] px-2 py-0.5 rounded border ${
                              cap === "CAP_HTTP"
                                ? "bg-pass/10 text-pass border-pass/30"
                                : cap === "CAP_NETWORK"
                                ? "bg-warn/10 text-warn border-warn/30"
                                : "bg-strike/10 text-strike border-strike/30"
                            }`}
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="p-4 font-mono">
                      <div className="flex items-center gap-2">
                        <span className="text-chalk font-bold">{dom.daysRemaining} Days</span>
                        <span className="text-[10px] text-fog">
                          (Expires {new Date(dom.expiresAt).toLocaleDateString()})
                        </span>
                      </div>
                    </td>

                    <td className="p-4 font-mono text-mist text-[11px]">
                      {dom.roeReference ? (
                        <span className="text-pass">{dom.roeReference}</span>
                      ) : (
                        <span className="text-fog">None (HTTP Only)</span>
                      )}
                    </td>

                    <td className="p-4">
                      <Button
                        variant="ghost"
                        small
                        onClick={() => setShowGateModal(true)}
                      >
                        Elevate RoE &rarr;
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </HudCard.Body>
      </HudCard>

      {/* Verification Gate Modal Launcher */}
      {showGateModal && (
        <VerificationGate
          mode="modal"
          onClose={() => setShowGateModal(false)}
          onVerified={handleDomainVerified}
        />
      )}
    </div>
  );
}
