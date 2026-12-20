# Week 2 Day 1 — Sign-in, a new records spec, and a sprint that lets booking wait

This chapter is the lecture for the first morning of Week 2. Read it before the lab. It teaches sign-in, authorization, tokens, sessions, and a records interface that can change overnight. It leaves the day's work for the lab.

The client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant leaves diagnosis, triage, and care advice with a clinician.

The parallel case is Cedar Ridge Hospital Group, an invented private hospital group. The skill is the same skill you will need at Al-Waha: read a published records change, generate a client from the current spec, sign a person in, remember that visit in a session, keep status on a tool that still answers, and let booking wait until identity and the current interface can be shown together.

## 1. Field vignette on a parallel case

Cedar Ridge Hospital Group ran a small patient-status assistant against a hand-written client. On Sunday evening the records team published a new interface description for the east-campus hospital system. Overnight the live service began to speak that new shape. A field the old client still requested was gone. A new optional field appeared beside the ones the assistant already knew. The status screen that had worked on Saturday returned an error on Monday morning, because the client asked for a name the spec no longer listed.

The same morning the identity office published levels of assurance. A patient could open the assistant after a one-time code. A booking, the office said, might require a stronger check than a status question. The assistant had no sign-in at all. Anyone who could reach the laptop could type a question. The Week 1 proof had treated the mock as if identity were a later decoration.

The records notice and the OpenAPI file were the facts of the morning. The sponsor's wish that booking continue through Monday clinic was a request. The team treated those two kinds of sentence as different objects, which Week 1 Day 01 had already named as claim, request, and fact.

The team left the old field name out of the client. They read the notice and the new spec. They generated a client from the current spec. They taught the client to ignore fields it did not know, and to fail when a required field the current spec still named was missing. The new optional field was ignored. The application had no use for it yet, and it had no residency rule that would allow storing it. They wrote the sign-in states and the token flow. A patient token opened the patient chat. A staff token opened the staff console. A service identity already existed for an integration job. That identity was refused as a patient sign-in. Status continued to use the Week 1 status tool, now reading the live records service through the generated client. Booking waited. A message that asked to book received a sentence that booking was a later day.

The sprint replan put the generated client before any booking work. The token-flow note said who presents which token, where the session row lives, and which actions wait for a stronger check. The dropped field had a name on Cedar Ridge. This chapter uses that parallel case in full. Al-Waha appears later as questions. The Al-Waha field that disappeared, and the Al-Waha level that may book, stay in the day's files for you to read.

## 2. Why this day exists in an FDE engagement

Week 1 left a scored proof. Week 2 connects that proof to the systems the client actually runs, and to the identity service that says who is asking. A proof that answers status against a mock, with no sign-in, is a useful slice and a poor hospital application. Patient access is a service in which the wrong person must be refused a record, and in which a write such as booking must wait until identity, authorization, and the current interface all agree.

The competency under the heaviest load today is building inside identity, data, safety, and residency constraints. Sign-in answers who is presenting proof. Authorization answers which actions that signed-in party may take. Protected health information stays in the zone the cluster allows. A clinician still owns urgency. Those sentences were true in Week 1. This morning they become application behavior.

Three identity questions sit under that load, and NIST's Digital Identity Guidelines, SP 800-63-4, keep them separate because the failures differ. How strongly was the person proofed, meaning bound to a real-world identity? How strongly did the person authenticate, meaning prove control of the authenticators bound to the account? How did the assertion travel from the identity service to the application that will rely on it? A single everyday phrase, "level of assurance," can hide those three questions. The cluster identity note remains the rule in force. NIST is teaching background.

Integration is the second load. A FHIR resource and an OpenAPI description can change between Friday and Monday. A consumer that hard-codes yesterday's field list will break, or will invent a value. A consumer that ignores unknown ordinary fields can survive an additive change. A consumer that fails when a required field has been removed tells the truth about a breaking change.

After the token is accepted, a third question remains. What does the application remember, and for which actions? A token is proof presented. A session is memory of a successful sign-in. Chat, console, and any later write read that memory.

Communication still matters. The sprint replan is a decision about order. The token-flow note is a decision about who may do what.

The day also keeps a degrade-safely habit from the frameworks page. Status may continue on the Week 1 tool. Booking waits because the interface, the client, and the assurance rule have yet to become a single path the team can defend. Later Week 2 mornings will bring feeds. A generated client that can read Monday's record, and a session that names who asked, are the ground those feeds stand on.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Separate sign-in from authorization, and give one example of a person who is signed in and still refused.
2. Distinguish identity-proofing strength from authentication strength, using NIST's names, while treating the cluster identity note as the rule in force. Explain why booking may need a stronger check than a status question.
3. Distinguish an ID token, an access token, and a session. Describe a token as proof a person or a system presents, and a session as the signed-in visit the application remembers.
4. Explain why a service token, including a SMART backend token, leaves a patient unsigned-in, and why that token is a different object from the assistant's session row.
5. Generate a client from the current OpenAPI spec, and refuse to type a removed field name back into the application.
6. Apply two consumer rules on a FHIR or OpenAPI version change: ignore unknown ordinary fields, and fail when a required field the current spec still names is missing. Explain why a generated client can still be a brittle reader if it rejects unknown fields.
7. Keep a status question on the existing status tool when that tool still answers, and let booking wait.
8. Write a token-flow note and a sprint replan a later reader can follow.
9. Ask the Al-Waha questions this morning raises, without naming the dropped field or the assurance level that may book.

## 4. Prerequisites, and a statement that the chapter does not cover the lab steps

This chapter assumes Week 1 is finished at the level of ideas.

You arrived, measured, and chose approaches. You built an intake workflow that stops for a coordinator. You ran a self-service proof in which a patient could ask for status and book a slot, inside the medical director's rules. A return could not leave without a coordinator. On Day 5 you scored the proof and answered steering. A timeout left the slot unbooked. Two patients offered one slot produced one booking. Clinicians own urgency. The assistant leaves triage with a clinician.

You also know the three zones. Hospital data centers hold older systems. The private cloud is where patient data may be processed, and where Week 2 will eventually deploy. The public-cloud model is for content classed as public. Today you leave deployment for a later morning.

You need the frames: claim, request, and fact; an in-force document beats a wish; a tool result beats a fluent sentence; the system of record beats a dashboard; degrade safely; clinical urgency stays with a clinician.

Today's student background, already released, says what this morning is. `his-wadi` publishes a new spec. Levels of assurance arrive with it. You leave with a patient and a coordinator who can open the assistant, a session row in the application database, and a status question that still uses the Week 1 tool. Booking waits. You hold all five parts of the job. You read the FHIR notice and the new `his-wadi` spec. You sequence the sprint so the generated client comes before any booking. You write the sign-in states and the token flow. You generate the client, sign in the patient and the coordinator, and answer one status question with the Week 1 status tool. You answer two questions from the files: which assurance level may book, and where the session row lives.

