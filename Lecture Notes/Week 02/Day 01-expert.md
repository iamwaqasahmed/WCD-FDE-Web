# Week 2 Day 1 expert companion — Sign-in, tokens, and the records contract

This companion sits beside the morning lecture for Week 2 Day 1. Read the morning chapter first. This page carries remaining mechanisms, 2024–2026 sources, and self-paced defense questions. It is optional for the morning lecture. It is not a substitute for the lab, and it does not contain Al-Waha answers.

The client remains the fictional Al-Waha Health Cluster. Nothing on this page is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant leaves diagnosis, triage, and care advice with a clinician.

The parallel case remains Cedar Ridge Hospital Group. The skill is the same skill you will need at Al-Waha: bind an authorization code to the client that started sign-in, keep identity-service tokens off the browser, authorize from role, assurance, and record ownership, refuse in a readable sentence, and read a CapabilityStatement beside OpenAPI. Al-Waha appears later as questions. The Al-Waha field that disappeared, and the Al-Waha level that may book, stay in the day's files.

## How to use this companion

The morning chapter teaches the day's decisions. This companion goes deeper on the protocols a hospital architect will cite after those decisions. Commands stay in the student copy. Public standards are summarized, never pasted.

Use this page in one of two ways. After the morning lecture, read the sections that name a mechanism the morning chapter introduced and left thin. After the lab, use the defense questions to say why a public client uses PKCE, why a BFF keeps tokens off the browser, and why a refusal is a sentence a person can hear.

This companion stays student-safe. It teaches ideas. It leaves generator commands, page clicks, check sentences, and Al-Waha answers in the day's files. The morning chapter remains the pre-lab lecture. This page is after-class depth: remaining protocol mechanisms, the 2024–2026 sources, and questions a later reader can defend without opening the lab files again.

## PKCE and client types

OAuth distinguishes two kinds of client because the two kinds can keep different secrets.

A **confidential client** can keep a credential the authorization server issued to it. A server-side application, a backend-for-frontend, and a SMART backend service are confidential clients when they hold a client secret or a private key and can prove possession of that credential at the token endpoint. RFC 6749 named this distinction. The OAuth 2.1 draft keeps it.

A **public client** cannot keep a secret. A browser-only application, a native mobile application, and any client whose code the user can inspect are public clients. Anyone who can read the client can read a secret the client was given. A public client therefore cannot authenticate as itself with a client secret. It can still identify itself with a `client_id`. Identification is not authentication.

**PKCE**, Proof Key for Code Exchange, is the code-binding check on an authorization-code flow. RFC 7636 defined it. The client creates a high-entropy `code_verifier`, derives a `code_challenge` from it, and sends the challenge on the authorization request. After the person signs in, the authorization server returns an authorization code. The client then presents the code and the original verifier at the token endpoint. The authorization server hashes the verifier and compares it with the stored challenge. A stolen code is useless without the verifier that started the flow.

RFC 9700 requires PKCE for public clients and recommends it for confidential clients. The OAuth 2.1 draft requires clients to use `code_challenge` and `code_verifier`, and requires authorization servers to enforce that use except under a narrow documented exception. Clients must use a challenge method that does not expose the verifier in the authorization request. `S256` is that method. The `plain` method is prohibited in the OAuth 2.1 draft.

PKCE is not a substitute for validating the token that comes back. After the code exchange, the relying party still checks issuer, signature, audience, expiry, and nonce when the flow used one. PKCE protects the code. Token validation protects the claims.

On Cedar Ridge, the browser application is a public client. The backend-for-frontend is the confidential client. The BFF starts the authorization-code flow with PKCE, exchanges the code on the server, and writes the session row only after the token checks pass. A teammate who proposes putting a client secret into browser JavaScript has turned a public client into a leaked confidential client. The repair is to keep the secret on the server.

A public client also cannot take the client-credentials grant. That grant exists so a confidential client can obtain an access token with no resource owner present. A service identity such as `svc-bridge` uses that path. A patient sign-in does not.

PKCE also helps with cross-site request forgery on the redirect. RFC 9700 says a client that has ensured the authorization server supports PKCE may rely on PKCE for CSRF protection. In OpenID Connect, `nonce` provides CSRF protection. The challenge, the nonce, and `state` must be transaction-specific. The verifier stays on the client that started the flow. For a BFF, that client is the server. PKCE binds the code. The BFF keeps the tokens off the browser.

