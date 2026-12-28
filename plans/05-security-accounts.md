# Plan 05 — Security, accounts, and progress

Owns: SEC-01 through SEC-16.

## Goal

A paid or even public course must not treat every guest as a full learner, every visitor as an instructor, or every check as safe code execution.

This plan is defensive. It does not add attack tooling.

## Issues and repairs

### SEC-01 — Open entitlements

**Repair:** Read `learner_entitlement`. Until sale opens, keep testing access explicit. When sale opens, gate lesson, file, work, check, and solution routes.

### SEC-02 — Instructor cookie

**Repair:** Remove the public Instructor switch. Instructor pages require a server-side role. The cookie must not unlock trainer notes or writing-standard pages.

### SEC-03 — Unsandboxed learner code

**Repair:** If checks run on a shared host, isolate them. Strip `DATABASE_URL`, `BETTER_AUTH_SECRET`, and other app secrets from the child environment. Do not run learner modules inside the web process. If isolation is not ready, keep hosted checks off.

### SEC-04 — Card answer leakage

**Repair:** Keep answers on the server. Reveal only the current sitting card. Do not import the full catalog into a client component.

### SEC-05 — File API ignores locks

**Repair:** `/api/files` and packet lists must call `isUnlocked` and respect step order. Later-day finish chapters must not download before that day opens.

### SEC-06 and SEC-14 — Guest identity

**Repair:** Sign the guest cookie. Do not treat a well-formed id as proof. Add guest TTL and cleanup.

### SEC-07, SEC-08, SEC-09 — Auth

**Repair:** Require email verification. Stop enumerating existing accounts. Revoke sessions on password reset. Tighten trusted origins to the real site hosts. Require `BETTER_AUTH_SECRET` at startup. Configure reset mail or hide reset until mail works.

### SEC-10 — Guest claim

**Repair:** Merge guest progress in a transaction. Never delete the only copy. If the account already has progress, keep both and ask, or merge by newest write. Check `response.ok` on the client.

### SEC-11 — Progress writes ignore unlocks

**Repair:** `POST /api/progress` must enforce day unlock and step order. Book and library completion must check that the slug exists.

### SEC-12 — TLS and headers

**Repair:** Verify database certificates in production. Add CSP and standard security headers.

### SEC-13 — Local secrets

**Repair:** Confirm `.env.local` and `.env.development.local` are untracked. Rotate Neon password, Better Auth secret, and any Vercel token if this workspace or a backup was shared. Do not commit those files.

### SEC-15 and SEC-16 — Abuse and paths

**Repair:** Rate-limit check and interview. Cap interview question length. Make closed-path checks case-insensitive on Windows.

## Acceptance

- A guest cannot open instructor pages by setting a cookie.
- Card answers are not in the browser bundle.
- Later-day student chapters stay closed until that day unlocks.
- Hosted or shared check runners do not inherit app secrets.
- Sign-up requires a verified email before a paid launch.
- Guest claim cannot destroy the only copy of progress.
- Local secret files remain untracked, and exposed secrets are rotated.

## Out of scope

Do not publish exploit steps in tickets or commit messages.
