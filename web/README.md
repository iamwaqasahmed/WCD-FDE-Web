# Course site

The self-paced player for [Version 02](../Version%2002/README.md). The chapters, the work folders, and the checker stay in that folder. This folder is the site.

You need Python 3.12 or newer, and Node.js.

From this folder:

```text
npm install
npm run dev
```

Open the address the dev server prints, usually http://localhost:3000.

The site reads `../Version 02`. Week 1 Day 1 is Arrival (`w01-d01`). Each later day stays locked until the previous day's checks pass. The Check button runs only the commands named for that day.

Day 1's setup chapter builds the practice world the checks read. Until that build has been run, a check says to build `rel-w1d1` first.

The solution for a day is readable in the site only after that day's pass record is written in `.progress/`. That folder is local and is not part of the course content.