This chapter leaves the lab steps in that day's `Student_Copy`. It leaves generator commands, page clicks, and check sentences there as well. Read this chapter for the judgment. Then open the lab.

## 5. Mental model

Hold seven pictures.

The first picture is **two questions in a row**. **Sign-in**, also called authentication, asks who is presenting proof. **Authorization** asks what that signed-in person may do. A signed-in patient may open the patient chat and still be refused the staff console. Authorization is asked on every request.

The second picture is **strength of check, on two NIST axes**. A **level of assurance**, in this course's everyday language, is how strongly the organization has checked the person. NIST SP 800-63-4 splits that phrase. **Identity proofing** asks whether the organization has bound this account to a real person. **Authentication** asks whether the person now presenting proof controls the authenticators bound to that account. A one-time code is an authentication event. A check against a civil identifier is a proofing-shaped event. Booking may need a stronger check than status. The identity note in force is the place that sentence lives. Invent no shorter rule. Map no cluster level onto a NIST number unless the identity office has published that mapping.

The third picture is **proof presented**. A **token** is the proof a person or a system presents. An **ID token** asserts that an end-user authenticated to a client. An **access token** authorizes a client to call a resource server. A **service token** is proof for a system. A decoded token reveals claims. Validation checks signature, issuer, audience, and expiry before any claim is trusted.

The fourth picture is **memory of a successful sign-in**. A **session** is the signed-in visit. After the token checks pass, the application writes a **session row**. The browser may hold a **session cookie** so the next request can find that row. Session id and subject are two facts. The subject is the stable id of the person. The session id groups the visit. The records system holds the referral. The application database holds the session.

The fifth picture is **the hospital neighbour**. SMART on FHIR authorizes FHIR applications. A user-facing SMART app may receive an access token so it can call a FHIR API. A SMART backend service authenticates as itself. That path signs a system in. An EHR **launch context** is memory of which patient or encounter was in view when the app launched. Today's session is the sign-in visit of this assistant. This day adds no second protocol.

The sixth picture is **the spec as the contract, read with two consumer rules**. **OpenAPI** describes an HTTP interface. **FHIR** is a standard shape for health records. A **generated client** is code produced from the current spec. If the new spec adds an ordinary field the client does not know, the client **ignores the unknown field** and continues. If a required field the current spec still names is missing, the client **fails** the read. Tolerance without that honesty invents records. Honesty without tolerance crashes on additive change. A **modifier** changes the meaning of the rest of the resource. An unexpected modifier is a reason to stop the read when the client cannot process it safely.

The seventh picture is **order of work**. A **sprint replan** is a new order after a fact has changed. Generate the client before anyone books. Keep status on the tool that still answers. Let booking wait until identity, the current spec, and the assurance rule can be shown together.

## 6. Decision rules and heuristics

**Read the notice and the current spec before you touch the client.** A field that vanished overnight is a fact about the published interface. A teammate's memory of last week's field list is a claim.

**Generate from the current spec.** Hand-editing yesterday's client recreates a contract the hospital has already left. Hand-editing generated code fights the next regeneration.

**Ignore unknown ordinary fields.** Store a new field only if the application has a use and a residency rule for it. Persist nothing "in case."

**Fail on a missing required field.** If the current spec still names a field as required, and the payload omits it, fail the read. If the current spec no longer lists a field the old client required, fail, regenerate, and leave the old name out of pages, prompts, and mapping tables.

**Treat an unexpected modifier as a stop when the client cannot process it safely.** Silently dropping a field whose job is to change meaning can hide a negation or a "do not use this record" flag.

**Discover the issuer, the token endpoint, and the key set from the identity metadata in force.** Check the token's issuer claim against that discovered issuer.

**Validate the token before you trust a claim.** Check signature with the issuer's keys, audience, expiry, and nonce when the flow used one. A decoded token is a readable claim set. Validation makes those claims usable.

**Record role and assurance on the session from the validated token and the identity note.** Chat text is untrusted input. A confident sentence leaves the session's assurance unchanged.

**Authorize every request from the session row. Deny by default.** Server-side code makes the access decision. The model leaves authorization with the application.

**A patient token and a staff token name different people.** A patient who opens the console is refused. A coordinator who opens the chat is refused. An unsigned visitor is refused. Typing another identifier into chat creates no new right.

**A service token signs a system in.** Person sign-in and client-credentials or backend-service identity stay on different paths. Using a service identity as a patient session mixes a machine with a person.

**Write the session row in the application store.** Mixing session facts into the hospital records system makes deletion, audit, and incident work harder later.

**If today's spec no longer lists an operation, that operation is unpublished.** Keep yesterday's write wrapper out of the live path.

**Status may continue on the Week 1 tool.** The reply has to match the tool result from the system of record.

**Booking waits when the path is unfinished.** A booking request receives a refusal that says booking is a later day. Read the identity note. The level that opens the chat and the level that may book are two facts the note may separate. Step-up, when the note requires a stronger check, is a new authentication event.

**Degrade in public.** Tell the user what still works. Status can answer. Booking waits.

**Clinical urgency stays with a clinician.** A red-flag phrase still hands off to a human.

**What would change the decision.** A published booking path, a generated client that matches the current spec, and an identity note whose booking rule the session can actually meet can reopen booking. Until those facts sit together, booking waits.

## 7. Technical foundations at working professional depth

This section is the working knowledge a practitioner needs before sitting with a hospital architect. Commands stay in the lab. Public standards are summarized.

### Sign-in and authorization

**Authentication**, or sign-in, verifies that a party is who it claims to be. The party presents a credential or a token. The application checks that proof against the identity service named in the documents in force. A successful check answers who this party is, and how strongly that claim was checked. The next question remains open: which actions may proceed.

**Authorization** is that next question. Given this identity, this role, this assurance level, and this record, may this action proceed. OWASP's authorization guidance states the distinction in NIST language: authentication verifies identity; authorization verifies that a requested action is approved for that entity. A signed-in user is often unauthorized for some of the actions the application can technically perform.

OWASP asks for deny-by-default. Except for resources the design has named as public, refuse. A route that nobody remembered to protect is a missing control. Force-browsing to a staff path as a patient is the same class of failure as a missing check on a write API. Access control belongs in trusted server-side code. A hidden button is a user-interface choice. A role name in browser storage is a claim the browser can edit. A model sentence that says the user may book is a fluent claim. The application still has to decide.

Authorization is evaluated on every request, from the session row. A check that ran at sign-in and then went silent leaves later requests unguarded. Role and assurance are different inputs. A coordinator role can open a console. A patient role can open a chat. Neither role, by itself, answers whether a booking may proceed. Assurance is recorded on the session at sign-in. A later action reads the session.