## OAuth 2.1 as a labelled draft, and RFC 9700

RFC 6749 still defines the published OAuth 2.0 authorization framework. RFC 6750 still defines bearer-token usage. Those documents remain the published baseline. Later practice has narrowed them.

**OAuth 2.1** remains a labelled IETF draft. As of December 2026 it is `draft-ietf-oauth-v2-1`, work in progress, not a published RFC. Internet-Drafts expire, and they are inappropriate to cite as if they were standards. A practitioner may still read the draft, because it consolidates established practice: PKCE required, implicit grant omitted, resource-owner password grant omitted, and exact redirect-URI matching required. A practitioner may not tell a hospital architect that OAuth 2.1 is already the published replacement for RFC 6749.

**RFC 9700**, Best Current Practice for OAuth 2.0 Security, is published. It is the document in force for the security advice the draft is consolidating. The teaching points that matter on a sign-in morning are these.

Public clients must use PKCE. Confidential clients should use PKCE. Authorization servers must support PKCE, and must enforce the verifier when a challenge was present. Authorization servers must mitigate a downgrade in which a token request carries a verifier even though the authorization request carried no challenge.

Clients should use the authorization-code response type. The implicit grant, which issues access tokens in the authorization response, should stay unused unless a deployment has prevented the leakage that grant invites. Access tokens in a URL fragment leak through browser history, referrer headers, and logs.

The resource-owner password credentials grant must not be used. That grant asks the person to type a password into the client. Even a benign client then holds a credential that belongs at the authorization server. The grant also trains people to type passwords into places other than the identity service.

Redirect URIs must be compared by exact string match, with a narrow exception for native-app loopback ports. Pattern matching has been a repeated source of code leakage. Open redirectors on the client must stay closed.

Refresh tokens for public clients must be sender-constrained or rotated. Access tokens should be audience-restricted to the resource server that will accept them. A records API that accepts a token minted for a different audience has skipped a check RFC 9700 expects.

The morning lab still checks a token against the issuer and the token endpoint named in the identity spec. RFC 9700 is the professional reason those checks sit beside PKCE, exact redirects, and a refusal of the password grant. The cluster identity spec remains the local rule for Al-Waha.

RFC 9700 also asks authorization servers to publish PKCE support, preferably as `code_challenge_methods_supported` in authorization-server metadata. Discovery of the issuer, the token endpoint, and the key set remains the first check. Discovery of PKCE support is the neighbouring check. Clients must prevent authorization-code injection. A public client does that with PKCE. A confidential client should do that with PKCE as well. These checks stay defensive. The notes name the failure. They leave forgery and bypass methods out.

## Backend for frontend: tokens stay off the browser

**RFC 10017**, OAuth 2.0 for Browser-Based Applications, published in August 2026 as BCP 212, is the browser-specific companion to RFC 9700. Browser-based applications are public clients. They cannot store a client secret. Malicious JavaScript in the page can read origin storage, start a new authorization flow, and send requests that look like the legitimate application.

RFC 10017 describes several architectures. The preferred architecture for a browser application that can run a server component is the **Backend for Frontend**, or BFF.

The BFF has three core responsibilities. It interacts with the authorization server as a confidential OAuth client. It manages access tokens and refresh tokens in the context of a cookie-based session, and it avoids exposing those tokens to the browser application. It forwards requests to a resource server, adding the correct access token before the request leaves the server.

The BFF is a component of the frontend application. It is not an API gateway and not a reverse proxy in the ordinary sense. It becomes the OAuth client for the browser application. The browser holds a session cookie. The server holds the tokens.

That split is the reason the morning lecture keeps a session cookie separate from an identity-service token. If tokens live in `localStorage`, IndexedDB, or ordinary JavaScript memory, a script running in the page can copy them. RFC 10017 prefers that tokens never reach the browser. If a deployment still keeps tokens in the browser, the remaining advice is memory-only storage, never `localStorage`. That fallback is weaker than a BFF.

ASVS 5.0 requirement 10.1.1 states the same rule in verification language: when a backend-for-frontend pattern is used, access and refresh tokens shall be accessible only to the backend.

