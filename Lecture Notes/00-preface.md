# Preface

Most AI courses teach how to build an agent. This program teaches a forward deployed engineer how to make an AI system reliable, economical, observable, secure, and deployable inside an enterprise. That sentence is the syllabus. This book is the theory layer that the labs cannot carry alone.

## Why the role exists

A product engineer builds one capability for many customers. A forward deployed engineer builds many capabilities for one customer. Palantir's original description of the Forward Deployed Software Engineer still holds: embed with the client, configure and build against the client's real systems, apply ordinary engineering discipline in the field, and send field patterns back so the next deployment starts further ahead.

Modern AI FDE roles add discovery, scoping, evaluation-driven feedback, production rollout, and adoption. OpenAI's public FDE description is close to the same test: lead end-to-end deployments of models in production, and treat success as adoption, workflow impact, and evaluations the customer can rerun. Anthropic's Applied AI and FDE work sits in the same place: ship applications inside the customer's constraints, then codify the pattern.

The title has drifted. In 2026 many postings that say "forward deployed" are closer to solutions engineering, billable implementation, or pre-sales. This book treats the title as a snapshot. It treats the operating model as the subject: one client, a production outcome, and a system the client can run after the engineer leaves.

A consultant often recommends. A solutions engineer often designs the fit. A staff engineer often owns a hard technical domain used by many customers. An FDE implements, measures, and leaves something operable. The distinction is accountability, not vocabulary.

## Why judgment is the scarce skill

Enterprise AI work fails in ordinary ways. Stakeholders misunderstand the problem. A dashboard number is treated as the system of record. A language model is asked to do a query, a rule, or a forecast. A fluent sentence is treated as a booking. A proof of concept is treated as a deployment. A deletion clears one row and leaves the index. A steering meeting becomes a demo tour.

None of those failures is solved by a longer prompt. They are solved by discovery, measurement, constraints, and artifacts a later reader can act on.

RAND's 2024 interviews with experienced AI practitioners ranked misunderstanding of intent and purpose as a leading cause of AI-project failure. That finding is what practitioners believe, from interviews. It is not a license to quote a failure-rate slogan. The teaching point is narrower and more useful: the request that arrives is usually a solution. Treat the solution as a hypothesis about a problem nobody has tested yet.

## What this book trains

The book trains judgment for non-routine work. The labs train performance of the day's task. In the language of van Merriënboer's 4C/ID model, the labs are the learning tasks. These chapters are supportive information: mental models and cognitive strategies. Procedural how-to stays in the day chapters, where it belongs, and then fades.

Each chapter opens with a field problem, recalls what the engagement already knows, demonstrates expert reasoning on a parallel case, and then sends you into Al-Waha. The parallel case is how the book can show the method without solving the lab.

The eight competencies in [the competency model](00-competency-model.md) are the spine. The four weeks follow one engagement lifecycle: arrive, measure, prove, connect, evaluate, harden, and hand over. See [the engagement lifecycle](00-engagement-lifecycle.md).

## What this book refuses

This book refuses three shortcuts.

It refuses to treat the sponsor sentence as the plan. The Al-Waha digital leader wants an AI virtual front desk that books, reschedules, answers questions, and chases referrals, live before Ramadan. That sentence is a claim. The first job is to find which problems are real, how large they are, and which ones an AI system should touch.

It refuses to treat healthcare as a prompt theme. Patient access is engineering and operations: referrals, appointments, reminders, and the contact center. Clinical urgency stays with a clinician. Emergency wording is handed to a human. The assistant does not diagnose, triage, or advise on care.

It refuses to treat the case as law. Course laws are fictional. Real Saudi public context, including SDAIA, the Personal Data Protection Law, NDMO data-management standards, and published AI ethics principles, may appear only as background. Nothing in this book is legal advice.

## How to use the rest of the front matter

Read [How to use this book](00-how-to-use.md) for the daily rhythm. Read the competency model and the lifecycle so the twenty chapters feel like one engagement. Read the [writing standard](00-writing-standard.md) if you are teaching from these notes or later cutting slides from them.

Then open [Week 1 Day 01](<Week 01/Day 01.md>) on the first morning, before the lab.
