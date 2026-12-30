# T42 — Identity, SSO, and authorization

This topic is about **who the system believes the caller is, and what that caller may do**. The decision it trains is: which sign-in strength a read requires, which strength a write requires, and why a service token does not sign a person in.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Authentication** is proof of identity. **Authorization** is permission to do a named act. Sign-in is not authorization. A person who can open an assistant may still be forbidden to book, export, or see a staff document.

**SSO** is single sign-on: one organizational login used for many applications. **OIDC** (OpenID Connect) and **SAML** are common enterprise sign-in patterns. A **token** is the proof presented at the door. A **session** is the application's record that this subject, with this role and this assurance level, is present. An **identity provider** is the system that authenticates the person and issues that proof. A **relying party** or **service provider** is the application that accepts the proof.

The decision this topic trains has four parts.

1. **What to do.** Name the identity provider and the protocol. Name the assurance level for each action: open the assistant, read status, book, export, administer. Write a session row the application controls. Validate tokens against issuer, audience, expiry, and signature. Separate service identities from user sessions. Step up when the action's harm rises. Generate API clients from the current spec. Log the subject and the action. Keep the raw token out of the log.
2. **What to refuse.** Sign-in treated as full access. A service token used as a user session. A shared demo login on a write path. A hand-written client that keeps a removed field alive. A missing permission check treated as allow. A token in a query string, a prompt, or a log line.
3. **What evidence would change the decision.** Production identity metadata the client now grants. An identity note that raises or lowers assurance for a named action. A spec that removes a field. A step-up method the identity provider now offers. A revocation path operators can actually run.
4. **What weak work looks like.** Any valid token treated as full access. A batch credential pasted into a browser "to make testing easier." A claimant who signed in with a low-assurance method allowed to book a scarce slot. A generated client that still speaks yesterday's field list.

[T08](T08-http-api-contracts.md) named credentials on an API call. [T18](T18-stakeholder-mapping.md) named the people who own identity. This topic is the sign-in and permission machinery those floors assume when a real client environment arrives.

## 2. Why an FDE needs it

Client environments almost never use the toy login from a tutorial. They use an identity provider, groups, conditional access, and step-up rules. A generated API client that still speaks a removed field will fail. A service account that can read a feed must not become a patient's session. A staff console that trusts a cookie without checking role will show a restricted document to the wrong audience.

OWASP lists broken access control and authentication failures among the leading application risks. For an FDE, those risks appear on day one of integration. The deployment gap is the distance between a demo login and a path the client's identity office will sign.

The harm is concrete. A scarce interview slot is consumed by a caller whose identity was only weakly checked. A batch token opens the claimant console and writes as if a person were present. A stolen session remains valid after the person left the desk. A log store holds bearer tokens that anyone with log access can replay. A shared demo account destroys attribution: nobody can say who booked, who exported, or who viewed.

Clients will offer shortcuts. A sponsor will want one shared login for the pilot. A developer will reuse the integration secret in the browser. An identity office will withhold production metadata until a security review, and the FDE will be tempted to hard-code a sandbox issuer. A records API will remove a field overnight, and a hand-written client will keep asking for it.

Later topics reuse this session. Permission-aware retrieval reads the same subject and audience. Deploy separates development and production credentials. Handover confirms staff sign-in still works after a drill. Testing grades the store and the authorization decision, not a welcome sentence.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Separate authentication, session, and authorization.
2. Explain OIDC and SAML at working depth, including who owns metadata.
3. Validate a token: issuer, audience, expiry, signature, and nonce or equivalent replay protection where the protocol requires it.
4. Map assurance levels to actions, and step up when harm rises.
5. Design a session row: subject, role, assurance, expiry, and revocation.
6. Refuse a service token as a user session.
7. Apply least privilege to the assistant's integration identity.
8. Generate clients from the current spec after a field is removed.
9. Keep tokens and secrets out of logs, images, query strings, and prompts.
10. Write a token-flow and states note a later reader can follow.