On Cedar Ridge, the patient chat and the staff console are browser pages. Sign-in runs through the BFF. After the token checks pass, the BFF writes a session row and sets a cookie with the Secure, HttpOnly, and SameSite attributes. Later chat and console requests present the cookie. The server loads the session row. The browser never receives the access token that a records call might later need. Status still uses the Week 1 status tool. The tool's server path may present a records credential. The browser presents a session cookie.

A stolen session cookie is still serious. OWASP treats the session identifier, after sign-in, as temporarily as powerful as the authentication that created it. HttpOnly keeps ordinary page script from reading the cookie. It does not stop a request that the browser will attach the cookie to. Sign-out therefore invalidates the server-side row. Deleting the cookie from the browser leaves a stolen copy usable until the server invalidates the row.

The morning lab's minimum remains small: no valid sign-in, no chat and no console. The professional system behind that minimum keeps tokens on the BFF, keeps the session row in the application database, and refuses unsigned requests on the server.

A cookie-based BFF still has to defend the cookie. SameSite reduces cross-site sending. It does not replace a CSRF check on state-changing requests. The server still authorizes from the session row. RFC 10017 also describes a browser application that keeps tokens in the browser. That architecture remains a public client. Tokens in the browser can be stolen by script in the page. A BFF removes the tokens from that theft surface. It does not remove the need to authorize every request. Residency still applies: tokens, session rows, and referral reads stay in the zone the cluster allows.

## Step-up authentication

A session can be strong enough for one action and too weak for the next. **Step-up authentication** is the professional name for raising the strength or the recentness of authentication when a later action requires it.

NIST SP 800-63B-4 defines step-up for a session: when a session was authenticated at one AAL and a higher AAL is required, the authentication process may raise the session's AAL. Status of a referral the patient already has a right to ask about may sit at a lower strength. Booking, cancellation, and other writes are the usual candidates for a stronger check. The mapping is a client rule. Read the identity note. Invent no shorter rule. Map no cluster level onto a NIST number unless the identity office has published that mapping.

**RFC 9470**, the OAuth 2.0 Step Up Authentication Challenge Protocol, is the resource-server form of the same idea. A resource server may require different authentication strength or recentness according to the request. When the authentication event behind the presented access token does not meet that requirement, the resource server denies the request and returns a challenge. The challenge uses the error `insufficient_user_authentication`, and it may name `acr_values` or `max_age`. The client then starts a new authorization request that asks the authorization server for the required strength or recentness. After a new access token is issued, the client repeats the original request.

RFC 9470 treats "authentication level" as a metaphor. There is no universal ladder of methods. The resource server accepts some methods and refuses others. Step-up is a renegotiation from the current event to an event the resource server will accept.

The client must not inspect an access token to decide the authentication level unless the deployment has agreed that the client may do so. RFC 9470 recalls that OAuth treats access tokens as opaque to the client. The resource server, or the relying party that validates an ID token, is the party that reads `acr`, `amr`, and `auth_time`.

On Cedar Ridge, a patient who signed in with a one-time code can open the assistant. A later booking request may need a stronger check. Until that check is in place, booking waits. The refusal is a readable sentence: booking is a later day, and status can still answer. Step-up, when the identity note requires it, is a new authentication event. It is not a confident sentence in chat, and it is not a role change.

ASVS 5.0 requirement 10.3.4 asks a resource server that requires specific authentication strength, methods, or recentness to verify that the presented access token satisfies those constraints, for example with `acr`, `amr`, and `auth_time`. The cluster identity note remains the rule that names which Al-Waha action needs which check.

`acr_values` asks for strength. `max_age` asks for recentness. A write can require both. Step-up is not a second role. A patient who completes a stronger check remains a patient. Assurance rose. Role did not. Record ownership did not. The session row still records the assurance of the current visit. A later write reads that row, then asks for step-up when the identity note requires it.

## Role, assurance, and record ownership

Authorization on this morning uses three inputs: **role**, **assurance**, and **record ownership**. Collapsing any two of them produces a signed-in person who can do too much.

**Role** answers which room the person may enter. A patient role can open the patient chat. A coordinator role can open the staff console. A contact-center, records, or audit role may open the console when the identity note says so. Role does not answer whether a booking may proceed. Role does not answer whether this referral belongs to this patient.

