# Day plan: Week 2 Day 1 lecture research

**Chapter under review:** `Lecture Notes/Week 02/Day 01.md`  
**Action taken:** research only. No files were edited.  
**Audience of this plan:** authors revising the lecture. Students should not receive this page, because it discusses gaps, scoring, and spoiler bounds.  
**Student-safe rule for any later lecture rewrite:** teach the idea. Do not name the `his-wadi` field that disappeared. Do not name the assurance level that may book. Do not paste lab commands, check strings, gold sentences, or solution chapters.

This plan is the professional background a reviser needs before touching the chapter. It scores the current lecture, names the gaps, maps each spine section to the depth it still lacks, lists primary URLs, and records the spoiler fence.

---

## 1. Score

**Overall: 71 / 100.** The chapter is a usable pre-lab lecture. It already teaches the day’s decisions. It is not yet at working professional depth on the seven research topics named for this morning.

Word count of the current chapter is about **6,340 words**, which sits at the top of the writing-standard band of 4,000 to 6,500. Length is therefore not the problem. The problem is that several technical foundations are still vocabulary, while the public standards behind those words are more precise than the chapter admits.

| Criterion | Weight | Score | Why this mark |
| --- | --- | --- | --- |
| Spine and writing standard | 10 | 8 | All fifteen movements are present. Headings 1 and 4 are slightly shorter than the standard’s full names. The chapter still reads as one engagement. |
| Decision teaching | 15 | 13 | The chapter names what to do, what to refuse, what would reopen booking, and what a weak engineer does instead. That is the depth rule. |
| Parallel case | 10 | 9 | Cedar Ridge is worked in full, with invented names, a retired field, an additive field, token paths, and a sprint order. Al-Waha stays as questions. |
| Student-safe and spoiler hygiene | 15 | 14 | The lecture does not name the dropped Al-Waha field or the booking level. It sends the student to the day’s files. One residual risk is later revision: student words already name the first Al-Waha level that can open the assistant, and a second level checked against a national-id short name. The lecture must still refuse to say which level may book. |
| Identity, sign-in, authorization, tokens, sessions | 20 | 12 | Sign-in and authorization are separated. Token, session, and service token are separated. The professional check list is incomplete: discovery, signature keys, nonce, algorithm allow-list, ID token versus access token, and cookie versus session row are thin or absent. |
| NIST assurance | 10 | 5 | The chapter cites “NIST’s digital identity guidance” and then uses “level of assurance” in an everyday sense. It does not name SP 800-63-4, and it does not separate identity proofing, authentication, and federation. |
| Contracts, FHIR, OpenAPI, generated clients | 15 | 8 | The two consumer rules are taught. The public standards are more nuanced: FHIR ignore-unknown is a SHOULD with a modifier exception; JSON Schema and OpenAPI 3 allow extra properties by default; a generated client can still crash on an additive field; generation does not repair authorization. |
| Sources, glossary, artifact catalog | 5 | 2 | Further reading has no URLs. The glossary has no identity or contract terms from this morning. The artifact catalog has no token-flow note or sprint replan. `sources.md` attributes “tolerant reader” to Hohpe and Woolf; Fowler named that pattern. |

**What the 71 means.** A student who reads the current chapter can walk into the lab with the right refusals: do not patch yesterday’s field, do not treat login as permission, do not sign a patient in with a service token, keep status on the Week 1 tool, let booking wait. A practitioner who later has to defend those refusals to a hospital architect will find the lecture thinner than the standards the architect will cite.

**What would move the score.** Adding the missing professional distinctions, with URLs, without turning the chapter into a protocol manual, and without leaking the two Al-Waha answers, would put the chapter in the mid-80s. The writing-standard length cap means the additions have to replace thin paragraphs, not pile on a second lecture.

---

## 2. What the chapter already does well

The current lecture already meets several bars that weaker FDE notes miss.

It opens on a parallel hospital group, Cedar Ridge, whose east-campus records service changes overnight. The vignette has a vanished field, a new optional field, a status screen that fails because the client asked for a name the spec no longer lists, and an identity office that publishes levels of assurance. That is the right first picture.

It separates the day’s two loads. The competency under the heaviest load is building inside identity, data, safety, and residency constraints. Integration is the second load: a FHIR resource and an OpenAPI description can change between Friday and Monday. Communication still matters, because the sprint replan and the token-flow note are decisions a later engineer must follow.

It holds the course frames. Claim, request, and fact. An in-force document beats a wish. A tool result beats a fluent sentence. The system of record beats a dashboard. Degrade safely. Clinical urgency stays with a clinician. Those frames are reused, not restated as slogans.

It teaches six mental pictures that match the lab: two questions in a row; strength of check; proof then memory; the spec as the contract; two consumer rules; order of work. Those pictures are the lecture. The lab remains the procedure.

It refuses the common repairs. Typing a retired field back into a page is refused. Inventing a default for a missing required field is refused. Using a service token as a person is refused. Starting the sprint with booking is refused. Guessing assurance from a confident chat sentence is refused. Moving triage into the assistant because a session is stronger is refused.

It keeps Al-Waha as questions. Sixteen questions send the student to this morning’s files. Two of those questions are fenced in the chapter itself: the vanished field and the booking level stay in the files.

It states an artifact bar for the token-flow note, the sign-in states, and the sprint replan. A later reader must be able to follow both pages without the author.

Those strengths should survive any revision. The gaps below are additions and corrections of depth, not a request to replace the day’s judgment.

---

## 3. Gaps

The gaps are grouped by the research topics named for this morning, then by book-keeping gaps that will otherwise leak into later chapters.

### 3.1 FHIR versioning and ignore-unknown fields

The chapter says a careful consumer survives additive change by ignoring what it does not know, and that FHIR versioning is deliberate. That teaching point is right for this course. The public FHIR texts are more careful, and a hospital architect will quote the careful version.

HL7’s JSON representation pages for R4 and R5 say that applications reading JSON resources will not meet unknown properties while they stay inside one version, and that unknown properties may appear once applications trade with later versions. Applications **MAY** choose to ignore unknown properties in order to foster forwards compatibility, and they **MAY** also choose not to. Ignore-unknown is therefore a declared consumer policy. It is ordinary interoperability practice. It is not an automatic property of every FHIR parser.

The version-management pages for R4 and R5 add the backward-compatibility strategy: when content arrives from a system supporting an unknown normative version, applications **SHOULD** ignore unexpected elements, because new elements in that compatibility regime will never be modifier elements. They should also ignore unrecognized codes in required and extensible bindings unless the element is a modifier.

The older compatibility page, still quoted by national programmes, says applications **SHOULD** ignore elements they do not recognize **unless they are modifierExtensions**. Applications are not required to ignore unknown elements, but they **SHALL** declare whether they will do so in their CapabilityStatement. Unrecognized search criteria **SHALL** always be ignored.

US Core client guidance adds a second distinction the lecture currently collapses. A **mandatory** element has minimum cardinality 1. A **must-support** element is one a requestor must be capable of processing without error. A missing must-support element is often “data not present,” which is different from a missing mandatory element. Modifier elements can change the meaning of the resource. An unexpected modifier is a reason to stop, not a reason to shrug.

The lecture also needs a local-version warning. This morning’s student background says `his-wadi` has moved to **FHIR v2** as the cluster’s published record shape. That local label is not the same object as HL7 FHIR R4 or R5. A student who searches “FHIR version 2” on the public web can land on HL7 v2 messaging, which is a different standard and a Week 2 Day 2 topic. The lecture should say that a hospital’s published FHIR version is a fact about that hospital’s notice and spec, and that the public HL7 release number is a different fact.

The course rule “fail when a required field the current spec still names is missing” is the right consumer rule for this morning. It should not be confused with FHIR producer rules for missing clinical data, such as Data Absent Reason. A status read that needs a required field, and does not receive it, fails. The assistant does not invent a queue status. That is an application integrity rule. It is not a clinical missing-data protocol.

