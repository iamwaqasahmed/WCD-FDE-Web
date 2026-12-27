# T22 — Domain modeling and ontology

This topic is about **the objects a client already runs, and the words those objects hide behind**. The decision it trains is: which objects, properties, and relationships the engagement will treat as real; which local definitions stay local; which mapping is allowed; and which shared noun stays unjoined until a written definition exists.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **domain model** is a written set of objects, properties, and relationships that a named operation is willing to treat as true for a named purpose. An **ontology**, in the working sense this topic uses, is that model made explicit: the names, the definitions, the allowed values, the links, and the rules that keep two systems from treating one word as one thing.

When two systems both say *customer*, *case*, or *patient*, you decide whether those words name the same object. You write the object, the grain, the identifier, the owner of the fact, and the mapping if the objects differ. You refuse a join, a count, a retrieval index, or an assistant answer that treats a shared label as a shared object. Evidence that would change the decision is a written definition from the system that holds the fact, a grain that survives a sample of rows, and a count that still agrees after the unit is named.

Thomas Gruber's 1993 paper, *A Translation Approach to Portable Ontology Specifications*, defined an ontology as an explicit specification of a conceptualization: the objects, concepts, and relationships presumed to exist in an area of interest. This topic keeps that definition at working depth. The FDE needs a specification a later engineer, a contact-center supervisor, and a warehouse owner can all read, and that a join can obey.

A domain model is a decision artifact. A diagram that lists every table in the estate is an inventory. The model names the objects the current outcome needs, the properties those objects carry, the relationships that may be traversed, and the local meanings that stay behind a mapping.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client and leaves a path the client can run. That path almost always crosses more than one system of record. Each system grew a vocabulary that fitted its own work. The CRM stored anyone who called. The policy system stored the party who signed. The claims system stored the party who filed. The contact center stored a ticket. The warehouse stored a row whose column was still named `customer_id` because that was the export name ten years ago.

If the engineer treats those columns as one object, later work inherits the collapse. A waitlist counted in rows disagrees with the people who wait. A retrieval index cites a document about a "case" that the contact center never opened. An assistant greets a caller as the policyholder because the CRM row used that word. A board figure of "open cases" mixes complaints, claims, and conversations. Identity resolution then tries to match rows that were never the same kind of thing.

[T14](T14-workflow-mapping.md) taught you to map the work and the human decisions. [T19](T19-systems-of-record.md) taught you to keep each fact with the system that holds it, and to name the clock. Domain modeling sits between those two topics. The workflow tells you which decisions need which facts. The system of record tells you where a fact lives. The domain model tells you **what kind of thing** that fact is about.

Week 3 asks who counts as one person. Week 4 asks remaining systems to join and a proposal the client can run. Those jobs need a unit, and objects that still mean the same thing after the engineer leaves.

Public vendor platforms sometimes sell an "ontology" as a product surface. Palantir Foundry's public documentation is one such example. This topic is vendor-neutral. A product can store a model the client has already agreed. This course is not a certification track for any vendor ontology.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define an object, a property, a relationship, a grain, and an identifier, and keep a row, a local record, and a real-world object as three different things.
2. Write a domain model for a named purpose: objects the outcome needs, properties those objects carry, relationships that may be traversed, and non-goals the model will not cover.
3. Detect conflicting definitions of *customer*, *case*, or *patient* across systems, and write each local definition beside the system that holds it.
4. Choose among four honest responses to a conflict: keep the local models and map them; split one overloaded word into two objects; promote one definition as the engagement object and translate the others; or refuse the join until an owner writes the definition.
5. Name the system of record for each object and each property, and refuse a warehouse column or a dashboard label as that owner.
6. Distinguish a type from an instance, an identifier from the object it points at, and a relationship from a shared string.
7. Write a mapping note that a later engineer can apply: source object, target object, grain, allowed join, forbidden join, and the evidence that would retire the mapping.
8. Use Palantir's public ontology vocabulary as one published example of objects, properties, and links, without treating that product as the method or as a certification.
9. Produce a domain note that a client owner can sign: purpose, objects, conflicts found, mappings, refused joins, and open definitions.
10. Transfer the same method to a later client whose nouns are different and whose conflicts have the same shape.

## 4. Prerequisites

Read these topics first.

- [T14 — Workflow mapping and human decisions](T14-workflow-mapping.md). You need the path of work, the named human steps, and the facts each step consumes. A domain model that ignores the workflow becomes a catalog of tables. A workflow that ignores the objects becomes a diagram of boxes with unnamed payloads.
- [T19 — Systems of record, clocks, and lineage](T19-systems-of-record.md). You need the owner of each fact, the clock that fact uses, and the difference between a system of record and a mart or a slide. A domain model that cannot name the owner of an object is a glossary. A system-of-record note that cannot name the object is a list of databases.