**Assurance** answers how strongly the organization has checked the person for this visit. The session row records the assurance level from the validated token and the identity note. A later action reads that recorded level. Chat text is untrusted input. A confident sentence leaves the session's assurance unchanged. A one-time code and a civil-identifier check are different kinds of event. NIST splits proofing strength from authentication strength. The identity note may still publish one ladder. Copy the note.

**Record ownership** answers whether this signed-in person may touch this record. A signed-in patient may ask for the status of a referral that belongs to that patient, under the cluster's rules. Typing another identifier into chat creates no right to fetch that record. OWASP Top 10 2025 A01 asks model access controls to enforce record ownership rather than allowing users to create, read, update, or delete any record. ASVS 5.0 V8 asks the application to restrict data-specific access so that insecure direct object references fail.

These three inputs are evaluated on every request, from the session row and from the record. A check that ran at sign-in and then went silent leaves later requests unguarded. Deny by default. Except for resources the design has named as public, refuse. Access control belongs in trusted server-side code. A hidden button is a user-interface choice. A role name in browser storage is a claim the browser can edit. A model sentence that says the user may book is a fluent claim.

On Cedar Ridge, a patient who opens the console is refused. A coordinator who opens the chat is refused. An unsigned visitor is refused. A patient who types another patient's referral identifier is refused under Cedar Ridge's object rule. The day's Al-Waha files name the cluster's own object rules. This companion teaches the principle.

Two failures remain common. Teams celebrate a successful login and then treat every signed-in user as allowed to do every action. Or the team builds roles and never checks that a session exists, so an unsigned request reaches a record. A third failure is quieter: the team checks role and assurance, and then fetches any identifier the chat can type.

Role-based access control, or RBAC, is the usual name for the first input. RBAC without assurance treats a one-time-code visit as strong enough for every patient action. RBAC without record ownership treats every signed-in patient as allowed to read every referral identifier. The morning rule is to read role, assurance, and record ownership together, on every request, from trusted server-side state. A token-flow note that names chat and console rooms, and never names the object rule, is an incomplete authorization page.

## A refusal is a readable sentence

When authorization refuses, the person needs a sentence. A blank page, a stack trace, a silent redirect, or a color change with no text leaves the person unable to tell a closed booking path from a broken application.

A readable refusal names what was refused, and it names what still works. On a morning when booking waits, the sentence says that booking is a later day, and that status can still answer. An unsigned visitor who requests the chat receives a sentence that asks the visitor to sign in. A patient who opens the console receives a sentence that the console is a staff room. A coordinator who opens the chat receives a sentence that the chat is a patient room.

Accessibility practice asks the same thing. WCAG 2.2 Success Criterion 3.3.1, Error Identification, asks that an input error be described to the user in text. Success Criterion 4.1.3, Status Messages, asks that a status message be programmatically determinable so assistive technology can announce it without moving focus. Color alone is not the refusal. An icon alone is not the refusal. The sentence is.

The refusal also stays inside the trust boundary. It does not echo a token, a session identifier, a national id, or a stack trace. It does not invent a queue status to soften the refusal. It does not grade clinical urgency. A red-flag phrase still hands off to a human.

On Cedar Ridge, a patient who asked to book received a readable sentence. A coordinator saw the same sentence. The Monday clinic still ran. Degrade in public. Tell the user what still works.

A weak refusal is a second defect beside a missing authorization check. The check may have worked. The person still cannot act, because the application never said what happened.

The sentence should be available to keyboard users and to assistive technology. It should appear in the page, not only in a toast that vanishes. WCAG 2.2 Success Criterion 1.4.1 asks that color not be the only visual means of conveying the information. A refusal also stays short enough to act on. The token-flow note holds the architecture. The person in the chat holds the sentence.

## CapabilityStatement beside OpenAPI

Hospitals publish FHIR through HTTP APIs. Two documents can describe that publication, and they do different jobs.

**OpenAPI** describes an HTTP interface: paths, operations, parameters, request bodies, responses, and schemas. A generated client is produced from the current OpenAPI file. After an overnight spec change, regeneration is the honest starting point.