### 3.2 OpenAPI defensive clients

The chapter defines OpenAPI as paths, fields, and required fields, and says a generated client is only as current as the spec file it reads. That is true and incomplete.

OpenAPI 3.0 Schema Objects follow JSON Schema for `required` and `additionalProperties`. `additionalProperties` defaults to **true**. Extra properties are therefore valid unless the spec closes the object. OpenAPI 3.1 Schema Objects are a superset of JSON Schema Draft 2020-12, where extra properties are also allowed by default. A consumer that treats “not in my generated class” as a fatal parse error is stricter than the schema default. A provider that later sets `additionalProperties: false` has narrowed the contract.

JSON Schema’s own object rules match this: by default, leaving out a property is valid unless `required` lists it; by default, providing an extra property is valid; `null` is not the same as absence.

Breaking-change practice, as used by contract-diff tools and by ordinary API teaching, runs in two directions. A **response** may give clients more than before, and must not give them less of what they already read. A **request** may ask clients for less than before, and must not demand more. Removing or renaming a response field is breaking. Changing a type is breaking. Making a previously required response field optional is breaking for a client that assumed a value. Adding a response field is safe only if clients ignore fields they do not know. A client that validates responses against a closed copy of yesterday’s schema, with extra properties forbidden, will reject tomorrow’s additive field.

The lecture currently says “ignore unknown fields” as if every generated client already does that. Fowler’s Tolerant Reader note is the correction: schema-driven generated classes are a common way to make additive change into an outage. Generation from the current spec repairs a stale field list. It does not, by itself, make the reader tolerant. The generated client still needs the two consumer rules.

A second OpenAPI fact from this morning’s student background is unused in the lecture. On Week 1 Day 3, the `his-wadi` OpenAPI file listed hold and book operations. Today’s file is a referral read. Hold and book are not on it. That is a released fact. It strengthens “booking waits”: the current contract does not even publish the write the sponsor wants. The lecture can say that a missing live operation is a missing operation, which Week 2 Day 5 later reuses, without naming any vanished field.

If the notice and the OpenAPI file disagree, the chapter already says to keep both accounts. The professional addition is to name the two documents as two facts with two owners, and to refuse the sentence that makes booking easier.

### 3.3 OIDC token checks

The chapter says a token typically names subject, issuer, audience, expiry, and claims such as role or assurance, and that the application checks signature, issuer, audience, and expiry. It says the identity spec, often with a discovery document, names the issuer and the token endpoint. That is the right minimum for this course. It is not yet the OpenID Connect relying-party check.

OpenID Connect Core section 3.1.3.7 is the primary check list for an ID Token:

1. If the token is encrypted, decrypt it with the keys agreed at registration.
2. The issuer identifier, typically obtained during discovery, **MUST** exactly match the `iss` claim.
3. The `aud` claim **MUST** contain the client’s `client_id`. Extra untrusted audiences are a reason to reject.
4. If `azp` is present, extensions may require it to equal the client id.
5. Signature validation uses the issuer’s keys, except that a token received by direct TLS to the token endpoint **MAY** use TLS server validation in place of the signature check. All other ID Tokens **MUST** have the signature validated.
6. The algorithm should be the registered algorithm, commonly RS256.
7. Current time **MUST** be before `exp`.
8. `iat` **MAY** be used to reject tokens issued too far from now.
9. If a `nonce` was sent, the ID Token **MUST** carry the same nonce, and the client **SHOULD** check for replay.
10. If `acr` was requested, the client **SHOULD** check that the asserted value is appropriate. The meaning of `acr` values is out of scope for OIDC Core; parties agree the values.

Discovery, in OpenID Connect Discovery 1.0, publishes at least `issuer`, `authorization_endpoint`, `token_endpoint`, and `jwks_uri`. The issuer value in the discovery document **MUST** be identical to the `iss` claim. RFC 8414 is the OAuth authorization-server metadata form of the same idea. This morning’s student words call the issuer and token endpoint in the identity spec the discovery document. The lecture can keep that course simplification, and still teach that a professional relying party also needs the key set that verifies the signature.

RFC 7519 defines the JWT claims. RFC 8725 is the JWT best-current-practice: the caller, not the token header, picks the allowed algorithms; keys used for a token must belong to the issuer; audience must be validated when one issuer serves more than one relying party. The lecture should teach those defensive checks. It should not teach forgery, algorithm-confusion construction, or bypass.

OIDC also carries assurance. `acr` is the authentication context class reference, often used as a level-of-assurance value. `amr` is the list of authentication methods used. If the identity note names a level, the session records that level. The application does not invent an `acr` mapping the note does not publish.

The lecture currently says “today’s lesson is the check, the person, and the session” and “a second protocol is a later choice.” That fence is correct. The missing piece is to name what the check actually contains, so that “checked against the issuer and the token endpoint” does not sound like a URL comparison with no signature, audience, or expiry.

### 3.4 NIST SP 800-63-4 IAL and AAL

The chapter’s NIST paragraph is one sentence: identity proofing, authentication, and federation are separate, and assurance is the strength of those checks. Then the course uses “level of assurance” as how strongly the cluster has checked the person. That everyday use is allowed. The professional gap is that a reader cannot tell which of the three NIST strengths is in play.

NIST SP 800-63-4, final in July 2025, supersedes 800-63-3. It defines three assurance families:

- **IAL**, identity assurance level: the robustness of identity proofing. IAL1 supports real-world existence of the claimed identity and some association of the applicant with that identity. IAL2 adds more evidence and a more rigorous validation and verification. IAL3 adds attended proofing by a trained representative and at least one biometric.
- **AAL**, authentication assurance level: the robustness of the authentication process and the binding between an authenticator and a subscriber account. AAL1 is basic confidence, single-factor or multi-factor. AAL2 requires two distinct factors. AAL3 requires a phishing-resistant public-key authenticator with a non-exportable key.
- **FAL**, federation assurance level: the robustness of the federation process that carries authentication and attributes from an identity provider to a relying party.

SP 800-63A-4 is the proofing volume. SP 800-63B-4 is the authentication and session volume. SP 800-63C-4 is the federation volume.

Two distinctions matter for this morning and are currently blurred.

A **one-time code** is an authenticator event. In NIST language it sits nearer authentication strength than proofing strength. A **check against a civil identifier** is nearer identity proofing: evidence, validation, and verification that the applicant is the person the identifier names. The lecture currently lists both as “one strength” and “another” under a single level-of-assurance picture. A reviser can keep the course phrase “level of assurance,” and still say that proofing strength and authentication strength are different questions.

SP 800-63B-4 also defines **step-up authentication**: when a session was authenticated at one AAL and a higher AAL is required, the authentication process may raise the session’s AAL. That is the professional form of “booking may need a stronger check than a status question.” The identity note in force still names the cluster’s own levels. The lecture must not map Al-Waha levels onto NIST numbers, and must not name the Al-Waha level that may book.

Session management in 800-63B-4 is also missing from the lecture. A session begins with an authentication event and ends with termination. Continuity depends on a **session secret** issued by the session host. Overall timeouts and inactivity timeouts differ by AAL. NIST points implementers at the OWASP session cheat sheet. The lecture’s current minimum, “no valid sign-in, no chat and no console,” is the right lab minimum. The professional addition is that token lifetime, session lifetime, and assurance lifetime are three clocks.

The lecture must also keep Week 3 Day 1’s later distinction intact: sign-in identity is not waitlist identity. Week 1 used “identity” for one person stored as two. This morning’s identity note is a sign-in file.

### 3.5 SMART versus session

The chapter never mentions SMART on FHIR. That omission is understandable: the student words say this day does not add a second protocol. It is still a professional gap, because Week 2 is a hospital-records week, and SMART is the public pattern hospitals actually use to authorize FHIR apps.