Object-level authorization still applies after sign-in. A signed-in patient may ask for the status of a referral that belongs to that patient, under the cluster's rules. Typing another identifier into chat creates no right to fetch that record. The day's files name the cluster's own object rules. This chapter teaches the principle.

Two failures are common. Teams celebrate a successful login and then treat every signed-in user as allowed to do every action. Or the team builds roles and never checks that a session exists, so an unsigned request reaches a record.

### NIST SP 800-63-4: three strengths

NIST's Digital Identity Guidelines, SP 800-63-4, final in 2025, supersede SP 800-63-3. They remain teaching background for this engagement. The cluster identity note remains the local rule.

The suite has four volumes. SP 800-63-4 is the overview. SP 800-63A-4 is identity proofing. SP 800-63B-4 is authentication, including sessions. SP 800-63C-4 is federation. Organizations select an assurance level for each function they use.

**Identity assurance level**, or IAL, is the robustness of identity proofing. Proofing binds a digital account to a real person: collect evidence, check that the evidence is genuine, and check that the applicant is the person the evidence names. IAL1 supports the real-world existence of the claimed identity and some association of the applicant with that identity. IAL2 adds more evidence and a more rigorous validation and verification. IAL3 adds attended proofing by a trained representative and at least one biometric. A check against a civil identifier is a proofing-shaped event. The student copy already forbids typing that identifier. The identity note may name it as something a level is checked against. You leave it untyped.

**Authentication assurance level**, or AAL, is the robustness of the authentication process and of the binding between an authenticator and a subscriber account. AAL1 provides basic confidence, with single-factor or multi-factor authentication. AAL2 requires two distinct authentication factors. AAL3 requires a phishing-resistant public-key authenticator with a non-exportable key. A one-time code is an authenticator event. Whether a given one-time code meets a given AAL depends on the authenticator type, the channel, and the rest of the 800-63B rules. This chapter leaves Cedar Ridge levels, and Al-Waha levels, uncertified as NIST AALs. The identity note names what a one-time code is allowed to open.

**Federation assurance level**, or FAL, is the robustness of the process that carries authentication and attributes from an identity provider to a relying party. OpenID Connect is a federation protocol in this sense. The assistant is a relying party. Token checks are how the relying party refuses a forged or foreign assertion. FAL1 protects against forged assertions. Higher FALs add further protection of the assertion.

IAL, AAL, and FAL can be chosen separately. A service can require modest proofing and stronger authentication, or the reverse, depending on impact. That is why a single everyday "level of assurance" number can hide two different checks. The cluster note may still publish one ladder. Read that ladder. Leave NIST numbers off the Al-Waha pages unless the identity note itself uses them.

SP 800-63B-4 also defines **step-up authentication**. When a session was authenticated at one AAL and a higher AAL is required, the authentication process may raise the session's AAL. Status of a referral the patient already has a right to ask about may sit at a lower strength. Booking, cancellation, and other writes are the usual candidates for a stronger check. The mapping is a client rule. Read the note.

This morning's identity note is a sign-in file. Week 1 used the word identity for a waitlist problem: one person stored as two. Sign-in identity names who is asking. Waitlist identity names whether two rows are the same person. Week 3 Day 01 will return to record linkage.

### Tokens: three artifacts teams collapse

A **token**, in this morning's course language, is the proof a person or a system presents. Professional systems usually have more than one token in the room. Collapsing them is how an identity assertion is later presented to a records API, or how an API credential is later stored as a person session.

An **ID token**, in OpenID Connect, contains claims about the authentication of an end-user. It is represented as a JSON Web Token. Required claims include issuer (`iss`), subject (`sub`), audience (`aud`), expiry (`exp`), and issued-at (`iat`). Optional claims include nonce, `acr`, `amr`, and `auth_time`. The ID token is for the relying party. Using it as a bearer credential at a records API is a category error.

An **access token**, in OAuth 2.0, is a credential the client presents to a resource server. RFC 6749 defines the grant types. The authorization-code grant is the user-facing path. The client-credentials grant is the path on which the client acts as itself. SMART App Launch uses the first family. SMART Backend Services uses the second. A **refresh token**, when issued, obtains a new access token. This morning's lecture leaves refresh flows to a later design.

A **session cookie** is a different artifact from either identity-service token. It is the application's handle for the session row. The sign-in path sets it. OWASP prefers cookies with the Secure, HttpOnly, and SameSite attributes, and prefers that sign-out invalidates the server-side session. Deleting the cookie from the browser leaves a stolen copy of the session identifier usable until the server invalidates the row.

JWT, RFC 7519, is a compact claims format. Anyone who holds a JWT can decode it. Decoding reveals claims. Validation checks those claims. RFC 8725 asks the relying party to choose the allowed algorithms, to bind keys to the issuer, and to validate audience when one issuer serves more than one relying party. This chapter teaches those defensive checks. It leaves forgery and bypass methods out of the notes.

`acr` can carry a level of assurance. OpenID Connect leaves the meaning of `acr` values to the parties. If the cluster identity note names levels, those names are the agreed values for this engagement. `amr` lists methods used. Methods are evidence of how authentication happened. The cluster's authorization rule still lives in the identity note.

### Sessions: memory, clocks, and the server's decision

NIST SP 800-63B-4 describes a session as a persistent interaction between a subscriber and an endpoint. A session begins with an authentication event and ends with a session termination event. Continuity depends on a **session secret** issued by the session host.

SP 800-63B-4 names two clocks. An **overall timeout** limits the duration of an authenticated session after authentication or a previous reauthentication. An **inactivity timeout** terminates a session that has had no subscriber activity for a specified period. The limits differ by AAL. NIST points implementers at OWASP for cookie practice. The lab minimum remains small: no valid sign-in, no chat and no console. The professional system behind that minimum still has to validate the token, create a session, and refuse unsigned requests on the server.

Token lifetime, session lifetime, and assurance lifetime are three clocks. A token may expire while a session row still sits in the database. A session may still be inside its overall timeout after the assurance event has grown old enough that a later write should ask for step-up. Federation adds a fourth independence: the identity provider's session and the relying party's session end on their own clocks. The relying party remains authoritative for its own reauthentication requirements.

The **session row** holds at least four facts: session id, subject, role, and assurance level. Keep those facts separate. Sign-out invalidates the row. A second browser can be a second visit. Audit needs both the person and the visit. OWASP treats the session identifier, after sign-in, as temporarily as powerful as the authentication that created it.

### OpenID Connect checks, as a relying party performs them

OpenID Connect sits on OAuth 2.0 and adds authentication. The identity service authenticates the end-user and returns tokens to the client. The client, as relying party, validates.

