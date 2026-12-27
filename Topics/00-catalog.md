# Catalog

Every topic in this library. Core topics are T01 to T69. Prep topics are P01 to P04. Context topics are C01 to C06. Prerequisites are taken from each topic's section 4. Course days are the lookup pointers in the course map.

## Cluster A — The profession

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T01 | [T01-forward-deployed-engineer.md](T01-forward-deployed-engineer.md) | What a forward deployed engineer is | P01, T02, T03, T04 | W1D01 |
| T02 | [T02-nearby-roles.md](T02-nearby-roles.md) | Nearby roles | T01 | W1D01 |
| T03 | [T03-engagement-lifecycle.md](T03-engagement-lifecycle.md) | The FDE engagement lifecycle | T01, T02, T04, T13, T16, T17, T48, T57, T62, T63, T64 | W1D01 |
| T04 | [T04-outcome-metrics.md](T04-outcome-metrics.md) | Outcome ownership and success metrics | T01, T03, T16, T19, T51, T62, T63 | W1D02 |

## Cluster B — Engineering foundations

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T05 | [T05-terminal-git.md](T05-terminal-git.md) | Terminal, Git, and unfamiliar code | P02, P01, T06, T10, T12, T44, T49, T52 | — |
| T06 | [T06-production-python.md](T06-production-python.md) | Production Python | T05, P02, T08, T40, T44, T49, T50 | — |
| T07 | [T07-sql-messy-data.md](T07-sql-messy-data.md) | SQL and messy enterprise data | P03, T05, T06, T16, T19, T20, T40 | W1D02 |
| T08 | [T08-http-api-contracts.md](T08-http-api-contracts.md) | HTTP, REST, JSON, and API contracts | T06, T05, T07, T10, T42 | W2D01 |
| T09 | [T09-typescript-internal-tools.md](T09-typescript-internal-tools.md) | TypeScript and internal tools | T08, T05, T06, T07, T42, T44, T46, T49, T53, T68 | — |
| T10 | [T10-linux-networking.md](T10-linux-networking.md) | Linux, networking, and the customer environment | T05, T08, T11, T43, T48 | — |
| T11 | [T11-cloud-containers-cicd.md](T11-cloud-containers-cicd.md) | Cloud, containers, and CI/CD | T10, P04, T05, T08, T12 | W2D04 |
| T12 | [T12-coding-assistants.md](T12-coding-assistants.md) | Working safely with coding assistants | T01, T02, T03 | W1D01, W2D04 |

## Cluster C — Discovery, value, and scoping

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T13 | [T13-discovery-interviews.md](T13-discovery-interviews.md) | Discovery interviews and watching the work | T01, T14, T15, T16, T18 | W1D01 |
| T14 | [T14-workflow-mapping.md](T14-workflow-mapping.md) | Workflow mapping and human decisions | T13, T18, T19, T35, T38, T65, T14 | W1D03 |
| T15 | [T15-problem-framing.md](T15-problem-framing.md) | Problem framing and use-case selection | T13, T04, T03, T14, T16, T17, T18, T26 | — |
| T16 | [T16-baselines-measurement.md](T16-baselines-measurement.md) | Baselines and measurement design | T04, T07, T15, T19 | W1D02, W3D04 |
| T17 | [T17-scoping-sow.md](T17-scoping-sow.md) | Scoping, non-goals, and the statement of work | T15, T04, T16, T18, T59, T61 | W2D05, W3D05 |
| T18 | [T18-stakeholder-mapping.md](T18-stakeholder-mapping.md) | Stakeholder mapping and organizational reality | T13, T14, T17, T51, T57, T63 | W1D01 |

