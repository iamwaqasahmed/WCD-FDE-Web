export type TopicKind = "front" | "core" | "prep" | "context" | "back";

export type TopicPage = {
  slug: string;
  file: string;
  title: string;
  line: string;
  kind: TopicKind;
  cluster?: string;
  id?: string;
  instructorOnly?: boolean;
};

const front: TopicPage[] = [
  { slug: "how-to-use", file: "00-how-to-use.md", title: "How to use this library", line: "Lookup, transfer, and the self-paced path.", kind: "front" },
  {
    slug: "writing-standard",
    file: "00-writing-standard.md",
    title: "Writing standard",
    line: "The contract every topic keeps.",
    kind: "front",
    instructorOnly: true,
  },
  { slug: "catalog", file: "00-catalog.md", title: "Catalog", line: "Every topic, cluster, and file.", kind: "front" },
  { slug: "course-map", file: "course-map.md", title: "Course map", line: "Which topics each course day typically needs.", kind: "front" },
];

function core(id: string, slug: string, file: string, title: string, line: string, cluster: string): TopicPage {
  return { slug, file, title, line, kind: "core", cluster, id };
}

const cores: TopicPage[] = [
  core("T01", "t01", "T01-forward-deployed-engineer.md", "What a forward deployed engineer is", "One client, many capabilities, a production outcome.", "The profession"),
  core("T02", "t02", "T02-nearby-roles.md", "Nearby roles", "Who owns the running system after the meeting.", "The profession"),
  core("T03", "t03", "T03-engagement-lifecycle.md", "The FDE engagement lifecycle", "Arrive, prove, deploy, adopt, and hand over.", "The profession"),
  core("T04", "t04", "T04-outcome-metrics.md", "Outcome ownership and success metrics", "Baseline, denominator, clock, and a go or stop decision.", "The profession"),
  core("T05", "t05", "T05-terminal-git.md", "Terminal, Git, and unfamiliar code", "Read a repo you did not write, and reproduce a failure.", "Engineering foundations"),
  core("T06", "t06", "T06-production-python.md", "Production Python", "Scripts and small services that survive a client environment.", "Engineering foundations"),
  core("T07", "t07", "T07-sql-messy-data.md", "SQL and messy enterprise data", "Joins, clocks, exports, and a dashboard that is not the record.", "Engineering foundations"),
  core("T08", "t08", "T08-http-api-contracts.md", "HTTP, REST, JSON, and API contracts", "Auth, pagination, retries, versioning, and generated clients.", "Engineering foundations"),
  core("T09", "t09", "T09-typescript-internal-tools.md", "TypeScript and internal tools", "Repair or build the console staff actually use.", "Engineering foundations"),
  core("T10", "t10", "T10-linux-networking.md", "Linux, networking, and the customer environment", "VPN, proxies, TLS, timeouts, and work without production access.", "Engineering foundations"),
  core("T11", "t11", "T11-cloud-containers-cicd.md", "Cloud, containers, and CI/CD", "IAM, images, pipelines, config, and secrets.", "Engineering foundations"),
  core("T12", "t12", "T12-coding-assistants.md", "Working safely with coding assistants", "What may enter a prompt, and what must stay out.", "Engineering foundations"),
  core("T13", "t13", "T13-discovery-interviews.md", "Discovery interviews and watching the work", "Claim, request, fact, and notes a later reader can reconstruct.", "Discovery, value, and scoping"),
  core("T14", "t14", "T14-workflow-mapping.md", "Workflow mapping and human decisions", "The path, the exceptions, and who owns the decision.", "Discovery, value, and scoping"),
  core("T15", "t15", "T15-problem-framing.md", "Problem framing and use-case selection", "The sponsor sentence is a hypothesis.", "Discovery, value, and scoping"),
  core("T16", "t16", "T16-baselines-measurement.md", "Baselines and measurement design", "The simple score a heavier method must beat.", "Discovery, value, and scoping"),
  core("T17", "t17", "T17-scoping-sow.md", "Scoping, non-goals, and the statement of work", "The first useful slice, and what will not be built.", "Discovery, value, and scoping"),
  core("T18", "t18", "T18-stakeholder-mapping.md", "Stakeholder mapping and organizational reality", "Who decides, and who can block.", "Discovery, value, and scoping"),
  core("T19", "t19", "T19-systems-of-record.md", "Systems of record, clocks, and lineage", "Event time, processing time, and the system that holds the fact.", "Data foundations"),
  core("T20", "t20", "T20-data-quality-pipelines.md", "Data quality, pipelines, and data contracts", "Late files, missing fields, and validation that reports.", "Data foundations"),
  core("T21", "t21", "T21-identity-resolution.md", "Identity resolution", "One person is not one row.", "Data foundations"),
  core("T22", "t22", "T22-domain-modeling.md", "Domain modeling and ontology", "Objects, relationships, and conflicting definitions.", "Data foundations"),
  core("T23", "t23", "T23-annotation-labels.md", "Annotation, labels, and guidelines in force", "Labels follow the rule that is in force today.", "Data foundations"),
  core("T24", "t24", "T24-synthetic-data.md", "Synthetic data", "Fidelity, utility, privacy, and a scan before sharing.", "Data foundations"),
  core("T25", "t25", "T25-documents-bilingual.md", "Documents, scans, and bilingual content", "PDFs, tables, Arabic, English, and the limits of vision.", "Data foundations"),
  core("T26", "t26", "T26-approach-families.md", "Approach families and the smallest method that can work", "Query, rule, workflow, model, or blocked.", "Choosing the approach"),
  core("T27", "t27", "T27-classical-ml.md", "Classical machine learning for FDEs", "When a table score is the right family.", "Choosing the approach"),
  core("T28", "t28", "T28-forecasting.md", "Forecasting for operations", "Seasonal baseline first. Calendar and campaign effects.", "Choosing the approach"),
  core("T29", "t29", "T29-llm-fundamentals.md", "Large language model fundamentals", "Tokens, context, hallucination, latency, and cost.", "Choosing the approach"),
  core("T30", "t30", "T30-prompting-context.md", "Prompting, structured output, and context engineering", "Parseability is not truth or authorization.", "Choosing the approach"),
  core("T31", "t31", "T31-prompt-retrieve-adapt.md", "Prompt versus retrieval versus adaptation", "Changing facts stay retrievable.", "Choosing the approach"),
  core("T32", "t32", "T32-rag.md", "Retrieval-augmented generation", "Ingestion, chunking, hybrid search, and index freshness.", "Applied AI systems"),
  core("T33", "t33", "T33-permission-aware-retrieval.md", "Permission-aware retrieval and citation", "A search hit is not yet a citation.", "Applied AI systems"),
  core("T34", "t34", "T34-lora-model-register.md", "Model adaptation, LoRA, and the model register", "Only a registered approved artifact may be served.", "Applied AI systems"),
  core("T35", "t35", "T35-tools-workflows-agents.md", "Tools, workflows, and agents", "A tool result beats a fluent sentence.", "Applied AI systems"),
  core("T36", "t36", "T36-multi-agent.md", "Multi-agent systems", "When extra agents help, and when they add failure surface.", "Applied AI systems"),
  core("T37", "t37", "T37-mcp-tool-contracts.md", "MCP and tool contracts", "A wire contract is not a security policy.", "Applied AI systems"),
  core("T38", "t38", "T38-human-in-the-loop.md", "Human-in-the-loop and bounded agency", "Writes wait for a person where the risk requires it.", "Applied AI systems"),
  core("T65", "t65", "T65-durable-orchestration.md", "Durable workflow orchestration", "Long-running work, human waits, and durable state.", "Applied AI systems"),
  core("T66", "t66", "T66-model-serving.md", "Production model serving", "Batching, quota, cold start, and registered hashes.", "Applied AI systems"),
  core("T67", "t67", "T67-vector-stores.md", "Vector stores and retrieval infrastructure", "Indexes, filters, refresh, and tenancy.", "Applied AI systems"),
  core("T39", "t39", "T39-enterprise-integration.md", "Enterprise APIs and system integration", "Build, configure, or extend across real system boundaries.", "Enterprise integration"),
  core("T40", "t40", "T40-events-idempotency.md", "Events, webhooks, files, and idempotency", "At-least-once delivery. Replay is not a new fact.", "Enterprise integration"),
  core("T41", "t41", "T41-legacy-feeds.md", "Legacy and sector feeds", "Do not promise a live capability the interface cannot confirm.", "Enterprise integration"),
  core("T42", "t42", "T42-identity-sso.md", "Identity, SSO, and authorization", "Sign-in is not authorization.", "Enterprise integration"),
  core("T43", "t43", "T43-hybrid-environments.md", "Hybrid, private, and restricted environments", "Zones, residency, and egress-limited sites.", "Enterprise integration"),
  core("T68", "t68", "T68-operator-interfaces.md", "Operator interfaces and internal tools", "Status, queues, approvals, and low-literacy paths.", "Enterprise integration"),
  core("T44", "t44", "T44-software-testing.md", "Software testing for FDE systems", "Pin the clock. Grade system state.", "Quality and evaluation"),
  core("T45", "t45", "T45-llm-evaluation.md", "LLM, RAG, and agent evaluation", "Slices, named failures, and calibrated judges.", "Quality and evaluation"),
  core("T46", "t46", "T46-usability-acceptance.md", "Usability, accessibility, and user acceptance", "A journey a person cannot finish is a failed system.", "Quality and evaluation"),
  core("T47", "t47", "T47-error-analysis.md", "Error analysis and controlled improvement", "Change one thing. Remeasure on the same slice.", "Quality and evaluation"),
  core("T48", "t48", "T48-deployment-release.md", "Deployment, serving, and release", "Named artifact, hash, probe, and rollback.", "Production operations"),
  core("T49", "t49", "T49-observability.md", "Observability for AI systems", "CPU is not an AI incident board.", "Production operations"),
  core("T50", "t50", "T50-reliability-failover.md", "Reliability, failover, and safe degradation", "What still works when a dependency is down.", "Production operations"),
  core("T51", "t51", "T51-cost-capacity.md", "Cost, capacity, and procurement timing", "Estimate before build. Track against budget.", "Production operations"),
  core("T52", "t52", "T52-incidents-runbooks.md", "Incidents, runbooks, and operating ownership", "Detection, timeline, rollback, and a named owner.", "Production operations"),
  core("T53", "t53", "T53-ai-security.md", "Application and AI security", "Untrusted text, tool abuse, secrets, and least privilege.", "Security, privacy, and governance"),
  core("T54", "t54", "T54-privacy-deletion.md", "Privacy, sensitive data, and deletion", "Deletion clears every store, not one row.", "Security, privacy, and governance"),
  core("T55", "t55", "T55-threat-modeling.md", "Threat modeling and security review", "Trust boundaries, data flows, and the evidence pack.", "Security, privacy, and governance"),
  core("T56", "t56", "T56-responsible-ai.md", "Responsible AI and human accountability", "High-stakes decisions stay with the accountable professional.", "Security, privacy, and governance"),
  core("T57", "t57", "T57-regulation-sign-off.md", "Regulation, compliance, and use-case sign-off", "Which rules apply, and who must approve.", "Security, privacy, and governance"),
  core("T58", "t58", "T58-architecture-decisions.md", "Architecture, design notes, and decision records", "A picture and a note that stand alone.", "Delivery, communication, adoption, reuse"),
  core("T59", "t59", "T59-requirements-writing.md", "Requirements and professional writing", "Necessary, measurable, verifiable. Do not copy the sponsor sentence.", "Delivery, communication, adoption, reuse"),
  core("T60", "t60", "T60-executive-communication.md", "Executive communication and steering readouts", "A demo tour is not a readout.", "Delivery, communication, adoption, reuse"),
  core("T61", "t61", "T61-delivery-judgment.md", "Delivery judgment, scope, and commercial trade-offs", "Say no. Narrow or stop.", "Delivery, communication, adoption, reuse"),
  core("T62", "t62", "T62-adoption-training.md", "Adoption, change, and training", "A working system does not change a workflow by itself.", "Delivery, communication, adoption, reuse"),
  core("T63", "t63", "T63-handover.md", "Handover and client autonomy", "Complete when the client can operate without the builder.", "Delivery, communication, adoption, reuse"),
  core("T64", "t64", "T64-field-learning.md", "Field learning, reuse, and product feedback", "The next engagement starts further ahead.", "Delivery, communication, adoption, reuse"),
  core("T69", "t69", "T69-learning-an-industry.md", "Learning a new client industry quickly", "Nouns, verbs, and enough knowledge to judge.", "Delivery, communication, adoption, reuse"),
];