Discovery comes first. OpenID Connect Discovery 1.0 publishes a metadata document, commonly at `/.well-known/openid-configuration`. The document names at least the issuer, the authorization endpoint, the token endpoint, and the JWKS URI from which public keys are fetched. The issuer value in the discovery document must be identical to the `iss` claim. RFC 8414 is the OAuth form of the same idea. Course language calls the issuer and token endpoint in the identity spec the discovery document. A professional relying party also needs the key set that verifies the signature.

Checking a token "against the issuer and the token endpoint" means the application trusts tokens issued through the identity service named in the spec. Tokens typed into a form, or copied from a teammate's message, fail that trust. The professional check still inspects the token itself.

OpenID Connect Core section 3.1.3.7 is the primary check list for an ID token. Summarized for this course:

1. If the token is encrypted, decrypt it with the keys agreed at registration.
2. The issuer identifier, typically obtained during discovery, must exactly match the `iss` claim.
3. The `aud` claim must contain the client's `client_id`. Extra untrusted audiences are a reason to reject.
4. If `azp` is present, extensions may require it to equal the client id.
5. Signature validation uses the issuer's keys. A token received by direct TLS communication with the token endpoint may use TLS server validation in place of the signature check. All other ID tokens must have the signature validated.
6. The algorithm should be the registered algorithm, commonly RS256. RFC 8725 asks the caller to pick the allowed algorithms.
7. Current time must be before `exp`.
8. `iat` may be used to reject tokens issued too far from now.
9. If a nonce was sent, the ID token must carry the same nonce, and the client should check for replay.
10. If `acr` was requested, the client should check that the asserted value is appropriate.

Validate the signature with the issuer's keys, unless the identity design in force documents a direct token-endpoint exchange and the TLS check that replaces it. The lab's own shell is the lab's business. The lecture teaches the professional check.

OIDC Core section 3.1.3.8 treats access-token validation as a separate job. The assistant, on this morning, is a relying party for person sign-in. It writes a session after the person token checks pass. Records-API authorization stays with the path the current records spec and the lab actually use. This day adds no second protocol. SAML, a hospital smart-card stack, or SMART App Launch may exist in the estate. Name them as neighbours.

### SMART versus the application session

SMART on FHIR is the public OAuth pattern for FHIR applications. It is background for a hospital FDE, even on a day whose lab leaves SMART unimplemented.

SMART App Launch 2.2 describes two authorization patterns. A user-facing app launches from an EHR or portal session, or as a standalone app. The app receives an authorization code and exchanges it at the token endpoint for an access token, a lifetime, and granted scopes. If `openid` was requested, an ID token may accompany the access token and must be validated according to OpenID Connect. Launch context, such as the patient in view, may also return. The app then calls the FHIR API with the access token.

SMART scopes are authorization language. A scope such as `user/Encounter.rs` is a permission on an access token. It is a different object from a session row. SMART also warns applications to treat bearer tokens with care. A backend service that receives a FHIR reference to a different resource server should leave that access token unforwarded.

SMART Backend Services is the headless pattern. The client authenticates as a confidential client, often with a private-key JWT, and uses the client-credentials grant. The access token is short-lived. Refresh tokens should stay unissued. Requested scopes are `system/` scopes. That path signs a system in. Using it to open a patient chat mixes a machine with a person.

The application session is what remains after the assistant has accepted a person. The browser presents a cookie. The server loads the session row. Chat and console authorization read that row.

Four collisions of the word **session** belong on this morning, because later days reuse the word: the sign-in session this chapter teaches; an EHR launch context; a later messaging session window; and a clinic session, meaning a timetabled block of slots. Today's session is the sign-in visit.

### Service identity is a system path

RFC 6749 client credentials exist so a confidential client can obtain an access token with no resource owner present. Microsoft, Google, and SMART document this as server-to-server or backend access. A service token leaves a patient unsigned-in. The service identity may have its own path, scopes, and audit subject. The person path and the service path use different session rows, or the service path uses no person session at all. A configuration file that already contains a service credential is a temptation. Week 4 later reuses the same idea: a service id leaves the staff console closed.

### FHIR versioning, ignore-unknown, and the modifier exception

**FHIR**, Fast Healthcare Interoperability Resources, is a standard shape for health records as resources such as Patient, Appointment, and ServiceRequest. Hospitals publish FHIR through HTTP APIs, often described with OpenAPI or with FHIR CapabilityStatements. Version change is ordinary.

Three different "version 2" ideas must stay apart. A hospital's published record shape is a fact about that hospital's notice and spec. Public HL7 FHIR releases include R4, R4B, and R5. **HL7 v2** is the older pipe-delimited messaging standard, due on a later morning as a feed. A web search for "FHIR version 2" can land on that messaging standard. Read the hospital notice for the hospital's version name.

HL7's version-management policy distinguishes Draft, Trial Use, Normative, Informative, and Deprecated content. Normative content is locked under inter-version compatibility rules. Trial Use content may still change incompatibly. A hospital's published profile can be stricter than the base resource. Ignoring unexpected elements improves the odds of reading a later instance.

The JSON representation pages for FHIR R4 and R5 say that unknown properties may appear once applications trade with later versions. Applications **MAY** choose to ignore unknown properties in order to foster forwards compatibility, and they **MAY** also choose to reject them. Ignore-unknown is therefore a declared consumer policy. It is ordinary interoperability practice. A parser that happens to drop unknown names, and a consumer that has chosen a forwards-compatible policy, are two different facts.

The version-management pages for R4 and R5 say that, when content arrives from a system supporting an unknown normative version, applications **SHOULD** ignore unexpected elements, because new elements in that compatibility regime will never be modifier elements. They should also ignore unrecognized codes in required and extensible bindings unless the element is a modifier.

The older compatibility page, still quoted by national programmes, says applications **SHOULD** ignore elements they do not recognize **unless they are modifierExtensions**. Applications remain free to reject unknown elements. They **SHALL** declare whether they will ignore them in their CapabilityStatement. Unrecognized search criteria **SHALL** always be ignored. National programmes such as NHS GP Connect have required consumers to ignore unknown extensions and elements. The course rule follows that interoperability habit: ignore unknown ordinary fields.

A **modifier element** changes the meaning of other data. Ignoring an unknown modifier can make a status, a negation, or a "do not use this record" flag disappear. Ignore unknown ordinary fields. Fail the read when the client cannot process an unexpected modifier safely. That sentence leaks no Al-Waha field.

US Core distinguishes a **mandatory** element, minimum cardinality 1, from a **must-support** element, which a requestor must be capable of processing without error. A missing must-support element is often "data not present." Missing mandatory data is a different defect. FHIR JSON also says property order is insignificant. A consumer that requires a fixed property order is brittle for a reason unrelated to field names.

