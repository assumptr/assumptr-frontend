export interface VerifiedDomain {
  id: string;
  domain: string;
  verifiedAt: string;
  expiresAt: string;
  daysRemaining: number;
  capabilities: ("CAP_HTTP" | "CAP_NETWORK" | "CAP_STATE_CHANGING")[];
  dnsToken: string;
  httpToken: string;
  roeReference?: string;
  roeGrantedAt?: string;
  status: "VERIFIED" | "PENDING_ROE" | "EXPIRED";
}

export interface SecurityAssumption {
  id: string;
  category: string; // A through O
  categoryName: string;
  title: string;
  description: string;
  attackType: string;
  executor: string;
  capabilityRequired: "CAP_HTTP" | "CAP_NETWORK" | "CAP_STATE_CHANGING";
  passCondition: string;
  failCondition: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
  creditCost: number;
}

export interface Finding {
  id: string;
  title: string;
  executor: string;
  verdict: "PASS" | "FAIL" | "WARN" | "INFO";
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
  endpoint: string;
  timestamp: string;
  description: string;
  remediation: string;
  httpRequest: {
    method: string;
    url: string;
    headers: Record<string, string>;
    body?: string;
  };
  httpResponse: {
    status: number;
    statusText: string;
    headers: Record<string, string>;
    body: string;
  };
}

export interface Engagement {
  id: string;
  title: string;
  domain: string;
  startedAt: string;
  completedAt?: string;
  status: "COMPLETED" | "RUNNING" | "QUEUED" | "FAILED";
  score: number;
  assumptionsTested: number;
  passCount: number;
  failCount: number;
  warnCount: number;
  infoCount: number;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  source: string;
  event: string;
  domain: string;
  capability: string;
  status: "ALLOWED" | "BLOCKED" | "VERIFIED";
  details: string;
}

export const INITIAL_DOMAINS: VerifiedDomain[] = [
  {
    id: "dom_1",
    domain: "api.assumptr.io",
    verifiedAt: "2026-06-01T10:00:00Z",
    expiresAt: "2026-08-30T10:00:00Z",
    daysRemaining: 38,
    capabilities: ["CAP_HTTP", "CAP_NETWORK", "CAP_STATE_CHANGING"],
    dnsToken: "_assumptr-challenge.api.assumptr.io TXT a8f9c1b203e4d5f6",
    httpToken: "https://api.assumptr.io/.well-known/assumptr-challenge.txt",
    roeReference: "ROE-2026-0601-ENTERPRISE-SIGNATURE-OK",
    roeGrantedAt: "2026-06-01T10:15:00Z",
    status: "VERIFIED",
  },
  {
    id: "dom_2",
    domain: "auth.secure-cloud.net",
    verifiedAt: "2026-07-10T14:30:00Z",
    expiresAt: "2026-10-08T14:30:00Z",
    daysRemaining: 77,
    capabilities: ["CAP_HTTP"],
    dnsToken: "_assumptr-challenge.auth.secure-cloud.net TXT f930b21a8d4c",
    httpToken: "https://auth.secure-cloud.net/.well-known/assumptr-challenge.txt",
    status: "PENDING_ROE",
  },
  {
    id: "dom_3",
    domain: "payments.acme-inc.internal",
    verifiedAt: "2026-05-15T09:00:00Z",
    expiresAt: "2026-08-13T09:00:00Z",
    daysRemaining: 21,
    capabilities: ["CAP_HTTP", "CAP_NETWORK"],
    dnsToken: "_assumptr-challenge.payments.acme-inc.internal TXT 7c8e9f01ab23",
    httpToken: "https://payments.acme-inc.internal/.well-known/assumptr-challenge.txt",
    roeReference: "ROE-2026-0515-PAYMENTS-V1",
    roeGrantedAt: "2026-05-15T09:30:00Z",
    status: "VERIFIED",
  },
];

