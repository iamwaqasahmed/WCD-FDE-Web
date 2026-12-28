# Course site

The self-paced site for one school. The course is the Simulated Rehearsal in [Version 02](../Version%2002/README.md). Topics in [Topics](../Topics/README.md) are the library. Cards are retrieval practice. Story in [Story](../Story/README.md) is optional reading. This folder is the site.

You need Python 3.12 or newer and Node.js. Docker is required only for the local Postgres database. The rehearsal checks do not need Docker. The hosted Vercel site cannot run interviews or checks.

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

A guest can open the rehearsal, Topics, Cards, and Story. Cards teach the decision through play and do not replace the full topic. Story is optional and can spoil rehearsal discovery if read first. Sign in to keep the same place across browsers. The rehearsal requires local Python 3.12. Hosted Vercel cannot run interviews or checks.

The site reads `../Version 02`, `../Story`, and `../Topics`. Week 1 Day 1 is Arrival (`w01-d01`). Each later simulation day stays locked until the previous day's checks pass. The Story and library topics stay open. The Check button runs only the commands named for that day.

Day 1's setup chapter builds the practice world the checks read. Until that build has been run, a check says to build `rel-w1d1` first.

A guest can keep a place, completed steps, saved work, book progress, library progress, Cards sittings, and day passes in this browser. Sign up to keep that place with an account. The solution for a day opens only after that learner's checks pass.

To run the whole local stack in Docker:

```text
docker compose up --build
```

That image is a convenience for the local site. Bookworm's default `python3` is 3.11, and the image still starts `next dev`. Use a local Python 3.12 install when you need the checks. Vercel does not run that Docker image, and it does not ship a hosted grader. Deploy the Next.js app on Vercel, with `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` set.