## 4. Prerequisites

Read these topics first.

- [T08 HTTP, REST, JSON, and API contracts](T08-http-api-contracts.md). Security schemes, 401 versus 403, bearer tokens, and generated clients are assumed here.
- [T18 Stakeholder mapping](T18-stakeholder-mapping.md). The identity office, the application owner, and the desk supervisor are different people. The FDE names who can grant metadata, who can grant a role, and who accepts a refused write.

Useful neighbors: [T11](T11-cloud-containers-cicd.md), [T33](T33-permission-aware-retrieval.md), [T39](T39-enterprise-integration.md), [T41](T41-legacy-feeds.md), [T53](T53-ai-security.md), [T54](T54-privacy-deletion.md). You should already be able to read a contract, separate a claim from a fact, and keep secrets out of source.

## 5. Mental model

Hold four objects in mind, and keep them separate.

1. The **person or service**. A claimant, a clerk, a supervisor, and a batch job are different subjects. A service is not a person.
2. The **proof**. A token, an assertion, a client certificate, or a workload identity document. The proof is presented at the door. It is not the application's memory of the visit.
3. The **session row** the application writes. Subject, role, assurance, issued-at, expiry, and a session identifier. The application decides how long this row lives, and how it is revoked.
4. The **permission check** on each action. Open, read, book, export, administer. The check reads the session. A missing check is not a default allow.

A token is checked against the **issuer** the application trusts and the **audience** that names this application. A token minted for another audience is the wrong proof, even if the signature is valid. A session records subject, role, and assurance. An action reads that session.

**Assurance** is how strongly the client has checked the person. Reading a public leaflet is a different act from booking a slot or viewing a restricted record. The client's identity note, not the engineer's preference, sets the level.

**Step-up** is a second authentication that raises assurance for a named action. The person remains the same subject. The session's assurance field changes. Booking then proceeds, or waits.

A useful picture is a building with a lobby, a badge printer, and locked rooms. The identity provider is the lobby desk that checks papers. The badge is the token. The visitor log at reception is the session. The lock on each room is the permission check. A contractor badge that opens the loading dock does not open the records room. A loading-dock badge left on a table is an incident.

The path runs in order. Name the issuer and the protocol. Redirect or accept the assertion. Validate the proof. Write the session. Check permission on the action. Step up if the action requires it. Refuse a service proof at a person door. Log subject and action. Expire and revoke.

## 6. Decision rules

**Name the identity provider and the protocol.** OIDC, SAML, or a client-specific pattern. Design against the published discovery document or metadata. A guessed issuer is a claim.

**Name the assurance level for each action.** Open the assistant, read status, book, export, administer. Write the map. An unnamed action inherits nothing.

**Sign-in is not authorization.** A valid session may still be forbidden to book, export, or see a staff document.

**A service token may call a feed. It may not become a user session.** Batch jobs use workload identity or a secrets manager. The console door refuses that proof.

**Generate clients from the current spec.** Do not keep a removed field alive by hand. Rebuild after the spec changes. [T08](T08-http-api-contracts.md) and [T41](T41-legacy-feeds.md) carry the consumer rules.

**Least privilege.** The assistant's integration identity gets the smallest useful grant. A status reader does not receive an export grant. A feed reader does not receive a console grant.

**Step up when the action's harm rises.** A scarce slot, a payment, an export, or a restricted record can require higher assurance than a status read.

**Validate every token.** Issuer, audience, expiry, signature. Reject tokens minted for another application. Reject expired tokens. Do not accept `alg=none` or an unsigned assertion.

**A missing check is a deny.** New routes start closed. An engineer who forgets the check must not create an open door.

**Log the subject and the action. Do not log the raw token.** Correlation identifiers belong in the log. Bearer secrets do not.

**Refuse a shared demo login on any path that writes.** Attribution is part of the control. A shared read-only tour account, if the client insists, still cannot write.

**Keep secrets out of the image, the repository, the query string, and the prompt.** [T11](T11-cloud-containers-cicd.md) carries packaging. A prompt that contains a token is a copy of the token.

