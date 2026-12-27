# Sources

Public sources the chapters draw from. Summaries only. No article dumps. Job pages and prices date quickly. Course laws stay fictional. Nothing here is legal advice.

## Profession

- Palantir, "Dev versus Delta." Product engineering is one capability, many customers. A Delta is one customer, many capabilities, measured by impact on the customer's goal. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- Palantir, day-in-the-life notes for a Forward Deployed Software Engineer and for a Deployment Strategist. Embed, configure, build, and represent the work to senior customer leadership.
- Palantir S-1, 2020. FDEs identify research and development opportunities; developers put those observations into platforms rather than hard-wiring bespoke applications.
- Bob McGrew, Y Combinator talk on the FDE playbook. Fill the gap between the product and the customer. Gravel road, then highway. Do not use this model if every customer can be treated the same.
- OpenAI FDE role descriptions. Discovery through production. Success as adoption, workflow impact, and eval-driven feedback.
- OpenAI, "What FDE means at OpenAI," Colin Jarvis, 22 October 2026. Deployment gap; start with the outcome; a demo is not production; the next customer starts further ahead. https://openai.com/index/forward-deployed-engineering-means/
- Anthropic Applied AI / FDE postings. Ship applications inside customer constraints; codify patterns back to product and engineering.
- Google Cloud GenAI FDE versus Platform Customer Engineer postings. Embedded builder versus pre-sales fit and handover.
- Scale AI frontier-agent FDE postings. Production agents inside customer security boundaries.
- Databricks FDE posting. Production language plus billable, specification-led services. Title drift exhibit.
- Gergely Orosz, Pragmatic Engineer, on FDE demand and title drift. Treat 2026 postings as snapshots.
- Latent Space and Vinoo Ganesh on FDE practice: nouns and verbs, watching the work, sending field learning home.
- Nabeel Qureshi, "Reflections on Palantir." Onsite work captures tacit knowledge. Early Palantir could look like services. Not a hagiography.

## Discovery and communication

- RAND, *The Root Causes of Failure for Artificial Intelligence Projects*, RR-A2680-1, 2024. Practitioner interviews. Misunderstood intent is a leading reported cause. Do not quote a failure-rate slogan as a RAND finding.
- Rob Fitzpatrick, *The Mom Test*. Ask about specific past instances, not hypothetical futures.
- Nielsen Norman Group, contextual inquiry. Watch the work; people summarize.
- Barbara Minto, Pyramid Principle. Answer first.
- Amazon Working Backwards / PR-FAQ. Decide what not to do.
- PMI stage-gate language. A gate is a decision at a phase boundary.
- ISO/IEC/IEEE 29148:2018. Requirements that are necessary, measurable, and verifiable. As of late 2026 the 2018 edition remains the published standard. A successor draft is not in force.
- Volere fit criterion. A requirement without a measurement cannot close acceptance.
- Mike Cohn on user stories as pointers, not requirements.
- Google design docs. Goals, non-goals, alternatives.
- Michael Nygard, architecture decision records. One decision, context, consequences.
- C4 model. Diagrams that stand alone.

## Approach, agents, and evaluation

- Anthropic, *Building effective agents*, 19 December 2024. Workflow versus agent. Simplest solution first. Tool design as an interface. https://www.anthropic.com/engineering/building-effective-agents
- OpenAI, *A practical guide to building agents*, and agent evaluation guides. Tools, human intervention, traces. https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- OpenAI, Optimizing LLM accuracy. Prompt and evals first; context lever and model lever. https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy
- Chip Huyen, *AI Engineering*. Do not use generative AI when you do not need it. RAG for facts, fine-tuning for form. Hard attributes before model comparison. https://www.oreilly.com/library/view/ai-engineering/9781098166298/
- Google, Rules of Machine Learning. Launch without ML when a heuristic will do. https://developers.google.com/machine-learning/guides/rules-of-ml
- Kaufman, Rosset, and Perlich, leakage in data mining. Kapoor and Narayanan, leakage taxonomy. Person-level splits in healthcare ML.
- Hyndman and Athanasopoulos, *Forecasting: Principles and Practice*. Seasonal naive as a baseline. https://otexts.com/fpp3/
- Hu et al., LoRA, 2021. https://arxiv.org/abs/2106.09685
- Dettmers et al., QLoRA, 2023. https://arxiv.org/abs/2305.14314
- Lewis et al., RAG. Parametric plus non-parametric memory; provenance. https://arxiv.org/abs/2005.11401
- Robertson and Zaragoza, BM25 and Beyond. https://doi.org/10.1561/1500000019
- Cormack, Clarke, and Büttcher, reciprocal rank fusion, SIGIR 2009. https://doi.org/10.1145/1571941.1572114
- Anthropic, Introducing Contextual Retrieval, 19 September 2024. https://www.anthropic.com/research/contextual-retrieval
- Anthropic, Demystifying evals for AI agents, 9 January 2026. Task, trial, transcript, outcome. https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- NIST AI RMF Map playbook. Purpose, users, setting, constraints, non-AI alternatives. https://airc.nist.gov/airmf-resources/playbook/map/
- Hamel Husain and Shreya Shankar on product evals, error analysis, and judges. Look at the traces. https://hamel.dev/blog/posts/evals-faq/
- Eugene Yan on task-specific LLM evals. https://eugeneyan.com/writing/evals/
- Wilson, 1927, and Newcombe, 1998, on intervals for a proportion.
- HELM; Miller on error bars; Mitchell et al., model cards; Gebru et al., datasheets.
- Model Context Protocol tool specification. A wire contract, not a security policy. Treat annotations as untrusted unless the server is trusted. https://modelcontextprotocol.io/specification

## Data, identity, and calendars

