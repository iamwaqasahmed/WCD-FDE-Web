# Issue register

Every critical finding from the December 2026 review is listed here. The owning plan contains the repair steps. Status starts as `open`.

## Product and commercial

| ID | Severity | Issue | Plan | Status |
|---|---|---|---|---|
| STRAT-01 | Blocker | Four independent products refuse to be a school; no required first hour or finish line | 02 | done |
| STRAT-02 | Blocker | Homepage says “Become a forward deployed engineer” while product limits deny that claim | 02 | done |
| STRAT-03 | Blocker | Syllabus, course map, C01, C06, and `/simulation/explain` still promise Weeks 5–6 | 02 | done |
| STRAT-04 | Critical | Topics, course map, and leftover lecture copy still describe the old book-and-lecture school | 02 | done |
| STRAT-05 | Critical | Story and rehearsal are two Saudi health clusters with the same sponsor sentence | 02 | in progress |
| STRAT-06 | High | Arrival morning is taught four times with no owner | 02 | open |
| STRAT-07 | High | Ghost routes and names remain: `/book`, `/library`, `/lectures`, `/course`, `/path`, `/pricing` | 02 | done |
| STRAT-08 | High | Root README, PRODUCTS.md, and the live site describe three different products | 02 | done |
| COMM-01 | Blocker | No price, checkout, invoice, VAT, or refund path; `/pricing` redirects home | 03 | open |
| COMM-02 | Blocker | No terms, privacy policy, cookie notice, seller identity, contact, or imprint | 03 | open |
| COMM-03 | Blocker | Site collects names, emails, guest IDs, work, and card answers with no privacy notice | 03 | open |
| COMM-04 | Critical | Guest copy says the place stays in the browser; progress is stored in Postgres | 03 | open |
| COMM-05 | Critical | No account deletion or data export | 03 | open |
| COMM-06 | Critical | No named instructor, proof, testimonials, FAQ, sample, or video | 03 | open |
| COMM-07 | Critical | No age gate; healthcare simulation is open to anyone | 03 | open |
| COMM-08 | High | Fiction, not-legal-advice, and not-medical-advice notices are missing from entry pages | 03 | open |
| COMM-09 | High | Password-reset mail is branded as the fictional Al-Waha client | 03 | open |
| COMM-10 | High | Completion page is ungated and is not a credential | 03 | open |
| COMM-11 | High | `saleOpen` is hardcoded false and unused; leftover lecture lock still talks about checkout | 03 | open |
| COMM-12 | Medium | No Open Graph, favicon, or canonical identity | 03 | open |

## Runtime, setup, and first hour

| ID | Severity | Issue | Plan | Status |
|---|---|---|---|---|
| RUN-01 | Blocker | Hosted Vercel cannot run prepare, interview, check, or steering; Day 2 never unlocks | 04 | done |
| RUN-02 | Blocker | Homepage Start Day 1 hides the hosted-runtime failure | 04 | done |
| RUN-03 | Blocker | Day 1 setup clones `FDE-AI-Screening-Platform`, which does not contain `Week 01` | 04 | done |
| RUN-04 | Critical | Course-folder test looks for `problem_simulation` and `Week 01` at a root that actually has `Version 02` | 04 | done |
| RUN-05 | Critical | Lesson player still offers Ask, Prepare, and Run checks, then fails with 403 | 04 | done |
| RUN-06 | Critical | Interview and steering Continue stay disabled because the host cannot produce output | 04 | done |
| RUN-07 | Critical | Hosted prepare 403 leaves the work folder empty | 04 | done |
| RUN-08 | Critical | Vercel deploy does not ship `problem_simulation`, so a future hosted runner still has no grader | 04 | done |
| RUN-09 | High | Runtime detection, hosted gate, and Python runner disagree on what `VERCEL` means | 04 | done |
| RUN-10 | High | Website Check runner uses `python` on Windows and ignores `py` | 04 | done |
| RUN-11 | High | Windows setup misses Store `python3` stub, OneDrive Documents, PowerShell errors, and multiple Python installs | 04 | done |
| RUN-12 | High | Markdown renderer turns `https://` setup links into dead text | 04 | done |
| RUN-13 | High | Local site requires Docker; Day 1 never says whether Docker is needed | 04 | done |
| RUN-14 | High | Pre-Day-1 manual spoils gold, truth, planted defects, and Week 1 approach families | 04 | done |
| RUN-15 | Medium | Docker image is `next dev`, Bookworm Python 3.11, and copies only Version 02 | 04 | done |
| RUN-16 | Medium | Week 2 deploy never starts Compose or a cluster; Day 4 image `CMD` points at missing `app.py` | 04 | done |