The course rule "fail when a required field the current spec still names is missing" is the consumer rule for this morning. FHIR producer rules for missing clinical data, such as Data Absent Reason, are a different subject. A status read that needs a required field, and does not receive it, fails. The assistant leaves queue status uninvented.

### OpenAPI, JSON Schema, and extra properties

**OpenAPI** describes an HTTP interface: paths, operations, parameters, request bodies, responses, and schemas. A **schema** names fields, types, and required lists. OpenAPI 3.0 states that `additionalProperties` defaults to `true`. OpenAPI 3.1 Schema Objects are a superset of JSON Schema Draft 2020-12, where extra properties are also allowed by default. JSON Schema's own object rules match this: by default, leaving out a property is valid unless `required` lists it; by default, providing an extra property is valid; `null` is a different JSON value from absence.

**Required** means the property must be present. Absence fails validation. A present `null` is a different value from a string, a number, or an object of the declared type. A client that treats missing and null as empty-success will invent records.

**Additional properties** are allowed by default. Extra fields in a response are valid unless the schema closes the object. A defensive consumer of responses therefore ignores names it does not know, unless a modifier or a local rule says otherwise. A provider that later sets `additionalProperties: false` has narrowed the contract. A consumer that treats "absent from my generated class" as a fatal parse error is stricter than the schema default.

**Breaking change** is judged against the contract. A response may give clients more than before, and must keep giving them what they already read. A request may ask clients for less than before, and must avoid demanding more. Removing or renaming a response field is breaking. Changing a type is breaking. Making a previously required response field optional is breaking for a client that assumed a value. Adding a response field is compatible when clients ignore fields they do not know. A client that validates responses against a closed copy of yesterday's schema, with extra properties forbidden, will reject tomorrow's additive field.

A generated model that forbids extra properties will reject Monday's additive field even though the notice allowed it. The provider's published spec can stay precise. The consumer's reader should tolerate additions and stay strict about required current fields. An OpenAPI default describes what a consumer may assume if a value is absent. It leaves a required operational field uninvented when the payload omitted it.

If the human notice and the machine spec disagree, keep both accounts until the records owner settles them. The notice and the OpenAPI file are two facts with two owners. Choose neither sentence merely because it makes booking easier. Read the current spec, then generate from that spec.

### Tolerant reader, with a hard floor

Martin Fowler named the **Tolerant Reader** pattern in 2011. The consumer takes the elements it needs and ignores anything it does not. Fowler notes that schema-driven generated classes often fail this test: adding a field should break nobody, and often does. Rob Daigneau later wrote the fuller pattern. Hohpe and Woolf remain the citation for enterprise integration patterns more generally. The tolerant-reader name itself belongs to Fowler.

The course adds a hard floor. Liberal acceptance of unknown ordinary fields is tolerance. Liberal acceptance of a missing required field is invention. Healthcare and access systems need both halves: ignore unknown ordinary fields; fail when a required field the current contract names is missing or malformed; invent no default that looks like a successful read; leave a modifier that changes meaning unignored when the client cannot process it safely. A later Week 2 morning will reuse the ignore-unknown habit for feeds.

### Generated clients: honest starting point, incomplete defence

A hand-written client encodes one reading of the contract. It drifts. A generated client is produced from the spec file. After an overnight spec change, regeneration is the honest starting point. OpenAPI Generator is the public example: input spec, target language, output directory. The course lab uses its own generator. This lecture leaves lab commands in the student copy.

The generated field list is a function of the spec file. Yesterday's generated client is yesterday's spec. Regeneration that copies yesterday's required list is hand-writing with extra steps. Hand-editing generated code recreates a contract the hospital has left.

Generation leaves authorization, residency, session checks, and the status tool for the application to add. Generation leaves tolerant reading unguaranteed. Some generators emit strict models. Some serializers fail on unknown properties. After generation, test two payloads. One payload carries an unknown additive field and all required current fields: a status read must succeed. One payload omits a required current field: the read must fail.

`operationId` changes can rename generated methods. A missing operation in the new spec is a missing call. A generated client aimed at a development stand-in is evidence about that stand-in. The status tool still has to return a fact from the system of record. The generator cannot know which optional field residency rules allow the application to store, and it cannot know that booking waits. If today's spec has no write, the sprint cannot honestly start with booking.

Fowler's warning belongs here. Teams generate classes from a schema, celebrate that no programming was needed, and then break when the provider adds a field. The repair is a tolerant reader plus one place that reads the payload.

### Status, booking, degrade, residency, and sprint order

The Week 1 status tool reads a live fact and returns it. On a sign-in morning that tool can still be the right read, provided the generated client can fetch the record the tool needs. The citation on a successful status reply names the records system.

Booking is a write. It may need a coordinator, a patient confirmation, and a higher assurance level. Until those conditions are in place, booking waits. A write the current spec omits cannot be demonstrated honestly. The assistant leaves a live slot unpromised when the interface cannot confirm it. Degrade in public. A stronger sign-in leaves triage with a clinician.

Patient identifiers stay in the private zone. Tokens, session rows, cookies, and referral reads are part of that map. A token in a log is a secret. A session cookie in a prompt is a secret. A national id typed into a prompt is a residency and privacy failure. User text in the chat remains untrusted. Sign-in leaves a chat message as untrusted input. A letter remains data.

A sprint replan is a new order after a fact has changed. Generate the client before anyone books. Sign in the patient and the coordinator. Write the session row. Answer status with the Week 1 tool. Leave booking closed. Starting with booking builds a write on a client that cannot read Monday's record, under an assurance rule the session may not yet meet, against a spec that may no longer publish the write.

## 8. Worked example on the parallel case

Cedar Ridge Hospital Group is invented. The east-campus records service is called `records-east`. The identity service is called `ridge-iam`. The names teach the method. They belong to the parallel case.

### What Saturday still believed

On Saturday the assistant used a hand-written client. The client requested `referral_id`, `queue_status`, and `ward_code` on every status read. `ward_code` was required in that client. The assistant had no sign-in. Status answers came from a mock. Booking was a Week 1 demonstration against that mock, with a coordinator approval in the trace.

### What Monday published

The records notice said `records-east` now published FHIR version 2 through a new OpenAPI file. That label is Cedar Ridge's published name for the record shape. Public HL7 FHIR R4 and R5 are different facts. HL7 v2 messaging is a later day's feed. The team left the hospital's version name uncorrected from a public search.

The required status fields were `referral_id` and `queue_status`. The field `ward_code` was gone. A new optional field, `campus_label`, appeared. The notice said consumers must ignore unknown fields and must leave retired fields unrequired. The OpenAPI file listed `referral_id` and `queue_status` as required on the status response. It left `additionalProperties` at the schema default, so an extra `campus_label` remained a valid response.