What would change the decision: production metadata; an identity note that remaps assurance; a spec change; a step-up method; a revocation drill that fails.

## 7. Foundations at working depth

### 7.1 Authentication, session, and authorization as separate failures

An authentication failure means the application cannot establish who is calling. The honest response is 401, or a redirect to sign in, as the contract describes. An authorization failure means the application knows who is calling and refuses the act. The honest response is 403, or a person-facing refusal that does not leak a restricted fact.

A session failure is a third case. The token may have been valid at sign-in. The session may have expired, been revoked, or lost a role. The application checks the session row, not only the original token.

Broken access control often looks like a working sign-in. The person is known. The route never asked whether this person may export. OWASP's access-control guidance treats that missing check as a primary risk. The FDE tests the forbidden act, not only the happy sign-in.

### 7.2 OIDC at working depth

**OpenID Connect** is an identity layer on OAuth 2.0. The application redirects the user to the issuer. The person authenticates at the issuer. The issuer returns an authorization code to the application's redirect URI. The application exchanges the code for tokens and validates the **ID token**.

The ID token is a JWT in the usual deployment. Validation includes: signature against the issuer's published keys, issuer match, audience match to this application, expiry, issued-at within a skew window, and nonce match when the request carried a nonce. The subject claim names the person at that issuer. Email is a claim, not a stable primary key, unless the client's identity note says otherwise.

**PKCE**, Proof Key for Code Exchange, protects public clients that cannot keep a client secret. The application creates a verifier, sends a challenge, and later presents the verifier at token exchange. A stolen authorization code is then harder to redeem. Current OAuth security best practice treats PKCE as the default for authorization-code flows. RFC 9700 is the public best-current-practice document. https://www.rfc-editor.org/rfc/rfc9700.html

**Access tokens** call APIs. They have their own audience. An ID token is not an access token. Sending an ID token to an API that expected an access token is a refused shortcut.

A **backend-for-frontend** pattern keeps tokens off the browser where the client's rule requires it. The browser holds a session cookie. The server holds tokens. Cookie flags, CSRF protection, and idle timeout belong in that design. [T09](T09-typescript-internal-tools.md) carries browser tools. This topic requires that the session, not a token in local storage, is the application's record when the identity note demands it.

Discovery documents publish issuer, authorization endpoint, token endpoint, and JWKS URI. The FDE pins the issuer. A token whose `iss` does not match is refused.

### 7.3 SAML at working depth

**SAML** remains common in older enterprise estates. The identity provider posts an assertion to the application's assertion consumer service. The application validates the assertion: signature, issuer, audience or recipient, time conditions, and replay protections the metadata requires.

The FDE does not need to implement SAML from scratch. The FDE needs to know which pattern the client runs, who owns the metadata, which certificate is in force, and how clock skew is handled. Metadata expiry and certificate rotation are operational events. A forgotten rotation breaks sign-in for everyone.

SAML assertions can carry attributes: groups, employee type, assurance. The application maps those attributes to roles. An unmapped group is not a default admin.

SP-initiated and IdP-initiated flows both appear. The note records which the client allows. An unexpected IdP-initiated login still validates the assertion. It does not skip session creation.

### 7.4 Assurance and step-up

NIST SP 800-63 describes identity assurance and authenticator assurance as public teaching background. The client's identity note remains the rule. This library is not a certification guide.

Operationally, the FDE writes a table: action, required assurance, step-up method, and what happens if step-up fails. Reading application status may require a basic sign-in. Booking an interview may require a higher check because the slot is scarce. Exporting a file may require staff role plus a higher check. Administering users may require a named admin group and a hardware-backed authenticator if the client says so.

Step-up must bind to the session and the action. A step-up that only sets a long-lived cookie "verified=true" without expiry becomes a permanent elevation. The note names the step-up lifetime.

