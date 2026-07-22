# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

This is the **Assumptr web frontend**. Read the [parent CLAUDE.md](../CLAUDE.md) first for the product, the security model, and the enforced standards. **Current state: this is a bare `create-next-app` scaffold** — the default template page is still in `app/page.tsx` and none of the product UI described in the docs exists yet. The design docs are the spec you build toward.

## Commands

This project uses **pnpm** (there is a `pnpm-lock.yaml` and `pnpm-workspace.yaml`); prefer it over npm/yarn to respect the lockfile.

```bash
pnpm install
pnpm dev      # next dev — http://localhost:3000
pnpm build    # next build
pnpm start    # next start (serve the production build)
pnpm lint     # eslint (flat config in eslint.config.mjs, extends eslint-config-next)
```

There is **no test runner configured yet** — add one (and tests) per the parent standards when you build real components.

## Stack

- **Next.js 16** (App Router — `app/` directory) with **React 19**. Assume Server Components by default; the `nextjs` skill documents the 16-specific gotchas (async route params, `"use cache"`, `proxy.ts`) — consult it before non-trivial App Router work.
- **Tailwind CSS v4**, configured via `@tailwindcss/postcss` in `postcss.config.mjs` (v4 is CSS-first — there is no `tailwind.config.js`; global styles live in `app/globals.css`). The `tailwind-v4-shadcn` skill is relevant if adding shadcn/ui.
- **TypeScript 5**, strict via `tsconfig.json`.

## What to build (from docs/)

`docs/assumptr frontend documentation.docx` (v1.1) is the screen spec; `docs/v5.html` and `docs/v2.html` are visual mockups, and the brand images (`color_and_logo.jpeg`, light/dark logo variants) are in `docs/`. The docx was revised to fix an app-flow error in the original v1.0 (it had framed the Gate as a one-time entry ceremony *before* sign-in); v1.1 documents the corrected flow below directly, so the docx and this file now agree.

### Application flow

The correct model — aligned with the engine (`scope.py` keys scope per-`(subscriber, host)`) and pricing (plans are sold as *N verified domains*) — is:

**Auth (sign in / sign up) → Dashboard → per-asset Gate verification.**

- **Authentication is the front door.** Unauthenticated users get the Auth screen; the Gate lives *behind* auth. A user can reach the dashboard with zero verified assets (empty state).
- **The Gate is a per-asset verification flow, not an app-entry gate.** Every domain/asset added for testing must pass it, and tests against an asset are **blocked until that asset is verified** (fail-closed — `scope.assert_in_scope` on the engine side). One mechanism, two surfaces:
  - **First run** (authenticated, zero verified assets) → the full-screen sliding-panel Gate. This is the onboarding moment: verify your first asset. The docx's Gate visual/animation spec still applies here.
  - **Every asset after that** → the *same* verification component in a focused modal launched from `/dashboard/scope`.
- **Verification is two proofs, and they unlock different tests:**
  - **Ownership** — DNS TXT record or well-known-file challenge → unlocks read-style HTTP tests (`CAP_HTTP`).
  - **Authorization** — a signed Rules-of-Engagement reference → unlocks Network (port scan) and State-changing (webhook / payment) tests. Ownership is necessary but not sufficient; the RoE grant is where ownership becomes authorization.

### Routes (corrected)

- `/` — entry redirect: to `/dashboard` if authenticated, else `/auth`.
- `/auth` — sign in / create account. Public; the real front door.
- `/dashboard` — requires auth. First run with no verified assets launches the full-screen Gate.
- `/dashboard/scope` — verified assets + capability tiers; **+ Verify domain** opens the Gate verification (modal) for a new asset and hosts the RoE capability-grant form.
- `/dashboard/*` sub-panels (`assumptions`, `engagements`, `reports/:id`, `graphs`, `credits`, `audit`, `settings`), `/pricing` (public), `/r/:reportId` (public, password-protected shared report) — as in the spec.

### Design tokens (from the spec — unchanged)

Strike orange `#FF4D00` (primary / seam glow), Pass green `#00D97E`, dark backgrounds around `#020409`/`#0b0f1a`. The generated HTML report in the engine (`assumptr-api/sentinel.py`) already uses this palette — match it for visual consistency between the app and its reports.

## Talking to the backend

The frontend is meant to call an **HTTP API that does not exist yet** — the plan is a FastAPI service wrapping the engine (see parent CLAUDE.md). Until it exists, there is no real API to integrate against. When it lands, the security-critical flows the UI must faithfully represent are **domain verification / scope** and **capability grants** (HTTP vs Network vs State-changing): the UI must never imply a test can run before verification, and elevated capabilities require an explicit RoE-referenced grant. Don't build UI that pretends to bypass those gates.

## Note on naming

The product name is **Assumptr**; the engine's legacy "Sentinel" strings (e.g. the DNS label `_sentinel-challenge`, the well-known verification file) are being migrated. When you display verification instructions to users, use the canonical Assumptr strings from the parent guide's migration table — and coordinate any change with the engine, since the exact string is a contract the customer places in DNS or serves as a file.