## Cluster D — Data foundations

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T19 | [T19-systems-of-record.md](T19-systems-of-record.md) | Systems of record, clocks, and lineage | T07, T04, T16, T20, T40, T41 | W1D03, W2D02 |
| T20 | [T20-data-quality-pipelines.md](T20-data-quality-pipelines.md) | Data quality, pipelines, and data contracts | T07, T19, T08, T16, T40, T41, T20 | — |
| T21 | [T21-identity-resolution.md](T21-identity-resolution.md) | Identity resolution | T07, T20, T19, T16, T42 | W3D01 |
| T22 | [T22-domain-modeling.md](T22-domain-modeling.md) | Domain modeling and ontology | T14, T19, T21 | — |
| T23 | [T23-annotation-labels.md](T23-annotation-labels.md) | Annotation, labels, and guidelines in force | T13 | W3D01 |
| T24 | [T24-synthetic-data.md](T24-synthetic-data.md) | Synthetic data | T23, T54 | W3D01 |
| T25 | [T25-documents-bilingual.md](T25-documents-bilingual.md) | Documents, scans, and bilingual content | T08, T19, T21, T23, T32, T33 | W3D01 |

## Cluster E — Choosing the approach

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T26 | [T26-approach-families.md](T26-approach-families.md) | Approach families and the smallest method that can work | T15, T16, T14, T04, T27, T28, T29, T30, T31 | W1D02 |
| T27 | [T27-classical-ml.md](T27-classical-ml.md) | Classical machine learning for FDEs | T16, T26, T07, T19, T20, T23, T47, T28, T66 | W1D02 |
| T28 | [T28-forecasting.md](T28-forecasting.md) | Forecasting for operations | T16, T04, T07, T19, T26, T27, T47, T51 | W1D02 |
| T29 | [T29-llm-fundamentals.md](T29-llm-fundamentals.md) | Large language model fundamentals | T26, T04, T12, T16, T19, T30, T43, T51, T66 | — |
| T30 | [T30-prompting-context.md](T30-prompting-context.md) | Prompting, structured output, and context engineering | T29, T08, T12, T19, T26, T31, T32, T35, T37, T38, T45, T53 | W1D04 |
| T31 | [T31-prompt-retrieve-adapt.md](T31-prompt-retrieve-adapt.md) | Prompt versus retrieval versus adaptation | T26, T29, T16, T30, T32, T33, T34, T45 | W1D02, W3D02 |

## Cluster F — Applied AI systems

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T32 | [T32-rag.md](T32-rag.md) | Retrieval-augmented generation | T25, T31, T19, T30, T33, T45, T67 | W3D03 |
| T33 | [T33-permission-aware-retrieval.md](T33-permission-aware-retrieval.md) | Permission-aware retrieval and citation | T32, T42, T23, T19, T25, T54, T67, T45 | W3D03 |
| T34 | [T34-lora-model-register.md](T34-lora-model-register.md) | Model adaptation, LoRA, and the model register | T31, T29, T43, T16, T23, T24, T45, T51, T66 | W3D02 |
| T35 | [T35-tools-workflows-agents.md](T35-tools-workflows-agents.md) | Tools, workflows, and agents | T14, T30, T26, T08, T19, T29, T37, T38, T40, T45, T65 | W1D03, W1D04 |
| T36 | [T36-multi-agent.md](T36-multi-agent.md) | Multi-agent systems | T35, T14, T30, T33, T37, T38, T45, T51 | — |
| T37 | [T37-mcp-tool-contracts.md](T37-mcp-tool-contracts.md) | MCP and tool contracts | T35, T08, T42, T30, T33, T38, T39, T43, T53 | W1D04 |
| T38 | [T38-human-in-the-loop.md](T38-human-in-the-loop.md) | Human-in-the-loop and bounded agency | T14, T35, T04, T18, T30, T37, T40, T45, T56, T65 | W1D04 |
| T65 | [T65-durable-orchestration.md](T65-durable-orchestration.md) | Durable workflow orchestration | T35, T40, T14, T19, T38, T41, T50, T48, T61 | W1D03 |
| T66 | [T66-model-serving.md](T66-model-serving.md) | Production model serving | T48, T51, T34, T29, T43, T49, T50, T11, T66 | W4D03 |
| T67 | [T67-vector-stores.md](T67-vector-stores.md) | Vector stores and retrieval infrastructure | T32, T33, T25, T19, T43, T54, T20, T51 | W3D03 |

