# Assumptr Web Frontend
 
This is the web frontend for **Assumptr**, built with [Next.js](https://nextjs.org/) (App Router), React 19, Tailwind CSS v4, and TypeScript.

## Product Vision & Description

**Assumptr** is an enterprise-grade security assumptions validation platform designed to continuously test, verify, and monitor organizational security claims ("assumptions"). Unlike traditional attack-focused vulnerability scanners or penetration testing suites, Assumptr operates strictly under the paradigm of **validation, not exploitation**.

The platform enables organizations to state what they believe is secure about their systems, cryptographically prove domain ownership, and perform automated multi-vector testing against live endpoints. Every claim returns a definitive verdict (**PASS**, **FAIL**, **WARN**, or **INFO**) accompanied by raw HTTP evidence and concrete remediation steps.

> **Core Principle:** Assumptr tests confirm whether a security control exists and functions as intended, then stop immediately. A finding proves a control weakness without extracting sensitive data or disrupting production systems.


## Architecture & Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19 (Server Components by default)
- **Styling**: Tailwind CSS v4 (CSS-first, via `@tailwindcss/postcss`)
- **Language**: TypeScript 5 (strict mode)
- **Package Manager**: pnpm

## Getting Started

First, install the dependencies using pnpm:

```bash
pnpm install
```

Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3023](http://localhost:3023) with your browser to see the result. (Note: The dev server runs on port 3023 by default as configured in `package.json`).

## Application Flow & Routes

The application follows a secure flow model:

**Auth (sign in / sign up) → Dashboard → per-asset Gate verification.**

- **`/`** — Entry redirect: to `/dashboard` if authenticated, else `/auth`.
- **`/auth`** — Sign in / create account. The public front door.
- **`/dashboard`** — Requires auth. If a user has zero verified assets, the first run launches the full-screen Gate onboarding flow.
- **`/dashboard/scope`** — Verified assets + capability tiers. Users can add new assets here, which opens the Gate verification modal for ownership and authorization (Rules of Engagement).
- Other sub-routes include: `/dashboard/assumptions`, `/dashboard/engagements`, `/dashboard/reports/:id`, `/dashboard/graphs`, `/dashboard/credits`, `/dashboard/audit`, `/dashboard/settings`.
- Public routes: `/pricing`, `/r/:reportId` (password-protected shared reports).

## Verification (The Gate)

The Gate is a per-asset verification flow that controls the testing scope. Every domain/asset added must pass it:

1. **Ownership**: Verified via DNS TXT record or well-known-file challenge. Unlocks read-style HTTP tests (`CAP_HTTP`).
2. **Authorization**: A signed Rules-of-Engagement reference. Unlocks Network (port scan) and State-changing (webhook / payment) tests.

*Note: Tests against an asset are strictly blocked (fail-closed) on the backend engine side until the asset is fully verified.*

## Design Tokens

The application adheres to the following visual aesthetic, aligned with the Assumptr engine's generated reports:

- **Strike Red**: `#DE0D0F` (primary / seam glow)
- **Pass Green**: `#00D97E`
- **Dark Backgrounds**: `#020409` / `#0b0f1a`

## Backend Integration

The frontend interfaces with the Assumptr FastAPI backend engine. The security-critical flows (domain verification, scope, and capability grants) are faithfully represented in the UI, enforcing that elevated capabilities require explicit verification and RoE grants before any tests can run.