A **CapabilityStatement** is the FHIR document that describes a server's capabilities. FHIR requires servers to support the capabilities interaction: `GET [base]/metadata` returns a CapabilityStatement that names which resource types and interactions the server supports. The resource can also name the FHIR version, the software, the security services, and whether the server ignores unknown elements. Older FHIR versions called this resource Conformance. A client that still sees that older name is looking at the same capabilities interaction.

HL7 notes that the portions of CapabilityStatement that correspond to OpenAPI document elements are the normative core. A client may ask for normative content only, by using the `mode` parameter on `/metadata`. Trial-use flags can still change. A hospital that publishes both an OpenAPI file and a CapabilityStatement has given the team two facts with two owners.

The morning consumer rules still apply. Ignore unknown ordinary fields. Fail when a required field the current spec still names is missing. Fail the read when the client cannot process an unexpected modifier safely. The CapabilityStatement is where a FHIR server declares whether it ignores unknown elements. The older compatibility page says applications **SHALL** declare that choice in their CapabilityStatement.

On Cedar Ridge, Monday's notice said `records-east` published FHIR version 2 through a new OpenAPI file, with a CapabilityStatement at `/metadata` beside it. The team treated the OpenAPI file as the generator input and the CapabilityStatement as the FHIR capability claim. Where the two disagreed, they kept both accounts until the records owner settled them. They did not choose the sentence that made booking easier.

A CapabilityStatement that lists a write the OpenAPI file omits is a disagreement, not a licence to call yesterday's wrapper. A CapabilityStatement that omits a resource the OpenAPI file still describes is the same kind of disagreement. Read both. Generate from the current OpenAPI spec. Leave unpublished operations off the live path.

This morning's Al-Waha files include a FHIR notice and a new `his-wadi` spec. Read those files in the lab. This companion does not name the field that disappeared.

A CapabilityStatement can also name security. The `rest.security` element may point at SMART on FHIR or other schemes the server supports. That claim is a capability claim. It is not a reason to add SMART on a day whose lab leaves SMART unimplemented. Servers may return an `ETag` with the CapabilityStatement. A consumer that caches `/metadata` across an overnight publication can keep yesterday's capability claim. Read the current documents. OpenAPI remains the generator input. The CapabilityStatement remains the FHIR capability claim.

## SMART identity kinds

SMART on FHIR is the public OAuth pattern for FHIR applications. The morning lab does not add SMART. A hospital FDE still needs the identity kinds, because later conversations with a hospital architect will use them.

SMART scopes come in three identity kinds, named by the prefix.

**`patient/` scopes** act for a selected patient. A scope such as `patient/Observation.rs` is permission to read observations in the current patient context. The person who authorized the app may be the patient, or a representative acting in that patient context. The data boundary is the selected patient.

**`user/` scopes** act for the signed-in person. A scope such as `user/Encounter.rs` is permission to read encounters that the current user can access. The data boundary is the user's own access, which may span many patients. A clinician console often needs this kind. A patient chat does not.

**`system/` scopes** act for a backend with no person in the loop. A scope such as `system/Observation.rs` is permission for a monitoring or reporting service. SMART Backend Services uses these scopes with the client-credentials grant. That path signs a system in. Using it to open a patient chat mixes a machine with a person.

When the app requests `openid`, it may also request `fhirUser`. The ID token then carries a `fhirUser` claim whose value is the URL of a FHIR resource representing the current user. SMART App Launch 2.2 says that resource will be a `Patient`, `Practitioner`, `PractitionerRole`, `RelatedPerson`, or `Person`. `Person` is the fallback when the other types do not apply, for example an authorized representative for more than one patient. The ID token must still be validated according to OpenID Connect.

A SMART scope is a permission on an access token. It is a different object from the assistant's session row. An EHR launch context is memory of which patient or encounter was in view when the app launched. Today's session is the sign-in visit of this assistant. Four collisions of the word session still belong on this morning: the sign-in session, an EHR launch context, a later messaging session window, and a clinic session. Today's session is the sign-in visit.

On Cedar Ridge, `svc-bridge` is a system identity. It may use a service token on its own path. It may open neither the patient chat nor the staff console. A patient token and a staff token name different people. SMART identity kinds are the hospital-industry names for those same distinctions.

