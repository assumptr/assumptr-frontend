"use client";

import { useState } from "react";
import { Badge, Button, HudCard } from "@/components/ui";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("asm_live_9f81a2b3c4d5e6f789012345");
  const [showKey, setShowKey] = useState(false);

  const rotateKey = () => {
    setApiKey(`asm_live_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-chalk mb-1">
          Platform Settings & RBAC
        </h1>
        <p className="text-xs text-mist">
          Manage team access controls, API key rotation, SAML single sign-on, and security notifications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* API Keys Panel */}
        <HudCard className="p-6 space-y-4">
          <HudCard.Header className="px-0 pt-0">
            Engine API Keys & Authentication
          </HudCard.Header>
          <p className="text-xs text-mist">
            Use this API key to trigger automated scans via CI/CD pipelines (GitHub Actions, GitLab CI, Terraform).
          </p>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-fog uppercase">Production API Key</label>
            <div className="flex gap-2">
              <input
                type={showKey ? "text" : "password"}
                readOnly
                value={apiKey}
                className="flex-1 bg-void border border-border rounded px-3 py-2 text-xs font-mono text-pass select-all"
              />
              <Button variant="ghost" small onClick={() => setShowKey(!showKey)}>
                {showKey ? "Hide" : "Reveal"}
              </Button>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <span className="text-[11px] text-fog">Last used 2 hours ago from 192.168.1.50</span>
            <Button variant="danger" small onClick={rotateKey}>
              Rotate API Key Now
            </Button>
          </div>
        </HudCard>

        {/* SAML / SSO Integration */}
        <HudCard className="p-6 space-y-4">
          <HudCard.Header className="px-0 pt-0">
            Enterprise SAML 2.0 / Okta Single Sign-On
          </HudCard.Header>
          <p className="text-xs text-mist">
            Enforce Single Sign-On and Role-Based Access Control (RBAC) across your organization.
          </p>

          <div className="p-3 bg-void border border-pass/30 rounded flex items-center justify-between">
            <div>
              <p className="font-mono text-xs text-chalk font-bold">Okta Enterprise SSO</p>
              <p className="text-[10px] text-mist">Identity Provider Entity ID configured</p>
            </div>
            <Badge variant="pass">ACTIVE</Badge>
          </div>

          <Button variant="ghost" small fullWidth>
            Configure SAML Identity Provider &rarr;
          </Button>
        </HudCard>
      </div>
    </div>
  );
}
