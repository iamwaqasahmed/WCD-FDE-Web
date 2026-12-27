# Preface

Most AI courses teach how to build an agent. This program teaches a forward deployed engineer how to make an AI system reliable, economical, observable, secure, and deployable inside an enterprise. That sentence is the syllabus. This book is the theory layer that the labs cannot carry alone.

## Why the role exists

A product engineer builds one capability for many customers. A forward deployed engineer builds many capabilities for one customer. Palantir's original description of the Forward Deployed Software Engineer still holds: embed with the client, configure and build against the client's real systems, apply ordinary engineering discipline in the field, and send field patterns back so the next deployment starts further ahead.

Modern AI FDE roles add discovery, scoping, evaluation-driven feedback, production rollout, and adoption. OpenAI's public FDE description is close to the same test: lead end-to-end deployments of models in production, and treat success as adoption, workflow impact, and evaluations the customer can rerun. Anthropic's Applied AI and FDE work sits in the same place: ship applications inside the customer's constraints, then codify the pattern.

The title has drifted. In 2026 many postings that say "forward deployed" are closer to solutions engineering, billable implementation, or pre-sales. This book treats the title as a snapshot. It treats the operating model as the subject: one client, a production outcome, and a system the client can run after the engineer leaves.

OpenAI's 22 October 2026 essay, *What FDE means at OpenAI*, names the same gap from the model side. A model can look capable on a benchmark while the client's work still cannot use it. The field job starts with the outcome, learns the client's industry, and leaves the next customer with a better starting point. A demo is not production. Published customer percentages on that page remain the vendor's claims.

Google Cloud's public postings make the nearby-role test concrete. A customer engineer often helps the customer decide, runs a proof, and hands the delivery plan to an implementation team. A forward deployed engineer codes, debugs, and ships inside the customer environment, then sends field patterns back. Scale's Frontier Agents posting sits closer to this book's test: production agents inside customer systems, with human oversight and reusable patterns. A Databricks posting that says the engineer is billable and completes work to specification is describing a nearby professional-services role. Read the accountability, not the two fashionable words.

Palantir's 2020 S-1 still states the field-to-platform loop. Forward deployed engineers are the first line of research and development. Developers put field observations into platforms rather than hard-wiring bespoke applications. An engagement that delights one account and sends nothing home is a services engagement.

A consultant often recommends. A solutions engineer often designs the fit. A staff engineer often owns a hard technical domain used by many customers. An FDE implements, measures, and leaves something operable. The distinction is accountability, not vocabulary.

## Why judgment is the scarce skill

Enterprise AI work fails in ordinary ways. Stakeholders misunderstand the problem. A dashboard number is treated as the system of record. A language model is asked to do a query, a rule, or a forecast. A fluent sentence is treated as a booking. A proof of concept is treated as a deployment. A deletion clears one row and leaves the index. A steering meeting becomes a demo tour.

None of those failures is solved by a longer prompt. They are solved by discovery, measurement, constraints, and artifacts a later reader can act on.

RAND's 2024 interviews with experienced AI practitioners ranked misunderstanding of intent and purpose as a leading cause of AI-project failure. That finding is what practitioners believe, from interviews. It is not a license to quote a failure-rate slogan. The teaching point is narrower and more useful: the request that arrives is usually a solution. Treat the solution as a hypothesis about a problem nobody has tested yet.

## What this book trains

The book trains judgment for non-routine work. The labs train performance of the day's task. In the language of van Merriënboer's 4C/ID model, the labs are the learning tasks. These chapters are supportive information: mental models and cognitive strategies. Procedural how-to stays in the day chapters, where it belongs, and then fades.

Each morning chapter opens with a field problem, recalls what the engagement already knows, demonstrates expert reasoning on a parallel case, and then sends you into Al-Waha. The parallel case is how the book can show the method without solving the lab.

Each day also has an expert companion. The morning chapter teaches the decision and stays inside a thirty-five to fifty minute read if you start from the vignette, the mental model, the decision rules, and the parallel case. The companion is the after-class defense: remaining 2024–2026 mechanisms, primary sources, and review questions. The companion does not do the lab. Al-Waha answers stay in the day's files.

The eight competencies in [the competency model](00-competency-model.md) are the spine. The four weeks follow one engagement lifecycle: arrive, measure, prove, connect, evaluate, harden, and hand over. See [the engagement lifecycle](00-engagement-lifecycle.md).

## What this book refuses

This book refuses three shortcuts.

It refuses to treat the sponsor sentence as the plan. The Al-Waha digital leader wants an AI virtual front desk that books, reschedules, answers questions, and chases referrals, live before Ramadan. That sentence is a claim. The first job is to find which problems are real, how large they are, and which ones an AI system should touch.

It refuses to treat healthcare as a prompt theme. Patient access is engineering and operations: referrals, appointments, reminders, and the contact center. Clinical urgency stays with a clinician. Emergency wording is handed to a human. The assistant does not diagnose, triage, or advise on care.

It refuses to treat the case as law. Course laws are fictional. Real Saudi public context, including SDAIA, the Personal Data Protection Law, NDMO data-management standards, and published AI ethics principles, may appear only as background. Nothing in this book is legal advice.

## How to use the rest of the front matter

Read [How to use this book](00-how-to-use.md) for the daily rhythm. Read the competency model and the lifecycle so the twenty chapters feel like one engagement. Read the [writing standard](00-writing-standard.md) if you are teaching from these notes or later cutting slides from them.

Then open [Week 1 Day 01](<Week 01/Day 01.md>) on the first morning, before the lab. Open [Week 1 Day 01 expert companion](<Week 01/Day 01-expert.md>) after that chapter, or after the lab, when you want the 2026 posting catalog and the remaining arrival mechanisms.