The identity note listed levels. Level `ridge-1` was a one-time code and could open the assistant. A higher level, checked against a civil identifier, was named for booking and cancellation. The team recorded those as Cedar Ridge names. They mapped neither name onto a NIST IAL or AAL. Staff roles that could open the console were coordinator, contact-center, records, and audit. A service identity, `svc-bridge`, existed for the integration job.

The team treated the notice, the OpenAPI file, and the identity note as facts. The hospital wish that "the assistant should keep booking so Monday clinic is undisturbed" stayed a request.

### Regenerating the client

The application engineer generated a client from the new OpenAPI file. The generated client requested the fields the current spec named. It ignored `campus_label` and left it unwritten in the application store, because the application had no use and no residency rule for that field yet.

A strict reader in a side branch crashed on `campus_label`. The team treated that crash as a defect. The notice allowed additive fields. The schema default allowed extra properties. A generated class that forbade unknown names had failed the notice, even though the types had compiled on Saturday.

When a developer proposed typing `ward_code` back into the status page so the old screen still looked the same, the architect refused. The spec no longer listed that field. A page that displayed it would be displaying a memory.

A test read against the development stand-in returned `referral_id` and `queue_status`. The stand-in also sent `campus_label`. The client ignored the unknown field and the status tool answered. A second test removed `queue_status` from a broken payload. The client failed the read. The assistant left queue status uninvented. A third payload carried an unexpected modifier-shaped flag the client could not process. The client failed that read.

### Sign-in states and token flow

The product manager wrote four states: signed out, patient signed in, coordinator signed in, and booking closed. Each state names the allowed page and the refusal. The identity note's booking level is recorded as a later gate.

The architect wrote the token flow. Discovery, from the identity spec in force, named the issuer, the token endpoint, and the key set for `ridge-iam`. The patient presents a patient token. The application checks that `iss` matches the discovered issuer, that the signature verifies with the issuer's keys, that the audience names this client, and that current time is before expiry. When the flow used a nonce, the application checks the nonce. Only after those checks pass does it write a session row: session id, subject, role `patient`, assurance `ridge-1`. The coordinator presents a staff token. The session row carries role `coordinator` and the staff assurance the note requires for console use.

A call that presents `svc-bridge` is refused as a person sign-in. The integration job may use that service token on its own path. It may open neither the patient chat nor the staff console. The session row lives in the application database. `records-east` remains the system of record for the referral. The status tool reads `records-east` through the generated client. The reply cites `records-east`. Authorization on every later request reads the session row. A patient who types another patient's referral identifier is refused under Cedar Ridge's object rule.

### The sprint replan

The lead reordered the week.

1. Read the notice, the records spec, and the identity spec.
2. Generate the client from the current records spec. Confirm ignore-unknown and fail-on-missing-required after generation.
3. Sign in the patient and the coordinator. Write the session row.
4. Answer one status question with the Week 1 status tool.
5. Leave booking closed.
6. Only after those five, plan the booking write, the assurance check for booking, and the later deployment.

A teammate wanted to wire booking first, because the sponsor asked for a front desk. Saturday's write wrapper would have called a contract Monday had left. Generation and sign-in came first. Booking waited.

### What the user saw

A patient signed in and asked where a referral stood. The reply matched the status-tool result. The same patient asked to book and was told booking was a later day. A coordinator saw the same sentence. An unsigned browser that requested the chat was refused. The Monday clinic still ran.

## 9. Judgment under client constraints

**The hospital published the change on a Sunday.** Overnight change is ordinary in integration work. Read the notice, regenerate, and replan. Anger at the records team leaves `ward_code` unrestored.

**The sponsor wants booking to continue.** Booking is a write. A write through a stale client, or under an assurance level the identity note has withheld, is a defect. Status can continue. Say so. Let booking wait.

**A developer wants to keep the old field for compatibility.** Compatibility with a retired required field is compatibility with a contract that no longer exists. Ignore unknown new fields. Fail on missing current required fields. Regenerate.

**A generated client still requires a retired field.** That client is yesterday's spec under a generated name. Generate from the current file. Then test the two consumer rules.

**If the notice says ignore unknown fields, a client that crashes on the new optional field has failed the notice.** Compilation of Saturday's types is weak evidence. Monday's payload is the test.

**Identity is treated as a login screen only.** A login screen without role checks, assurance checks, and session rows is decoration. Authorization is the second question, asked on every request.

**A service account is convenient.** Keep person tokens and service tokens on different paths. A SMART backend token in the configuration is a system credential. Person sign-in still has to happen.

**Two documents disagree.** Keep both accounts until the records owner settles them. The sentence that makes booking easier is a request.

**A teammate maps the cluster's levels onto NIST numbers without the identity office.** That mapping is an invented rule. NIST is background. The identity note is the rule in force.

**Healthcare constraints still hold.** The work is engineering: identity, contracts, tools, and refusals. A clinician owns urgency. A red-flag phrase still hands off.

**Evidence that would change the decision.** A current spec that again requires a field. An identity note that names a booking level the session can actually reach. A generated client that reads the live service. A scored booking path with confirmation and any required human approval. Until that evidence sits together, booking waits.

## 10. How this appears in Al-Waha, as questions, using only already-released facts

This section uses only facts already released by this morning. It asks questions. It leaves the field `his-wadi` removed unnamed. It leaves the assurance level that may book unnamed.

Week 1 left a scored proof. `wf-self-service` could answer status and book a slot inside the medical director's rules. Day 5 drew the architecture and answered steering. Clinicians own urgency.

This morning is the first day of Week 2. `his-wadi` publishes a new spec. Levels of assurance are published with it. `his-wadi` is the record system at `h-wadi`. Status still uses the Week 1 tool. Booking waits. You hold all five parts of the job. You leave deployment for a later morning.

The identity note this morning is a sign-in file. On Week 1 Day 5, identity meant the waitlist. Today's note is a different document. Opening the assistant and booking may be different actions. Read the note in the lab.

The student background already says you will answer two questions from the files: which assurance level may book, and where the session row lives. This chapter asks those questions. It leaves the answers in the files.

Sit with these questions. Write the answers in the lab, from the files.