- Fellegi and Sunter, record linkage. ONC and AHIMA patient-identification guidance. False merge is usually worse than a missed link. https://doi.org/10.1080/01621459.1969.10501049
- Hijri / Umm al-Qura background. A date string is not a civil day until the calendar is known. ISO 8601 is Gregorian.
- Pustejovsky and Stubbs on annotation guidelines. Cohen, Fleiss, Krippendorff on agreement.
- Jordon et al. on synthetic data fidelity, utility, and privacy. NIST SDNist. Stadler et al. on synthetic-data privacy limits. https://www.nist.gov/itl/applied-cybersecurity/privacy-engineering/collaboration-space/focus-areas/de-id/tools
- Carlini et al. on canaries and training-data extraction. https://arxiv.org/abs/2012.07805

## Integration, test, and deploy

- Hohpe and Woolf, *Enterprise Integration Patterns*. Dead letter channel, invalid message channel, event versus document message. https://www.enterpriseintegrationpatterns.com/
- Martin Fowler, Tolerant Reader, 2011. Keep unused fields; fail on a missing required fact. Daigneau is the neighbouring service-design source. Tolerant reader is not a Hohpe and Woolf pattern name. https://martinfowler.com/bliki/TolerantReader.html
- Garcia-Molina and Salem, sagas. Compensation undoes a business effect.
- Azure idempotent consumer. https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
- AWS SQS at-least-once delivery and dead-letter queues. https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
- Stripe idempotent requests. https://docs.stripe.com/api/idempotent_requests
- Martin Fowler on non-determinism in tests. Pin the clock. Do not sleep.
- Pact contract testing. https://docs.pact.io/
- 12-factor app: config, build/release/run, logs. https://12factor.net/
- Kubernetes probes, pod security, image digests, pull policy, requests versus limits, GPU scheduling, secrets practice, resource quotas. https://kubernetes.io/docs/concepts/policy/resource-quotas/
- NIST SP 800-145. Private cloud as exclusive organizational use. https://csrc.nist.gov/pubs/sp/800/145/final
- SLSA, CISA SBOM, Sigstore. Inventory, signature, and provenance as three claims.
- NIST SP 800-190, container security. OWASP Docker and secrets cheat sheets.
- Google SRE: SLIs/SLOs/SLAs, launch checklist, production readiness, smoke tests, postmortems, on-call. https://sre.google/sre-book/service-level-objectives/
- OpenTelemetry traces, metrics, and logs. Default GenAI capture is metadata. https://opentelemetry.io/docs/concepts/signals/traces/
- OpenTelemetry generative-AI conventions, current home. https://github.com/open-telemetry/semantic-conventions-genai
- FHIR and OpenAPI versioning practice. Ignore unknown fields. Fail on removed required fields. HL7 v2 as a feed.

## Security, privacy, and governance

- OWASP Top 10 for LLM Applications 2025. Cite 2025 as the course map. OWASP published a 2026 list; rankings moved. Do not treat 2025 numbers as eternal. https://genai.owasp.org/llm-top-10/
- OWASP Top 10 for Agentic Applications 2026. ASI01–ASI10. Teach mitigations, not scenarios. https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- OWASP Top 10 2025, A01 Broken Access Control and A07 Authentication Failures. https://owasp.org/Top10/2025/
- ISO/IEC 42001. Organizational AI management system. Background only. https://www.iso.org/standard/42001
- SFDA MDS-G010. Intended use decides whether AI/ML is a medical device. Background only.
- OWASP RAG Security Cheat Sheet. Access control travels with every chunk. https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html
- UK NCSC, "Prompt injection is not SQL injection," 8 December 2025. The model is a confusable deputy. Deterministic controls sit outside the model. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- NIST AI RMF 1.0 and NIST AI 600-1, Generative AI Profile. Govern, Map, Measure, Manage. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10
- NIST SP 1270 on bias.
- GDPR Articles 17, 33, and 35; ICO DPIA and AI guidance. Background only.
- HIPAA de-identification and minimum necessary, as a US teaching baseline. Background only.
- WHO ethics and governance of AI for health. Humans stay in control of care decisions.
- NHS DCB0129 / DCB0160 clinical safety assurance, as a public example of named clinical ownership. Not a protocol for care.

## Saudi public background

These are public institutional facts for context. They are not the course's law, and they are not legal advice. Official Arabic texts prevail. Figures change.

- Vision 2030; National Transformation Program; Health Sector Transformation Program.
- SDAIA, NDMO, NCAI, NIC. National Strategy for Data and AI.
- NDMO National Data Management and Personal Data Protection Standards.
- Personal Data Protection Law and Implementing Regulation, as published by SDAIA. Use the Implementing Regulation PDF that opens: https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLaw.pdf
- SDAIA Generative AI Guidelines for Government. Public-classified data only. Background only.
- SDAIA AI Ethics Principles and Generative AI Guidelines for Government.
- Digital Government Authority policies on bilingual Arabic and English service.
- MOH public pages for Sehhaty and Seha Virtual Hospital, as access context only.
- Civil-service working days Sunday to Thursday, and shorter Ramadan hours, as an operating calendar constraint.

## Pedagogy

- van Merriënboer, 4C/ID. Supportive information versus procedural information.
- Merrill, first principles of instruction.
- Worked-example and fading research: Atkinson, Renkl, and colleagues.
- Harvard Business School case method. Teaching notes stay instructor-only.
- Mayer multimedia principles. Lean slides, substantial notes.
- INACSL debriefing standards; PEARLS; plus-delta.
- Baldwin and Ford on transfer of training. The Monday test: what does this mean at work?

## Course anchors

The syllabus, the case, the access language list, the concept index, and each day's student background. Facilitator design notes, solution copies, and gold files are not sources for this book.
