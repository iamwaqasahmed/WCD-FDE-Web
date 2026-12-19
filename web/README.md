# Course site

The self-paced player for [Version 02](../Version%2002/README.md). The chapters, the work folders, and the checker stay in that folder. This folder is the site.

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

The site reads `../Version 02`. Week 1 Day 1 is Arrival (`w01-d01`). Each later day stays locked until the previous day's checks pass. The Check button runs only the commands named for that day.

Day 1's setup chapter builds the practice world the checks read. Until that build has been run, a check says to build `rel-w1d1` first.

Sign up to keep your own place, completed steps, saved work, and day passes. The solution for a day opens only after that account's checks pass.

To run the whole local stack in Docker, including Python:

```text
docker compose up --build
```

Vercel does not run that Docker image. Deploy the Next.js app on Vercel, with `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` set.