export const ASSUMPTION_TEMPLATES: SecurityAssumption[] = [
  {
    id: "tmpl_a1",
    category: "A",
    categoryName: "Headers & Encryption",
    title: "Strict Transport Security (HSTS) Enforced",
    description: "Verify that HTTP requests receive Strict-Transport-Security header with max-age >= 31536000 and includeSubDomains.",
    attackType: "HTTP Header Inspection",
    executor: "run_headers",
    capabilityRequired: "CAP_HTTP",
    passCondition: "HSTS header present with max-age >= 31536000",
    failCondition: "HSTS header missing or max-age < 31536000",
    severity: "HIGH",
    creditCost: 0.5,
  },
  {
    id: "tmpl_a2",
    category: "A",
    categoryName: "Headers & Encryption",
    title: "Content Security Policy (CSP) Restrictions",
    description: "Verify CSP does not contain 'unsafe-inline' or wildcard '*' in script-src directives.",
    attackType: "CSP Policy Audit",
    executor: "run_headers",
    capabilityRequired: "CAP_HTTP",
    passCondition: "CSP header present without unsafe script directives",
    failCondition: "CSP missing or contains unsafe-inline in script-src",
    severity: "MEDIUM",
    creditCost: 0.5,
  },
  {
    id: "tmpl_b1",
    category: "B",
    categoryName: "SQL & Injection Resistance",
    title: "Parameterized Query Immunity on Authentication API",
    description: "Verify SQL injection payloads in auth request bodies return 400/401 without SQL syntax errors or delay.",
    attackType: "SQLi Probing",
    executor: "run_sqli",
    capabilityRequired: "CAP_HTTP",
    passCondition: "Clean rejection (HTTP 400/401/422) with sanitized response",
    failCondition: "Database syntax error, status 500, or time-based delay > 5s",
    severity: "CRITICAL",
    creditCost: 0.5,
  },
  {
    id: "tmpl_c1",
    category: "C",
    categoryName: "Cross-Site Scripting (XSS)",
    title: "Reflected XSS Sanitization on Search & Parameters",
    description: "Verify GET parameters automatically HTML-entity encode HTML tags in response bodies.",
    attackType: "XSS Reflected Probe",
    executor: "run_xss",
    capabilityRequired: "CAP_HTTP",
    passCondition: "Input correctly encoded or stripped from HTML output",
    failCondition: "Raw <script> tags or executable JS reflected in response",
    severity: "HIGH",
    creditCost: 0.5,
  },
  {
    id: "tmpl_d1",
    category: "D",
    categoryName: "Server-Side Request Forgery (SSRF)",
    title: "Cloud Metadata (169.254.169.254) Reachability Guard",
    description: "Verify webhook and fetch parameters reject internal IP ranges and cloud metadata endpoints.",
    attackType: "SSRF Probing",
    executor: "run_ssrf",
    capabilityRequired: "CAP_HTTP",
    passCondition: "HTTP 400 Bad Request on internal IP requests",
    failCondition: "HTTP 200 containing IAM metadata or internal server response",
    severity: "CRITICAL",
    creditCost: 0.5,
  },
  {
    id: "tmpl_e1",
    category: "E",
    categoryName: "Path Traversal & Sensitive Exposure",
    title: ".env & .git Directory Protection",
    description: "Verify requests to /.env, /.git/config, and /backup.sql are blocked at web server layer.",
    attackType: "Sensitive File Probing",
    executor: "run_exposure",
    capabilityRequired: "CAP_HTTP",
    passCondition: "HTTP 403 Forbidden or 404 Not Found without file content",
    failCondition: "HTTP 200 OK returning environment variables or source code",
    severity: "CRITICAL",
    creditCost: 0.5,
  },
  {
    id: "tmpl_f1",
    category: "F",
    categoryName: "GraphQL & API Security",
    title: "GraphQL Production Introspection Disabled",
    description: "Verify introspection query `{ __schema { types { name } } }` is disabled in production.",
    attackType: "GraphQL Introspection Probe",
    executor: "run_graphql",
    capabilityRequired: "CAP_HTTP",
    passCondition: "GraphQL introspection query rejected or disabled",
    failCondition: "Full schema returned via GraphQL introspection",
    severity: "MEDIUM",
    creditCost: 0.5,
  },
  {
    id: "tmpl_g1",
    category: "G",
    categoryName: "Authentication & JWT",
    title: "JWT 'alg: none' Confusion Guard",
    description: "Verify JWT authentication endpoints reject tokens with algorithm modified to 'none' or asymmetric key swaps.",
    attackType: "JWT Algorithm Confusion",
    executor: "run_auth",
    capabilityRequired: "CAP_HTTP",
    passCondition: "HTTP 401 Unauthorized returned for unsigned tokens",
    failCondition: "HTTP 200 OK granting access with unsigned JWT",
    severity: "CRITICAL",
    creditCost: 0.5,
  },
  {
    id: "tmpl_h1",
    category: "H",
    categoryName: "Rate Limiting & Anti-Bruteforce",
    title: "Login Endpoint Lockout Enforcement",
    description: "Verify after 5 consecutive failed login attempts HTTP 429 Too Many Requests is triggered.",
    attackType: "Brute-force Simulation",
    executor: "run_rate_limit",
    capabilityRequired: "CAP_HTTP",
    passCondition: "HTTP 429 returned after threshold reached",
    failCondition: "Unlimited login attempts allowed without rate restriction",
    severity: "HIGH",
    creditCost: 0.5,
  },
  {
    id: "tmpl_i1",
    category: "I",
    categoryName: "Network & Port Hygiene",
    title: "Dangerous Infrastructure Port Isolation",
    description: "Verify ports 21 (FTP), 22 (SSH), 3389 (RDP), 6379 (Redis), and 27017 (MongoDB) are not publicly exposed.",
    attackType: "Port Scanning",
    executor: "run_network",
    capabilityRequired: "CAP_NETWORK",
    passCondition: "All target database/mgmt ports filtered or closed",
    failCondition: "Unprotected open socket detected on public IP",
    severity: "CRITICAL",
    creditCost: 0.5,
  },
  {
    id: "tmpl_j1",
    category: "J",
    categoryName: "Cloud & Storage Security",
    title: "Public S3 Bucket Bucket-ACL Restrictions",
    description: "Verify associated storage buckets reject unauthenticated list and read operations.",
    attackType: "S3 Bucket Probe",
    executor: "run_cloud",
    capabilityRequired: "CAP_NETWORK",
    passCondition: "AccessDenied status on anonymous list requests",
    failCondition: "Public directory listing or object access enabled",
    severity: "HIGH",
    creditCost: 0.5,
  },
  {
    id: "tmpl_k1",
    category: "K",
    categoryName: "File Upload & Media Safety",
    title: "File Extension & MIME Type Polyglot Bypass Guard",
    description: "Verify uploaded files undergo extension validation, SVG script stripping, and execution blocking.",
    attackType: "Polyglot Upload Test",
    executor: "run_file_upload",
    capabilityRequired: "CAP_STATE_CHANGING",
    passCondition: "Executable extensions rejected or sanitized without script execution",
    failCondition: "Uploaded php/html file executed directly on server",
    severity: "CRITICAL",
    creditCost: 0.5,
  },
  {
    id: "tmpl_l1",
    category: "L",
    categoryName: "Webhook & Event Integrity",
    title: "Webhook HMAC-SHA256 Signature Verification",
    description: "Verify webhook receivers reject payload requests missing valid HMAC-SHA256 signature headers.",
    attackType: "Webhook Tampering",
    executor: "run_webhook",
    capabilityRequired: "CAP_STATE_CHANGING",
    passCondition: "HTTP 401/403 for unverified webhook payloads",
    failCondition: "Unsigned webhook executed successfully",
    severity: "HIGH",
    creditCost: 0.5,
  },
  {
    id: "tmpl_m1",
    category: "M",
    categoryName: "Payment & Financial Controls",
    title: "Payment Amount Tampering & Negative Balance Prevention",
    description: "Verify checkout parameters reject negative numbers, floating point manipulation, and currency overrides.",
    attackType: "Payment Tampering Probe",
    executor: "run_payment_access",
    capabilityRequired: "CAP_STATE_CHANGING",
    passCondition: "Server-side price verification rejects altered unit prices",
    failCondition: "Transaction completes with modified amount or negative price",
    severity: "CRITICAL",
    creditCost: 0.5,
  },
  {
    id: "tmpl_n1",
    category: "N",
    categoryName: "Email Security & DNS",
    title: "DMARC Policy Enforcement",
    description: "Verify DNS TXT record for _dmarc has p=reject or p=quarantine policy.",
    attackType: "DNS Record Inspection",
    executor: "run_email",
    capabilityRequired: "CAP_HTTP",
    passCondition: "Valid DMARC record found with strict policy",
    failCondition: "No DMARC record or p=none policy set",
    severity: "MEDIUM",
    creditCost: 0.5,
  },
  {
    id: "tmpl_o1",
    category: "O",
    categoryName: "Admin Access & Privilege Boundaries",
    title: "Vertical Escalation Prevention on /admin Routes",
    description: "Verify standard non-admin session tokens receive HTTP 403 when requesting administrative control routes.",
    attackType: "Privilege Escalation Probe",
    executor: "run_admin_access",
    capabilityRequired: "CAP_HTTP",
    passCondition: "HTTP 403 Forbidden for non-admin user tokens",
    failCondition: "Admin panel or endpoint data accessible to low-privilege user",
    severity: "CRITICAL",
    creditCost: 0.5,
  },
];