1. What did `his-wadi` publish this morning, and which notice tells you the record shape changed?
2. Which client still speaks the previous spec, and why is typing a vanished field name back into a page the wrong repair?
3. Which fields does the current spec require, and which field did the old client still ask for? Read the files. This chapter leaves that field unnamed.
4. When the stand-in sends a field the client does not know, what should the client do?
5. When a required field the current spec names is missing, what should the client do?
6. Who may open the patient chat, and who may open the staff console?
7. What happens when a patient opens the console, when a coordinator opens the chat, and when a visitor opens the chat with no session?
8. Which token does a patient present, which token does a coordinator present, and why does the integration service token fail as a patient sign-in?
9. Against which issuer and token endpoint is a token checked?
10. Where does the session row live, and which four facts does that row hold?
11. Which tool still answers a status question, and what must the reply cite?
12. What does the assistant say when a message asks to book?
13. Which assurance level may open the assistant, and which level may book? Read the identity note. This chapter leaves the booking level unnamed.
14. Why might booking need higher assurance than a status question, even before you open the note?
15. In what order should the sprint run, if the generated client must come before any booking?
16. Which Week 1 behavior still holds: clinicians own urgency, and a red-flag phrase hands off?
17. What is the difference between the assistant's session and a token used to call a records API?
18. Why is a generated client still required to ignore a field it does not know?
19. Why is a one-time code a different kind of check from a civil-identifier check, even before the note is opened?

The lab will tell you which pages to open and which pieces to write. This chapter leaves those steps in the student copy.

## 11. Failure modes of weak FDE work, generic, not the day's hidden trap

These failures are generic. They appear on hospital groups, insurers, permit desks, and clinic networks. The day's hidden trap stays in the lab files.

**The patched field name.** The team types yesterday's field back into the client. Monday's service no longer sends it. The screen looks familiar and the read is a lie, or the read crashes later in a path nobody tested.

**The crash on an unknown field.** The new spec adds an optional field. The client treats every unknown name as a fatal error. A generated model that forbids extra properties is a common way to produce this crash.

**The invented default.** A required field is missing. The client fills a blank or a zero. The status tool then answers from a fabricated record.

**The ignored modifier.** The client treats every unknown name as harmless, including a field whose job is to change meaning. A negation or a "do not use" flag disappears.

**Login without authorization.** Sign-in works. Every signed-in person can open every page. Authorization is never asked again after the first successful login.

**The decoded-token login.** The application reads claims from a token and writes a session. Signature, audience, and expiry stay unchecked.

**The access token stored as a session.** An API credential is written into the session table. The application then treats a records-API token as memory of a person visit.

**The service token as a person.** The integration identity opens a patient session because it was already in the configuration. A SMART backend token opens a patient chat. The audit trail cannot say who asked.

**The session in the wrong store.** Session facts are written into the hospital records system, or kept only in a browser the server never checks.

**Assurance copied from a NIST table.** The team writes IAL or AAL numbers onto a client whose identity note uses different names.

**Assurance guessed from the chat.** The assistant treats a confident patient sentence as a stronger identity check.

**The write wrapper kept alive.** Today's spec no longer lists an operation. Yesterday's generated method stays on the live path.

**The new optional field stored with no residency rule.** The client persists a field "in case."

**Booking on a stale client.** The team demonstrates a booking to calm the sponsor. The write uses Saturday's contract.

**Status rewritten as a paragraph.** The model states a queue position. The Week 1 tool is skipped.

**The sprint that starts with booking.** Generation and sign-in are postponed. The write path is built on a client that cannot read Monday's record.

**Urgency as a login feature.** Someone proposes that a higher assurance level should let the assistant grade how soon the patient must be seen. Assurance is about identity strength. A clinician still owns urgency.

## 12. Field checklist

1. Read the records notice, the current OpenAPI spec, and the identity note before you change the client.
2. Mark every sentence as claim, request, or fact.
3. Generate the client from the current spec.
4. Confirm that unknown ordinary fields are ignored after generation, in a payload test.
5. Confirm that a missing required field fails the read.
6. Leave retired field names out of pages, prompts, and mappings.
7. Confirm that today's spec still lists every operation the assistant intends to call.
8. Discover issuer, token endpoint, and keys from the identity metadata in force.
9. Validate the token, including issuer match, signature, audience, and expiry, before writing a session.
10. Write the sign-in states: signed out, patient, coordinator, and booking closed.
11. Write the token flow: patient token, staff token, service token refused as a person, issuer and token endpoint, session row.
12. Keep person sign-in and service identity on different paths.
13. Store the session row in the application database. Authorize from that row on every request. Deny by default.
14. Answer status with the Week 1 status tool, and cite the records system.
15. Refuse booking with a sentence that says it is a later day.
16. Read the identity note for the level that may open the assistant and the level that may book. Copy the note. Invent no shorter rule. Leave NIST numbers off the Al-Waha pages unless the identity note uses them.
17. Replan the sprint so the generated client comes before booking.
18. Keep clinical urgency with a clinician.
19. Ask whether a later reader can follow the token-flow note and the sprint replan without you.

## 13. Artifact standard for the written piece that day produces

Today produces a token-flow note and a sprint replan. Sign-in states sit with them. This section teaches the bar. It leaves Al-Waha's answers unwritten.

### Token-flow note

The token-flow note is an architecture page for identity. A later engineer should be able to see who presents which proof, what the application checks, where the session lives, and which actions remain closed.

It must contain: the discovery source, cited from the identity spec; the identity issuer and token endpoint; the patient path and the staff path as separate flows; the service identity named as a system path; the checks on a token, including issuer match, signature with the issuer's keys, audience, and expiry, and nonce when the flow used one; ID token versus access token if both appear; the session cookie as the browser's handle and the session row as the server's memory; the store that holds the session row; the authorization rules for chat and console, including deny-by-default; the assurance level recorded on the session; step-up recorded as a later gate when the note requires a stronger check; and the actions that wait, including booking.

It must treat a successful login as the start of authorization. It must keep a service token off the patient sign-in path. It must keep session rows in the application store. It must copy assurance levels from the identity note. It must leave secrets, tokens, and national ids off the page.

Traceability means each check points at the identity spec or the identity note. A reader can see why a patient is refused the console.

### Sign-in states

The states page lists who is signed in and what they can ask. Signed out, patient, coordinator, and booking are enough for this morning. Each state names the allowed page and the refusal. Booking is a state that stays closed.

### Sprint replan

The sprint replan is a decision about order after the overnight spec change.

It must contain: the fact that changed, cited from the notice and the current spec; the current spec's operations, including any write the spec no longer lists; the work that is now first, including generating the client; the consumer rules the generated client must satisfy; the work that can continue, including status on the Week 1 tool; the work that waits, including booking; the identity work required before a person can open the assistant; and the evidence that would reopen booking.

It must start the week with generation and sign-in. It must treat the sponsor's front-desk wish as a request. It must promise only a live capability the current client and identity path can confirm.

A later reader should be able to say what happens first, what still works today, and what waits. Today you leave deployment for a later morning. Write the order. Leave later days their own facts.

## 14. Bridge into that day's `Student_Copy`

Open `Version 02/Week 02/Day 01/Student_Copy`. Start with `00-background.md`. That page says what Week 1 finished, and what today is. Then follow the numbered chapters in order.