SMART App Launch 2.2 describes OAuth 2.0 patterns for FHIR. A user-facing app launches from an EHR or portal session, or as a standalone app. The app requests authorization, receives an authorization code, and exchanges it at the token endpoint for an **access token**. If `openid` was requested, the response may also include an **ID token**, which must be validated according to OIDC. The access token is what the app presents to the FHIR resource server. SMART warns apps not to treat bearer tokens casually, and backend services must not blindly forward an access token to a different resource server named in a reference.

SMART also defines **Backend Services**: a headless client uses the client-credentials grant, authenticates as itself, and receives a short-lived access token with `system/` scopes. No user is signed in. That is the public form of “a service token does not sign a patient in.”

The lecture’s session picture is an application session: the signed-in visit the assistant remembers, stored as a session row. SMART’s launch context is a different object: which patient or encounter was in view in the EHR when the app launched. Week 2 Day 2 later uses “session” again for a WhatsApp session window and for `session.cancelled`, a cancelled clinic session. The lecture should plant the word carefully: today’s session is the sign-in visit. It is not an EHR launch context, not a messaging window, and not a clinic timetable row.

ID token, access token, and session cookie are three artifacts:

- An **ID token** asserts that an end-user authenticated to a client. It is for the relying party. It is not the credential for calling a records API.
- An **access token** authorizes a client to call a resource server, with scopes.
- A **session cookie** is a small note the browser holds so the next request can find the application session. The server decides whether that session is valid.

This morning’s lab is an application sign-in with patient and staff tokens, a session row, and two pages. The lecture can teach SMART as the hospital-industry neighbour of that pattern, and still say the lab does not add SMART. Without that paragraph, a student who has heard of SMART App Launch can confuse an EHR access token with the assistant’s session row.

### 3.6 Sign-in versus authorization

This is the chapter’s strongest identity section, and it still has gaps.

OWASP’s authorization cheat sheet states the distinction in NIST language: authentication verifies identity; authorization verifies that a requested action is approved for that entity. A signed-in user is often not authorized for every action. OWASP Top 10 2021 A01, Broken Access Control, lists deny-by-default failures, force-browsing to privileged pages, acting as a user without being logged in, and JWT or cookie metadata manipulated to elevate privilege. Access control belongs in trusted server-side code.

The lecture already gives the refusals: patient refused the console, coordinator refused the chat, unsigned visitor refused. The missing professional sentences are:

- Authorization is evaluated on every request, from the session row, not from a hidden field or a role the browser claims.
- Deny by default: a route that is not explicitly allowed is refused.
- Role and assurance are different inputs. A coordinator role can open a console. That role does not answer whether a booking may proceed.
- Record ownership still matters after sign-in. A signed-in patient is not thereby allowed to read another patient’s referral. The current chapter does not need to invent an Al-Waha object-level rule. It should say that sign-in plus role is still not a licence to fetch any identifier the chat can type.
- The model does not authorize. A fluent sentence that says the user may book is not an authorization decision.

The student words already say a patient at the first level can open the assistant, and that the identity note says which level may book. The lecture can keep asking the student to read that note, without naming the booking level.

### 3.7 Generated clients

The chapter says generate from the current spec, and refuse to type a removed field name back into the application. That is the day’s repair. The professional gaps are about what generation does and does not buy.

A generator reads a spec and writes models and call wrappers. OpenAPI Generator is the public example: input spec, target language, output directory. The course lab uses its own generator. The lecture correctly refuses to teach lab commands. It can still teach the professional properties of generation:

- The generated field list is a function of the spec file. Yesterday’s generated client is yesterday’s spec.
- Hand-editing generated code recreates a contract the hospital has left, and the next regeneration will wipe or fight the edit.
- Generation does not add authorization, residency, session checks, or the status tool.
- Generation does not guarantee tolerant reading. Some generators emit strict models. Some serializers fail on unknown properties. The consumer rules still have to be true after generation.
- `operationId` changes can rename generated methods. A missing operation in the new spec is a missing call, not a reason to keep yesterday’s wrapper.
- A generated client aimed at a development stand-in is not evidence that the live hospital service was read. The status tool still has to return a fact from the system of record.

Fowler’s warning belongs here: teams generate classes from a schema, celebrate that no programming was needed, and then break when the provider adds a field. The repair is a tolerant reader plus one place that reads the payload, not a second hand-written field list.

### 3.8 Book-keeping gaps

These are smaller, and they will matter when the book is revised as one engagement.

The glossary has no entries for token, session, session row, OpenAPI, FHIR, OpenID Connect, level of assurance, generated client, or tolerant reader. Week 2 Day 1 introduces those words. Later chapters reuse them.

The artifact catalog has no token-flow note, sign-in states page, or sprint replan. The chapter teaches the bar. The catalog is supposed to be the lookup.

`sources.md` lists “FHIR and OpenAPI versioning practice. Ignore unknown fields. Fail on removed required fields.” It does not list NIST 800-63-4, OpenID Connect Core, OAuth client credentials, SMART, OWASP session and authorization cheat sheets, or RFC 8725. It attributes tolerant reader to Hohpe and Woolf. Hohpe and Woolf catalogue message evolution and format indicators. Fowler named Tolerant Reader in 2011. Daigneau later wrote the fuller pattern. The lecture can cite Fowler for the consumer rule, and Hohpe and Woolf for enterprise integration more generally.

Further reading in the chapter has no URLs. The writing standard asks for primary pages, summarized, never pasted.

The how-to-use page asks for twenty to thirty minutes of reading. A 6,340-word chapter is already long. Depth additions should replace the thin NIST, OIDC, FHIR, and generated-client paragraphs, not add a second technical appendix.

Student words say “Session: the signed-in visit. The id is the token subject.” The lecture correctly separates session id from subject. A revision should keep that separation. Collapsing them would make sign-out, concurrent visits, and audit harder to explain, and it would disagree with the four facts the session row holds.

---

## 4. Sections: how each spine part should change

The writing standard’s spine stays. The plan below says what each section already holds, what professional depth to add, and what must stay out.

### Section 1. Field vignette on a parallel case

**Holds now.** Cedar Ridge, Sunday notice, Monday error, identity levels, no sign-in, regenerate, ignore unknown, fail on missing required, patient token, staff token, service token refused as a person, status on the Week 1 tool, booking waits.

**Add.** One sentence that the records notice and the OpenAPI file are the facts, and the sponsor’s wish that booking continue is a request. One sentence that the new optional field was ignored rather than stored, because the application had no use and no residency rule for it yet. One sentence that a service identity existed for an integration job and was refused as a patient sign-in.

**Keep out.** Any Al-Waha field name. Any Al-Waha booking level. Lab commands.

### Section 2. Why this day exists

**Holds now.** Week 1 proof versus hospital application. Identity constraints. Integration. Communication. Degrade safely.

**Add.** Name the three NIST questions in one paragraph: how strongly the person was proofed, how strongly the person authenticated, and how the assertion travelled. Name the contract question: can the client read Monday’s record without inventing Saturday’s field. Name the session question: after the token is accepted, what does the application remember, and for which actions.

**Add.** Week 2 Day 2 will bring feeds. A generated client and an honest session are the ground those feeds stand on. That bridge is already in further reading. It belongs here as well, in two sentences.

### Section 3. Learning objectives

**Holds now.** Nine objectives, including the spoiler fence on Al-Waha questions.

**Add, without lengthening into a protocol course.**

- Distinguish an ID token, an access token, and a session.
- Distinguish identity-proofing strength from authentication strength, using NIST’s names, while treating the cluster identity note as the rule in force.
- Explain why a generated client can still be a brittle reader if it rejects unknown fields.
- Explain why a SMART access token, or any service token, is not an application session.