You should already be able to separate a **claim**, a **request**, and a **fact**. You should already know that a **system of record** holds the fact, and that a number on a slide is a claim until that system prints it. You should already know that a **baseline** is the simple score a heavier method has to beat. Those course words keep their course meanings here.

Identity resolution is a later topic, [T21](T21-identity-resolution.md). Matching two rows is honest only after the model has said what kind of thing those rows claim to be. This topic writes the unit. T21 decides whether two records of that unit are the same instance.

## 5. Mental model

Hold eight objects apart.

An **object type** is the kind of thing the operation talks about: a person, a policy, a claim, a conversation, a clinic encounter. An **object** is one instance of that type. A **property** is a characteristic of an object: a status, a start date, a loss date. A **property value** is the value on one instance.

A **relationship** is a named link between two objects, with a direction and a cardinality: a claim *is filed under* a policy; a conversation *concerns* a claim. A relationship is a fact with an owner. A shared identifier string is a candidate for a link.

A **grain** is the unit one row, one event, or one count is about. A claims table whose grain is "one claim" cannot be counted as "one customer" without a written path from claim to customer.

An **identifier** is a field that often points at an object. Identifiers collide, get reused, change, and get copied into systems that do not own them. The identifier is evidence. The object is the thing.

A **bounded context**, in Eric Evans's *Domain-Driven Design*, is the explicit boundary inside which a model and its language apply. The claims desk and the contact center can both be competent and still mean different things by *case*.

A **mapping** is a written translation from one local object to another, or from a local object to the engagement object. A mapping names grain, allowed joins, forbidden joins, and the owner who accepted the translation.

If those eight collapse, later work inherits the collapse. A count of customers becomes a count of CRM rows. An identity job merges a subscriber and a dependent because both rows carried the household phone.

```
  Local system A          Mapping           Engagement object
  "customer" = caller  ----------------->  Person who called
  Local system B                           (for this contact metric)
  "customer" = policyholder ------------>  Party who signed
                                           (for this premium metric)

  Shared label "customer" is a collision until the purpose names the object.
```

The diagram is the whole mental model. Purpose first. Local definition second. Mapping third. Join last.

## 6. Decision rules

Use these rules in order. Defend them in a design review.

**Name the purpose before you name the objects.** A model for "open cases this week" needs a different grain from a model for "pay this claim." Write the decision the model must support. Objects the decision does not need stay out, with the reason.

**Collect nouns from the floor and from each system of record.** The sponsor's vocabulary is a claim. The clerk's vocabulary is evidence of the work. The schema is evidence of what the system stores. Keep all three until the definitions are written.

**Treat a shared label as a collision until the definitions agree.** *Customer*, *case*, *patient*, *member*, *account*, *file*, and *ticket* are frequent collisions. If the definitions differ, the words name different objects until a mapping says otherwise.

**Keep type, instance, identifier, and row apart.** A table of patients is a recording of patients. A medical record number points at a person. A CRM row records a contact. A count without a unit is a claim.

**Name the grain of every count, join, and training row.** Write "one X per row" beside the extract. If the grain cannot be written, the extract is not ready for a metric, a match, or a model.

**Name the system of record for each object and each property that the outcome uses.** Status may live in claims while the caller's phone lives in CRM. A property copied into a warehouse remains owned by the source that wrote it, unless the client has named a new owner.

**Write relationships with cardinality and owner.** "A claim belongs to a policy" is a relationship. "These two tables both have `policy_no`" is a join candidate. Confirm the relationship on a sample of rows, including the rows that fail the join.

**Prefer a mapping over a forced enterprise rename.** Local systems may keep their words. The engagement writes the translation.

**Split an overloaded word when one system uses it for two objects.** If the contact center's *case* sometimes means a conversation and sometimes means a complaint file, the model writes two objects. A single column that stores both is a data-quality finding for [T20](T20-data-quality-pipelines.md).

**Refuse a join that treats two definitions as one object.** Write the refused join, the harm it would cause, and the evidence that would allow a later join.

**Leave identity matching until the unit is written.** Two rows can be matched as people only after the model has said that the rows claim to be people. Matching a subscriber row to a dependent row because the phone agrees is an overlay of two objects.

**Treat a vendor ontology product as a store, after the definitions exist.** Palantir Foundry's public pages describe object types, properties, link types, and action types. Those pages are a published example of the same three nouns. They store a configuration. They are not a course credential.

**Change the model when the purpose, the owner, or a sample of rows changes the definition.** A model is in force for a named window. A draft model is a draft. An unsigned mapping is a proposal.

## 7. Foundations at working depth

### Objects, properties, and relationships

