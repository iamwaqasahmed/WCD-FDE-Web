# T42 — Identity, SSO, and authorization

This topic is about **who the system believes the caller is, and what that caller may do**. The decision it trains is: which sign-in strength a read requires, which strength a write requires, and why a service token does not sign a person in.

Read [How to use this library](00-how-to-use.md) if this is your first topic.

## 1. What this topic is, and the decision it trains

**Authentication** is proof of identity. **Authorization** is permission to do a named act. Sign-in is not authorization. A person who can open an assistant may still be forbidden to book, export, or see a staff document.

**SSO** is single sign-on: one organizational login used for many applications. **OIDC** (OpenID Connect) and **SAML** are common enterprise sign-in patterns. A **token** is the proof presented at the door. A **session** is the application's record that this subject, with this role and this assurance level, is present.

The decision: which level of assurance each action requires, which token type is acceptable, and which actions wait.

## 2. Why an FDE needs it

Client environments almost never use the toy login from a tutorial. They use an identity provider, groups, and step-up rules. A generated API client that still speaks a removed field will fail. A service account that can read a feed must not become a patient's session.

OWASP lists broken access control and authentication failures among the leading application risks. For an FDE, those risks appear on day one of integration.

## 3. Learning objectives

- Separate authentication, session, and authorization.
- Explain OIDC and SAML at working depth.
- Map assurance levels to actions.
- Refuse a service token as a user session.
- Write a token-flow note.

## 4. Prerequisites

[T08 HTTP and API contracts](T08-http-api-contracts.md), [T18 Stakeholder mapping](T18-stakeholder-mapping.md).

## 5. Mental model

Four objects stay distinct:

1. The person or service.
2. The proof (token, assertion).
3. The session row the application writes.
4. The permission check on each action.

A token is checked against the issuer and the expected audience. A session records subject, role, and assurance. An action reads that session. A missing check is not a default allow.

## 6. Decision rules

1. Name the identity provider and the protocol.
2. Name the assurance level for each action: open the assistant, read status, book, export, administer.
3. A service token may call a feed. It may not become a user session.
4. Generate clients from the current spec. Do not keep a removed field alive by hand.
5. Least privilege: the assistant's integration identity gets the smallest useful grant.
6. Step-up when the action's harm rises.
7. Log the subject and the action. Do not log the raw token.

## 7. Foundations at working depth

### OIDC

The application redirects the user to the issuer, receives an authorization code, exchanges it for tokens, and validates the ID token: issuer, audience, expiry, signature. PKCE protects public clients. A backend-for-frontend pattern keeps tokens off the browser where the client's rule requires it.

### SAML

Common in older enterprise estates. The identity provider posts an assertion. The application validates it. The FDE does not need to implement SAML from scratch. The FDE needs to know which pattern the client runs and who owns the metadata.

### Assurance

Reading a public leaflet is not the same act as booking a slot or viewing a restricted record. The client's identity note, not the engineer's preference, sets the level.

### Sessions

The application database holds the session: id, subject, role, assurance, expiry. A stolen session is an incident. Idle timeout and revocation belong in the design.

### Service identities

Integration jobs use workload identity or a secrets manager. Keys do not live in the image. [T11](T11-cloud-containers-cicd.md) carries that practice.

## 8. Worked example on a parallel case

The invented benefits portal lets a claimant ask for application status and later book an interview.

The identity note says: reading status requires a basic sign-in. Booking requires a higher assurance, because a booked interview consumes a scarce slot. A batch job uses a service identity to pull overnight decisions. That identity cannot open the claimant console.

A weak design treats any valid token as full access. A claimant who signed in with a low-assurance method can book. The batch token is pasted into the browser session "to make testing easier."

The FDE's design writes two session states. Status reads succeed at the basic level. Booking waits until assurance is raised. The service identity is refused at the console. The token-flow note shows issuer, audience, session row, and the two actions.

When the records API removes a field, the generated client is rebuilt from the new spec. The old field is not typed back in.

## 9. Judgment under client constraints

The client may not grant production identity metadata on day one. The FDE designs against the published discovery document and names the missing grant as a gate. The client may want a shared demo login. A shared login destroys attribution. The FDE refuses it for any path that writes.

## 10. Where this appears in an FDE engagement

Sign-in day is the obvious home. Retrieval day uses the same session to decide audience. Deploy day separates dev and prod credentials. Handover day confirms staff sign-in still works after a drill.

## 11. Failure modes

- Sign-in treated as full authorization.
- Service token used as a user.
- Hand-written client after a spec change.
- Tokens in logs.
- Shared demo accounts on a write path.
- Assurance levels unnamed.

## 12. Field checklist

- Protocol and issuer named.
- Session row designed.
- Assurance mapped to actions.
- Service identity separated.
- Client generated from the current spec.
- Secrets out of the image and the prompt.
- Token-flow note written.

## 13. Artifact or evidence

A **token-flow and states note**: issuer, token checks, session fields, assurance per action, and refused token types.

## 14. Course lookup

Week 2 Day 01. Returns on Week 3 Day 03 for audience, and Week 4 Day 05 for staff sign-in after a drill.

## 15. Review, transfer, and further reading

1. Why is sign-in not authorization?
2. Why can a service token not open a user console?
3. What belongs in a session row?
4. When should assurance step up?

Transfer: name one application at work. List two actions and the assurance each should require.

Further reading: OpenID Connect core concepts; OWASP Top 10 authentication and access-control entries; the client's identity note.

## 16. Instructor slide spine

1. Authentication, session, authorization.
2. Sign-in is not permission.
3. OIDC and SAML as client patterns.
4. Assurance mapped to actions.
5. Service identity is not a user.
6. Generate the client from the current spec.
7. Benefits portal: status versus booking.
8. Token-flow note.
9. Course lookup: sign-in day.
10. Transfer: two actions at home.