Keep objective 9: ask the Al-Waha questions without naming the dropped field or the booking level.

### Section 4. Prerequisites

**Holds now.** Week 1 ideas, three zones, course frames, no lab steps.

**Add.** Today’s student background, already released: `his-wadi` publishes a new spec; levels of assurance arrive with it; status still uses the Week 1 tool; booking waits; the student holds all five parts of the job. Today’s OpenAPI file is a referral read. Hold and book from the Week 1 Day 3 file are not on today’s file. The student does not deploy.

**Keep out.** Packet file contents that answer the vanished field or the booking level. The lecture may say those answers live in the day’s files.

### Section 5. Mental model

**Holds now.** Six pictures.

**Add a seventh picture, or split the third.** Proof, then memory, currently packs token and session together. Split them:

- Token: proof presented.
- Session: memory of a successful sign-in, held by the application, found again through a cookie.
- SMART, as a neighbour picture: an EHR may issue an access token so an app can call FHIR. That token is not the assistant’s session row.

**Tighten the second picture.** Strength of check has two NIST axes. Proofing asks whether the organization has bound this account to a real person. Authentication asks whether the person now presenting proof controls the authenticators bound to that account. The cluster note may publish its own level names. Read the note.

**Tighten the fifth picture.** Ignore unknown is tolerance. Fail on missing required is honesty. Tolerance without honesty invents records. Honesty without tolerance crashes on additive change.

### Section 6. Decision rules and heuristics

**Holds now.** Read notice and spec; generate; ignore unknown; fail on removed required; check issuer and token endpoint; separate patient and staff; refuse service token as person; write session row in the application store; keep status on the Week 1 tool; let booking wait; read the identity note; degrade in public; keep urgency with a clinician.

**Add rules.**

- Discover the issuer, token endpoint, and key set from the identity metadata in force. Check `iss` against that issuer, not against a hostname a teammate remembers.
- Validate signature, audience, and expiry. A decoded token is not a validated token.
- Record role and assurance on the session from the validated token and the identity note. Do not take them from chat text.
- Authorize every request from the session row. Deny by default.
- Treat extra response fields as ignorable unless a modifier or a residency rule says otherwise. Do not store a new field “in case.”
- If today’s spec no longer lists a write operation, that write is unpublished. Do not keep yesterday’s write wrapper alive.
- Step-up, when the note requires a stronger check, is a new authentication event. It is not a longer chat.
- Person sign-in and client-credentials or backend-service identity stay on different paths.

**Keep.** What would change the decision: a published booking path, a generated client that matches the current spec, and an identity note whose booking rule the session can actually meet. Until those facts sit together, booking waits. Do not name the booking level.

### Section 7. Technical foundations

This is the section that must carry the professional depth. It should remain working depth, not a copied standard.

**Sign-in and authorization.** Keep the current definitions. Add deny-by-default, per-request authorization, and the rule that the model does not authorize. Add one object-level sentence: a signed-in patient is not thereby allowed to read a referral that is not theirs. Cite OWASP authorization and A01 in further reading, not as a pasted control list.

**Levels of assurance.** Replace the one-sentence NIST mention with a short professional paragraph. Name SP 800-63-4. Name IAL, AAL, and FAL. Say the course phrase “level of assurance” is the cluster’s everyday name for strength of check. Say a one-time code is an authentication event, and a civil-identifier check is a proofing event. Say step-up raises the session when a later action needs a stronger check. Say the identity note in force names the cluster levels. Do not map those levels onto NIST numbers. Do not name the Al-Waha booking level.

**Tokens and sessions.** Expand the check list to: discovery issuer match, signature with the issuer’s keys, audience, expiry, and, when the flow used one, nonce. Distinguish ID token, access token, and session cookie. Say a session secret is issued by the application after successful sign-in. Say the session row holds session id, subject, role, and assurance. Say token lifetime and session lifetime can diverge. Keep the lab minimum: no valid sign-in, no chat and no console. Mention cookie flags only as defensive properties: Secure, HttpOnly, SameSite, server-side invalidation on sign-out. Do not teach session-theft technique.

**SMART versus session.** Add a short subsection. SMART App Launch authorizes a FHIR app and may return an access token plus an optional ID token. SMART Backend Services uses client credentials and `system/` scopes, with no user sign-in. The assistant’s session row is the application’s memory of a person. An EHR launch context is a different memory. This day does not add SMART. The distinction prevents a later engineer from stuffing an access token into the session table and calling that sign-in.

**Generated clients and version change.** Keep OpenAPI and FHIR definitions. Add: hospital FHIR v2 is a local published shape; HL7 R4 and R5 are public releases; HL7 v2 messaging is a later day’s feed. Add FHIR’s MAY/SHOULD ignore-unknown language and the modifier exception. Add OpenAPI and JSON Schema defaults: extra properties allowed unless closed; required means must be present. Add breaking versus additive examples that use Cedar Ridge names only. Add Fowler’s tolerant reader. Add the generation limits listed in the gaps.

**Status, booking, and degrade.** Keep. Add that today’s published records spec is a read, and that a write the spec does not list cannot be demonstrated honestly.

**Residency and untrusted input.** Keep. Add that tokens, session cookies, and national identifiers are secrets or PHI-adjacent material. They stay out of logs, prompts, and tickets. Sign-in does not make chat text into a tool call.

### Section 8. Worked example on the parallel case

**Holds now.** Saturday belief, Monday publication, regeneration, four sign-in states, token flow, sprint order, what the user saw.

**Add, still on Cedar Ridge.**

- The generated client ignored `campus_label` and did not write it into the application store.
- A strict reader that crashed on `campus_label` was treated as a defect, because the notice allowed additive fields.
- The token check named issuer match, signature, audience, and expiry. The session row was written only after those checks passed.
- `svc-bridge` could be used by the integration job on its own path. It could not open chat or console.
- The identity note’s booking level was recorded as a later gate. The example may name Cedar Ridge levels, because they are invented. It must not translate them into Al-Waha names.
- The sprint refused to wire booking first, because Saturday’s write wrapper would have called a contract Monday had left.

**Keep.** The developer who wants `ward_code` typed back is refused. That field is a parallel-case name. It is not the Al-Waha name.

### Section 9. Judgment under client constraints

**Holds now.** Overnight change, sponsor pressure, compatibility wish, login-only identity, convenient service account, disagreeing documents, healthcare constraints, evidence that would change the decision.

**Add.**

- A generated client that still requires a retired field is not “the generated client.” Regeneration that copies yesterday’s required list is hand-writing with extra steps.
- A SMART or backend token in the configuration is not a reason to skip person sign-in.
- Mapping the cluster’s levels onto NIST numbers without the identity office is an invented rule.
- If the notice says ignore unknown fields, a client that crashes on the new optional field has failed the notice, even if the generated types compiled on Saturday.

### Section 10. How this appears in Al-Waha

**Holds now.** Questions only. Two explicit fences.

**Keep the fences.** Do not name the dropped field. Do not name the booking level.

**Released facts the lecture may use, because student background and student words already say them.** `his-wadi` publishes a new spec. Levels of assurance arrive with it. `his-wadi` is the record system at `h-wadi`. Status still uses the Week 1 tool. Booking waits. The identity note is a sign-in file, distinct from Week 1 waitlist identity. Today’s spec is a referral read. Hold and book from the Day 3 file are not on today’s file. A patient at the first level can open the assistant. Staff roles that may open the console are named in the identity note. A service identity exists and does not sign a patient in. The session row lives in the application database. The student answers, from the files, which level may book and where the session row lives.

**Do not add questions that leak.** Do not ask “is the booking level the second level?” Do not hint at the vanished field by describing its meaning. Question 3 already tells the student to read the files. Leave it that way.