A failed step-up leaves the person signed in at the lower level. Status reads may continue. Booking waits. The person-facing sentence says that booking needs a further check. It does not say the slot is held unless a hold with its own identity exists. [T40](T40-events-idempotency.md) carries holds.

### 7.5 Sessions

The application database holds the session: id, subject, issuer, role, assurance, created-at, last-seen, expiry, and revocation flag. Server-side sessions can be revoked. A self-contained token used as the only session is harder to revoke unless the application keeps a denylist or a short lifetime plus refresh.

Idle timeout and absolute timeout both belong in the design. A clerk who walks away from a shared desk is the operational case. Revocation belongs in the design for a lost device, a role removal, and a suspected theft.

Session identifiers in cookies need Secure, HttpOnly, and an appropriate SameSite setting. Session identifiers in URLs leak through logs and Referer headers. That path is refused.

A stolen session is an incident. [T52](T52-incidents-runbooks.md) carries the wider incident. This topic requires that revocation can be executed and that logs can show which subject acted.

Concurrent session limits, if the client requires them, are written in the note. A second sign-in may revoke the first, or may be refused.

### 7.6 Roles, groups, and attribute mapping

Identity providers emit groups. Applications need roles. The map is a table: group, role, allowed actions. The map has an owner. A group named in a ticket and never added to the map is a claim.

Least privilege applies to roles. A clerk who can book does not automatically export. A supervisor who can export does not automatically administer identity maps.

Attribute-based checks appear when role is not enough: site, organization, case assignment. A clerk at Harbor may not open Quay's restricted queue. The session carries the site attribute the identity note names. The permission check reads it.

Permission-aware retrieval uses the same session. [T33](T33-permission-aware-retrieval.md) decides which documents this audience may see. This topic supplies the subject, role, and assurance that retrieval will trust. A retrieval path that ignores the session will cite a staff page to a public asker.

### 7.7 Service identities and workload identity

Integration jobs, feed consumers, and server-side API clients use **service identities**. Patterns include client-credentials OAuth, mutual TLS, cloud workload identity, and secrets pulled at runtime from a secret store.

Keys do not live in the image. [T11](T11-cloud-containers-cicd.md) carries that practice. A service identity has an owner, a rotation rule, and a grant list.

The console door refuses a service token. A feed door refuses a person cookie if the contract requires a service credential. Mixing the two doors is the failure mode this topic exists to prevent.

Client-credentials tokens often have broad grants if the identity office was asked for "the integration user." The FDE asks for the smallest grant: read this feed, write this outbox, nothing else.

Rotation is an operational event. A rotated secret that only the FDE knows how to place is unfinished handover.

### 7.8 Generated clients after a spec change

Identity and records APIs change. A field is removed. A scope is renamed. A token audience changes. The FDE regenerates the client from the current spec, runs the additive-field test and the missing-required-field test, and updates the token request to the scopes in force.

A hand-written client that still sends a removed field will fail, or will send a field the server ignores while the screen still displays it. [T41](T41-legacy-feeds.md) named the dropped-field rule. Identity work uses the same rule because sign-in day and records day often arrive together.

Scopes are authorization on the API. A token with `status.read` must not book. The API checks scope. The application still checks the person's role. Both checks stay.

### 7.9 Tokens in browsers, logs, and prompts

Bearer tokens are secrets. A token in a query string lands in access logs. A token in a log line lands in the log store. A token in a prompt lands in a model vendor's copy, a trace, and possibly a training or retention path the residency rule forbids. [T43](T43-hybrid-environments.md) carries copies. [T53](T53-ai-security.md) carries untrusted text. This topic keeps the token out of those places.

Redact authorization headers in logs. Log subject, session id, action, and outcome. If a support engineer needs to debug a token, use a dedicated secure path, not a chat paste.

Refresh tokens are longer-lived secrets. Store them as the identity note requires. Rotate them when the issuer supports rotation. A leaked refresh token is an incident.

### 7.10 Logout, revocation, and drills

