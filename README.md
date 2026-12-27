# Al-Waha FDE course

This folder has three parts.

| Folder | What it is |
|---|---|
| [Version 02](<Version 02/README.md>) | The course. Four weeks, twenty days, the case, the practice packs, and the simulated world the checks read. |
| [Lecture Notes](<Lecture Notes/README.md>) | The lecture book. Twenty professional chapters, read before each day's lab. The notes teach forward deployed engineering judgment. They do not replace the simulation, and they do not contain lab answers. |
| [Topics](Topics/README.md) | The independent topic library. Always open. Lookup during a day, self-paced study, and instructor presentations. |
| [web](web/README.md) | The self-paced site. It plays those days in the browser, shows the lecture notes and topics, and runs the same checks. |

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

The site reads Version 02 and Lecture Notes. It does not keep a second copy of the chapters. Week 1 Day 1 is Arrival. Each later day stays locked until the previous day's checks pass. The matching lecture chapter stays locked with that day. The Check step runs only the commands named for that day. A guest place stays in this browser. A signed-in account keeps its own place, saved work, and pass records.

From the repository root, start the local database, then from `web`:

```text
docker compose up -d db
npm install
npm run dev
```

Open the address the dev server prints, usually http://localhost:3000. Python 3.12 or newer has to be on the path. Day 1's setup chapter builds the practice world. Until that build has been run, a check says to build `rel-w1d1` first.

Details of the site are in [web/README.md](web/README.md).

# WCD-FDE-Web