**Optional new questions, still student-safe.** What is the difference between the assistant’s session and a token used to call a records API? Why is a generated client still required to ignore a field it does not know? Why is a one-time code a different kind of check from a civil-identifier check, even before the note is opened?

### Section 11. Failure modes

**Holds now.** Eleven weak-work failures, generic, not the day’s hidden trap.

**Add generic failures.**

- The strict generated reader that dies on an additive field.
- The decoded-token login that never checks signature, audience, or expiry.
- The access token stored as if it were a session.
- The SMART backend token used to open a patient chat.
- The assurance level copied from a NIST table instead of the identity note.
- The write wrapper kept alive after the spec dropped the operation.
- The new optional field written into a store with no residency rule.

Do not describe the Al-Waha trap in operational detail. The current failure modes already stay generic. Keep them generic.

### Section 12. Field checklist

**Holds now.** Sixteen items.

**Add.** Discover issuer, token endpoint, and keys from the identity metadata. Validate the token before writing a session. Authorize from the session row on every request. Confirm the generated client ignores unknown fields after generation, not only in a design sentence. Confirm today’s spec still lists every operation the assistant intends to call. Leave NIST numbers out of the Al-Waha pages unless the identity note uses them.

### Section 13. Artifact standard

**Holds now.** Token-flow note, sign-in states, sprint replan, and what those pages are not.

**Add to the token-flow note.** Discovery source; signature and audience checks; ID token versus access token if both appear; session cookie as the browser’s handle, session row as the server’s memory; step-up recorded as a later gate; service path named as a system path.

**Add to the sprint replan.** The current spec’s operations, including any write the spec no longer lists; the consumer rules the generated client must satisfy; the identity work required before a person can open the assistant.

**Catalog follow-up, outside this chapter.** Add these three artifacts to `artifacts.md` when the book is next revised. The chapter can stay the teaching page.

### Section 14. Bridge into Student_Copy

**Holds now.** Open `00-background.md`, follow numbered chapters, hold all five parts, keep secrets and watermarks out of prompts, do not type a national id.

**Keep.** The lecture does not tell the student which commands generate a client. The student copy does.

**Add one sentence.** The lecture’s professional distinctions, including SMART and NIST names, are background. The lab’s identity note and identity spec remain the rule in force for Al-Waha.

### Section 15. Review, transfer, further reading

**Review.** Add questions on ID token versus session, IAL versus AAL, ignore-unknown versus modifier, and generated client versus tolerant reader.

**Transfer.** Keep the current prompt. Add: name whether a vendor token you receive is an identity assertion, an API authorization, or both; name where your application session lives.

**Further reading.** Replace the un-URLed paragraph with summarized primary sources and the URL list in section 6 of this plan. Keep the citation rule: summarize, do not paste.

---

## 5. Professional background, at the depth a reviser needs

This section is the research itself. It is written so a lecture author can teach from it without opening every standard during revision. It remains student-safe: Cedar Ridge names may appear; Al-Waha answers may not.

### 5.1 Sign-in is the first question

Authentication, or sign-in, verifies that a party is who it claims to be. The party presents a credential or a token. The application checks that proof against the identity service named in the documents in force.

A successful check answers only “who is this, and how strongly was that checked?” It does not answer “may this person open the staff console?” or “may this person book?” Teams that stop at the login screen have built a lock and then left every door behind it open.

OWASP’s authentication guidance treats the authenticator, the session, and later reauthentication as one lifecycle. A session identifier, after sign-in, is temporarily as powerful as the authentication that created it. That is why session handling belongs in the same morning as token checks.

The course’s lab minimum is honest and small: no valid sign-in, no chat and no console. The professional system behind that minimum still has to validate the token, create a session, and refuse unsigned requests on the server.

### 5.2 Authorization is the second question, asked every time

Authorization decides whether a requested action is approved for this identity, this role, this assurance, and this record. OWASP states the distinction cleanly: authentication verifies identity; authorization verifies approval of the action.

Broken access control is the failure mode. Deny-by-default is the preventive habit: except for public resources, refuse. Force-browsing to `/console` as a patient is the same class of failure as a missing check on a write API. Server-side code must make the decision. A hidden button is not a control. A role name in local storage is not a control. A model sentence is not a control.

Role and assurance are different inputs. Staff roles can open a console. A patient role can open a chat. Neither role, by itself, answers whether a booking may proceed. Assurance is recorded on the session at sign-in, and a later action reads the session. The assistant does not upgrade assurance because the patient sounded certain.

Object-level authorization still applies after sign-in. A patient who may ask for status may ask for the status of a referral that belongs to that patient, under the cluster’s rules. Typing another identifier into chat does not create a right. The current lecture can teach that principle without inventing Al-Waha identifier rules.

### 5.3 NIST SP 800-63-4: three strengths, not one slogan

NIST’s Digital Identity Guidelines, SP 800-63-4, are the current public US federal baseline for identity proofing, authentication, and federation. They are teaching background. They are not Al-Waha’s law, and they are not a substitute for the cluster identity note.

The guidelines separate three functions because the failures differ.

**Identity proofing** binds a digital account to a real person. The proofing volume, SP 800-63A-4, describes resolution, validation, and verification: collect evidence, check that the evidence is genuine, and check that the applicant is the person the evidence names. IAL1, IAL2, and IAL3 increase that robustness. A check against a civil identifier is a proofing-shaped event. The lecture may say that. It may not tell a student to type a national id. The student copy already forbids typing that identifier.

**Authentication** checks that the person now presenting proof controls the authenticators bound to the account. The authentication volume, SP 800-63B-4, describes AAL1, AAL2, and AAL3. A one-time code is an authenticator. Whether a given one-time code meets a given AAL depends on the authenticator type, the channel, and the rest of the 800-63B rules. The lecture should not certify Cedar Ridge or Al-Waha levels as NIST AALs. It should say that presenting a one-time code is an authentication event, and that the identity note names what that event is allowed to open.

**Federation** carries the result of proofing and authentication from an identity provider to a relying party. FAL1, FAL2, and FAL3 increase protection of that assertion. OpenID Connect is a federation protocol in this sense: the assistant is a relying party; the identity service is the provider. Token checks are how the relying party refuses a forged or foreign assertion.

SP 800-63B-4 also defines step-up. A session authenticated at one strength may later need a stronger authentication before a higher-risk action. Booking, cancellation, and other writes are the usual candidates. Status of a referral the patient already has a right to ask about may sit at a lower strength. The mapping is a client rule. Read the note. Invent no shorter rule.

Session management in the same volume is the professional form of the lecture’s session row. A session begins at authentication and ends at termination. A session secret binds the subscriber’s software to the service. Timeouts exist. NIST points to OWASP for cookie practice. The lecture can teach that a session is server-side memory, that the browser holds a handle, and that the server decides validity.

IAL, AAL, and FAL can be chosen separately. A service can require modest proofing and stronger authentication, or the reverse, depending on impact. That is why a single everyday “level of assurance” number can hide two different checks. The cluster note may still publish one ladder. The lecture should help the student read that ladder without pretending NIST and Al-Waha use the same names.

### 5.4 Tokens: three artifacts that teams collapse

A **token**, in this morning’s course language, is the proof a person or a system presents. Professional systems usually have more than one token in the room.

An **ID token**, in OpenID Connect, is a security token that contains claims about the authentication of an end-user. It is represented as a JWT. Required claims include `iss`, `sub`, `aud`, `exp`, and `iat`. Optional claims include `nonce`, `acr`, `amr`, and `auth_time`. The ID token is for the relying party. Using it as a bearer credential at a records API is a category error.

An **access token**, in OAuth 2.0, is a credential the client presents to a resource server. It carries scope, lifetime, and other access attributes. RFC 6749 defines the grant types. The authorization-code grant is the user-facing path. The client-credentials grant is the path on which the client acts as itself, with no user. SMART App Launch uses the first family. SMART Backend Services uses the second.