## Cluster G — Enterprise integration

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T39 | [T39-enterprise-integration.md](T39-enterprise-integration.md) | Enterprise APIs and system integration | T08, T19, T10, T11, T40, T41, T42, T43, T49 | — |
| T40 | [T40-events-idempotency.md](T40-events-idempotency.md) | Events, webhooks, files, and idempotency | T19, T39, T08, T20, T41, T44, T49, T65 | W1D03, W2D02 |
| T41 | [T41-legacy-feeds.md](T41-legacy-feeds.md) | Legacy and sector feeds | T08, T40, T19, T20, T25, T39, T42, T21 | W2D01, W2D02, W2D05, W4D05 |
| T42 | [T42-identity-sso.md](T42-identity-sso.md) | Identity, SSO, and authorization | T08, T18, T11, T33, T39, T41, T53, T54 | W2D01 |
| T43 | [T43-hybrid-environments.md](T43-hybrid-environments.md) | Hybrid, private, and restricted environments | T11, T10, T19, T32, T34, T42, T51, T54, T67 | W1D01, W3D02 |
| T68 | [T68-operator-interfaces.md](T68-operator-interfaces.md) | Operator interfaces and internal tools | T09, T46, T08, T14, T38, T42, T62, T25, C01 | W2D03 |

## Cluster H — Quality and evaluation

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T44 | [T44-software-testing.md](T44-software-testing.md) | Software testing for FDE systems | T06, T35, T08, T40, T42, T45, T46, T11 | W2D03 |
| T45 | [T45-llm-evaluation.md](T45-llm-evaluation.md) | LLM, RAG, and agent evaluation | T16, T32, T35, T23, T44 | W1D05, W3D04 |
| T46 | [T46-usability-acceptance.md](T46-usability-acceptance.md) | Usability, accessibility, and user acceptance | T14, T68, T18, T25, T41, T42, T44, T62 | W2D03 |
| T47 | [T47-error-analysis.md](T47-error-analysis.md) | Error analysis and controlled improvement | T45, T16, T32, T44 | W3D04, W3D05 |

## Cluster I — Production operations

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T48 | [T48-deployment-release.md](T48-deployment-release.md) | Deployment, serving, and release | T11, T08, T10, T12, T34, T43, T66 | W2D04, W4D03 |
| T49 | [T49-observability.md](T49-observability.md) | Observability for AI systems | T48, T35, T32, T33, T40, T45, T51, T52, T54 | W4D02 |
| T50 | [T50-reliability-failover.md](T50-reliability-failover.md) | Reliability, failover, and safe degradation | T48, T40, T11, T49, T51, T52, T65, T66 | W4D04 |
| T51 | [T51-cost-capacity.md](T51-cost-capacity.md) | Cost, capacity, and procurement timing | T04, T29, T31, T43, T48, T49, T50, T66 | W3D02, W4D03, W4D04 |
| T52 | [T52-incidents-runbooks.md](T52-incidents-runbooks.md) | Incidents, runbooks, and operating ownership | T49, T48, T50, T51, T34, T54, T63, T60 | W4D02 |

## Cluster J — Security, privacy, and governance

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T53 | [T53-ai-security.md](T53-ai-security.md) | Application and AI security | T35, T37, T12, T38, T30, T33, T42, T43, T34, T48, T49, T54, T55 | W1D04, W4D01 |
| T54 | [T54-privacy-deletion.md](T54-privacy-deletion.md) | Privacy, sensitive data, and deletion | T43, T21, T24, T32, T67, T33, T49, T53, T55, T57, C02 | W4D01 |
| T55 | [T55-threat-modeling.md](T55-threat-modeling.md) | Threat modeling and security review | T53, T43, T11, T42, T48, T49, T52, T54, T56, T57, T58 | W4D01 |
| T56 | [T56-responsible-ai.md](T56-responsible-ai.md) | Responsible AI and human accountability | T45, T38, T04, T16, T33, T47, T49, T53, T54, T57 | W4D01 |
| T57 | [T57-regulation-sign-off.md](T57-regulation-sign-off.md) | Regulation, compliance, and use-case sign-off | T15, T18, T03, T17, T43, T54, T55, T56, C01, C02 | W1D01 |