Logout ends the application session and, where the protocol allows, asks the issuer to end the SSO session. Local logout that leaves the SSO session intact may surprise a shared-desk user. The note records the client's expected logout behavior.

Revocation of a role at the identity provider must reach the application. Short session lifetimes, periodic refresh of groups, or a revocation event are the usual paths. A person removed from the clerk group who remains a clerk until tomorrow is a named risk. The identity note sets the acceptable lag.

A drill proves staff sign-in after a certificate rotation, a metadata refresh, or a failover of the identity provider. Handover includes that drill. [T63](T63-handover.md) carries the wider handover.

### 7.11 Multi-application SSO and audience

SSO means one organizational login. Each application still validates audience. A token for the benefits portal must not open the staff console. A token for the staff console must not call the claimant API.

The FDE lists applications, audiences, and redirect URIs. An extra redirect URI on a production client is a security review item. Wildcard redirect URIs are refused unless the identity office has a written exception.

### 7.12 Testing identity without sharing secrets

Tests use a dedicated test issuer or recorded fixtures the client allows. Tests pin the clock for expiry. Tests assert: valid user can read status; low assurance cannot book; service token cannot open the console; expired token is refused; wrong audience is refused; missing permission check is impossible because the route is closed by default.

A test that pastes a production token into a fixture file is a refused act. [T44](T44-software-testing.md) carries the suite. This topic requires that authorization tests grade the store and the status code, not a welcome sentence.

## 8. Worked example on a parallel case

The invented **Naseem Benefits Portal** lets a claimant ask for application status and later book an interview. Staff use a separate console. A batch job pulls overnight decisions from a records API.

The identity note says: reading status requires a basic sign-in through the authority's OIDC issuer. Booking requires a higher assurance, because a booked interview consumes a scarce slot. Export of a case file requires a staff role. The batch job uses a service identity. That identity cannot open the claimant console or the staff console.

A weak design treats any valid token as full access. A claimant who signed in with a low-assurance method can book. The batch token is pasted into the browser session "to make testing easier." A shared `demo` login is offered to steering so they can "see the portal." When the records API removes `legacy_case_flag`, a developer types the field back into the client.

The FDE's design writes two session states for claimants. After basic sign-in, the session records subject, role `claimant`, assurance `basic`, and expiry. Status reads succeed. Booking redirects to step-up. After a successful step-up, the session assurance becomes `high` for a named lifetime. Booking then proceeds, with an idempotent write. If step-up fails, booking waits. Status remains readable.

The service identity uses client credentials, audience `records-api`, scope `decisions.read`. The console routes reject that audience. The staff console requires role `staff` and refuses claimant sessions. Export requires `staff` plus assurance the identity note names.

The token-flow note shows: issuer, discovery URL, audiences for portal and records API, ID token checks, session fields, assurance per action, refused token types, and logout behavior. Redirect URIs are listed. PKCE is on. Tokens stay on the server. The browser holds a session cookie.

When the records API removes `legacy_case_flag`, the generated client is rebuilt from the new spec. The old field is not typed back in. The status screen shows the current fields. A missing required `decision_status` fails the read. The portal does not invent "pending."

A drill expires a staff session and confirms the console redirects to sign-in. A second drill presents the batch token to the claimant console and confirms refusal. A third drill books at basic assurance and confirms the step-up wait.

The worked assurance names are invented for Naseem Benefits Portal. They are not a measurement or a rule from any other client. The client's identity note remains the rule on a real engagement.

## 9. Judgment under client constraints

The client may not grant production identity metadata on day one. The FDE designs against the published discovery document and names the missing grant as a gate. A sandbox issuer can support a thin slice. Production sign-in waits for production metadata. The note says so.

The client may want a shared demo login. A shared login destroys attribution. The FDE refuses it for any path that writes. A guided tour can use a named test claimant in a non-production environment.

The identity office may offer only SAML while the FDE's template uses OIDC. The FDE follows the client's pattern. Rewriting the authority's identity provider is out of scope.