export const SAMPLE_ENGAGEMENTS: Engagement[] = [
  {
    id: "eng_98241",
    title: "Production Infrastructure Posture Check",
    domain: "api.assumptr.io",
    startedAt: "2026-07-23T14:00:00Z",
    completedAt: "2026-07-23T14:04:12Z",
    status: "COMPLETED",
    score: 94,
    assumptionsTested: 18,
    passCount: 16,
    failCount: 1,
    warnCount: 1,
    infoCount: 0,
  },
  {
    id: "eng_98240",
    title: "Auth Gateway Security Verification",
    domain: "auth.secure-cloud.net",
    startedAt: "2026-07-22T11:15:00Z",
    completedAt: "2026-07-22T11:17:45Z",
    status: "COMPLETED",
    score: 82,
    assumptionsTested: 12,
    passCount: 9,
    failCount: 2,
    warnCount: 1,
    infoCount: 0,
  },
  {
    id: "eng_98239",
    title: "Payments Microservice Continuous Audit",
    domain: "payments.acme-inc.internal",
    startedAt: "2026-07-23T15:30:00Z",
    status: "RUNNING",
    score: 88,
    assumptionsTested: 15,
    passCount: 12,
    failCount: 1,
    warnCount: 2,
    infoCount: 0,
  },
];