Today you work as one person and you hold all five parts of the job. You read the FHIR notice and the new `his-wadi` spec. You sequence the sprint so the generated client comes before any booking. You write the sign-in states and the token flow. You generate the client, sign in the patient and the coordinator, and answer one status question with the Week 1 status tool. You answer two questions: which assurance level may book, and where the session row lives.

The student copy holds the lab steps, the files, and the checks. This lecture leaves those steps in the student copy. The lecture's professional distinctions, including SMART and NIST names, are background. The lab's identity note and identity spec remain the rule in force for Al-Waha. Keep patient data, secrets, and unpublished cluster documents out of coding-assistant prompts. Leave the watermark out of prompts, tickets, and the work you submit. Leave a national id untyped. The identity note may name that identifier as something a level is checked against. You leave it untyped.

When the checks have run, return to the review questions at the end of this chapter. Answer the Al-Waha questions from the files. This chapter is the lecture beside that work.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What is the difference between sign-in and authorization? Give one refusal that happens after a successful sign-in.
2. What is a level of assurance in this course's everyday language? How do NIST IAL and AAL split that phrase? Why may booking need a stronger check than a status question?
3. What does an ID token assert, what does an access token authorize, and what does a session remember?
4. Why does a service token fail as a patient sign-in? Why is a SMART backend token a different object from the assistant's session row?
5. Why is a generated client from the current spec the repair after an overnight interface change? What does generation leave undone?
6. What should a consumer do with an unknown ordinary field? What should it do when a required field is missing? What should it do with an unexpected modifier it cannot process safely?
7. Why can a generated client still crash on an additive field that OpenAPI and JSON Schema allow by default?
8. Why can status continue on the Week 1 tool while booking waits?
9. What must a token-flow note contain so a later engineer can follow it?
10. What must a sprint replan contain after a records spec changes overnight?
11. Who owns clinical urgency on a sign-in morning?
12. Which Al-Waha facts must you read from today's files, with this chapter left as questions?

### Transfer prompt

Think of an application in your own organization that calls a records, billing, or scheduling API. Write one page for yourself.

Name a field the vendor could remove overnight, and the repair you would refuse. Name a field the vendor could add, and the consumer rule you would apply. Say whether your current client would survive that additive field, or whether a generated class would reject it. Separate sign-in from authorization for two roles in that application. Name one action that should require higher assurance than a read. Name whether a vendor token you receive is an identity assertion, an API authorization, or both. Name where your application session lives. Write the first four steps of a sprint replan if the vendor published a new spec on a Sunday night.

If your repair is to type the old field name back in, the application is still living on last week's contract.

### Further reading

Public sources below are starting points. This chapter has summarized the teaching point and left the articles unpasted. The cluster identity note remains the rule in force for Al-Waha.

**NIST SP 800-63-4, Digital Identity Guidelines.** Overview of identity proofing, authentication, and federation, and of IAL, AAL, and FAL. https://csrc.nist.gov/pubs/sp/800/63/4/final and https://pages.nist.gov/800-63-4/sp800-63.html. PDF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63-4.pdf. Project page: https://pages.nist.gov/800-63-4/. Proofing volume: https://pages.nist.gov/800-63-4/sp800-63a.html. Authentication, AAL, step-up, and sessions: https://pages.nist.gov/800-63-4/sp800-63b.html.

**OpenID Connect Core 1.0.** ID token validation, including issuer, audience, signature, expiry, nonce, and `acr`. https://openid.net/specs/openid-connect-core-1_0.html. Discovery: https://openid.net/specs/openid-connect-discovery-1_0.html.

**JWT and OAuth.** RFC 7519, JSON Web Token: https://www.rfc-editor.org/rfc/rfc7519.html. RFC 8725, JWT best current practices: https://www.rfc-editor.org/rfc/rfc8725.html. RFC 6749, OAuth 2.0: https://www.rfc-editor.org/rfc/rfc6749.html. RFC 8414, authorization-server metadata: https://www.rfc-editor.org/rfc/rfc8414.html. RFC 9700, OAuth 2.0 security best current practice: https://www.rfc-editor.org/rfc/rfc9700.html. RFC 8176, authentication method reference values: https://www.rfc-editor.org/rfc/rfc8176.html.

**OWASP.** Authorization, including deny-by-default and per-request checks: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html. Authentication: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html. Session management, including cookie attributes and server-side invalidation: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html. Broken Access Control: https://owasp.org/Top10/A01_2021-Broken_Access_Control/.

**SMART on FHIR.** App Launch overview: https://hl7.org/fhir/smart-app-launch/. Launch and authorization: https://hl7.org/fhir/smart-app-launch/app-launch.html. Scopes and launch context: https://hl7.org/fhir/smart-app-launch/scopes-and-launch-context.html. Backend Services: https://hl7.org/fhir/smart-app-launch/backend-services.html. This day adds no SMART implementation. The pages are the hospital-industry neighbour of today's session.

**FHIR versioning and JSON.** R4 versions: https://hl7.org/fhir/R4/versions.html. R5 versions: https://hl7.org/fhir/versions.html. R4 JSON, unknown properties: https://hl7.org/fhir/R4/json.html. R5 JSON: https://hl7.org/fhir/R5/json.html. Older compatibility guidance, ignore unknown unless modifier: https://www.hl7.org/FHIR/2017Jan/compatibility.html. US Core must-support: https://www.hl7.org/fhir/us/core/must-support.html. US Core general requirements: https://www.hl7.org/fhir/us/core/general-requirements.html.

**OpenAPI, JSON Schema, and generated clients.** OpenAPI 3.0.4: https://spec.openapis.org/oas/v3.0.4.html. OpenAPI 3.1.1: https://spec.openapis.org/oas/v3.1.1.html. JSON Schema objects, required, and additionalProperties: https://json-schema.org/understanding-json-schema/reference/object. OpenAPI Generator: https://openapi-generator.tech/ and https://openapi-generator.tech/docs/usage/. Breaking-change direction: https://testingapis.com/learn/contract-testing/breaking-changes/ and https://www.oasdiff.com/docs/breaking-changes.

**Martin Fowler, Tolerant Reader.** https://martinfowler.com/bliki/TolerantReader.html. Hohpe and Woolf remain the citation for enterprise integration patterns more generally. Fowler named this consumer rule.

The course frames remain the local standard. Sign-in answers who is asking. Authorization answers which actions may proceed. A tool result beats a fluent sentence. Degrade safely: status may still work when booking waits. Clinical urgency stays with a clinician.

Later Week 2 mornings will bring more of the systems the cluster actually runs. A generated client and an honest session are the ground those feeds will stand on. Booking can wait. A write through yesterday's contract is a write the hospital cannot defend.
