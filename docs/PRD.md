# Product Requirement Document (PRD) - Assumptr Platform
**Version:** 1.0  
**Date:** June 2026  
**Status:** Approved / Active  
**Classification:** Confidential / Internal Development Use  

---

## 1. Executive Summary & Vision
**Assumptr** is an enterprise-grade security assumptions validation platform designed to continuously test, verify, and monitor organizational security claims ("assumptions"). Unlike traditional attack-focused vulnerability scanners or penetration testing suites, Assumptr operates strictly under the paradigm of **validation, not exploitation**. 

The platform enables organizations to state what they believe is secure about their systems, cryptographically prove domain ownership, and perform automated multi-vector testing against live endpoints. Every claim returns a definitive verdict (**PASS**, **FAIL**, **WARN**, or **INFO**) accompanied by raw HTTP evidence and concrete remediation steps.

> **Core Principle:** Assumptr tests confirm whether a security control exists and functions as intended, then stop immediately. A finding proves a control weakness without extracting sensitive data or disrupting production systems.

---

## 2. System Architecture & Core Pipeline
The core engine processes security scans through a strict 6-stage sequential pipeline:

```
[ Intake / Assumptions ] ──> [ scope.py ] ──> [ crawler.py ] ──> [ auth.py ] ──> [ dispatcher.py ] ──> [ executors.py ] ──> [ report.py ]
```

### Module Responsibilities
1. **`scope.py` (Authorisation Chokepoint):** Enforces domain ownership checks, tracks 90-day verification TTL, evaluates capability grants (HTTP, Network, State-changing), and logs events to an immutable audit trail.
2. **`assumption_parser.py` (AI Translation):** Uses Claude API to convert plain-English assumptions into structured test cases (`attack_type`, `pass_condition`, `fail_condition`, `remediation_hint`, `severity`).
3. **`crawler.py` (Endpoint Discovery):** Executes subdomain probing, OpenAPI spec parsing, HTML/JS asset crawling, login endpoint detection, and optional Playwright browser spidering.
4. **`auth.py` (Credential Acquisition):** Handles direct token paste, HTTP form login, and Playwright browser token capture. Automatically detects token types (JWT, Sanctum, Bearer, API Keys).
5. **`dispatcher.py` (Executor Routing):** Maps test cases to executors using a 3-tier cascade: 139-entry Static Template Map → Regex Keyword Rules → Claude API Fallback Router.
6. **`executors.py` (18 Test Modules):** Executes specific test logic against discovered endpoints and returns structured `Finding` objects.
7. **`report.py` (Score & Report Generation):** Aggregates findings, computes global security score, outputs terminal scoreboards, JSON reports, and triggers PDF compilation.

---

## 3. Test Executor Suite (18 Core Executors)

| Executor | Capability Tier | Target Vulnerability Class / Scope |
| :--- | :--- | :--- |
| `run_headers` | HTTP | CSP, HSTS, X-Frame-Options, TLS versions, CORS wildcards |
| `run_sqli` | HTTP | SQLi and NoSQLi across GET/POST parameters, JSON bodies, and cookies |
| `run_xss` | HTTP | Reflected, stored, and DOM-based Cross-Site Scripting |
| `run_ssrf` | HTTP | SSRF targeting cloud metadata (169.254.169.254) and localhost |
| `run_traversal` | HTTP | Path traversal via directory sequences, encoding, and null bytes |
| `run_exposure` | HTTP | Sensitive file probing (.env, .git/config, source maps, backup.sql) |
| `run_web_misc` | HTTP | Open redirects, stack trace leaks, debug indicators, JS secrets |
| `run_graphql` | HTTP | GraphQL introspection, IDE exposure, query depth/cost limits |
| `run_api_discovery` | HTTP | Unauthenticated API route exposure, public OpenAPI spec docs |
| `run_email` | HTTP | SPF, DKIM, and DMARC DNS record existence and policy strength |
| `run_admin_access` | HTTP (+ Creds) | Horizontal/Vertical privilege escalation, IDOR on admin routes |
| `run_auth` | HTTP (+ Creds) | JWT algorithm confusion (`alg:none`), session cookie flags, logout invalidation |
| `run_rate_limit` | HTTP / State | Brute-force lockout enforcement on login routes (429/423 checks) |
| `run_network` | Network | Socket scans on 15 dangerous ports (21, 22, 3389, 6379, 27017), subdomain takeover |
| `run_cloud` | Network | Public S3 bucket enumeration, cloud IAM metadata exposure |
| `run_file_upload` | State-changing | Extension bypass, MIME spoofing, polyglot uploads, zip bomb validation |
| `run_webhook` | State-changing | Unauthenticated webhooks, HMAC bypass, X-Forwarded-For IP spoofing |
| `run_payment_access` | State-changing | Unauthenticated payment routes, amount tampering, IDOR on billing |

