# Forward Deployed Engineering

This folder holds one school, plus the site that presents it. The required path is the Simulated Rehearsal. Topics are the library. Cards are retrieval practice. Story is optional reading.

| Folder | What it is |
|---|---|
| [Topics](Topics/README.md) | Independent topics. Always open. |
| [Story](Story/README.md) | The Story. *Live Before Ramadan*, one forward deployed engineer from the first sentence to the last handover. |
| [Lecture Notes](<Lecture Notes/README.md>) | Archived former Story chapters. Not the student Story. |
| [Version 02](<Version 02/README.md>) | The Simulated Rehearsal. Four weeks, twenty days, the case, the practice packs, and the simulated world the checks read. |
| [web](web/README.md) | The self-paced site. Topics, Story, Simulated Rehearsal, and Cards. |
| [PRODUCTS.md](PRODUCTS.md) | The product contract: job, promise, and limit for each offer. |
| [plans](plans/README.md) | Repair plans for the December 2026 course review. Implement one plan at a time. |

Nothing in Version 02 is a real patient's record, a real facility, or a protocol for care.

## Version 02

Participants design, build, deploy, and harden one assistant for the fictional Al-Waha Health Cluster. The work is patient access: referrals, appointments, reminders, and the contact center. A clinician assigns urgency. The assistant does not.

The days are `Week 01` through `Week 04`, and each week has `Day 01` through `Day 05`. A day has a `Student_Copy` (the chapters, the packet, and the work folder) and a `Solution_Copy` that stays closed until that day's checks pass. Practice packs live in `data/rel-w1d1` through `data/rel-w4d5`.

| Path | Who opens it |
|---|---|
| [FDE Program Syllabus](<Version 02/FDE Program Syllabus.md>) | Everyone |
| [case](<Version 02/case/README.md>) | Participants and facilitators |
| [learning](<Version 02/learning/README.md>) | Participants, once, before Day 1 |
| [Week 01/Day 01 student copy](<Version 02/Week 01/Day 01/Student_Copy/README.md>) | Participants, first |
| [problem_simulation](<Version 02/problem_simulation/README.md>) | Facilitators |
| [course_design](<Version 02/course_design/README.md>) | Facilitators |
| [instructional](<Version 02/instructional/README.md>) | Authors |

Start at [Version 02](<Version 02/README.md>). That page is the reading order. Leave `course_design/`, `instructional/`, and `problem_simulation/design` and `problem_simulation/build` closed while you do a day.

## The site

The site reads Version 02, Story, and Topics. It does not keep a second copy of the chapters. Topics stay open. Story stays open as optional reading. Rehearsal days stay locked until the previous day's checks pass. The Check step runs only the commands named for that day. A guest place stays in this browser. A signed-in account keeps its own place, saved work, and pass records.

The rehearsal currently requires local Python 3.12. Hosted checks do not run on Vercel. Do not sell the rehearsal as a browser-only product while that remains true. The self-paced product ends at Week 4 Day 5.

From the repository root, start the local database, then from `web`:

```text
docker compose up -d db
npm install
npm run dev
```

Open the address the dev server prints, usually http://localhost:3000. Python 3.12 or newer has to be on the path. Day 1's setup chapter builds the practice world. Until that build has been run, a check says to build `rel-w1d1` first.

Details of the site are in [web/README.md](web/README.md).

# WCD-FDE-Web