An **object** is something the operation needs to identify, count, retrieve, or decide about. People, organizations, agreements, events, documents, places, and work items are common families. If two instances can be confused in the work, they need identity. If a decision waits on a fact about the thing, the thing is an object. If the thing is only a value on another thing, it is a property.

A **property** belongs to one object type. `claim.status` belongs to a claim. `person.phone` belongs to a person, with a clock and a consent rule if the phone is a contact. A property copied onto a second object is a denormalized convenience. The model still names the owner. Palantir's public property documentation makes the same distinction in product language: a property is the schema of a characteristic, and a property value is the value on one instance.

A **relationship** connects objects. Write the name a practitioner would say: *filed by*, *covers*, *concerns*, *supersedes*, *replaces*, *member of*. Write cardinality: one policy may have many claims; one conversation may concern zero or one claim. Write the owner of the link. A warehouse join that reconstructs a link is a derived fact. Lineage still points at the owners.

W3C OWL, in the OWL 2 Primer, uses a related vocabulary: classes, individuals, object properties that link individuals, and datatype properties that assign values. SKOS models concepts and broader, narrower, and related links. ISO 25964 does similar work for thesauri. An FDE engagement rarely needs to publish OWL. It does need the distinctions those standards keep: a class is a type, an individual is an instance, a link between things is a relationship, and a value on a thing is a property.

### Grain, identity, and the overloaded noun

Grain is the most common modeling failure in operational data. A warehouse extract named `cases` may hold one row per status change. A contact-center extract named `cases` may hold one row per conversation. A complaints extract named `cases` may hold one row per regulatory file. Summing the three extracts produces a number with no unit.

Identity is the second failure. An identifier is a property that a system uses to point at an object. A person may hold a CRM contact id, a policyholder number, a member number, a clinic number, and a portal login. Those identifiers are properties of local records. The person is the object. [T21](T21-identity-resolution.md) teaches the matching rule. Matching is legal only inside one object type, under a written definition of that type.

The overloaded noun is the third failure. Three words appear on almost every client estate.

**Customer.** In a CRM, *customer* often means anyone with a contact record. In a policy system it often means the party who signed. In billing it often means the party who pays. In a portal it often means the login. A brokered market may mean the broker's client. A health-benefits administrator may call the employer the customer and the covered person the member. A count of customers is a claim until the purpose names which object is being counted.

**Case.** In a contact center, *case* often means a conversation or a ticket. In claims, *case* may mean a complaint, a recovery file, or a fraud review, while the work item is a *claim*. In a clinic it may mean an encounter, an episode, a referral, or a social-work file. In a permit desk it may mean an application. The word travels. The grain does not.

**Patient.** HL7 FHIR R5 defines Patient as demographics of an individual receiving care, and states that each organization generally maintains its own Patient record, so one person may appear in multiple Patient resources. Encounter is an interaction; Appointment is the planned activity. Coverage separates subscriber, policyholder, and beneficiary. A clinic EHR may mean the person receiving care. Billing may mean the guarantor account. The contact center may mean the caller. An insurer may mean the member. A portal may mean the login. A clinician assigns urgency; an assistant does not triage. The modeling job is the unit and the owner.

### Bounded contexts and mappings

Evans's bounded context is the right professional frame for a multi-system client. Inside the claims context, *claim* has a claims meaning. Inside the contact-center context, *case* has a contact-center meaning. The FDE writes the boundary, the local definitions, and the mapping the current outcome needs.

A mapping has a direction and a purpose. "For the open-work metric, a contact-center case maps to a conversation, and a conversation maps to a claim only when the conversation record carries a claim identifier that the claims system confirms." That sentence can be applied. "Cases are joined to claims on customer id" leaves the objects unnamed.

Some mappings are one-to-one, one-to-many, conditional, or forbidden. Mapping a caller to a patient is forbidden when the caller may be a relative, a broker, or a driver who is not the covered person. The contact path may still use the caller's phone. The care or coverage path uses the person the system of record names.

An **anti-corruption layer**, also from Evans, is a translation that keeps one context from importing another context's model by accident. In FDE work the layer is often a small note and a small transform: read the source fields, emit the engagement object, keep the source identifier, and keep the source's overloaded word out of the engagement store.

### What a working ontology contains

For this course, a working ontology for an engagement contains six parts.

1. **Purpose.** The decisions the model serves.
2. **Object types.** Name, definition, grain, identifier policy, system of record.
3. **Properties.** Name, definition, type, allowed values, owner, clock, sensitivity.
4. **Relationships.** Name, ends, cardinality, owner, required or optional.
5. **Local aliases and mappings.** Each system's word, each system's definition, the translation, the forbidden translation.
6. **Non-goals and open definitions.** Objects left out, words still unsigned, evidence that would close them.

That list is enough to brief a warehouse owner, a contact-center supervisor, and a later engineer. A larger enterprise ontology can grow from it.