## Cluster K — Delivery, communication, adoption, reuse

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| T58 | [T58-architecture-decisions.md](T58-architecture-decisions.md) | Architecture, design notes, and decision records | T17, T43, T14, T19, T38, T41, T59, T60, T63 | W1D05 |
| T59 | [T59-requirements-writing.md](T59-requirements-writing.md) | Requirements and professional writing | T17, T04, T13, T15, T16, T18, T47, T57, T58, P01 | W3D05 |
| T60 | [T60-executive-communication.md](T60-executive-communication.md) | Executive communication and steering readouts | T04, T13, T16, T17, T18, T45, T58, T59, T61, P01 | W1D05, W4D05 |
| T61 | [T61-delivery-judgment.md](T61-delivery-judgment.md) | Delivery judgment, scope, and commercial trade-offs | T17, T03, T04, T18, T41, T51, T50, T57, T60, T59 | W2D05, W4D04 |
| T62 | [T62-adoption-training.md](T62-adoption-training.md) | Adoption, change, and training | T14, T46, T04, T18, T13, T25, T68, T63, C01 | W4D05 |
| T63 | [T63-handover.md](T63-handover.md) | Handover and client autonomy | T52, T62, T58, T48, T49, T45, T18, T60, T64, T68 | W4D05 |
| T64 | [T64-field-learning.md](T64-field-learning.md) | Field learning, reuse, and product feedback | T01, T63, T03, T17, T41, T45, T58, C05, C06 | W4D05 |
| T69 | [T69-learning-an-industry.md](T69-learning-an-industry.md) | Learning a new client industry quickly | T13, T14, T01, T15, T18, T19, T22, C01, C06, C05 | — |

## Prep

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| P01 | [P01-technical-english.md](P01-technical-english.md) | Reading technical English for this program | P02, P03, P04 | — |
| P02 | [P02-python-terminal-floor.md](P02-python-terminal-floor.md) | Python and terminal from the course floor | P01, T05, T06 | — |
| P03 | [P03-spreadsheet-to-sql.md](P03-spreadsheet-to-sql.md) | Spreadsheet-to-SQL thinking | P01, T07, T16, T19 | — |
| P04 | [P04-cloud-vocabulary.md](P04-cloud-vocabulary.md) | Cloud vocabulary for non-engineers | P01, T11, T43, T48 | — |

## Context

Background only. Not legal advice.

| ID | File | Title | Prerequisites | Course days |
| --- | --- | --- | --- | --- |
| C01 | [C01-saudi-public-sector.md](C01-saudi-public-sector.md) | Saudi public-sector operating context | T01, T18, C02, C03, C05, C06, T25, T69 | — |
| C02 | [C02-sdaia-pdpl.md](C02-sdaia-pdpl.md) | SDAIA, NDMO, PDPL, and data-management expectations | C01, T54, C03, T43, T57, T53 | — |
| C03 | [C03-government-generative-ai.md](C03-government-generative-ai.md) | Generative AI use in government | C02, T43, T56, T31, T38, T53, C01 | — |
| C04 | [C04-health-interoperability.md](C04-health-interoperability.md) | Health-sector interoperability as one vertical example | T41, T38, T14, T19, C01, C05, T56 | — |
| C05 | [C05-government-verticals.md](C05-government-verticals.md) | Other government verticals: same method, different nouns | T69, T03, T13, T14, C01, C06 | — |
| C06 | [C06-real-client-discovery.md](C06-real-client-discovery.md) | Running a two-week real-client discovery | T13, T17, T69, C05, T60, T16 | — |