## Security and accounts

| ID | Severity | Issue | Plan | Status |
|---|---|---|---|---|
| SEC-01 | Blocker | Entitlements always grant every product; `learner_entitlement` is unused | 05 | open |
| SEC-02 | Blocker | Instructor mode is a client-writable `fde-instructor` cookie | 05 | open |
| SEC-03 | Blocker | Check and interview runners execute learner code with app secrets | 05 | open |
| SEC-04 | Critical | Card answers ship in the client bundle; reveal is not bound to the current card | 05 | open |
| SEC-05 | Critical | `/api/files` ignores day lock and step order | 05 | in progress |
| SEC-06 | Critical | Guest identity is an unsigned cookie; forged IDs can read another guest’s place | 05 | open |
| SEC-07 | Critical | Email verification is off; sign-up enumerates existing accounts | 05 | open |
| SEC-08 | Critical | Password reset does not revoke existing sessions | 05 | open |
| SEC-09 | High | Trusted origins include every `*.vercel.app` host | 05 | open |
| SEC-10 | High | Guest claim can drop progress and still clears the guest cookie | 05 | open |
| SEC-11 | High | Progress APIs accept completion on locked days | 05 | open |
| SEC-12 | High | Postgres TLS uses `rejectUnauthorized: false`; no security headers | 05 | open |
| SEC-13 | High | Local `.env` files hold live secrets on disk; rotate if the workspace was shared | 05 | open |
| SEC-14 | Medium | Guest rows accumulate forever in the Better Auth user table | 05 | open |
| SEC-15 | Medium | Check and interview endpoints have no abuse controls | 05 | open |
| SEC-16 | Medium | Path deny rules are case-sensitive on Windows | 05 | done |

## Assessment integrity

| ID | Severity | Issue | Plan | Status |
|---|---|---|---|---|
| ASM-01 | Blocker | From Week 1 Day 3, 18 of 20 days paste finished files; 261 recorded pastes | 06 | in progress |
| ASM-02 | Blocker | Public GitHub publishes every `Solution_Copy`, trainer note, and filled work file | 06 | in progress |
| ASM-03 | Blocker | A pass is exit 0 plus `/passed/i` | 06 | done |
| ASM-04 | Critical | Student chapters already contain paste-ready answers and knowledge sentences | 06 | in progress |
| ASM-05 | Critical | Checks always use the public `practice` seed; the held-out `assessment` profile is unused | 06 | done |
| ASM-06 | Critical | Knowledge UI says prose is ungraded; later checks scan keywords after the finish page printed the lines | 06 | in progress |
| ASM-07 | Critical | Written “rubrics” are must-mention token scans | 06 | open |
| ASM-08 | High | Predictions must exist; wording is ignored | 06 | done |
| ASM-09 | High | Topic review, Story choices, and Cards do not gate anything | 06 | done |
| ASM-10 | High | Syllabus weights, distinction, and facilitator sheets are not computed | 06 | done |
| ASM-11 | High | Recovery path forbids debugging: paste the block again | 06 | in progress |
| ASM-12 | Medium | Solution APIs check pass, not day unlock | 06 | done |
| ASM-13 | Medium | Finish pages name the `Solution_Copy` path | 06 | done |

## Rehearsal weeks and discovery

