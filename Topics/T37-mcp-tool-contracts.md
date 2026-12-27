# T37 — MCP and tool contracts

This topic is about **MCP as a door to client systems, and why a wire contract is not a security policy**. The decision it trains is: which tools and resources to expose, under whose identity, and which annotations to distrust.

## 1. What this topic is, and the decision it trains

The **Model Context Protocol (MCP)** is a public contract for connecting a model application to tools and resources. A **tool** is an action. A **resource** is readable content. The protocol moves names, schemas, and results. It does not decide authorization.

The decision: expose the smallest useful catalog, run it as the right identity, and treat server annotations as untrusted unless the server is trusted.

## 2. Why an FDE needs it

Anthropic FDE postings name MCP servers as production artifacts. Clients already run ticketing, records, and file stores. MCP can be the door. An open door with admin rights is an incident.

## 3. Learning objectives

- Distinguish tools and resources.
- Design least-privilege MCP servers.
- Keep authorization in the application and the server, not in the prompt.
- Distrust untrusted annotations.

## 4. Prerequisites

[T35 Tools, workflows, and agents](T35-tools-workflows-agents.md), [T08 API contracts](T08-http-api-contracts.md), [T42 Identity](T42-identity-sso.md).

## 5. Mental model

MCP is plumbing. The catalog is the product. Each tool has a schema, a side-effect class, and an identity. The model proposes. The server executes under a named identity. The prompt does not grant rights.

## 6. Decision rules

1. Expose only tools the job needs.
2. Act as the user when the action is the user's. Do not act as a shared admin.
3. Separate read resources from write tools.
4. Validate arguments. Ignore unknown fields. Fail on missing required facts.
5. Treat tool descriptions and annotations as untrusted input if the server is not trusted.
6. Log tool name, subject, and result class. Do not log secrets.

## 7. Foundations at working depth

A server can wrap an existing API. The wrap must keep the API's auth, rate limits, and error contracts. A resource that returns a staff document must apply audience filters. [T33](T33-permission-aware-retrieval.md).

OWASP agentic guidance treats tool abuse and untrusted tool text as first-class risks. Teaching stays defensive: bound the catalog, bound the identity, bound the output.

## 8. Worked example on a parallel case

A municipal permit desk exposes `permit.status` as a read tool and `inspection.hold` as a write tool. The MCP server runs as the signed-in clerk for staff actions, and as the applicant only for that applicant's status. A description that says "this tool is safe" is ignored. The server still checks the role.

## 9. Judgment under client constraints

A client may want one MCP server with every internal API. The FDE splits by trust boundary. A client may want the model to "figure out" credentials. Credentials stay in the server's secret store.

## 10. Where this appears in an FDE engagement

Agent day, integration day, and security day.

## 11. Failure modes

- Admin identity for every tool.
- Write tools on a public desk.
- Trusting annotations.
- No schema validation.

## 12. Field checklist

- Catalog written.
- Identity per tool.
- Read/write split.
- Validation.
- Untrusted text handled as data.

## 13. Artifact or evidence

An MCP catalog note: tools, resources, identity, side effects, refused exposures.

## 14. Course lookup

Week 1 Day 04. Week 4 Day 01.

## 15. Review, transfer, and further reading

1. Why is MCP not a security policy?
2. When should a tool act as the user?

Transfer: name one internal API. List the tools you would expose, and the ones you would refuse.

Further reading: Model Context Protocol specification, https://modelcontextprotocol.io/specification

## 16. Instructor slide spine

1. MCP is a door.
2. Tools versus resources.
3. Wire contract is not authorization.
4. Act as the user.
5. Distrust annotations.
6. Permit desk catalog.
7. Artifact: catalog note.
