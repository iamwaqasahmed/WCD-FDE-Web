# Course site

The self-paced player for [Version 02](../Version%2002/README.md), the reader for [Lecture Notes](../Lecture%20Notes/README.md), and the reader for [Topics](../Topics/README.md). The chapters, the work folders, and the checker stay in Version 02. The lecture book stays in Lecture Notes. The topic library stays in Topics. This folder is the site.

You need Python 3.12 or newer, Node.js, and Docker for the local database.

From the repository root:

```text
docker compose up -d db
```

From this folder:

```text
npm install
npm run dev
```

Open the address the dev server prints, usually http://localhost:3000.

Copy `.env.example` to `.env.development.local` if that file is missing, and set `BETTER_AUTH_SECRET` to a long random string. Local accounts and progress live in the Docker Postgres database. Production uses Neon on Vercel.

You can open the course and the lecture notes as a guest. A guest place stays in this browser. Sign up to keep that place with an account.

The site reads `../Version 02`, `../Lecture Notes`, and `../Topics`. Week 1 Day 1 is Arrival (`w01-d01`). Each later day stays locked until the previous day's checks pass. The matching lecture chapter stays locked with that day. Topics stay open. The Check button runs only the commands named for that day. Open **Lectures** in the site menu, or **Notes** on a day, to read the chapter before the lab. Open **Topics** when a day uses an idea you want at working depth.

Day 1's setup chapter builds the practice world the checks read. Until that build has been run, a check says to build `rel-w1d1` first.

A guest can keep a place, completed steps, saved work, and day passes in this browser. Sign up to keep that place with an account. The solution for a day opens only after that learner's checks pass.

To run the whole local stack in Docker, including Python:

```text
docker compose up --build
```

Vercel does not run that Docker image. Deploy the Next.js app on Vercel, with `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` set.