| ID | Severity | Issue | Plan | Status |
|---|---|---|---|---|
| W1-01 | Critical | Week 1 is a guided copy exercise: questions, tables, worker, agent, diagram, readout | 07 | open |
| W1-02 | Critical | Day 1 pipeline is already green; student writes no Python | 07 | open |
| W1-03 | Critical | Day 2 memo prints the passing table | 07 | open |
| W1-04 | High | Day 1 interviews constraint owners and forbids the floor | 07 | open |
| W1-05 | High | Day 5 scores a scripted walker, not a live model | 07 | open |
| W2-01 | Critical | Week 2 pastes client, tests, Dockerfile, and YAML; nothing is deployed | 08 | open |
| W2-02 | Critical | Syllabus full-stack and conversational UI are not in the student path; T09 has no course day | 08 | open |
| W2-03 | High | Usability is a pasted table; no caregiver session | 08 | open |
| W3-01 | Critical | LoRA is a register hash; no training loop | 09 | open |
| W3-02 | Critical | RAG uses classroom token vectors; topics teach production hybrid search | 09 | open |
| W3-03 | Critical | Evaluation pastes comparison functions and four cue-word names | 09 | open |
| W3-04 | High | Forecast reads future actuals from the demand file | 09 | open |
| W3-05 | High | Judge copies the `pass` label; calibration rows are visible | 09 | open |
| W3-06 | High | Week 3 Day 5 remeasure rewrites a document id | 09 | open |
| W4-01 | Critical | Guardrails, tests, incident files, and proposal are pasted | 10 | open |
| W4-02 | Critical | Syllabus GPU serving and autoscaling are refused by the student copy | 10 | open |
| W4-03 | High | Personal labs are pasted gold | 10 | open |
| W4-04 | High | Each morning rebuilds a fresh toy `work/` folder; yesterday is abandoned | 10 | open |
| DISC-01 | Blocker | Interview engine matches keywords, not questions | 11 | open |
| DISC-02 | Blocker | Day 1 pastes the winning questions; later days prewrite scripts and paste notes | 11 | open |
| DISC-03 | Critical | T13 past-instance questions fail the matcher; weak hypotheticals succeed | 11 | open |
| DISC-04 | Critical | Day 1 notes check can pass on two dummy rows | 11 | open |
| DISC-05 | Critical | Watching the work never happens | 11 | open |
| DISC-06 | High | Later interview checks never re-run the interview | 11 | open |
| DISC-07 | High | Week 4 pastes mark spoken sentences `fact`, reversing Day 1 and T13 | 11 | open |
| DISC-08 | High | Tokenizer misses hyphens, Arabic, and natural follow-ups | 11 | open |
| DISC-09 | High | Web player mounts interview UI on only 3 of 20 days | 11 | open |
| HAND-01 | Blocker | Day 5 grades a pasted operations page; no client-run drill | 12 | open |
| HAND-02 | Critical | `chk-w4-ops` would pass the dump T63 tells the learner to refuse | 12 | open |
| HAND-03 | Critical | Adoption is three tokens: `phone-only`, `phc-rim`, `readiness` | 12 | open |
| HAND-04 | High | Day 2 runbook is not at the operate bar | 12 | open |
| HAND-05 | High | T64 field-pattern duty is taught and never collected | 12 | open |
| HAND-06 | High | Access, secrets, residual risks, and evaluation rerun never move | 12 | open |
| HAND-07 | Medium | G5 means two different gates across Al-Waha and Story | 12 | open |

## Capstone, topics, story, cards

| ID | Severity | Issue | Plan | Status |
|---|---|---|---|---|
| CAP-01 | Blocker | No unseen client, portfolio, public writeup, interview prep, or career path after Day 20 | 13 | open |
| CAP-02 | Critical | Week 4 proposal is still Al-Waha; `rcp/` is rehearsal stationery | 13 | open |
| CAP-03 | Critical | Solo path erases the five-person team the syllabus required | 13 | open |
| CAP-04 | High | No live stakeholder, UAT, or panel presentation | 13 | open |
| TOP-01 | Blocker | Catalog prerequisite graph is one 77-topic cycle; 64 of 79 rows disagree with section 4 | 14 | open |
| TOP-02 | Critical | Eleven core topics have no course day, including T05, T06, T09, T10, T15 | 14 | open |
| TOP-03 | Critical | Library is a 16-section template filled to a word-count band | 14 | open |
| TOP-04 | Critical | Topics reader cannot skim, keep a sticky TOC, find a sentence, or take a note | 14 | open |
| TOP-05 | High | Prep P01–P04 is reading and cannot be the engineering floor | 14 | open |
| TOP-06 | High | T46↔T68 and C05↔C06 are real section-4 cycles | 14 | open |
| TOP-07 | High | Course map still says the lecture comes first | 14 | open |
| CLU-A | High | T01–T04 train copy-the-claim and stop; ~29,600 words | 15 | open |
| CLU-B | High | T05–T12 have 18 fenced blocks in ~57,000 words | 15 | open |
| CLU-C | High | T13–T18 teach vocabulary; no interviewing, watching, or SOW | 15 | open |
| CLU-D | High | T19–T25 have no datasets, queries, record pairs, or Arabic strings | 15 | open |
| CLU-E | High | T26–T31 train refusal; student cannot fit and defend a method | 15 | open |
| CLU-AI | High | Applied AI topics refuse weak designs and do not build or evaluate | 15 | open |
| CLU-INT | High | Integration topics train a clerk; the wire never has to work | 15 | open |
| CLU-Q | High | T44–T47 name eval duties and never build a harness | 15 | open |
| CLU-OPS | High | T48–T52 can brief a sponsor; cannot operate the system | 15 | open |
| CLU-SEC | High | T53–T57 list layers; no working control, filled DPIA, or drawn model | 15 | open |
| CLU-DEL | High | T58–T64 and T69 describe artifacts the learner never produces | 15 | open |
| STY-01 | Critical | Story spoils Al-Waha discovery; contents pane prints later answers | 16 | open |
| STY-02 | Critical | Novel is a gated curriculum; scenes stop for bolded definitions | 16 | open |
| STY-03 | High | Reader watches Rania; only four inert choices exist | 16 | open |
| STY-04 | High | Artifacts are captions; extract has no rows; sitting 1 recap is false | 16 | open |
| STY-05 | High | “12 to 20 minutes” is false for ~4,000-word sittings | 16 | open |
| STY-06 | High | Evaluation never prints a score; handover leaves Rania in the room | 16 | open |
| CRD-01 | Blocker | Repeat FSRS reviews crash: stored cards rebuild without `cardId` | 17 | open |
| CRD-02 | Critical | 53 of 60 gate cards key `refuse`; 129 of 144 choice cards leak the answer by length | 17 | open |
| CRD-03 | Critical | 3D table hides the brief, the call, and the comparison | 17 | open |
| CRD-04 | High | Mastery can mark Holding after same-day practice; cluster Holding ignores unseen topics | 17 | open |
| CRD-05 | High | `unseenCount` 79 vs `totalCards` 316 is a unit mismatch | 17 | open |
| CRD-06 | High | Recall is self-rated; missing rating defaults to Good | 17 | open |
| CRD-07 | High | Several play modes ignore due dates and bypass the new-card cap | 17 | open |
| CRD-08 | Medium | First-run placement is unused; diagnostic always deals the same eight topics | 17 | open |