Step-up may be unavailable in the pilot window. Booking then stays queued for a clerk, or stays closed. Lowering the assurance to "make the demo work" is a refused act when the identity note requires the higher check.

Staff may ask to keep sessions long so they need not sign in on a shared desk. The FDE writes the idle timeout the security office names. Convenience on a shared desk is a poor reason to leave a session open.

A vendor assistant may ask for the user's access token "to call APIs on their behalf." The FDE checks the residency and security notes. Passing a raw token into a prompt is a refused path. A server-side call with the session's grant is the usual design.

When evidence is missing, close the write in public. Status may still work. Booking waits. Say what still works.

## 10. Where this appears in an FDE engagement

Sign-in day is the obvious home. Retrieval day uses the same session to decide audience. Deploy day separates development and production credentials. Test day asserts forbidden acts. Handover day confirms staff sign-in still works after a drill.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha issuers, fields, counts, or measurements. When a course morning needs this idea, open the course map. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab.

On a later real-client project the nouns change. The duties stay: name the issuer, write the session, map assurance to actions, refuse a service token at a person door, and regenerate the client from the current spec.

## 11. Failure modes

**Sign-in treated as full authorization.** Any valid session can book, export, or open a staff document.

**Service token used as a user.** The batch credential opens the console. Writes have no person subject. Attribution dies.

**Hand-written client after a spec change.** A removed field stays in the request. The screen lies, or the call fails.

**Tokens in logs.** A bearer token is printed. Anyone with log access can replay it until expiry.

**Tokens in prompts.** A model path receives a live credential. Copies multiply.

**Shared demo accounts on a write path.** Steering books a slot as `demo`. Nobody owns the write.

**Assurance levels unnamed.** Booking uses the same check as a leaflet read. Scarce slots are weakly bound.

**Missing permission check.** A new route ships open. Sign-in still works, so the defect hides.

**Wrong audience accepted.** A token for another application opens this one.

**ID token sent as an access token.** The API accepts the wrong proof, or a confused deputy appears.

**Session never revoked.** A removed clerk remains a clerk. A stolen cookie remains valid.

**Idle timeout absent on a shared desk.** The next person inherits the session.

**Redirect URI wildcard.** An authorization code can be sent to an unintended host.

**PKCE omitted on a public client.** A stolen code is easier to redeem.

**Groups unmapped.** A new staff group cannot work, or an old group retains admin.

**Production metadata guessed.** The application trusts the wrong issuer.

**Logout only local on a shared machine.** The next person clicks through SSO and re-enters as the previous staff member, depending on the issuer session. The note must match the client's expected behavior.

## 12. Field checklist

1. Name the identity provider, protocol, issuer, and metadata owner.
2. List applications, audiences, and redirect URIs.
3. Design the session row: subject, role, assurance, expiry, revocation.
4. Map assurance and role to each action: open, read, book, export, administer.
5. Write the step-up path, lifetime, and failed-step-up behavior.
6. Separate service identities from user sessions. List grants.
7. Validate tokens: issuer, audience, expiry, signature.
8. Generate API clients from the current spec. Strike removed fields.
9. Close new routes by default. Test a forbidden act.
10. Keep tokens out of query strings, logs, images, repositories, and prompts.
11. Refuse shared demo logins on write paths.
12. Record idle timeout, absolute timeout, and logout behavior.
13. Record group-to-role map and its owner.
14. Pin clock in expiry tests. Use non-production credentials in fixtures.
15. Drill revocation, wrong audience, service token at the console, and staff sign-in after rotation.
16. Leave the token-flow and states note where a later reader can re-validate after the next metadata change.

If any line is unanswered, the identity path is unfinished.

## 13. Artifact or evidence

The learner should produce a **token-flow and states note**: issuer, token checks, session fields, assurance per action, and refused token types.

The note names protocol, discovery or metadata location, audiences, redirect URIs, PKCE or SAML validation points, session fields, role map, assurance map, step-up lifetime, service identities and grants, logout and revocation, spec version of any generated client, and the drills. It records missing production metadata as a gate.