A **refresh token**, when issued, obtains a new access token. This morning’s lecture does not need refresh flows. It does need the sentence that token lifetime and session lifetime are related and distinct.

A **session cookie** is not a token from the identity service. It is the application’s handle for the session row. OWASP prefers cookies with Secure, HttpOnly, and SameSite, and prefers that logout invalidates the server-side session. The user does not type the cookie. The sign-in path sets it.

JWT, RFC 7519, is a compact claims format. A JWT can be decoded by anyone who holds it. Decoding is not validation. RFC 8725 requires algorithm verification chosen by the caller, issuer-key binding, and audience validation. The lecture should say: validate, then trust claims. It should not show how to craft a token.

### 5.5 OIDC checks, as a relying party actually performs them

OpenID Connect sits on OAuth 2.0 and adds authentication. The identity service authenticates the end-user and returns tokens to the client. The client, as relying party, validates.

Discovery comes first. OpenID Connect Discovery publishes a metadata document, commonly at `/.well-known/openid-configuration`. The document names the issuer, the authorization endpoint, the token endpoint, and the JWKS URI from which public keys are fetched. The `iss` claim in the ID token must exactly match the issuer from discovery. A token from a different issuer is refused, even if the signature verifies under some other key the application happened to have.

The token endpoint is where tokens are obtained. Checking a token “against the token endpoint” in course language means the application trusts tokens issued through the identity service named in the spec, not tokens typed into a form or copied from a teammate’s message. The professional check still inspects the token itself.

The relying-party validation list, summarized from OIDC Core 3.1.3.7, is the lecture’s missing spine:

- Issuer match.
- Audience contains this client.
- Signature verifies with the issuer’s keys, using an allowed algorithm.
- Current time is before expiry.
- Nonce matches, when the authentication request sent one.
- `acr` is appropriate, when the client requested a context class.

OIDC Core allows a narrow exception: an ID token received by direct TLS communication with the token endpoint may use TLS server validation in place of the signature check. Tokens received by other paths must have signatures validated. A lecture for this course can say: validate the signature with the issuer’s keys, unless the identity design in force documents a direct token-endpoint exchange and the TLS check that replaces it. The lab’s own shell is the lab’s business. The lecture teaches the professional check.

`acr` is the claim that can carry a level of assurance. OIDC does not define the meaning of `acr` values. Parties agree them. If the cluster identity note names levels, those names are the agreed values for this engagement. The application records the level on the session. A later action reads the session.

`amr` lists methods used, such as a password or a one-time code. Methods are evidence of how authentication happened. They are not, by themselves, the cluster’s authorization rule.

This day does not add a second protocol. SAML, a hospital smart-card stack, or SMART App Launch may exist in the estate. The lecture can name them as neighbours. The day’s rule remains: check the token against the issuer and token endpoint named in the identity spec, then write a session.

### 5.6 SMART versus the application session

SMART on FHIR is the public OAuth pattern for FHIR applications. It is background for a hospital FDE, even on a day whose lab does not implement it.

A SMART app may launch from inside an EHR session or as a standalone app. The app sends the browser to the authorization endpoint, receives a code, and exchanges the code at the token endpoint. The token response includes an access token, a token type, a lifetime, and the granted scopes. If identity scopes were requested, an ID token may accompany the access token. Launch context, such as the patient in view, may also return. The app then calls the FHIR API with the access token.

SMART scopes are authorization language: which resource types, which interactions, and whether the access is as a user, a patient, or a system. `user/Encounter.rs` is not a session. It is a permission on an access token.

SMART Backend Services is the headless pattern. The client authenticates as a confidential client, often with a private-key JWT, and uses client credentials. The access token is short-lived. Refresh tokens should not be issued. The client then calls FHIR. No patient signed in. No coordinator signed in. An integration job that needs to read records uses a path of this kind. Using that path to open a patient chat mixes a machine with a person. The audit trail then lies.

The application session is what remains after the assistant has accepted a person. The browser presents a cookie. The server loads the session row: session id, subject, role, assurance. Chat and console authorization read that row. The records system remains the system of record for the referral. The application database remains the store for the session.

Three collisions of the word “session” should be taught once, on this morning, because later days reuse the word:

- Sign-in session: the visit this chapter teaches.
- EHR launch context: SMART’s memory of what was in view in the clinical system.
- Messaging session window: Week 2 Day 2’s WhatsApp rule.
- Clinic session: a timetabled clinic, as in `session.cancelled`.

If the lecture does not separate those words, Day 2 will inherit a muddy noun.

### 5.7 Service identity is not a person

RFC 6749 client credentials exist so a confidential client can obtain an access token for resources under its own control, or previously arranged with the authorization server. No resource owner is present. Microsoft, Google, and SMART all document this as server-to-server or backend access.

The lecture’s rule is the right operational form: a service token does not sign a patient in. The professional additions are:

- The service identity may have its own path, its own scopes, and its own audit subject.
- The person path and the service path must not share a session row.
- A configuration file that already contains a service credential is a temptation. Convenience is how the wrong identity opens a person page.
- Week 4 later reuses the same idea: a service id does not open the staff console. Plant the rule now.

### 5.8 FHIR versioning, without collapsing three different “version 2” ideas

FHIR is a standard shape for health records as resources. Hospitals publish FHIR through HTTP APIs, often described with OpenAPI or with FHIR CapabilityStatements. Version change is ordinary.

HL7’s version-management policy distinguishes Draft, Trial Use, Normative, Informative, and Deprecated content. Normative content is locked under inter-version compatibility rules. Trial Use content may still change incompatibly. A hospital’s published profile can be stricter than the base resource.

Forward compatibility, in HL7’s words, means old conformant content remains conformant with future versions. Backward compatibility, meaning future instances work with old systems, is not guaranteed. The strategies that improve the odds include ignoring unexpected elements.

The JSON pages say applications MAY ignore unknown properties to foster forwards compatibility, and MAY choose not to. The compatibility guidance says SHOULD ignore unrecognized elements unless they are modifier extensions, and SHALL declare the choice. National programmes such as NHS GP Connect have required consumers to ignore unknown extensions and elements. The course rule follows that interoperability habit: ignore unknown fields.

The modifier exception is the professional limit on tolerance. A modifier element changes the meaning of other data. Ignoring an unknown modifier can make a status, a negation, or a “do not use this record” flag disappear. The lecture can say: ignore unknown ordinary fields; do not silently ignore a field whose job is to change meaning. If the client cannot process a modifier safely, fail the read. That sentence does not leak any Al-Waha field.

Must-support is another distinction. A client that claims a profile must be able to process must-support elements without crashing. Processing may still decide not to use the data. Missing optional data is often simply absent. Missing mandatory data is a different defect.

FHIR JSON also says property order is not significant, empty objects are omitted, and unknown properties appear when versions mix. A consumer that requires a fixed property order is brittle for a reason unrelated to field names.

The local naming hazard is real. This morning’s notice uses a cluster label for the new record shape. Public HL7 releases are R4, R4B, R5, and so on. HL7 v2 is the older pipe-delimited messaging standard, due on Day 2. The lecture should tell the student to read the hospital notice for the hospital’s version name, and not to “correct” that name from a web search.

### 5.9 OpenAPI, JSON Schema, and defensive clients

OpenAPI describes an HTTP interface: paths, operations, parameters, request bodies, responses, and schemas. A schema names fields, types, and required lists. OpenAPI 3.0 uses an extended subset of JSON Schema. OpenAPI 3.1 aligns Schema Objects with JSON Schema 2020-12.

Defensive client rules follow from those schemas.

**Required** means the property must be present. Absence fails validation. A present `null` is not a string, a number, or an object of the declared type. A client that treats missing and null as empty-success will invent records.