const prep: TopicPage[] = [
  { slug: "p01", file: "P01-technical-english.md", title: "Reading technical English for this program", line: "The reading floor under the course.", kind: "prep", cluster: "Prep", id: "P01" },
  { slug: "p02", file: "P02-python-terminal-floor.md", title: "Python and terminal from the course floor", line: "The commands and files the first mornings assume.", kind: "prep", cluster: "Prep", id: "P02" },
  { slug: "p03", file: "P03-spreadsheet-to-sql.md", title: "Spreadsheet-to-SQL thinking", line: "From a sheet a person can see to a query a system can rerun.", kind: "prep", cluster: "Prep", id: "P03" },
  { slug: "p04", file: "P04-cloud-vocabulary.md", title: "Cloud vocabulary for non-engineers", line: "Regions, identity, networks, and secrets, in plain language.", kind: "prep", cluster: "Prep", id: "P04" },
];

const context: TopicPage[] = [
  { slug: "c01", file: "C01-saudi-public-sector.md", title: "Saudi public-sector operating context", line: "Background for government work. Not legal advice.", kind: "context", cluster: "Context", id: "C01" },
  { slug: "c02", file: "C02-sdaia-pdpl.md", title: "SDAIA, NDMO, PDPL, and data-management expectations", line: "Public background. Not legal advice.", kind: "context", cluster: "Context", id: "C02" },
  { slug: "c03", file: "C03-government-generative-ai.md", title: "Generative AI use in government", line: "Public-classified data, human review, and accountable owners.", kind: "context", cluster: "Context", id: "C03" },
  { slug: "c04", file: "C04-health-interoperability.md", title: "Health-sector interoperability as one vertical example", line: "FHIR, HL7, and clinical ownership of urgency.", kind: "context", cluster: "Context", id: "C04" },
  { slug: "c05", file: "C05-government-verticals.md", title: "Other government verticals", line: "Same method, different nouns.", kind: "context", cluster: "Context", id: "C05" },
  { slug: "c06", file: "C06-real-client-discovery.md", title: "Running a two-week real-client discovery", line: "Transfer the rehearsal method to a different client.", kind: "context", cluster: "Context", id: "C06" },
];