SMART App Launch also distinguishes launch styles. An EHR launch starts from a clinician's EHR session and may return launch context. A standalone launch starts from the app. Neither launch style is today's assistant session. A SMART access token remains an API credential. It is not the session id, and it is not the token subject of the person visit. SMART warns applications to treat bearer tokens with care. A token minted for one audience is not a credential for another.

## ASVS 5.0 and OWASP Top 10 2025

Two OWASP documents now sit beside the cheat sheets the morning chapter already cites.

**OWASP ASVS 5.0.0** was published on 30 May 2025. It is a verification standard: a list of requirements a tester can pass or fail. Requirements state a security goal. Cheat sheets remain the place for implementation advice. ASVS 5.0 added chapters that this morning uses: V6 Authentication, V7 Session Management, V8 Authorization, V9 Self-contained Tokens, and V10 OAuth and OIDC. Cite a requirement with its version, for example `v5.0.0-10.1.1`, because identifiers change between versions.

The ASVS requirements that match this morning's decisions are these. Tokens, in a BFF pattern, stay accessible only to the backend. A resource server accepts only tokens intended for that service. Authorization decisions use claims that cannot be reassigned to another user, typically issuer plus subject. A resource server that requires authentication strength or recentness verifies that the token satisfies those constraints. Function-level access is restricted to consumers with explicit permissions. Data-specific access is restricted so that object-level authorization holds. Authorization is enforced at a trusted service layer.

**OWASP Top 10 2025** is the current awareness list. A01:2025 remains Broken Access Control. A07:2025 is Authentication Failures. The 2021 A01 page is retired as the citation for this book. Use https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/ and https://owasp.org/Top10/2025/A07_2025-Authentication_Failures/.

A01:2025 still lists deny-by-default failures, force-browsing, acting as a user without being logged in, insecure direct object references, missing access control on write APIs, and metadata manipulation of a JWT, cookie, or hidden field. It now also includes server-side request forgery. Prevention still belongs in trusted server-side code. Record ownership is named as a prevention. Stateful session identifiers should be invalidated on the server after logout.

A07:2025 covers authentication failures: weak authenticators, missing brute-force protection, session identifiers that survive logout, and recovery paths that skip the original check. Sign-in that writes a session from a decoded token, with signature, audience, and expiry unchecked, is an authentication failure of this kind.

ASVS and the Top 10 are teaching background. The cluster identity note, the identity spec, and the current records spec remain the rules in force for Al-Waha.

ASVS uses three verification levels. Level 1 is the basic set. Level 2 adds requirements for applications that hold sensitive data. Level 3 is defense in depth. This companion does not certify Cedar Ridge or Al-Waha at an ASVS level. Cite Top 10 2025 numbers. The 2021 A01 URL is retired. The morning further-reading list now points at the 2025 pages.

## Passkeys and Nafath, fenced background only

Two public authenticators appear in hospital conversations. Both stay fenced background on this morning.

**Passkeys** are discoverable WebAuthn credentials. The FIDO Alliance uses the word passkey for a public-key credential that can replace a password. The private key stays on the authenticator. The authenticator signs a challenge bound to the relying-party origin, which is why a passkey is phishing-resistant when the implementation meets that binding. NIST SP 800-63B-4 AAL3 requires a phishing-resistant public-key authenticator with a non-exportable key. Syncable authenticators, whose private key can leave the device, are not permitted at AAL3. A passkey can be a public example of the AAL3 authenticator family. This morning's lab does not add a passkey path. A one-time code remains the authenticator event the Cedar Ridge identity note named for opening the assistant.

**Nafath** is Saudi Arabia's national digital-identity service, also called National Single Sign-On. The public site is https://www.iam.gov.sa/. Nafath is operated as national identity infrastructure. Public descriptions name request numbers, a PIN, local authentication, and biometric checks, and they name different strengths for different service sensitivities. Those public facts are background. They are not the cluster identity note. This companion maps no Al-Waha level onto a Nafath factor, and it maps no Cedar Ridge level onto a Nafath factor.

A practitioner who has used Nafath or a passkey still reads the identity note in force. A national service can be a neighbour of the cluster identity service. It does not become the cluster's rule unless the identity office publishes that mapping. The student copy already forbids typing a national id. The identity note may name that identifier as something a level is checked against. You leave it untyped.