**Additional properties** are allowed by default in JSON Schema, OpenAPI 3.0, and OpenAPI 3.1. Extra fields in a response are valid unless the schema closes the object. A defensive consumer of responses therefore ignores names it does not know, unless a modifier or a local rule says otherwise. A defensive provider of requests may be stricter. The directions differ.

**Breaking change** is judged against the contract, not against a lenient server. Removing a response field a client reads is breaking. Renaming is removal plus addition. Changing a type is breaking. Adding a required request field is breaking for clients. Adding a response field is compatible only when clients tolerate unknown names.

**Closed schemas** on the consumer side are a common self-inflicted outage. A generated model that forbids extra properties will reject Monday’s additive field even though the notice allowed it. The provider’s published spec can stay precise. The consumer’s reader should be tolerant of additions and strict about required current fields.

**Defaults** in OpenAPI describe what a consumer may assume if a value is absent. A default is not a licence to invent a required clinical or operational field that the payload omitted. The course rule stands: do not invent a default that looks like a successful read.

**Notice versus spec.** If the human notice and the machine spec disagree, keep both accounts until the records owner settles them. Do not pick the sentence that makes booking easier. Do not generate from a remembered field list.

### 5.10 Tolerant reader, with a hard floor

Martin Fowler named the Tolerant Reader pattern in 2011. The consumer takes the elements it needs and ignores anything it does not. The aim is to let the provider add fields without breaking readers. Fowler notes that schema-generated classes often fail this test: adding a field should not break anyone, and often does.

The course adds a hard floor that a pure “be liberal in what you accept” slogan would miss. Liberal acceptance of unknown fields is tolerance. Liberal acceptance of a missing required field is invention. Healthcare and access systems need both halves:

- Ignore unknown ordinary fields.
- Fail when a required field the current contract names is missing or malformed.
- Do not invent a default that looks like a successful read.
- Do not silently ignore a modifier that changes meaning.

Hohpe and Woolf’s *Enterprise Integration Patterns* remains the right citation for messaging, invalid messages, and format evolution. The tolerant-reader name itself should be cited to Fowler, with Daigneau as the fuller pattern write-up. Week 4 already uses the tolerant-reader idea for events. Day 1 should introduce it for records reads, so Day 2’s “ignore a field the registry does not list” is a reuse, not a new religion.

### 5.11 Generated clients: honest starting point, incomplete defence

A hand-written client encodes one reading of the contract. It drifts. A generated client is produced from the spec file. After an overnight spec change, regeneration is the honest starting point.

Generation is a mechanical reading. It has limits.

The generator cannot know which optional field the application is allowed to store under residency rules. Ignoring a new field is safer than persisting it “for later.”

The generator cannot know authorization. A generated `getReferral` call still needs a session, a role check, and an object-level rule.

The generator cannot know that booking waits. If yesterday’s spec had a write and today’s spec does not, the generated client should not still offer the write. If today’s spec has no write, the sprint cannot honestly start with booking.

The generator may emit a strict deserializer. After generation, the team still tests two payloads: one with an unknown additive field, which must succeed for a status read that has its required fields; and one with a required current field missing, which must fail.

Hand-editing the generated client to restore a retired field is the failure mode the vignette already names. The page would display a memory. The live service no longer sends that name.

The lab’s generator is a course tool. The lecture should not name its command. It should say: generate from the current spec; then confirm the two consumer rules still hold.

### 5.12 Status may continue; booking waits

The Week 1 status tool reads a live fact and returns it. On this morning that tool can still be the right read, provided the generated client can fetch the record the tool needs. The reply cites the records system. A fluent sentence is not a status.

Booking is a write. It changes a scarce slot. It may need confirmation, a coordinator, and a higher assurance check. Until the current spec, the generated client, the identity path, and the assurance rule can be shown together, booking waits. The user is told what still works. Silent failure teaches the contact center to invent an answer.

This morning’s released student background adds a contract fact: today’s records spec is a referral read. Hold and book operations that appeared on an earlier Week 1 file are not on today’s file. A missing operation is a missing operation. The assistant does not promise a live slot the interface cannot confirm.

Degrade in public. Status can answer. Booking is a later day. Clinical urgency stays with a clinician. A stronger sign-in does not move triage into the assistant. A red-flag phrase still hands off.

### 5.13 Residency, secrets, and untrusted chat

Patient identifiers stay in the private zone. Tokens, session rows, cookies, and referral reads are part of that map. A token in a log is a secret. A session cookie in a prompt is a secret. A national id typed into a prompt is a residency and privacy failure. The identity note may name that identifier as something a level is checked against. The student does not type it.

User text in the chat remains untrusted. Sign-in does not make a chat message into a tool call. A letter remains data. Those Week 1 rules survive the arrival of identity.

### 5.14 Sprint order is a safety control

A sprint replan is a new order after a fact has changed. The overnight spec change is that fact. Generate the client before anyone books. Sign in the patient and the coordinator. Write the session row. Answer status with the Week 1 tool. Leave booking closed.

Starting with booking builds a write on a client that cannot read Monday’s record, under an assurance rule the session may not yet meet, against a spec that may no longer publish the write. The sponsor’s front-desk wish does not reorder that work.

Evidence that would reopen booking, without naming the booking level: a current spec that publishes the write; a generated client that reads the live service; an identity note whose booking rule the session can meet; a scored path with confirmation and any required human approval. Until that evidence sits together, booking waits.

---

## 6. URLs

Primary pages a reviser should open. Summarize in the lecture. Do not paste.

### Identity, tokens, sessions, authorization

- NIST SP 800-63-4 final, CSRC: https://csrc.nist.gov/pubs/sp/800/63/4/final
- NIST SP 800-63-4 HTML: https://pages.nist.gov/800-63-4/sp800-63.html
- NIST SP 800-63-4 PDF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63-4.pdf
- NIST SP 800-63A-4, proofing and IAL: https://pages.nist.gov/800-63-4/sp800-63a.html
- NIST SP 800-63B-4, authentication, AAL, sessions: https://pages.nist.gov/800-63-4/sp800-63b.html
- NIST 800-63-4 project page: https://pages.nist.gov/800-63-4/
- OpenID Connect Core 1.0, errata set 2: https://openid.net/specs/openid-connect-core-1_0.html
- OpenID Connect Discovery 1.0: https://openid.net/specs/openid-connect-discovery-1_0.html
- RFC 7519, JSON Web Token: https://www.rfc-editor.org/rfc/rfc7519.html
- RFC 8725, JWT best current practices: https://www.rfc-editor.org/rfc/rfc8725.html
- RFC 6749, OAuth 2.0: https://www.rfc-editor.org/rfc/rfc6749.html
- RFC 8414, OAuth authorization server metadata: https://www.rfc-editor.org/rfc/rfc8414.html
- RFC 9700, OAuth 2.0 security best current practice: https://www.rfc-editor.org/rfc/rfc9700.html
- RFC 8176, authentication method reference values: https://www.rfc-editor.org/rfc/rfc8176.html
- OWASP Session Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- OWASP Authorization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- OWASP Top 10 2021 A01 Broken Access Control: https://owasp.org/Top10/A01_2021-Broken_Access_Control/

### SMART, FHIR, OpenAPI, generated and tolerant clients