### Palantir's public ontology as one example

Palantir's public Foundry documentation describes an Ontology as a categorization of the world and, in that product, as a digital twin of an organization. The public core-concepts page names four building blocks. An **object type** defines an entity or event. A **property** defines a characteristic. A **link type** defines a relationship between two object types. An **action type** defines a set of changes a user can take. The same page maps those ideas onto datasets: object type to dataset, object to row, property to column, link type to join.

That mapping is a useful teaching picture, and a warning. A dataset row is a recording. An object is the real-world instance the recording claims to describe. If the dataset grain is wrong, the object type inherits the wrong grain. If two datasets use `customer_id` for different objects, a link type built on that column joins unlike things. The product stores the model the implementer configured. The FDE still decides whether the configuration matches the client's work.

This course cites Palantir because the public pages are clear, and because Palantir's original FDE writing is already part of the profession cluster. Other estates will store the same model in a warehouse schema, a FHIR profile, an OpenAPI document, a data catalog, or a signed glossary. Foundry is one public example. This topic is not a product comparison and not a certification track.

### Properties, hidden relationships, and model size

A property is rarely a naked value. `status` needs allowed values and the system that may write them. `loss_date` needs a calendar and a zone. `specialty` on a clinic code may be a Type 2 as-of fact. [T19](T19-systems-of-record.md) already taught clocks and lineage. Domain modeling adds the object the clock belongs to. A wait that starts at "case opened" is undefined until *case* is defined. Sensitivity is also a property of the model: a person's name and phone may be identifying. [T54](T54-privacy-deletion.md) carries deletion and residency.

Three patterns hide relationships inside columns. A **status history** stored as the current status only loses the event objects. A **party role** stored as a single `customer_id` loses the role: the same person may be caller, policyholder, claimant, driver, and beneficiary. The model writes Person, then Role-on-Claim, Role-on-Policy, and Role-on-Conversation. A **document** stored as a case note loses the document object. [T25](T25-documents-bilingual.md) carries the document work. The domain model says which object the document is about.

The smallest model that can support the current outcome is the right size. A count of open claims needs Claim, Policy, the relationship between them, status, clock, and the local aliases that would otherwise pollute the count. A weak engineer models the whole estate because the estate is there. A strong engineer models the objects the decision needs, writes the collisions that would corrupt that decision, and leaves a non-goal for the rest.

## 8. Worked example on a parallel case

Qasr Mutual is an invented regulated insurer. It writes motor and household policies, runs a broker channel, operates a contact center, and administers a small health-benefits book for two employer groups. Nothing in this example is a real policyholder, a real patient, or a real claim. The skill is the skill a later client will need: write the objects, catch the colliding nouns, and refuse the join that would make a board figure fluent and false.

### The claim on the slide

On a Sunday morning the operations director asks the embedded team for one number by Tuesday: **open cases**. The weekly pack already prints 3,180. The contact-center lead says the floor has "about three thousand customers waiting on cases." The claims lead says the open-claim count is 1,142. The complaints officer says 46 files are open with the conduct team. The health-benefits lead says 220 members have an open authorization. A warehouse analyst offers to union the four extracts on `customer_id` and "deduplicate."

The director's sentence is a claim. The printed 3,180 is a claim. The team's request is to name the unit, open the systems of record, and write the model the Tuesday figure will use.

### Local definitions, collected from the floor and the schemas

The team sits with each owner and writes the local sentence.

| System | Local word | Local definition, as the owner wrote it | Grain of the open extract |
| --- | --- | --- | --- |
| Deskline | case | One conversation ticket | One row per ticket |
| Deskline | customer | Anyone with a contact record, including brokers and relatives | One row per contact |
| Polis | customer | The policyholder named on the policy | One row per policyholder party |
| Adjura | claim | One notified loss under one policy | One row per claim |
| Conduct | case | One conduct file, which may cite several claims | One row per conduct file |
| Coverly | member | A person covered under an employer group | One row per covered person |
| Coverly | patient | The member named on a provider invoice | One row per invoice person |
| Coverly | case | An authorization request | One row per authorization |
| Mart | customer_id | Identifier copied from whichever extract loaded last | One row per loaded party key |
| Mart | open_cases | Union of Deskline, Conduct, and Coverly open rows | One row per source open row |

The warehouse union is how 3,180 appeared: 2,714 Deskline tickets, 46 Conduct files, and 220 Coverly authorizations. The union counted source rows. It also dropped 200 Deskline tickets whose `customer_id` was blank, then a later cleanup added them back under a synthetic key, so two prints from the same morning disagreed by 200. Claims never entered the union, because Adjura's extract used `claim_id` rather than `case_id`. The pack still titled the tile **open cases**.

### Sample rows that break the shared label