Passkeys and Nafath also do not change the day's protocol. This day adds no second protocol. OpenID Connect, as the identity spec describes it, remains the sign-in pattern. SMART, SAML, a hospital smart-card stack, a passkey ceremony, and a national identity app may exist in the estate. Name them as neighbours. A passkey ceremony that the identity note does not name is an invented authenticator. A Nafath factor that the identity note does not name is the same invention. Copy the note.

## Session remainder

The morning chapter separates a token from a session. This remainder keeps the remaining session facts in one place.

A **session** is the signed-in visit. After the token checks pass, the application writes a **session row**. The row holds at least four facts: session id, subject, role, and assurance level. Keep those facts separate.

The **subject** is the stable id of the person, typically the `sub` claim of a validated ID token, bound to the issuer. The **session id** groups the visit. A second browser can be a second visit by the same person. Sign-out invalidates one row. Audit needs both the person and the visit. Collapsing session id into token subject makes concurrent visits, sign-out, and incident work harder, and it disagrees with the four facts the session row holds.

The browser may hold a **session cookie** so the next request can find the row. The cookie is a handle. The row is the memory. A BFF keeps identity-service tokens on the server. The cookie does not carry those tokens.

NIST SP 800-63B-4 names two clocks. An overall timeout limits the duration of an authenticated session. An inactivity timeout ends a session that has had no subscriber activity for a specified period. Token lifetime, session lifetime, and assurance lifetime are three clocks. A token may expire while a session row still sits in the database. A session may still be inside its overall timeout after the assurance event has grown old enough that a later write should ask for step-up. Federation adds a fourth independence: the identity provider's session and the relying party's session end on their own clocks.

The session row lives in the application database. The records system holds the referral. Mixing session facts into the hospital records system makes deletion, audit, and incident work harder later. Keeping the session only in a browser the server never checks is the same defect in the other direction.

On Cedar Ridge, the patient session row carried session id, subject, role `patient`, and assurance `ridge-1`. Session id and subject stayed two facts. The coordinator row carried role `coordinator` and the staff assurance the note requires for console use. Authorization on every later request read the session row, then applied role, assurance, and record ownership.

The student background already says the session row lives in the application database. The lab asks where that row lives. Read the files. This companion does not write the Al-Waha answer.

Cookie attributes remain part of the remainder. Secure, HttpOnly, and SameSite protect the cookie. None of them replaces server-side invalidation at sign-out. The cookie carries the session id, or a handle that finds it. The subject stays on the session row, copied from the validated token. The BFF validates, then writes the row, then sets the cookie. Concurrent visits stay possible: a second browser is a second session id and the same subject. Audit needs both.

## Cedar Ridge remainder

Cedar Ridge is invented. The names teach the method.

Monday's records notice, OpenAPI file, and CapabilityStatement were facts. The sponsor's wish that booking continue was a request. The identity note listed `ridge-1` as a one-time code that could open the assistant, and named a higher level for booking and cancellation. Those are Cedar Ridge names. They map onto no NIST number and onto no Al-Waha name.

The browser application was a public client. The BFF was the confidential client. PKCE bound the authorization code to the BFF that started the flow. Tokens stayed on the server. The session cookie found the session row. Authorization read role, assurance, and record ownership. A booking request received a readable sentence. `svc-bridge` was refused as a person sign-in. Status continued on the Week 1 status tool. Booking waited.

A developer who wanted tokens in browser storage, a client secret in JavaScript, or a silent refusal with no sentence would have left Monday's application harder to defend than Saturday's mock. The repair was the BFF, PKCE, the three authorization inputs, and a sentence the person could read.

The CapabilityStatement sat beside the OpenAPI file. When the identity note named a higher level for booking, the team recorded step-up as a later gate. They mapped neither Cedar Ridge level onto a NIST number, a passkey ceremony, or a Nafath factor. PKCE and the BFF did not reopen booking. Booking waited. Status continued. The readable refusal told the person both facts.

## How this appears in Al-Waha, as questions

This section uses only facts already released by this morning. It asks questions. It leaves the field `his-wadi` removed unnamed. It leaves the assurance level that may book unnamed.

Week 1 left a scored proof. This morning `his-wadi` publishes a new spec, and levels of assurance arrive with it. Status still uses the Week 1 tool. Booking waits. The identity note is a sign-in file. The student background already says you will answer which assurance level may book, and where the session row lives.