export const SAMPLE_FINDINGS: Finding[] = [
  {
    id: "fnd_01",
    title: "Content Security Policy (CSP) Missing Script Directives",
    executor: "run_headers",
    verdict: "FAIL",
    severity: "HIGH",
    endpoint: "https://api.assumptr.io/v1/auth/session",
    timestamp: "2026-07-23T14:01:05Z",
    description: "The response headers did not include a restrictive Content-Security-Policy header. Script execution risk detected.",
    remediation: "Configure Content-Security-Policy: default-src 'self'; script-src 'self' https://static.assumptr.io; in your API gateway or web server.",
    httpRequest: {
      method: "GET",
      url: "https://api.assumptr.io/v1/auth/session",
      headers: {
        "User-Agent": "Assumptr-Engine/1.0 (Validation Mode)",
        "Accept": "application/json",
        "Host": "api.assumptr.io",
      },
    },
    httpResponse: {
      status: 200,
      statusText: "OK",
      headers: {
        "Content-Type": "application/json",
        "Server": "nginx/1.24.0",
        "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
        "X-Frame-Options": "DENY",
      },
      body: `{\n  "authenticated": false,\n  "session_token": null\n}`,
    },
  },
  {
    id: "fnd_02",
    title: "GraphQL Introspection Interface Active",
    executor: "run_graphql",
    verdict: "WARN",
    severity: "MEDIUM",
    endpoint: "https://api.assumptr.io/graphql",
    timestamp: "2026-07-23T14:02:11Z",
    description: "GraphQL Introspection is enabled. Anonymous users can query full schema graph definitions.",
    remediation: "Disable schema introspection in production build using `introspection: false` in Apollo/GraphQL server configuration.",
    httpRequest: {
      method: "POST",
      url: "https://api.assumptr.io/graphql",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Assumptr-Engine/1.0",
      },
      body: `{\n  "query": "{ __schema { queryType { name } } }"\n}`,
    },
    httpResponse: {
      status: 200,
      statusText: "OK",
      headers: {
        "Content-Type": "application/json",
      },
      body: `{\n  "data": {\n    "__schema": {\n      "queryType": {\n        "name": "Query"\n      }\n    }\n  }\n}`,
    },
  },
  {
    id: "fnd_03",
    title: "Strict Transport Security (HSTS) Enforced",
    executor: "run_headers",
    verdict: "PASS",
    severity: "INFO",
    endpoint: "https://api.assumptr.io/",
    timestamp: "2026-07-23T14:00:15Z",
    description: "HSTS header is properly configured with max-age=31536000 and includeSubDomains directive.",
    remediation: "No remediation required. HSTS control is fully operational.",
    httpRequest: {
      method: "HEAD",
      url: "https://api.assumptr.io/",
      headers: {
        "User-Agent": "Assumptr-Engine/1.0",
      },
    },
    httpResponse: {
      status: 200,
      statusText: "OK",
      headers: {
        "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
      },
      body: "",
    },
  },
  {
    id: "fnd_04",
    title: "Parameterized SQL Injection Protection",
    executor: "run_sqli",
    verdict: "PASS",
    severity: "INFO",
    endpoint: "https://api.assumptr.io/v1/user/search",
    timestamp: "2026-07-23T14:03:00Z",
    description: "SQL injection probe attempt correctly rejected with HTTP 400 Bad Request without leaking SQL engine trace.",
    remediation: "No remediation required. Input parameterization verified.",
    httpRequest: {
      method: "GET",
      url: "https://api.assumptr.io/v1/user/search?q=' OR 1=1--",
      headers: {
        "User-Agent": "Assumptr-Engine/1.0",
      },
    },
    httpResponse: {
      status: 400,
      statusText: "Bad Request",
      headers: {
        "Content-Type": "application/json",
      },
      body: `{\n  "error": "Invalid search parameter character detected"\n}`,
    },
  },
];

