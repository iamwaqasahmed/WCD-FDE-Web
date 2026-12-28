# Plan 22 — Engineering quality

Owns: ENG-01 through ENG-06.

## Goal

The site must be testable, deployable, and modular enough to repair without breaking content delivery.

Start the safety net early if Wave 0 changes touch grading, auth, or files.

## Issues and repairs

### ENG-01 — No tests or CI

**Repair:** Add lint, typecheck, and tests for:
- hosted runtime gate
- day unlock
- file allowlist
- solution unlock
- guest claim
- FSRS second review
- entitlements

Add a CI workflow that runs those tests on pull requests.

### ENG-02 — Content mirrors and deploy

**Repair:**
- Document that Git deploy needs Root Directory `web` and the parent repo.
- Ignore mirrors in `.vercelignore`.
- Fail the build if Topics, Story, or Version 02 are missing.
- Trace every route that reads mirrored files, including topic search and progress.

### ENG-03 — Errors

**Repair:** Catch missing content. Add `error.tsx` and `not-found.tsx`. Do not return empty catalogs when assemble fails.

### ENG-04 — Migrations

**Repair:** Stop mutating Preview databases on every build unless that is an explicit choice. Add a versioned migration path. Verify TLS in production.

### ENG-05 — Modular server

**Repair:** Split `web/src/server/course.ts` into catalog, grading, interviews, files, work, and solutions. Keep functions small. The user rule is modular files.

### ENG-06 — Hygiene

**Repair:** Stop tracking `tsconfig.tsbuildinfo`. Stop failing the build when archived Lecture Notes are missing if lectures are no longer served. Remove dead card-index script nonsense. Split oversized CSS if it blocks repair.

## Acceptance

- CI runs lint, typecheck, and the safety-net tests.
- A clean Git deploy serves Topics, Story, and rehearsal chapters.
- A missing mirror fails the build instead of serving an empty school.
- `course.ts` is no longer the only server module for the rehearsal.
- Preview deploys do not silently migrate the wrong database.

## Out of scope

Do not rewrite the whole Next app. Split only what the repair waves need.