Sit with these questions. Write the answers in the lab, from the files.

1. Which document is the generator input this morning, and which document, if present, is the FHIR capability claim?
2. Is the browser application a public client, and where do identity-service tokens live after sign-in?
3. Which proof binds the authorization code to the client that started the sign-in?
4. Which three inputs does authorization read on a later request?
5. What sentence does a person receive when booking waits, and what still works?
6. Why are session id and token subject two facts on the session row?
7. Why does a service token fail as a patient sign-in, even if a SMART `system/` path exists in the estate?
8. Which Al-Waha facts must you still read from today's files, with this companion left as questions?

## Defense questions

Answer these without opening the lab files. They defend the professional claims. They do not answer Al-Waha.

1. Why can a public client not keep a client secret, and why does PKCE still bind the code exchange?
2. Why is OAuth 2.1 labelled a draft, and which published document carries the security advice the draft is consolidating?
3. What three responsibilities does RFC 10017 give a BFF, and what does the browser hold instead of tokens?
4. How does RFC 9470 let a resource server ask for stronger or more recent authentication?
5. Why are role, assurance, and record ownership three inputs rather than one login check?
6. Why is a blank page an incomplete refusal?
7. What does a CapabilityStatement add beside an OpenAPI file?
8. What are SMART's three identity kinds, and which FHIR resource types may `fhirUser` name?
9. Which OWASP Top 10 2025 categories cover broken access control and authentication failures, and why is ASVS 5.0 a verification standard rather than a cheat sheet?
10. Why do passkeys and Nafath stay fenced background on this morning?
11. Why must session id stay separate from token subject?
12. Why does a CapabilityStatement sit beside OpenAPI rather than replace it?
13. Why is a readable refusal part of authorization rather than a later copy edit?

## Further reading

Public sources below are starting points. This companion has summarized the teaching point and left the articles unpasted. The cluster identity note remains the rule in force for Al-Waha.

**PKCE and client types.** RFC 7636: https://www.rfc-editor.org/rfc/rfc7636.html. RFC 6749 client types: https://www.rfc-editor.org/rfc/rfc6749.html.

**OAuth 2.1 draft and RFC 9700.** OAuth 2.1 remains a labelled IETF draft: https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/. RFC 9700: https://www.rfc-editor.org/rfc/rfc9700.html.

**Browser applications and BFF.** RFC 10017: https://www.rfc-editor.org/rfc/rfc10017.html.

**Step-up.** RFC 9470: https://www.rfc-editor.org/rfc/rfc9470.html. NIST SP 800-63B-4: https://pages.nist.gov/800-63-4/sp800-63b.html.

**Authorization, ASVS, and Top 10 2025.** Authorization cheat sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html. ASVS 5.0: https://asvs.owasp.org/. Top 10 2025: https://owasp.org/Top10/2025/. A01:2025: https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/. A07:2025: https://owasp.org/Top10/2025/A07_2025-Authentication_Failures/.

**Accessible refusal.** WCAG 2.2: https://www.w3.org/TR/WCAG22/. Error identification: https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html. Status messages: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html.

**CapabilityStatement.** R4 CapabilityStatement: https://hl7.org/fhir/R4/capabilitystatement.html. Capabilities interaction: https://hl7.org/fhir/R4/http.html.

**SMART identity kinds.** Scopes, launch context, and `fhirUser`: https://hl7.org/fhir/smart-app-launch/scopes-and-launch-context.html. Backend Services: https://hl7.org/fhir/smart-app-launch/backend-services.html.

**Passkeys and Nafath, fenced background only.** Passkeys: https://fidoalliance.org/passkeys/. WebAuthn: https://www.w3.org/TR/webauthn-3/. Nafath: https://www.iam.gov.sa/. These pages are public background. They are not the cluster identity note, and they map no Al-Waha level.

**Session remainder.** Session management cheat sheet: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html.

The morning lecture remains the judgment layer. This companion remains optional depth. The lab remains the day's work. Sign-in answers who is asking. Authorization uses role, assurance, and record ownership. A BFF keeps tokens off the browser. A readable refusal names what still works. Booking can wait. A write through yesterday's contract is a write the hospital cannot defend.