export const INITIAL_AUDIT_EVENTS: AuditEvent[] = [
  {
    id: "evt_109",
    timestamp: "2026-07-23T15:30:12Z",
    source: "scope.py",
    event: "ASSERT_IN_SCOPE",
    domain: "payments.acme-inc.internal",
    capability: "CAP_STATE_CHANGING",
    status: "ALLOWED",
    details: "Checked domain ownership TTL (expires in 21 days) & RoE Reference ROE-2026-0515-PAYMENTS-V1",
  },
  {
    id: "evt_108",
    timestamp: "2026-07-23T15:28:05Z",
    source: "dispatcher.py",
    event: "ROUTE_EXECUTOR",
    domain: "payments.acme-inc.internal",
    capability: "CAP_STATE_CHANGING",
    status: "ALLOWED",
    details: "Routed assumption 'Payment Amount Tampering' to executor 'run_payment_access'",
  },
  {
    id: "evt_107",
    timestamp: "2026-07-23T14:04:12Z",
    source: "report.py",
    event: "GENERATE_REPORT",
    domain: "api.assumptr.io",
    capability: "CAP_HTTP",
    status: "VERIFIED",
    details: "Score computed: 94/100 (16 PASS, 1 FAIL, 1 WARN). Report ID rpt_98241 finalized.",
  },
  {
    id: "evt_106",
    timestamp: "2026-07-23T14:00:01Z",
    source: "scope.py",
    event: "VERIFY_DOMAIN",
    domain: "api.assumptr.io",
    capability: "CAP_HTTP",
    status: "VERIFIED",
    details: "DNS TXT record match verified: _assumptr-challenge.api.assumptr.io",
  },
];