The team pulls a small, purpose-limited sample, with identifiers replaced in the working note.

**Row set A — one motor loss, four Deskline tickets.** A policyholder, a broker, the other driver, and a repair shop each called. Deskline opened four cases. Adjura opened one claim. Polis still shows one policyholder. A Deskline count counts conversations. An Adjura count counts losses. Both can be honest. The tile that adds them has no unit.

**Row set B — one household, three "customers."** The CRM holds a contact for the policyholder, a contact for the adult child who called, and a contact for the broker. Polis holds one policyholder. Coverly holds the policyholder as subscriber and the adult child as a dependent member. A join from the child's Deskline ticket to Coverly on `customer_id` misses, because Coverly's key is the member number. A join on phone matches the household and would attach the child's authorization conversation to the parent's motor claim if the model treated phone as identity.

**Row set C — one health authorization, two "patients."** A provider invoice names the dependent member. Coverly's `patient` column carries that member number. The Deskline ticket was opened by the subscriber. The health lead's "220 patients waiting" counted authorizations. The invoice feed counted invoice persons. A clinician at the provider assigns clinical urgency. The insurer's authorization desk assigns a coverage decision. The model keeps Member, Authorization, Invoice, and Conversation as four objects.

**Row set D — a conduct file that cites two claims.** Conduct opened one case after a complaint about delay. The file cites two Adjura claims from the same household. Treating Conduct `case_id` as Adjura `claim_id` fails. Treating them as the same *case* object merges a complaint with a loss.

### The engagement model for the Tuesday figure

The director's decision, once written down, is narrower than the slide. The Tuesday pack needs named figures, each with a unit.

1. Open claims: Adjura claims whose status is in the open set the claims policy names.
2. Open conversations: Deskline tickets whose status is open, counted as conversations.
3. Open conduct files: Conduct files whose status is open.
4. Open authorizations: Coverly requests whose status is open, owned by Coverly because the health book is a different operation.

The pack may show all four. The pack adds none of them into one *open cases* tile.

The engagement objects for this outcome:

| Object | Definition for this outcome | Grain | System of record |
| --- | --- | --- | --- |
| Person | One human being | One person | Local records remain; identity is a later job |
| Policyholder | Party Polis names on a policy | One party role on one policy | Polis |
| Contact | A Deskline contact record | One contact | Deskline |
| Conversation | One Deskline ticket | One ticket | Deskline |
| Claim | One Adjura notified loss | One claim | Adjura |
| Conduct file | One Conduct complaint file | One file | Conduct |
| Member | One Coverly covered person | One member | Coverly |
| Authorization | One Coverly authorization request | One request | Coverly |
| Invoice | One provider invoice | One invoice | Coverly invoice feed |

Person is in the model because later identity work will need it. Tuesday leaves local records uncollapsed.

### Relationships, forbidden joins, and the mapping

Allowed traversals: Conversation *opened by* Contact (Deskline); Conversation *concerns* Claim only when Adjura confirms the claim identifier; Claim *filed under* Policy (Adjura, confirmed against Polis); Conduct file *cites* Claim, zero to many (Conduct); Authorization *for* Member (Coverly); Invoice *names* Member (Coverly).

Forbidden traversals: Contact *is* Policyholder on identifier equality alone; Conversation *is* Claim; Conduct file *is* Claim; Authorization *is* Conversation; Invoice `patient` *is* Deskline `customer`; Mart `customer_id` *is* Person.

Mapping the warehouse analyst can apply: Deskline `case` → Conversation; Conduct `case` → Conduct file; Coverly `case` → Authorization; Adjura `claim` → Claim; Deskline `customer` → Contact; Polis `customer` → Policyholder; Coverly invoice `patient` → Member after the member number is confirmed; Mart `customer_id` maps to nothing until the source system is named; Mart `open_cases` is retired.

### What the Tuesday pack prints

The pack prints four figures, each with unit, owner, clock, and window.

- Open claims: 1,142. Unit: claim. Owner: Adjura. Clock: status as of 06:00 Sunday, Asia/Riyadh. Window: current open set.
- Open conversations: 2,714. Unit: conversation. Owner: Deskline. Same clock and window.
- Open conduct files: 46. Unit: conduct file. Owner: Conduct.
- Open authorizations: 220. Unit: authorization. Owner: Coverly.

The pack also prints the retired 3,180 as a warehouse union of unlike rows, with the 200 blank-key repair named as a second defect. The director can still ask for a single operational picture. The picture is a small table of named counts.

### What would change the model

The model would change if Conduct's written policy said that a conduct file *is* the claim, and Adjura agreed. The sample shows two claims on one file. It would change if the Tuesday decision were "how many people are waiting," which would require a Person object, a matching rule, and a definition of waiting. It would change if Coverly's invoice `patient` were redefined as the subscriber. The sample shows member numbers of the person who received the service.

