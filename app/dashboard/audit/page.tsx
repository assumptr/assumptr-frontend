"use client";

import { useState, useEffect } from "react";
import { Badge, Button, HudCard } from "@/components/ui";
import { INITIAL_AUDIT_EVENTS, type AuditEvent } from "@/lib/mock-data";

export default function AuditStreamPage() {
  const [events, setEvents] = useState<AuditEvent[]>(INITIAL_AUDIT_EVENTS);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const newEvt: AuditEvent = {
        id: `evt_${Date.now()}`,
        timestamp: new Date().toISOString(),
        source: "scope.py",
        event: "ASSERT_IN_SCOPE",
        domain: "api.assumptr.io",
        capability: "CAP_HTTP",
        status: "ALLOWED",
        details: "Heartbeat verification check succeeded for scope api.assumptr.io",
      };

      setEvents((prev) => [newEvt, ...prev.slice(0, 20)]);
    }, 4000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="font-display text-2xl font-bold text-chalk">
              Live Audit Stream (`wss://api.assumptr.io/ws/audit`)
            </h1>
            <Badge variant="pass" className="animate-pulse">
              LIVE WEBSOCKET
            </Badge>
          </div>
          <p className="text-xs text-mist">
            Immutable stream of authorization checks, domain scope validations, test routing events, and report computations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            small
            onClick={() => setIsLive(!isLive)}
          >
            {isLive ? <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/></svg> Pause Stream</span> : <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><polygon points="5 3 19 12 5 21 5 3"/></svg> Resume Live Stream</span>}
          </Button>
          <Button variant="ghost" small>
            <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg> Export CSV</span>
          </Button>
        </div>
      </div>

      {/* Audit Log Table Stream */}
      <HudCard>
        <HudCard.Header actions={<span className="font-mono text-xs text-pass">Showing {events.length} Real-Time Events</span>}>
          Audit Trail (`scope.py` & Pipeline)
        </HudCard.Header>
        <HudCard.Body className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-void/50 text-[11px] font-mono text-fog uppercase">
                  <th className="p-4">Timestamp</th>
                  <th className="p-4">Source Component</th>
                  <th className="p-4">Event Code</th>
                  <th className="p-4">Target Domain</th>
                  <th className="p-4">Capability</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Audit Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 font-mono text-xs">
                {events.map((evt) => (
                  <tr key={evt.id} className="hover:bg-elevated/40 transition-colors animate-fadeIn">
                    <td className="p-4 text-fog text-[11px]">
                      {new Date(evt.timestamp).toLocaleTimeString()}
                    </td>
                    <td className="p-4 text-strike font-bold">{evt.source}</td>
                    <td className="p-4 text-chalk">{evt.event}</td>
                    <td className="p-4 text-mist">{evt.domain}</td>
                    <td className="p-4">
                      <span className="text-[10px] bg-void border border-border px-2 py-0.5 rounded text-pass">
                        {evt.capability}
                      </span>
                    </td>
                    <td className="p-4">
                      <Badge variant={evt.status === "ALLOWED" || evt.status === "VERIFIED" ? "pass" : "fail"}>
                        {evt.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-mist text-[11px] max-w-md truncate">
                      {evt.details}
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
