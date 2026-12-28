# Plan 02 — Product strategy and one school spine

Owns: STRAT-01 through STRAT-08.

## Goal

Replace the four-product brochure with one school. A first-time learner must know what to do on Monday, what is required, what is lookup, and what “finished” means.

## Decisions to record first

Write the answers at the bottom of this file before changing copy.

1. First offer: local install, hosted lab, or reading library only.
2. Audience: Saudi public-sector healthcare, or general FDE.
3. Story: optional after the rehearsal, rewritten as a different industry, or removed from the student path.
4. Solutions: private authoring repo, or still public.
5. Weeks 5–6: real client, second simulated client, or deleted from all copy.

## Issues and repairs

### STRAT-01 — Four independent products

**Now:** `PRODUCTS.md`, the homepage, and `/start` sell Topics, Story, Rehearsal, and Cards as peers. “None of the four replaces the others.”

**Repair:**
- Make the Simulated Rehearsal the only sequential course.
- Make Topics the library, opened from the morning that needs them.
- Make Cards retrieval practice after a topic or a day, not a fourth nav product.
- If Story survives, mark it optional reading. It must not be a first-run equal of the rehearsal.

**Files:** `PRODUCTS.md`, `web/src/content/products.ts`, `web/src/components/academy/AcademyHome.tsx`, `web/src/content/start-here.ts`, homepage, `/start`.

### STRAT-02 — Job-title headline

**Now:** Home says “Become a forward deployed engineer.” Product limits say reading does not make an FDE, the rehearsal is not a job, and a correct card is not a passed day.

**Repair:** Replace the headline with the actual offer: a self-paced rehearsal of one fictional engagement, plus a library. State who it is for, what they leave with, and what it is not.

### STRAT-03 — Weeks 5–6 leftovers

**Now:** Syllabus, `Version 02/README.md`, `/simulation/explain`, course map, C01, C06, T69, and Day 20 still say Weeks 5–6 are a real client.

**Repair:** Until [13-capstone-portfolio.md](13-capstone-portfolio.md) exists, delete or rewrite every Weeks 5–6 promise. Day 20 ends the rehearsal. C06 becomes optional transfer reading with no implied later weeks.

**Files:** `web/src/components/simulation/Overview.tsx`, `Topics/course-map.md`, `Topics/C01-saudi-public-sector.md`, `Topics/C06-real-client-discovery.md`, `Topics/T69-learning-an-industry.md`, Week 4 Day 5 finish copy, `Version 02/learning/README.md`.

### STRAT-04 — Old school leftovers

**Now:** Topics README still names Field Library, The Book, and Al-Waha Simulation. Course map says the lecture comes first. `/lectures` redirects to Story.

**Repair:** Rewrite Topics front matter and every “lecture chapter still comes first” sentence. Archive or delete unused lecture UI: `CourseHero.tsx`, `StartCourseCard.tsx`, `LecturesHome.tsx`.

### STRAT-05 — Story spoils the rehearsal

**Now:** Nour and Al-Waha share country, sector, Sunday 10 January 2027, Ramadan, gates, and the sponsor sentence.

**Repair:** Follow the Story decision in this plan. If Story stays, it cannot print Al-Waha truths or the same sponsor sentence. Prefer removing it from the first-run path.

### STRAT-06 — Arrival taught four times

**Now:** Day 1, T01, Story sitting 1, and T01 cards all teach the same claim/refuse decision.

**Repair:** Day 1 owns arrival. T01 is lookup. Cards retrieve T01 after the topic or the morning. Story, if kept, uses a different client.

### STRAT-07 and STRAT-08 — Ghost names and three contracts

**Now:** `/book`, `/library`, `/lectures`, `/course`, `/path`, `/pricing` redirect. Auth still says “Open the course.” Root README still talks about Complete Path.

**Repair:** One public name per surface. Delete or permanently redirect leftovers with an explanation. Align README, PRODUCTS.md, and live copy to the same contract.

## Acceptance

- A new visitor can name the required path in one sentence.
- No live page promises Weeks 5–6 unless those weeks exist.
- Homepage, PRODUCTS.md, and README describe the same product.
- Story cannot be the first recommended page if it spoils Day 2.
- Cards are not presented as a peer course.

## Out of scope

Do not rewrite all 79 topics in this plan. Do not build checkout here.

## Decisions recorded

These are the current product facts, not a later commercial wish.

1. **First offer:** the hosted site is a reading school. Completing the rehearsal still requires local Python 3.12. The sequential course is the rehearsal.
2. **Audience:** the rehearsal is a fictional Saudi health cluster. The homepage must name that client. A second industry is not in this product.
3. **Story:** it stays available as optional reading. It is not a first-run equal of the rehearsal. The novel itself is not rewritten in this plan.
4. **Solutions:** they remain in the public repository until plan 06. This plan does not claim they are private.
5. **Weeks 5–6:** removed from student-facing copy until a capstone exists. Day 20 ends the product.