### A second collision, same skill: patient across a clinic estate

The same method applies when the nouns change. In a private clinic group, the EHR may define *patient* as the person receiving care, with one local record per site. Billing may define *patient* as the guarantor account. The portal may define *patient* as the login, which a parent may hold for a child. The contact center may define *patient* as the caller. The FDE writes those local definitions, keeps Encounter as the interaction, keeps Appointment as the planned visit, and refuses a wait counted in portal logins. Identity matching across clinic numbers is a later job. Urgency stays with a clinician.

## 9. Judgment under client constraints

Clients rarely offer a quiet week to remodel the estate.

**Time.** A Tuesday pack does not wait for an enterprise ontology program. Write the smallest model that makes the current figure honest. Record the collisions you did not resolve.

**Local language.** The floor will keep saying *case*. Keep the local word in the mapping table. Use the engagement word in the pack, the metric, and the new store.

**Political ownership.** The contact-center lead may want the 3,180 tile because it makes the floor look busy. Politics can explain why a tile survived. The unit still decides the figure. Write the four counts.

**Vendor pressure.** A platform vendor may offer to "load the ontology this week." Loading is useful after the definitions exist. Loading first stores the warehouse's overloaded columns as object types. Ask the vendor to map to the signed model. A successful load is evidence that tables moved.

**Privacy and zone.** A modeling sample uses the smallest set of rows that can break a definition. Identifying fields stay in the zone the client named. The working note can replace identifiers.

**Legacy identifiers.** A warehouse key copied from "whichever extract loaded last" stays a warehouse key. Keep the source system on every warehouse row the mapping reads. If lineage is missing, the mapping stops, and [T19](T19-systems-of-record.md) is the repair.

**Human decisions.** A claim stays open until an adjuster changes status. An authorization stays open until a coverage officer decides. The model records the object and the owner of the status write. [T14](T14-workflow-mapping.md) still holds: a named person owns the irreversible step.

**What you refuse.** You refuse a summed tile of unlike units, a join on a shared label, a vendor load as a substitute for definitions, a person count invented from contact rows, and an assistant answer of "your case" when the retrieval hit a conversation and the caller asked about a claim. You refuse to sign a model the system owners have not seen.

**What would change your refusal.** A written definition, in force, from the owner, that two local words name the same object at the same grain, plus a sample of rows that obeys that definition.

## 10. Where this appears in an FDE engagement

Domain modeling appears whenever the engagement crosses a noun that more than one system uses.

**Discovery.** Write each noun beside the speaker's definition and the system's definition. [T13](T13-discovery-interviews.md) teaches the interview.

**Workflow mapping.** A step that "updates the case" is undefined until the case object is named. The workflow map and the domain note should use the same engagement words.

**Systems of record.** Each object and each outcome-critical property needs an owner. A mart can serve a count after the grain is named.

**Measurement.** A baseline needs a unit. "Open cases" is a claim. "Open claims, Adjura, status set S, clock C" can be a baseline. [T16](T16-baselines-measurement.md) carries the measurement design.

**Identity.** Matching rows is a later job. The identity rule needs the object type. A matching job that starts from a union of customers, members, and patients will manufacture overlays.

**Documents and retrieval.** If *case* is overloaded, a query about a claim can retrieve a conversation note. Permission-aware retrieval still needs the object the document is about.

**Integration.** A `case.updated` event is a contract only after *case* is defined. Schema compatibility cannot repair a noun collision. [T39](T39-enterprise-integration.md) and [T40](T40-events-idempotency.md) assume the payload's object is named.

**Assistants and tools.** A tool that "looks up the customer" needs the object and the identifier policy. [T35](T35-tools-workflows-agents.md) carries tools. The tool contract inherits the domain model.

**Handover.** The client can run the system after the engineer leaves only if the objects, mappings, and refused joins are written down.

**Al-Waha as rehearsal, without answers.** The course client is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha's patient, referral, case, and waitlist objects for the cluster's files. Ask the transferable questions of those files: which noun is overloaded, which system holds each local definition, what the grain is, which join would treat two objects as one, and which count would change if the unit changed.

**Weeks 5 and 6.** A real-client discovery will meet new nouns. The method stays: purpose, local definitions, grain, owner, mapping, refused join, signed note.

## 11. Failure modes

**The glossary with no grain.** Definitions of customer, case, and patient are written, and nobody writes what one row is. The warehouse still unions unlike extracts.

**The enterprise rename.** The team declares that *case* now means claim, and leaves the source systems unchanged. The floor keeps the old word. The rename created a fourth dialect.

**The identifier join.** Two tables share a column name, so the team joins them. The Qasr phone join that attaches a child's authorization to a parent's motor claim is this failure.