---

## 4. Frontend Application Architecture & Routes

The frontend is a desktop-first single-page application (SPA).

### Route Map
- `/` — **The Gate:** Full-screen entry point. Domain verification input & DNS token challenge.
- `/auth` — **Auth Overlay:** Sign in / Sign up cards overlaying blurred Gate background.
- `/dashboard` — **Overview:** Security posture stats, recent engagements, threat feed.
- `/dashboard/assumptions` — **Intake:** 139-template browser (Categories A-O), custom AI prompt parser, queue manager.
- `/dashboard/engagements` — **Engagements:** Table of historical scans, status badges, scores, direct report links.
- `/dashboard/reports/:id` — **Report Detail:** SVG Score Ring, verdict breakdown, expandable Finding cards with HTTP evidence.
- `/dashboard/graphs` — **Analytics:** 2x2 SVG chart grid (Score history 90d, Severity breakdown, Threat trends, Pass/Fail ratios).
- `/dashboard/credits` — **Credits:** Real-time usage gauge, operation cost table, top-up package checkout.
- `/dashboard/scope` — **Scope:** Verified domain inventory, 90-day expiration countdowns, RoE reference grants.
- `/dashboard/audit` — **Audit Log:** Live WebSocket event stream, filters, export options.
- `/dashboard/settings` — **Settings:** Profile, team RBAC, API key rotation, billing management.
- `/r/:reportId` — **Shared Report:** Password-protected public report view for client stakeholders.

---

## 5. Subscriptions & Computational Credit System

### Plan Comparison
| Feature | Starter ($299/mo) | Pro ($799/mo) | Enterprise (Custom) |
| :--- | :--- | :--- | :--- |
| **Verified Domains** | 1 Domain | 5 Domains | Custom Allocation |
| **Monthly Credits** | 500 Credits | 2,500 Credits | Custom Allocation |
| **Capabilities** | HTTP Only | HTTP, Network, State-changing | All + On-Premise Option |
| **Browser Discovery** | No | Playwright Included | Playwright Included |
| **Reporting & Export** | PDF & JSON | PDF, JSON, Shared Links, Audit CSV | Custom Branded Reports |
| **Team Access** | Single User | Single User | Full RBAC + SSO/SAML |

### Credit Cost Schedule
- **Assumption Parsed by Claude:** 1 credit
- **Test Case Executed by Executor:** 0.5 credits
- **Claude API Fallback Router Call:** 1 credit
- **Playwright Browser Session:** 5 credits
- **Domain Verification & PDF Generation:** FREE

---

## 6. Implementation Gap & Technical Roadmap
1. **ScopedSession Wiring:** Wire `ScopedSession` directly into `crawler.py` and all HTTP executors to enforce scope checks.
2. **Socket Level Guards:** Add explicit `assert_in_scope` checks inside `run_network` and `run_cloud` to guard raw socket calls.
3. **Verdict Refinement:** Refine executors (e.g., `run_sqli`) so narrow or incomplete checks return `INFO` instead of false `PASS`.
4. **Python 3.12 Modernization:** Replace deprecated `datetime.utcnow()` calls with `datetime.now(datetime.UTC)`.
5. **Web Interface Launch:** Complete React SPA build out linked to REST endpoints and WebSocket channels (`wss://api.assumptr.io/ws/scan/:id` and `/ws/audit`).