## Site, pedagogy, audience, engineering

| ID | Severity | Issue | Plan | Status |
|---|---|---|---|---|
| IA-01 | Critical | Homepage continue only resumes rehearsal; no 4–8 week plan | 18 | open |
| IA-02 | High | Product names disagree: Book/Story, Library/Topics, Course/Simulation/Rehearsal | 18 | open |
| IA-03 | High | Topics and Story progress is written and barely shown | 18 | open |
| IA-04 | High | Lesson days live at `/lessons/[id]`, outside `/simulation` | 18 | open |
| IA-05 | Medium | Search is slow, leaks markdown, and does not jump to the hit | 18 | open |
| UX-01 | Critical | No skip link; lesson doing-steps have no `h1`; forms use placeholders | 19 | open |
| UX-02 | Critical | Phone Cards sitting hides the brief; Space submits a focused choice | 19 | open |
| UX-03 | High | Night footer contrast fails; 200% zoom clips navigation | 19 | open |
| UX-04 | High | No photography, faculty, mark, or teaching media; mermaid does not render | 19 | open |
| UX-05 | Medium | Cards casino styling clashes with the paper academy | 19 | open |
| PED-01 | Blocker | No human teaching loop: no office hours, writing review, or code review | 20 | open |
| PED-02 | Critical | FDE writing is recognition and paste; SOW, ADR, readout, runbook, handover are not marked | 20 | open |
| PED-03 | Critical | No cohort, forum, peer review, or critique of student artifacts | 20 | open |
| PED-04 | High | Completion scaffolding is missing: streaks, honest time, recoverable stuck states | 20 | open |
| PED-05 | High | Mass-produced writing signature: length rails, identical spines, recycled morals | 20 | open |
| AUD-01 | Critical | Mixed-audience claim is honest for reading and false as a rehearsal path | 21 | open |
| AUD-02 | Critical | Zero Arabic-script characters in 8,309 teaching files | 21 | open |
| AUD-03 | Critical | Product is Saudi public-sector healthcare sold as generic FDE | 21 | open |
| AUD-04 | High | “Need the floor” routes to P01 English, not P02 terminal | 21 | open |
| ENG-01 | Critical | No automated tests, lint, typecheck, or CI for the site | 22 | open |
| ENG-02 | Critical | Vercel runtime depends on gitignored mirrors; CLI deploy from `web/` cannot see siblings | 22 | open |
| ENG-03 | High | API routes have no try/catch; missing mirrors become 500s; no `error.tsx` | 22 | open |
| ENG-04 | High | Schema migrate runs on every build, including Preview | 22 | open |
| ENG-05 | High | `course.ts` mixes catalog, grading, interviews, files, work, and solutions | 22 | open |
| ENG-06 | Medium | Tracked `tsconfig.tsbuildinfo`; large CSS files; leftover lecture stack still fails the build if missing | 22 | open |

## Coverage check

The 71 review surfaces map onto these IDs. If a later review finds a new defect, add a row here before implementing it.