**The person count from contact rows.** Customers waiting are counted as CRM contacts. Brokers, relatives, and duplicate contacts inflate the figure.

**The vendor ontology as the model.** Tables are loaded into a product that uses object, property, and link, and the load is treated as agreement. The colliding nouns survived, now with friendlier screens.

**The silent FHIR import.** Every local *patient* field is mapped to FHIR Patient because the resource exists. Billing guarantors, portal logins, and callers become Patient resources.

**The identity job that starts too early.** Rows are matched before the unit is written. A subscriber and a dependent merge. Later evaluation scores the overlay as a person.

**The assistant that speaks the overloaded noun.** The assistant says "your case is open" after retrieving a Deskline ticket, while the caller asked about a claim payment.

**The metric that adds unlike opens.** The board tile sums conversations, conduct files, and authorizations. Claims stay invisible because the extract used `claim_id`.

**The model that lives in the visiting team's heads.** The Tuesday pack is corrected once, by hand. No mapping note is left. The next warehouse refresh rebuilds 3,180.

**The unbounded model.** The team models every table. The Tuesday figure is still unsigned.

**The healthcare collapse.** Caller, member, patient, and login are treated as one person because the estate is clinical. A parent portal login receives another person's operational status. Keep the objects apart. Keep urgency with a clinician.

## 12. Field checklist

Use this list on a client morning. Tick only what you can point at.

1. The purpose of the model is written as a decision, with a date and an owner.
2. Each outcome-critical noun is listed with the speaker who used it and the system that stores it.
3. Each local definition is confirmed by the owner, or marked unconfirmed.
4. Grain is written for every extract the outcome will count or join.
5. Object types are named, with identifier policy and system of record.
6. Properties the outcome uses have owner, type, allowed values, and clock where time matters.
7. Relationships have names, cardinality, and owner. A sample of rows has been read, including failed joins.
8. Colliding labels are listed: *customer*, *case*, and *patient* where those words appear, plus cousins such as *member*, *account*, *ticket*, or *file*.
9. Mappings name source object, engagement object, allowed join, and forbidden join.
10. Refused joins are written, with the harm and the evidence that would reopen them.
11. Counts and metrics name the unit. Unlike units stay on separate lines.
12. Identity matching has started only inside one object type.
13. A vendor tool, if used, stores the signed model. The signed note remains the definition.
14. Sensitivity and zone are noted for identifying properties. The sample is minimized.
15. Non-goals and open definitions are listed, with the evidence that would close each open item.
16. A client owner can read the note and apply it without the author in the room.

## 13. Artifact or evidence

The learner should be able to produce a **domain note** of one to three pages. The note is the evidence that the decision was made. It contains the following parts.

**Purpose.** The decision the model serves, the date, and the owner who will use the figure or the path.

**Objects.** A table of engagement object types: definition, grain, identifier policy, system of record.

**Local aliases.** A table of each system's word, the owner's definition, and the engagement object it maps to, or the word *unmapped*.

**Properties and relationships.** Only those the purpose needs. Owner and cardinality included.

**Collisions found.** The shared labels, the conflicting definitions, and the sample rows that broke the shared label. Identifiers in the note are replaced.

**Mappings and refused joins.** Allowed translations, forbidden translations, and the harm each refusal avoids.

**Counts or contracts that changed.** The figure, extract, event, tool, or retrieval rule that now names the unit.

**Open definitions and non-goals.** Unsigned words, objects left out, and the evidence that would change the model.

**Sign-off line.** The system owners who confirmed local definitions, and the sponsor who accepted the units of the figures.

A diagram may accompany the note. The tables remain the artifact. A warehouse query that prints four named counts is supporting evidence that the mapping was applied. A later engineer should be able to refuse the same bad join from the note alone.

## 14. Course lookup

Open this topic when a morning needs objects, colliding nouns, or a unit for a count.

- **Week 3 Day 01.** That morning's work sits on data, identity, labels, and synthetic samples. Before a row can be treated as a person, a letter, or a label, the unit has to be named. Open this topic when a file, a board sentence, or a system uses *patient*, *person*, *member*, or *case* and the grain is not yet written. The day's lab still owns the cluster's files.
- **Week 4 Day 05.** That morning connects remaining systems and asks for a proposal the client can run. Warehouse figures, contact-center handoff, HR events, and success metrics all fail if the objects and clocks are unnamed. Open this topic when a remaining join, a screen pop, or a proposal metric uses a noun that more than one system stores. The day's files still own the ranking and the proposal.

The [course map](course-map.md) lists the topics each day typically needs. The lecture chapter still comes first. The lab still comes after the lecture.

## 15. Review, transfer, and further reading

### Review questions