- SMART App Launch 2.2 overview: https://hl7.org/fhir/smart-app-launch/
- SMART App Launch, launch and authorization: https://hl7.org/fhir/smart-app-launch/app-launch.html
- SMART scopes and launch context: https://hl7.org/fhir/smart-app-launch/scopes-and-launch-context.html
- SMART Backend Services: https://hl7.org/fhir/smart-app-launch/backend-services.html
- FHIR R4 versions and compatibility strategy: https://hl7.org/fhir/R4/versions.html
- FHIR R5 versions and compatibility strategy: https://hl7.org/fhir/versions.html
- FHIR R4 JSON representation, unknown properties: https://hl7.org/fhir/R4/json.html
- FHIR R5 JSON representation, unknown properties: https://hl7.org/fhir/R5/json.html
- FHIR STU3 compatibility, ignore unknown unless modifier: https://www.hl7.org/FHIR/2017Jan/compatibility.html
- US Core must-support: https://www.hl7.org/fhir/us/core/must-support.html
- US Core general requirements, modifiers and missing data: https://www.hl7.org/fhir/us/core/general-requirements.html
- OpenAPI Specification 3.0.4: https://spec.openapis.org/oas/v3.0.4.html
- OpenAPI Specification 3.1.1: https://spec.openapis.org/oas/v3.1.1.html
- JSON Schema, objects, required, additionalProperties: https://json-schema.org/understanding-json-schema/reference/object
- OpenAPI Generator: https://openapi-generator.tech/
- OpenAPI Generator usage: https://openapi-generator.tech/docs/usage/
- Martin Fowler, Tolerant Reader: https://martinfowler.com/bliki/TolerantReader.html
- Breaking-change direction of travel, teaching summary: https://testingapis.com/learn/contract-testing/breaking-changes/
- oasdiff breaking-change rules: https://www.oasdiff.com/docs/breaking-changes

### Course pages used for this plan

- Lecture chapter: `Lecture Notes/Week 02/Day 01.md`
- Writing standard: `Lecture Notes/00-writing-standard.md`
- Student background: `Version 02/Week 02/Day 01/Student_Copy/00-background.md`
- Student words: `Version 02/Week 02/Day 01/Student_Copy/04-words.md`
- Student client chapter: `Version 02/Week 02/Day 01/Student_Copy/03-the-client.md`

Packet specs, the identity note, the FHIR notice, solution copies, and gold files were not used as sources for Al-Waha answers. The writing standard forbids those as sources for this book.

---

## 7. Spoilers and the student-safe fence

### 7.1 Hard fence

Do **not** name the `his-wadi` field that disappeared.  
Do **not** name the assurance level that may book.  
Do **not** describe the vanished field by a synonym that would let a student skip the files.  
Do **not** say which numbered Al-Waha level may book, even if a neighbouring student page names level identifiers for other purposes.  
Do **not** paste lab commands, generator invocations, check strings, gold sentences, or solution chapters.  
Do **not** open or cite `Solution_Copy`, `problem_simulation/build`, or facilitator design notes in the lecture.

The current chapter already obeys this fence. Any revision must keep it.

### 7.2 What the lecture may say, because it is already released

These facts are already in student-safe Week 2 Day 1 background, student words, or earlier finished days:

- Week 1 left a scored proof. Status and booking ran inside the medical director’s rules. A timeout did not book. Two patients offered one slot produced one booking. Clinicians own urgency.
- This morning `his-wadi` publishes a new spec. Levels of assurance are published with it.
- `his-wadi` is the record system at `h-wadi`, in the private cloud. Today the student does not deploy.
- The records notice says the shape changed. The student generates from the current spec. A hand-written client still asks for a field the spec removed. The lecture does not name that field.
- Today’s OpenAPI file is a referral read. Hold and book from the Week 1 Day 3 file are not on today’s file.
- Status still uses the Week 1 status tool. A successful status reply cites `his-wadi`.
- Booking waits. A booking request receives a sentence that booking is a later day.
- A patient and a coordinator can sign in. Chat and console are different rooms. Unsigned visitors are refused.
- A service token does not sign a patient in.
- The session row lives in the application database and holds session id, subject, role, and assurance level.
- The identity note is a sign-in file. Week 1 Day 5 “identity” meant the waitlist.
- A patient at the first published level can open the assistant. The note says which level may book. The student reads the note. The lecture does not name that booking level.
- A national-id short name may appear in the identity note as something a level is checked against. The student does not type the id.
- The student answers two questions from the files: which assurance level may book, and where the session row lives.

### 7.3 Parallel-case names that remain allowed

Cedar Ridge, `records-east`, `ridge-iam`, `ward_code`, `campus_label`, `ridge-1`, and `svc-bridge` are invented parallel-case names. They may stay. They must not be mapped onto Al-Waha identifiers.

### 7.4 Spoiler risks during revision

**Risk: student words name more than the lecture.** The lab words page already names the first Al-Waha level that can open the assistant, a second level checked against a national-id short name, staff roles, and the service identity. The lecture currently stays quieter. A reviser who “aligns” the lecture with the words page can accidentally write the booking sentence. Alignment is allowed for released facts. It is not allowed for the booking level.

**Risk: describing the vanished field.** “The field that named the ward,” “the campus field,” or any functional hint can leak the answer. The lecture may say a field disappeared. It may not say what that field meant on Al-Waha.

**Risk: NIST mapping.** Writing that booking requires a named NIST AAL or IAL would invent a rule and could also point at the cluster level. Keep NIST as background. Keep the identity note as the rule in force.

**Risk: SMART as a lab instruction.** Teaching SMART as background is safe. Telling the student to implement SMART App Launch would add a second protocol the day forbids.

**Risk: further-reading examples.** A public FHIR example that happens to use the same field name as the vanished Al-Waha field would be an accidental spoiler. Prefer invented Cedar Ridge names in examples.

**Risk: Day 2 leakage.** Do not preview webhook versus poll, HL7 v2 feeds, WhatsApp windows, or mart clocks as if they arrived this morning. A single sentence that later mornings bring feeds is enough.

### 7.5 Security-rule fence

Token-check teaching stays defensive: validate issuer, signature, audience, expiry, and nonce. Do not teach forged tokens, algorithm confusion as an attack recipe, cookie theft, or access-control bypass. Failure modes may be named. Payloads may not.

Healthcare language stays operational. No care protocols. No triage advice. Urgency stays with a clinician.

---

## 8. Revision order for the author

If the chapter is later revised, this order keeps length inside the writing standard and keeps spoilers fenced.

1. Keep the vignette, the refusals, the parallel case, and the Al-Waha questions.
2. Replace the thin NIST paragraph with IAL, AAL, FAL, and step-up, without mapping Al-Waha levels.
3. Replace the thin token paragraph with ID token, access token, session cookie, and the OIDC check list.
4. Add a short SMART-versus-session subsection, marked as background, not as a second lab protocol.
5. Replace the thin FHIR and OpenAPI paragraphs with MAY/SHOULD ignore-unknown, the modifier exception, schema defaults, and generated-client limits.
6. Add URLs to further reading. Correct the tolerant-reader citation in the book’s source list when that file is next edited.
7. Add glossary and artifact-catalog entries when those files are next edited.
8. Re-read section 10 against the fence: dropped field unnamed, booking level unnamed.
9. Recount words. Stay inside 4,000 to 6,500. Cut repetition before cutting a decision rule.

The lecture remains the judgment layer. The student copy remains the lab. Booking still waits. A write through yesterday’s contract still cannot be defended.

---

## 9. Closing judgment

The current Week 2 Day 1 chapter is a competent, student-safe lecture. It already knows the day’s order of work and the day’s refusals. It scores **71 / 100** because the professional standards behind those refusals are only sketched. FHIR ignore-unknown is taught as a slogan rather than as a declared consumer policy with a modifier exception. OpenAPI defensive clients are taught without schema defaults or generated-client brittleness. OIDC is taught as issuer and token endpoint without the relying-party check list. NIST is unnamed as 800-63-4 and unsplit into IAL and AAL. SMART is absent, so session, access token, and EHR launch context can collapse. Sign-in versus authorization is clear, and still lacks deny-by-default and per-request server checks. Generated clients are the right repair, and the lecture does not yet say what generation fails to buy.

The day plan is to deepen those foundations inside the existing spine, keep Cedar Ridge as the worked case, keep Al-Waha as questions, and keep the two spoilers in the day’s files.