A successful sign-in is incomplete without a forbidden-act test. A generated client is incomplete without the two consumer tests. A sentence that cannot be pointed at an identity note, a discovery document, a log, or a drill stays marked as a claim.

A second, smaller piece of evidence is an **action assurance card**: action, required role, required assurance, step-up, and the refusal sentence.

## 14. Course lookup

Open this topic when a morning uses sign-in, SSO, tokens, sessions, roles, assurance, or a service identity.

The [course map](course-map.md) lists **Week 2 Day 01** as the morning that typically needs this topic, beside [T08](T08-http-api-contracts.md) and [T41](T41-legacy-feeds.md). The same session returns on **Week 3 Day 03** for audience in retrieval, and on **Week 4 Day 05** for staff sign-in after a drill. Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that day's answers in the day's files.

Return here when a write, an export, or a service credential is the thing to get right.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which four parts does that decision have?
2. Why is sign-in not authorization?
3. Which four objects stay distinct in the mental model?
4. What must an application check on an ID token?
5. Why does PKCE belong on a public client?
6. What does the FDE need to know about SAML without implementing it from scratch?
7. What belongs in a session row?
8. When should assurance step up?
9. Why can a service token not open a user console?
10. Why must a generated client be rebuilt when a field is removed?
11. Why are tokens kept out of logs and prompts?
12. Why is a shared demo login refused on a write path?
13. On Naseem Benefits Portal, why were status and booking two different session states?
14. What evidence would let booking proceed at basic assurance?

### Transfer prompt

Choose a real application you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal. Keep Al-Waha names off the page. Name one application at work. List two actions and the assurance each should require. Name the identity provider if you can point at it. Write whether any service identity exists, and confirm it cannot open a person console. If you cannot point at an identity note or a discovery document, mark the missing sentence as a claim.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- OpenID Connect Core: https://openid.net/specs/openid-connect-core-1_0.html
- OAuth 2.0 RFC 6749: https://www.rfc-editor.org/rfc/rfc6749.html
- OAuth security BCP, RFC 9700: https://www.rfc-editor.org/rfc/rfc9700.html
- JWT BCP, RFC 8725: https://www.rfc-editor.org/rfc/rfc8725.html
- PKCE, RFC 7636: https://www.rfc-editor.org/rfc/rfc7636.html
- SAML 2.0 technical overview, OASIS: https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html
- OWASP Top 10, authentication and access control: https://owasp.org/www-project-top-ten/
- NIST SP 800-63 Digital Identity Guidelines, as public background: https://pages.nist.gov/800-63-3/
- Course anchors: [T08](T08-http-api-contracts.md), [T11](T11-cloud-containers-cicd.md), [T33](T33-permission-aware-retrieval.md), [T41](T41-legacy-feeds.md)

The client's identity note remains the rule in force. Vendor console screenshots date quickly.

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Which assurance a read requires. Which assurance a write requires. A service token does not sign a person in.
2. **Four objects.** Person or service. Proof. Session. Permission check.
3. **Sign-in is not permission.** A valid session may still be forbidden to book or export.
4. **OIDC.** Code flow, PKCE, ID token checks: issuer, audience, expiry, signature.
5. **SAML.** Assertion, metadata owner, certificate rotation. Know the client's pattern.
6. **Assurance mapped to actions.** Step up when harm rises.
7. **Service identity is not a user.** Feed grant. Console refused.
8. **Generate the client from the current spec.** A removed field stays removed.
9. **Naseem Benefits Portal.** Status at basic. Booking after step-up. Batch token refused at the console.
10. **Constraints.** Missing production metadata is a gate. Shared demo login refused on writes.
11. **Failure.** Any token as full access. Token in the log. Hand-kept removed field.
12. **Artifact.** Token-flow and states note.
13. **Course lookup.** Week 2 Day 01. Returns for audience and handover.
14. **Transfer.** Two actions at home. Name the assurance each requires.