const back: TopicPage[] = [
  { slug: "glossary", file: "glossary.md", title: "Glossary", line: "Shared words this library uses.", kind: "back" },
  { slug: "sources", file: "sources.md", title: "Sources", line: "Public sources the topics draw from. Summaries only.", kind: "back" },
];

export const topicHome = {
  file: "README.md",
  title: "Topics",
  line: "Independent topics. Open any topic at any time.",
} as const;

export const topicPages: TopicPage[] = [...front, ...cores, ...prep, ...context, ...back];

export const topicClusters = [
  "The profession",
  "Engineering foundations",
  "Discovery, value, and scoping",
  "Data foundations",
  "Choosing the approach",
  "Applied AI systems",
  "Enterprise integration",
  "Quality and evaluation",
  "Production operations",
  "Security, privacy, and governance",
  "Delivery, communication, adoption, reuse",
] as const;

export function findTopic(slug: string): TopicPage | undefined {
  return topicPages.find((page) => page.slug === slug);
}

export function visibleTopics(instructor: boolean): TopicPage[] {
  return instructor ? topicPages : topicPages.filter((page) => !page.instructorOnly);
}

export function topicByFile(file: string): TopicPage | undefined {
  const clean = file.replace(/\\/g, "/");
  if (clean === topicHome.file) return undefined;
  return topicPages.find((page) => page.file === clean);
}

export function topicPath(slug: string): string {
  return `/topics/${slug}`;
}

export function topicMenuLabel(page: TopicPage): string {
  if (page.id) return `${page.id} ${page.title}`;
  return page.title;
}
