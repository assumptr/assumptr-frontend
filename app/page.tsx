"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Badge, Button, HudCard } from "@/components/ui";

export default function LandingPage() {
  const [activePipelineStage, setActivePipelineStage] = useState(1);
  const [activeTabTier, setActiveTabTier] = useState<"CAP_HTTP" | "CAP_NETWORK" | "CAP_STATE_CHANGING">("CAP_HTTP");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Domain Verification Demo State
  const [demoDomain, setDemoDomain] = useState("");
  const [demoVerificationState, setDemoVerificationState] = useState<"IDLE" | "GENERATING" | "PENDING" | "VERIFIED">("IDLE");
  const [demoVerificationToken, setDemoVerificationToken] = useState("");

  const handleDemoVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoDomain) return;
    setDemoVerificationState("GENERATING");
    setTimeout(() => {
      setDemoVerificationToken(`assumptr-verify=${Math.random().toString(36).substring(2, 15)}`);
      setDemoVerificationState("PENDING");
    }, 1200);
  };

  const handleSimulateVerification = () => {
    setDemoVerificationState("VERIFIED");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const PIPELINE_STAGES = [
    { id: 1, name: "1. Intake & AI Parser", code: "assumption_parser.py", desc: "Translates plain-English assumptions into structured test objects using Claude API." },
    { id: 2, name: "2. Scope Chokepoint", code: "scope.py", desc: "Enforces domain ownership checks & 90-day TTL fail-closed authorization." },
    { id: 3, name: "3. Endpoint Discovery", code: "crawler.py", desc: "Discovers API routes, OpenAPI specs, and Playwright headless token capture." },
    { id: 4, name: "4. Executor Router", code: "dispatcher.py", desc: "Cascades through 139 static maps, regex rules, and AI fallback routers." },
    { id: 5, name: "5. Test Execution", code: "executors.py", desc: "Executes 18 specialized test modules in validation mode (non-exploitative)." },
    { id: 6, name: "6. Score & Report", code: "report.py", desc: "Computes global security score, outputs raw HTTP evidence & PDF reports." },
  ];

  return (
    <div className="min-h-screen bg-void text-chalk selection:bg-strike selection:text-white font-body relative overflow-x-hidden antialiased">
      {/* Background Ambient Glows & Grid Patterns */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[120%] max-w-[1200px] h-[600px] bg-strike/15 blur-[180px] rounded-[100%] pointer-events-none" />
      <div className="absolute top-[800px] right-[-10%] w-[800px] h-[800px] bg-info/10 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute top-[1600px] left-[-10%] w-[800px] h-[800px] bg-pass/10 blur-[200px] rounded-full pointer-events-none" />

      {/* Top Navigation Header */}
      <header className={`h-20 border-b border-white/5 sticky top-0 z-50 px-6 md:px-12 flex items-center justify-between transition-all duration-300 ${scrolled ? "bg-void/60 backdrop-blur-2xl shadow-2xl" : "bg-transparent backdrop-blur-sm"}`}>
        <Link href="/" className="flex items-center group focus-visible:ring-2 focus-visible:ring-strike rounded outline-none">
          <div className="relative w-36 h-10 flex items-center justify-start group-hover:scale-105 transition-transform duration-300 select-none">
            <Image 
              src="/assumptr-logo.png" 
              alt="Assumptr Logo" 
              fill 
              sizes="144px"
              className="object-contain object-left drop-shadow-[0_0_15px_rgba(222,13,15,0.8)]" 
              priority 
            />
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-[13px] font-mono text-mist/80">
          <a href="#pipeline" className="hover:text-white transition-colors relative group">
            Architecture
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-strike transition-all group-hover:w-full"></span>
          </a>
          <a href="#executors" className="hover:text-white transition-colors relative group">
            18 Executors
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-strike transition-all group-hover:w-full"></span>
          </a>
          <a href="#pricing" className="hover:text-white transition-colors relative group">
            Pricing
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-strike transition-all group-hover:w-full"></span>
          </a>
          <Link href="/dashboard/assumptions" className="hover:text-white transition-colors relative group">
            139 Templates
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-strike transition-all group-hover:w-full"></span>
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/auth">
            <button className="hidden sm:block text-xs font-mono text-mist hover:text-white transition-colors px-4 py-2">
              Sign In
            </button>
          </Link>
          <Link href="/auth" className="hidden sm:block">
            <Button variant="primary" className="shadow-[0_0_20px_rgba(222,13,15,0.3)] hover:shadow-[0_0_30px_rgba(222,13,15,0.6)] hover:-translate-y-0.5 transition-all duration-300" aria-label="Launch Assumptr console">
              Launch Console &rarr;
            </Button>
          </Link>
          <button 
            className="md:hidden text-mist hover:text-white p-2 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-20 z-40 bg-void/95 backdrop-blur-xl border-t border-white/5 p-6 flex flex-col gap-6 animate-fadeIn">
          <nav className="flex flex-col gap-6 text-[15px] font-mono text-mist/90">
            <a href="#pipeline" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Architecture</a>
            <a href="#executors" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">18 Executors</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">Pricing</a>
            <Link href="/dashboard/assumptions" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">139 Templates</Link>
          </nav>
          <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
            <Link href="/auth" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" className="w-full">
                Launch Console &rarr;
              </Button>
            </Link>
            <Link href="/auth" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full py-2 text-mist hover:text-white font-mono text-sm">
                Sign In
              </button>
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto text-center space-y-10 z-10">
        <h1 className="font-display text-5xl sm:text-7xl md:text-[5.5rem] font-extrabold tracking-tighter text-chalk leading-[1.05] drop-shadow-2xl">
          Continuous Security Claims <br />
          <span className="bg-gradient-to-r from-strike via-s-dim to-[#ff6b6b] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(222,13,15,0.5)]">
            Verified With Cryptographic Proof
          </span>
        </h1>

        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-mist/90 leading-relaxed font-light">
          State what you believe is secure about your endpoints. Assumptr cryptographically verifies domain scope (<code className="text-chalk font-mono text-xs bg-white/5 px-2 py-1 rounded border border-white/10">scope.py</code>), translates assumptions into multi-vector test cases, and executes zero-disruption validation scans.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-8 select-none">
          <Link href="/auth">
            <Button variant="primary" className="px-10 py-5 text-[15px] font-bold tracking-wide shadow-[0_0_30px_rgba(222,13,15,0.4)] hover:shadow-[0_0_50px_rgba(222,13,15,0.7)] hover:-translate-y-1 transition-all duration-300 rounded-lg">
              Start Free Trial & Verify Scope &rarr;
            </Button>
          </Link>
          <Link href="/dashboard">
            <button className="px-10 py-5 text-[15px] font-bold tracking-wide text-chalk bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 rounded-lg backdrop-blur-md flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
              <span>Live Console Demo</span>
            </button>
          </Link>
        </div>

        {/* Hero Interactive Live Pipeline Preview */}
        <div id="pipeline" className="mt-28 text-left max-w-5xl mx-auto">
          <HudCard className="p-8 md:p-10 bg-abyss/80 backdrop-blur-2xl border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,1)] hover:border-strike/30 transition-colors duration-500 rounded-xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-strike to-transparent opacity-50" />
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-8 mb-8">
              <div>
                <span className="font-mono text-[10px] text-strike font-bold uppercase tracking-[0.2em] block mb-2 opacity-80">
                  CORE PIPELINE ARCHITECTURE
                </span>
                <h2 className="font-display text-2xl font-bold text-chalk tracking-tight">
                  6-Stage Sequential Security Scan Pipeline
                </h2>
              </div>
              <Badge variant="pass" className="border-pass/30 bg-pass/10 text-pass shadow-[0_0_15px_rgba(0,217,126,0.2)]">FAIL-CLOSED SCOPE GUARD</Badge>
            </div>

            {/* Pipeline Stage Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
              {PIPELINE_STAGES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActivePipelineStage(s.id)}
                  aria-label={`Select pipeline stage ${s.name}`}
                  className={`p-4 rounded-lg border text-left font-mono transition-all duration-300 select-none focus-visible:ring-2 focus-visible:ring-strike relative overflow-hidden group ${
                    activePipelineStage === s.id
                      ? "bg-strike/20 border-strike text-chalk shadow-[0_0_20px_rgba(222,13,15,0.4)] transform scale-[1.02]"
                      : "bg-void/50 border-white/5 text-mist hover:text-white hover:border-white/20 hover:bg-white/5"
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity ${activePipelineStage === s.id ? 'opacity-100' : 'group-hover:opacity-100'}`} />
                  <span className={`text-[10px] block font-bold truncate mb-1.5 ${activePipelineStage === s.id ? 'text-strike drop-shadow-[0_0_8px_rgba(222,13,15,0.8)]' : 'text-fog group-hover:text-strike transition-colors'}`}>{s.code}</span>
                  <span className="text-[13px] font-semibold block leading-tight relative z-10">{s.name}</span>
                </button>
              ))}
            </div>

            {/* Active Stage Details */}
            <div className="p-6 bg-void/80 border border-white/5 rounded-lg font-mono text-sm shadow-inner relative overflow-hidden h-[120px] flex flex-col justify-center">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-strike" />
              {(() => {
                const stage = PIPELINE_STAGES.find((s) => s.id === activePipelineStage)!;
                return (
                  <div key={stage.id} className="animate-fadeIn space-y-3 pl-4">
                    <div className="flex items-center justify-between">
                      <span className="text-chalk font-bold text-base flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-strike animate-pulse" />
                        {stage.name}
                      </span>
                      <span className="text-fog text-xs bg-white/5 px-2 py-1 rounded">Module: <code className="text-mist">{stage.code}</code></span>
                    </div>
                    <p className="text-mist/80 leading-relaxed text-[13px] max-w-3xl">{stage.desc}</p>
                  </div>
                );
              })()}
            </div>
          </HudCard>
        </div>
      </section>

      {/* Interactive Domain Verification Demo */}
      <section id="verify-demo" className="py-20 px-6 md:px-12 max-w-5xl mx-auto z-10 relative">
        <div className="absolute inset-0 bg-strike/5 blur-[100px] rounded-full pointer-events-none" />
        <HudCard className="p-8 md:p-12 bg-void/90 backdrop-blur-2xl border-white/10 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pass to-transparent opacity-50" />
          
          <div className="text-center space-y-4 mb-10">
            <Badge variant="info" className="bg-info/10 text-info border-info/30">INTERACTIVE DEMO</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-chalk tracking-tight">
              Verify Domain Scope Cryptographically
            </h2>
            <p className="text-mist/80 text-sm md:text-base max-w-2xl mx-auto">
              Before running any assumptions, you must prove ownership of the target domain. Try the simulation below to see how our fail-closed scope guard works.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-abyss/80 border border-white/5 rounded-xl p-6 shadow-inner relative">
            <form onSubmit={handleDemoVerify} className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                placeholder="e.g. api.yourcompany.com" 
                className="flex-grow bg-void border border-white/10 rounded-lg px-4 py-3 text-chalk font-mono text-sm focus:outline-none focus:border-strike focus:ring-1 focus:ring-strike transition-all"
                value={demoDomain}
                onChange={(e) => setDemoDomain(e.target.value)}
                disabled={demoVerificationState !== "IDLE"}
                required
              />
              <Button 
                variant="primary" 
                type="submit" 
                disabled={demoVerificationState !== "IDLE" || !demoDomain}
                className="py-3 px-6 whitespace-nowrap disabled:opacity-50"
              >
                {demoVerificationState === "GENERATING" ? "Generating..." : "Generate Proof"}
              </Button>
            </form>

            {demoVerificationState === "PENDING" && (
              <div className="mt-8 space-y-6 animate-fadeIn">
                <div className="p-4 border border-info/20 bg-info/5 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-info font-bold uppercase tracking-wider">Add DNS TXT Record</span>
                    <span className="font-mono text-[10px] text-mist/60">TTL: 90 Days</span>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4 items-start md:items-center bg-void border border-white/5 p-3 rounded">
                    <div className="flex-grow space-y-1">
                      <div className="text-[10px] text-mist/50 uppercase tracking-widest font-mono">Host</div>
                      <div className="font-mono text-sm text-chalk">_assumptr-challenge.{demoDomain}</div>
                    </div>
                    <div className="flex-grow space-y-1">
                      <div className="text-[10px] text-mist/50 uppercase tracking-widest font-mono">Value</div>
                      <div className="font-mono text-sm text-strike">{demoVerificationToken}</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button variant="ghost" onClick={handleSimulateVerification} className="w-full sm:w-auto bg-white/5 border-white/10 hover:bg-pass/20 hover:border-pass/30 hover:text-pass transition-all">
                    Simulate DNS Propagation & Verify
                  </Button>
                </div>
              </div>
            )}

            {demoVerificationState === "VERIFIED" && (
              <div className="mt-8 p-6 border border-pass/30 bg-pass/10 rounded-lg flex flex-col items-center justify-center text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-pass/20 flex items-center justify-center text-pass mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h3 className="font-display font-bold text-lg text-pass">Scope Verified Successfully</h3>
                <p className="text-mist/80 text-sm font-mono max-w-md">
                  {demoDomain} is now cleared for continuous security validation.
                </p>
                <Button variant="ghost" className="mt-4 border-white/10 text-mist hover:text-white" onClick={() => { setDemoVerificationState("IDLE"); setDemoDomain(""); }}>
                  Verify Another Domain
                </Button>
              </div>
            )}
          </div>
        </HudCard>
      </section>

      {/* Core Paradigm Value Proposition ("Validation, Not Exploitation") */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-16 relative">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-strike/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="text-center space-y-5 relative z-10">
          <Badge variant="info" className="bg-info/10 text-info border-info/30">PARADIGM DIFFERENCE</Badge>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-chalk tracking-tight drop-shadow-lg">
            Validation, Not Exploitation
          </h2>
          <p className="text-base md:text-lg text-mist/90 max-w-3xl mx-auto leading-relaxed font-light">
            Traditional penetration testing toolkits attempt to break into systems and extract sensitive data. Assumptr confirms security controls exist and function, then stops immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {[
            { icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>, color: "strike", title: "Cryptographic Scope", desc: "Domain ownership proven via DNS TXT or HTTP well-known token challenges with 90-day verification TTLs." },
            { icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>, color: "pass", title: "AI Assumption Parser", desc: "Claude API converts plain-English claims into structured test objects (attack_type, pass_condition)." },
            { icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>, color: "warn", title: "18 Test Executors", desc: "Specialized execution suite covering SQLi, XSS, SSRF, JWT, GraphQL, Cloud S3, Webhooks, and Payments." },
            { icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>, color: "info", title: "Raw HTTP Evidence", desc: "Every verdict is backed by raw HTTP Request/Response evidence logs for total transparency and auditability." }
          ].map((item, i) => (
            <div key={i} className="group p-[1px] rounded-xl bg-gradient-to-b from-white/10 to-transparent hover:from-strike/40 transition-all duration-500">
              <div className="h-full bg-abyss/90 backdrop-blur-xl p-8 rounded-xl space-y-5 shadow-2xl flex flex-col">
                <div className={`w-14 h-14 rounded-lg bg-${item.color}/10 border border-${item.color}/20 flex items-center justify-center text-2xl shadow-[0_0_20px_var(--${item.color}-bg)] group-hover:scale-110 transition-transform duration-500`}>
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-chalk group-hover:text-white transition-colors">{item.title}</h3>
                <p className="text-mist/80 text-[13px] leading-relaxed flex-grow">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 18 Executor Suite Showcase Table */}
      <section id="executors" className="py-24 px-6 md:px-12 max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Badge variant="pass" className="border-pass/30 text-pass bg-pass/10">18 CORE EXECUTORS</Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-chalk tracking-tight">
              Multi-Vector Test Executor Suite
            </h2>
          </div>

          <div className="flex bg-void/50 p-1.5 rounded-lg border border-white/5 font-mono text-[11px] font-semibold tracking-wider select-none backdrop-blur-md shadow-inner">
            <button
              onClick={() => setActiveTabTier("CAP_HTTP")}
              className={`px-5 py-2.5 rounded-md transition-all duration-300 ${
                activeTabTier === "CAP_HTTP"
                  ? "bg-strike text-white shadow-[0_0_15px_rgba(222,13,15,0.5)]"
                  : "text-mist hover:text-white hover:bg-white/5"
              }`}
            >
              CAP_HTTP
            </button>
            <button
              onClick={() => setActiveTabTier("CAP_NETWORK")}
              className={`px-5 py-2.5 rounded-md transition-all duration-300 ${
                activeTabTier === "CAP_NETWORK"
                  ? "bg-strike text-white shadow-[0_0_15px_rgba(222,13,15,0.5)]"
                  : "text-mist hover:text-white hover:bg-white/5"
              }`}
            >
              NETWORK
            </button>
            <button
              onClick={() => setActiveTabTier("CAP_STATE_CHANGING")}
              className={`px-5 py-2.5 rounded-md transition-all duration-300 ${
                activeTabTier === "CAP_STATE_CHANGING"
                  ? "bg-strike text-white shadow-[0_0_15px_rgba(222,13,15,0.5)]"
                  : "text-mist hover:text-white hover:bg-white/5"
              }`}
            >
              STATE_CHANGING
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-abyss/60 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-white/10 bg-void/80 text-[11px] font-mono text-fog uppercase tracking-widest">
                  <th className="p-5 font-semibold">Executor Routine</th>
                  <th className="p-5 font-semibold">Capability Tier</th>
                  <th className="p-5 font-semibold">Target Vulnerability Class / Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-[13px] bg-abyss/40">
                {activeTabTier === "CAP_HTTP" && (
                  <>
                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-5 text-strike font-bold group-hover:text-s-dim">run_headers</td>
                      <td className="p-5"><Badge variant="pass" className="bg-pass/10 border-pass/20">CAP_HTTP</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">CSP, HSTS, X-Frame-Options, TLS versions, CORS wildcards</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-5 text-strike font-bold group-hover:text-s-dim">run_sqli</td>
                      <td className="p-5"><Badge variant="pass" className="bg-pass/10 border-pass/20">CAP_HTTP</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">SQLi and NoSQLi across GET/POST parameters, JSON bodies, cookies</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-5 text-strike font-bold group-hover:text-s-dim">run_xss</td>
                      <td className="p-5"><Badge variant="pass" className="bg-pass/10 border-pass/20">CAP_HTTP</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">Reflected, stored, and DOM-based Cross-Site Scripting</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-5 text-strike font-bold group-hover:text-s-dim">run_ssrf</td>
                      <td className="p-5"><Badge variant="pass" className="bg-pass/10 border-pass/20">CAP_HTTP</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">SSRF targeting cloud metadata (169.254.169.254) and localhost</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-5 text-strike font-bold group-hover:text-s-dim">run_graphql</td>
                      <td className="p-5"><Badge variant="pass" className="bg-pass/10 border-pass/20">CAP_HTTP</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">GraphQL introspection, IDE exposure, query depth/cost limits</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors group">
                      <td className="p-5 text-strike font-bold group-hover:text-s-dim">run_auth</td>
                      <td className="p-5"><Badge variant="pass" className="bg-pass/10 border-pass/20">CAP_HTTP</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">JWT algorithm confusion (<code className="text-strike bg-strike/10 px-1 py-0.5 rounded">alg:none</code>), session cookie flags</td>
                    </tr>
                  </>
                )}

                {activeTabTier === "CAP_NETWORK" && (
                  <>
                    <tr className="hover:bg-white/5 transition-colors group animate-fadeIn">
                      <td className="p-5 text-warn font-bold">run_network</td>
                      <td className="p-5"><Badge variant="warn" className="bg-warn/10 border-warn/20">CAP_NETWORK</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">Socket scans on 15 dangerous ports (21, 22, 3389, 6379, 27017)</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors group animate-fadeIn" style={{ animationDelay: '50ms' }}>
                      <td className="p-5 text-warn font-bold">run_cloud</td>
                      <td className="p-5"><Badge variant="warn" className="bg-warn/10 border-warn/20">CAP_NETWORK</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">Public S3 bucket enumeration, cloud IAM metadata exposure</td>
                    </tr>
                  </>
                )}

                {activeTabTier === "CAP_STATE_CHANGING" && (
                  <>
                    <tr className="hover:bg-white/5 transition-colors group animate-fadeIn">
                      <td className="p-5 text-fail font-bold">run_file_upload</td>
                      <td className="p-5"><Badge variant="fail" className="bg-fail/10 border-fail/20">STATE_CHANGING</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">Extension bypass, MIME spoofing, polyglot uploads, zip bomb validation</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors group animate-fadeIn" style={{ animationDelay: '50ms' }}>
                      <td className="p-5 text-fail font-bold">run_webhook</td>
                      <td className="p-5"><Badge variant="fail" className="bg-fail/10 border-fail/20">STATE_CHANGING</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">Unauthenticated webhooks, HMAC bypass, X-Forwarded-For IP spoofing</td>
                    </tr>
                    <tr className="hover:bg-white/5 transition-colors group animate-fadeIn" style={{ animationDelay: '100ms' }}>
                      <td className="p-5 text-fail font-bold">run_payment</td>
                      <td className="p-5"><Badge variant="fail" className="bg-fail/10 border-fail/20">STATE_CHANGING</Badge></td>
                      <td className="p-5 text-mist group-hover:text-chalk transition-colors">Unauthenticated payment routes, amount tampering, IDOR on billing</td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Subscription Pricing Matrix */}
      <section id="pricing" className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <Badge variant="pass" className="border-pass/30 bg-pass/10 text-pass">TRANSPARENT PRICING</Badge>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-chalk tracking-tight">
            Subscription Plans
          </h2>
          <p className="text-base text-mist/90 max-w-2xl mx-auto font-light">
            Choose the tier that matches your infrastructure scope and capability requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Starter */}
          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
            <div className="h-full p-8 md:p-10 flex flex-col justify-between space-y-8 bg-abyss/80 backdrop-blur-xl rounded-2xl">
              <div className="space-y-6">
                <span className="font-mono text-sm text-mist uppercase tracking-widest font-semibold">Starter</span>
                <div className="flex items-end gap-1.5">
                  <span className="font-display text-5xl font-extrabold text-chalk">$299</span>
                  <span className="font-mono text-sm text-fog mb-1">/ mo</span>
                </div>
                <ul className="space-y-3.5 font-mono text-[13px] text-mist/90 pt-6 border-t border-white/10">
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> 1 Verified Domain Scope</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> 500 Monthly Credits</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> CAP_HTTP Tier Included</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> PDF & JSON Report Export</li>
                  <li className="flex items-center gap-2 opacity-50"><span className="text-fog">×</span> Single User Access Only</li>
                </ul>
              </div>
              <Link href="/auth">
                <button className="w-full py-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-chalk font-semibold tracking-wide transition-all duration-300">
                  Choose Starter
                </button>
              </Link>
            </div>
          </div>

          {/* Pro */}
          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-strike to-strike/20 relative z-10 transform md:-translate-y-4 shadow-[0_0_50px_rgba(222,13,15,0.2)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 select-none z-20">
              <Badge variant="pass" className="bg-strike text-white border-none shadow-[0_0_15px_rgba(222,13,15,0.6)] px-4 py-1.5">MOST POPULAR</Badge>
            </div>
            <div className="h-full p-8 md:p-12 flex flex-col justify-between space-y-8 bg-deep rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-strike/10 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="space-y-6 relative z-10">
                <span className="font-mono text-sm text-strike font-bold uppercase tracking-widest">Pro Plan</span>
                <div className="flex items-end gap-1.5">
                  <span className="font-display text-6xl font-extrabold text-white drop-shadow-md">$799</span>
                  <span className="font-mono text-sm text-mist mb-2">/ mo</span>
                </div>
                <ul className="space-y-3.5 font-mono text-[13px] text-chalk pt-6 border-t border-white/10">
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> 5 Verified Domain Scopes</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> 2,500 Monthly Credits</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> All Capabilities (HTTP, Net, State)</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> Playwright Browser Discovery</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> Password-Protected Shared Links</li>
                </ul>
              </div>
              <Link href="/auth" className="relative z-10">
                <Button variant="primary" fullWidth className="py-4 shadow-[0_0_25px_rgba(222,13,15,0.4)] hover:shadow-[0_0_40px_rgba(222,13,15,0.7)] text-base">
                  Start Pro Plan &rarr;
                </Button>
              </Link>
            </div>
          </div>

          {/* Enterprise */}
          <div className="p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent">
            <div className="h-full p-8 md:p-10 flex flex-col justify-between space-y-8 bg-abyss/80 backdrop-blur-xl rounded-2xl">
              <div className="space-y-6">
                <span className="font-mono text-sm text-mist uppercase tracking-widest font-semibold">Enterprise</span>
                <div className="flex items-end gap-1.5">
                  <span className="font-display text-4xl font-extrabold text-chalk">Custom</span>
                </div>
                <ul className="space-y-3.5 font-mono text-[13px] text-mist/90 pt-6 border-t border-white/10">
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> Custom Domain Allocation</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> Custom Computational Credits</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> On-Premise Engine Option</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> Full RBAC + SAML / SSO</li>
                  <li className="flex items-center gap-2"><span className="text-strike">✓</span> Dedicated Security Engineer</li>
                </ul>
              </div>
              <Link href="/auth">
                <button className="w-full py-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-chalk font-semibold tracking-wide transition-all duration-300">
                  Contact Sales
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-void relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 font-mono text-[13px] text-mist">
            <div className="flex items-center gap-4">
              <div className="relative w-8 h-8 opacity-80 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                <Image src="/assumptr-logo.png" alt="Assumptr" fill sizes="32px" className="object-contain" />
              </div>
              <span>Assumptr Security Assumptions Validation Platform &bull; v1.0</span>
            </div>

            <div className="flex items-center gap-8">
              <Link href="/dashboard" className="hover:text-white transition-colors">Console</Link>
              <Link href="/dashboard/scope" className="hover:text-white transition-colors">Scope</Link>
              <Link href="/dashboard/assumptions" className="hover:text-white transition-colors">Templates</Link>
              <Link href="/auth" className="hover:text-white transition-colors">Sign In</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