1. A warehouse tile prints "open cases: 3,180" from a union of tickets, conduct files, and authorizations. What is the unit of that figure?
2. Deskline defines *customer* as anyone with a contact record. Polis defines *customer* as the policyholder. Which objects do you write, and which join do you refuse?
3. Why is a shared column name weak evidence of a relationship? Give one sample-row pattern that would expose a false join.
4. Coverly's invoice feed uses *patient* for the member who received the service. Deskline's ticket was opened by the subscriber. Which objects stay apart?
5. What does a mapping note contain that a glossary lacks?
6. Why is a successful Palantir-style load weak evidence that the client's nouns agree?
7. When may identity matching start, and what overlay does an early match across subscriber and dependent rows create?
8. A sponsor asks for one number of people waiting. The ready extracts are contact rows and open tickets. What do you print?
9. Which parts of a domain note make handover possible after the visiting engineer leaves?
10. FHIR Patient is maintained per organization. What modeling sentence follows, before any matching rule is written?

### Transfer prompt

Take a client you have not modeled. It may be a permit desk, a spare-parts catalog, a benefits portal, or a clinic group. Write a one-page domain note for one decision that currently depends on a colliding noun. Include purpose, local definitions, grain, objects, one allowed mapping, one refused join, and the figure or tool contract that changes. Use that client's names. Leave Al-Waha files closed. If the note cannot name the system of record for each object, the note is unfinished.

### Further reading

Public sources, summarized. Prefer the primary pages. Product pages date.

- Thomas R. Gruber, *A Translation Approach to Portable Ontology Specifications*, 1993. Ontology as an explicit specification of a conceptualization. https://tomgruber.org/writing/ontolingua-kaj-1993/
- Eric Evans, *Domain-Driven Design Reference*, 2015 booklet. Bounded context, ubiquitous language, and the warning that model expressions have meaning in context. https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf
- Palantir Foundry public documentation, *Core concepts* of the Ontology: object types, properties, link types, action types, and the dataset analogy. One published product example, not a course credential. https://www.palantir.com/docs/foundry/ontology/core-concepts
- Palantir, *Object types*, *Properties*, and *Link types* overview pages. https://www.palantir.com/docs/foundry/object-link-types/object-types-overview
- W3C, *OWL 2 Web Ontology Language Primer*. Classes, individuals, object properties, datatype properties. https://www.w3.org/TR/owl2-primer/
- W3C, *SKOS Simple Knowledge Organization System Primer*. Concepts and broader, narrower, and related links. https://www.w3.org/TR/skos-primer/
- HL7 FHIR R5, *Patient*. Demographics of an individual receiving care; records maintained per organization. https://www.hl7.org/fhir/patient.html
- HL7 FHIR R5, *Encounter* and *Coverage*. Encounter as an interaction; Coverage as subscriber, policyholder, and beneficiary kept apart. https://www.hl7.org/fhir/encounter.html and https://www.hl7.org/fhir/coverage.html
- ISO 25964 and NISO's overview of thesaurus structure and SKOS alignment. https://www.niso.org/schemas/iso25964

Nearby topics: [T19](T19-systems-of-record.md) for owners and clocks; [T21](T21-identity-resolution.md) for matching after the unit is written; [T20](T20-data-quality-pipelines.md) for grain defects and contracts; [T14](T14-workflow-mapping.md) for the decisions the objects serve; [T39](T39-enterprise-integration.md) for payloads that must name the object they carry.

## 16. Instructor slide spine

Keep slides lean. One idea each. Do not paste this topic onto the slides.

1. **The decision.** Which objects are real for this purpose, and which shared noun stays unjoined until a definition exists.
2. **Three nouns.** Object, property, relationship. Grain and identifier beside them.
3. **Shared label, different object.** *Customer*, *case*, *patient* as frequent collisions.
4. **Purpose first.** The Tuesday figure names the decision. The model follows.
5. **Local definitions.** Floor sentence, schema sentence, owner. All three stay visible.
6. **Qasr Mutual tile.** 3,180 as a union of unlike rows. Four named counts replace it.
7. **Sample rows break the join.** Four conversations, one claim. Subscriber ticket, dependent invoice.
8. **Mapping, then local words.** Local words stay. Engagement words serve the metric and the new store.
9. **Refuse the join.** Write the harm and the evidence that would reopen it.
10. **Palantir as one public example.** Object, property, link. A store after the definitions. Outside any certification track.
11. **Identity waits.** Match only after the unit is written. T21 comes after T22.
12. **Handover artifact.** Domain note: purpose, objects, aliases, mappings, refused joins, open definitions.
13. **Course lookup.** Week 3 Day 01 needs the unit. Week 4 Day 05 needs named objects on remaining joins. Labs keep the answers.
14. **Transfer.** New client, new nouns, same method. Purpose, grain, owner, mapping, refused join.
