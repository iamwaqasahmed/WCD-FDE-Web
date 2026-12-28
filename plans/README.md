# Course repair plans

These files are the implementation plans for the December 2026 critical review of this Forward Deployed Engineering course. They do not change the product by themselves. Implement them one plan at a time.

The review covered the live site at `https://wcd-fde-web.vercel.app`, Topics, Story, the Simulated Rehearsal, Cards, accounts, grading, and the public repository. The commercial verdict was that the course cannot be sold for thousands of dollars in its current form.

## How to use this folder

1. Read [00-issue-register.md](00-issue-register.md) to see every issue, its severity, and the plan that owns it.
2. Read [01-implementation-order.md](01-implementation-order.md) before starting work. Later plans depend on earlier honesty and runtime decisions.
3. Open one plan. Implement only that plan. Check its acceptance criteria before moving on.
4. Mark the matching issue IDs done in the register when a plan is finished.

Do not start a content rewrite while the hosted site still sells a rehearsal it cannot grade. Do not sell the course while solutions, trainer notes, and paste-ready answers remain public.

## Plans

| Plan | What it repairs |
|---|---|
| [01-implementation-order.md](01-implementation-order.md) | Sequence, dependencies, and what must wait |
| [02-product-strategy.md](02-product-strategy.md) | Four-product contract, syllabus leftovers, one school spine |
| [03-commercial-legal.md](03-commercial-legal.md) | Price, proof, terms, privacy, refunds, conversion |
| [04-hosted-runtime.md](04-hosted-runtime.md) | Vercel checks, Day 1 setup, Windows path, first hour |
| [05-security-accounts.md](05-security-accounts.md) | Entitlements, auth, instructor mode, secrets, guest progress |
| [06-assessment-integrity.md](06-assessment-integrity.md) | Paste labs, public solutions, check oracle, answer leakage |
| [07-rehearsal-week-1.md](07-rehearsal-week-1.md) | Arrival, discovery, baselines, first proof |
| [08-rehearsal-week-2.md](08-rehearsal-week-2.md) | Sign-in, integration, tests, deploy |
| [09-rehearsal-week-3.md](09-rehearsal-week-3.md) | Identity, retrieval, evaluation, requirements |
| [10-rehearsal-week-4.md](10-rehearsal-week-4.md) | Guardrails, incident, scale, proposal |
| [11-interviews-discovery.md](11-interviews-discovery.md) | Keyword interviews, pasted questions, watching work |
| [12-handover-adoption.md](12-handover-adoption.md) | Client-run drill, runbooks, field pattern |
| [13-capstone-portfolio.md](13-capstone-portfolio.md) | Weeks 5–6, unseen client, portfolio, defense |
| [14-topics-library.md](14-topics-library.md) | Catalog graph, rewrite standard, reader, prep |
| [15-topics-clusters.md](15-topics-clusters.md) | Cluster-by-cluster topic repairs |
| [16-story.md](16-story.md) | Spoilers, lectures, artifacts, reader agency |
| [17-cards.md](17-cards.md) | FSRS crash, 3D table, answer leaks, mastery |
| [18-site-ia-ux.md](18-site-ia-ux.md) | Naming, leftover routes, progress, readers |
| [19-accessibility-visual.md](19-accessibility-visual.md) | Brand, keyboard, mobile, contrast, media |
| [20-pedagogy-human-layer.md](20-pedagogy-human-layer.md) | Writing, teaching, community, completion |
| [21-audience-language-domain.md](21-audience-language-domain.md) | Audience honesty, Arabic, Saudi healthcare scope |
| [22-engineering-quality.md](22-engineering-quality.md) | Tests, deploy mirrors, modularity, errors |

## Severity

| Level | Meaning |
|---|---|
| Blocker | The course cannot be sold, completed, or trusted until this is fixed |
| Critical | A paying student, hiring manager, or regulator would treat this as a product failure |
| High | The course can be used locally, but the learning claim is false |
| Medium | Real defect that should be fixed before a paid launch |
| Low | Cleanup that should not block the first repair wave |

## Status

Every issue in the register starts as `open`. Change it to `in progress` or `done` only when the owning plan is actually being implemented or has met its acceptance criteria.
