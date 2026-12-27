# Sign-in is not permission

## The letter

Sunday after steering, Karim opened a second slice of the development grant: sign-in. The thin path could already fetch a status for a coordinator who sat inside the workspace. A patient could not. A staff member on Maha’s floor could not. G2, if steering closed it, would still leave the path inside a room. G3 would ask for a named service. Before either gate could mean anything on a Monday, the path had to know who was asking.

[[dossier:rania|Rania Qasim]]

[[dossier:karim|Karim]]

Nour already had an identity provider. Staff signed in with the organizational login they used for NourChart. Patients signed in with the identifier Nour already used on the portal. Rania did not invent a shared demo password. A shared login would have made every later audit a fiction. She asked Karim for the development identity metadata, a named relying party, and an expiry. He granted the slice. He did not grant production secrets.

The first signed-in coordinator was from Layali, the same woman who had compared the hub word with her own screen. She signed in. The path knew her name. It showed her a schedule. Then, because the first path had checked identity and never checked authority, she opened a letter that belonged to another clinic.

Rania watched the letter open. The coordinator had done nothing wrong. She had asked to see a document the screen offered. The path had treated a successful login as permission. **Sign-in** proved who someone was. **Authorization** decided what that person could read or write. They were not the same check.

The letter was a referral letter. It was classed `phi`. It named a patient the coordinator was not assigned to see. The coordinator closed it herself, embarrassed, and said, “It let me.”

“The path let you,” Rania said. “You signed in. That proved who you were. It did not prove you could read that clinic’s letters.”

She closed the letter path the same afternoon. A patient could read her own referral status. A coordinator could read the clinics she was assigned. Another clinic’s letters stayed shut. A missing permission check was a deny. The old path had treated a missing check as allow. That was how the letter had opened.

Karim read the incident as a constraint working late. “Most pilots stop at login,” he said. “Login is the door. The rooms still need keys.”

“Then we write the keys,” Rania said.

She wrote the authorization note in sentences a later reader could apply. Patient sign-in: may read own referral status. Coordinator sign-in: may read the clinics she is assigned. A successful login is not a grant to every letter. She did not write a care rule. She wrote a read rule.

Tariq asked whether the model could “decide from the conversation” which letters a coordinator needed. Rania refused. Authorization lived in the application and the assignment table. A prompt that asked the model to be discreet was not a permission check. User text, letters, and tool results were untrusted inputs. The model could propose a read. The application granted or refused.

[[dossier:tariq|Tariq]]

[[artifact:authorization|the authorization note]]

## Patient sign-in

On Monday a patient signed in with the identifier Nour already used. She asked for the status of her Layali referral. The path fetched the hub. It did not fetch her neighbor’s referral, though the neighbor shared a family phone. Identity of the session and identity of the row had to meet. A signed-in patient was not a key to the household.

The patient had come to a side room Maha had borrowed, phone in hand, because the portal on her screen was the only computer she trusted. She signed in without drama. She asked, in ordinary language, where her referral stood.

The path read the hub. Returned. Laterality missing. The patient looked at the coordinator, not at Rania.

“So I have to go back to the clinic?”

“The referral was returned for a missing side,” the coordinator said. “The screen can say that now. I can tell you the next administrative step: the primary clinic has to write the side. I cannot tell you anything about how urgent your care is.”

The patient asked, in the same breath, whether the referral was urgent. The path stopped. A person took the question. Sign-in had not changed who owned urgency. Dr. Faisal’s rule had survived the login.

[[dossier:faisal|Dr. Faisal Rahman]]

Rania wrote the stop again on the authorization note’s margin. A signed-in patient was still a person asking a clinical question. The duty clinician on the access rota took it. The path did not grade.

Then the neighbor problem appeared without being invited. The patient’s household used one phone. A second referral sat on a row with the same phone and a different identifier. Tariq, watching, said they could show “the family’s referrals” because the phone matched.

Rania stopped him. A shared phone opened an inspection. It did not close a merge. The signed-in session named one person. The hub row named one referral. Until identity work later in the engagement, the path would show the signed-in patient’s own referral and would not treat a family phone as a household key.

The patient left with a status she could repeat. She did not leave with her neighbor’s letter. That was the authorization working.

Maha, who had watched from the door, said, “If my agents sign in next, they still need the reason on the screen. A login that opens a blank status is a new lock on the old room.”

[[dossier:maha|Maha]]

“Agents are not in this slice yet,” Rania said. “When they are, the screen still shows the hub and the reason. Sign-in will not hide the floor’s noun.”

## Tokens

Karim asked, on Tuesday, whether the integration user could open the staff console “to make testing easier.” The integration user was a service token. A **service token** was a credential issued to a program, not to a natural person. A service token could post events. It was not a person. A staff console was for a natural person who could be named in an audit.

“Testing is slower if I have to sign in as myself every time,” Karim said. He was not being careless. He was offering a shortcut the estate already used for batch jobs.

“A batch job may post a cancellation,” Rania said. “A batch job may not sit in a staff chair. If the token opens the console, every later audit will say a person viewed a letter when a program viewed it. I will not make the audit a fiction.”

Karim nodded. He had wanted the constraint named, not waived. “Then the token stays on the event door. The console stays on a person.”

Rania wrote that on the authorization note. Service token: may post events. May not open a staff console as if it were a person.

Tariq had already pasted the development integration secret into a local notebook “so the consumer can run.” Rania took the secret out of the notebook and asked Karim to rotate it. A secret in a notebook was a copy. The token’s job was to post events under a named integration identity. The token’s job was not to impersonate staff, and not to live in a file someone might commit.

Booking waited. The first signed-in path only needed status. Adding booking because the room was impatient would have promised a write the proof had not scored. Huda asked, by message, whether sign-in meant the desk could now book. Rania answered with the gate. Sign-in opened a read of one’s own status. Booking was a write. A write needed a scored path, a live interface that could confirm, and a later gate. Wadi Qamar still dropped a nightly file. A signed-in patient at Biryan still could not be told a live slot the file had not confirmed.

[[dossier:huda|Dr. Huda Al-Mutairi]]

[[dossier:umm-saleh|Umm Saleh]]

Umm Saleh, on the thin line from Biryan, asked whether her patients would sign in. “Some of them have no smartphone,” she said. “If the desk needs a login, they will call me.”

“Then you remain the path for a phone-only patient,” Rania said. “I will not pretend a sign-in screen is a phone.”

“Good,” Umm Saleh said. “Tell me when the file is on your list. The file is how I know Thursday.”

## Feeds

Then the feeds arrived. Referrals. Cancellations. Reminders. A hospital message from a data center. The nightly file from Wadi Qamar. Some facts arrived as events. Some arrived as a file. Some never appeared as an API. The client rarely had one clean system.

**Integration** was making two systems exchange a fact without losing identity, clock, or meaning. Rania stood on the boundary. She named, for each fact, the system of record, the interface, the owner, and the clock.

Referral Hub events: created, returned, accepted. Those events could move a status the path already knew how to read. NourChart held live appointments at Al-Noor and Layali. QamarSched dropped a nightly file. No live confirmation. The reminder partner sent SMS and a voice fallback. A hospital message still traveled from a data center in an older shape. The HR feed carried consultant leave. It was not yet connected. Layla, in HR, entered leave after a session was already published. That fact would matter. It was not this stage’s join.

[[dossier:layla-hr|Layla]]

Karim walked her through the doors he could open. “The hub can push events. NourChart can answer a live read. QamarSched cannot. If you draw one arrow labeled API, the drawing will lie.”

Rania drew the arrows with their clocks. Live read. Event. Nightly file. Older message. She labeled QamarSched with the file clock. A live booking promised from a nightly file would fail on the first real Thursday.

An **API contract** was the published agreement: which requests were legal, which credentials they needed, which fields a body might contain, which errors the service would return. She read the hub’s current contract. She ignored unknown ordinary fields. She failed when a required field was missing. A hand-written client that remembered last week’s field list would crash or, worse, invent a default.

The reminder partner’s contract named a timeout of 8 seconds. After that the desk would stop waiting and queue a human callback. That work belonged to a later hardening stage. She wrote the threshold on the feed list so it would not be forgotten. She did not build the callback yet.

[[artifact:feeds|the feed list]]

## The dropped cancellation

On Wednesday morning the board at Layali still showed a session that would not run. Patients still held bookings. Reminders still went out. Maha’s floor spent the morning explaining a clinic that would not happen.

Layla had entered consultant leave. HR already knew the session would not run. A cancellation event had left the scheduling side. The event type was `session.cancelled`. It carried the usual fields, and one extra field, `reason_code`. The extra field was additive. A later consumer might use it. The first consumer, written quickly by Tariq from last week’s memory of the contract, demanded a closed schema. An unknown field was rejected. The event dropped.

[[artifact:dropped-event|the dropped-event ticket]]

Maha brought the morning to Rania as a floor fact, not as a ticket title. “We told patients the clinic was on. HR knew it was off. The board agreed with the patients. My agents spent the morning apologizing for a session the hospital had already cancelled.”

Rania asked for the consumer log. The log showed a rejection: unknown field `reason_code`. The event had arrived. The consumer had refused it. A closed schema that dropped a real cancellation was a failed join.

“Why did you close the schema?” she asked Tariq.

“So a bad field could not sneak in,” he said. “I thought strict was safer.”

“Strict on a missing required fact is safer,” Rania said. “Strict on an extra ordinary field drops a cancellation the floor needed. A **tolerant reader** ignores a field it does not know and still keeps the event. It fails when a required fact is missing. `reason_code` was unused by this consumer. The cancellation was required. We dropped the required fact to punish an extra one.”

She kept the extra field. The consumer stored it unused. The cancellation applied. The board, once the event was replayed, stopped showing the session. Reminders for that session were pulled back by a person, because the reminder job had already run on the stale board. Maha did not thank the repair. She asked that the next extra field not cost her a morning.

Karim asked whether they should reject unknown fields “until the contract is updated.” Rania said the contract had added a field. An additive change was not a reason to drop the event. A breaking change, a missing required field, would fail. Those were different failures. The ticket named both.

Huda heard about the morning from Maha, not from a dashboard. “Patients were reminded to attend a cancelled clinic,” Huda said. “That is the desk failing in public.”

“The desk was not yet the reminder owner,” Rania said. “The join failed. The board stayed stale. The floor paid. We keep the extra field. We do not promise that a closed schema is caution.”

## Two accounts

Lina’s mart clock disagreed with NourChart again. A cancellation that NourChart had recorded in the afternoon appeared on the mart the next morning. Lina turned the monitor so Rania could see both times.

[[dossier:lina|Lina]]

“NourChart says the session died yesterday at 16:10,” Lina said. “The mart says this morning, because the mart refreshes nightly. If you cite the mart as history, you will tell steering the clinic ran yesterday afternoon.”

Rania wrote both accounts. She did not cite the convenient sentence as history. Two documents that disagreed stayed as two accounts until someone with authority settled them. **Event time** was when the business fact happened. **Processing time** was when a system recorded it. The mart’s processing time was not the clinic’s event time.

“Which account does the board see?” Rania asked.

“Whichever one a slide copies,” Lina said. “Usually the mart, because the mart is pretty.”

Rania wrote the NourChart time as the live appointment account for Al-Noor and Layali, and the mart time as a nightly copy. She did not average them. An average of two clocks was a third number that answered neither question. She had refused that average on the wait. She refused it on the cancellation.

## Idempotency, in Maha’s language

A cancellation arrived twice. The producer had retried after a slow acknowledgement. The first consumer wrote twice. The board flickered: cancelled, restored by a stale refresh, cancelled again. A patient received two messages. Maha stood at Rania’s desk with the two message logs.

“The clinic cancelled once,” Maha said. “Why did we tell the patient twice?”

Most operational streams delivered **at least once**. The producer or the network might deliver the same notice more than once. **Idempotency** meant doing the same event twice changed nothing. The consumer had to record a stable identity and the business write together. A second delivery of that identity left the store unchanged. A replay was not a new cancellation.

The first consumer had treated each delivery as a new fact. Two deliveries, two writes, two messages. Rania changed the consumer to key on the event identity. The second delivery found the identity already applied and left the store as it was. She replayed the pair. The board stayed cancelled once. The patient log showed one message.

Rania wrote that in Maha’s language on the ticket: once means once.

Tariq asked whether they could assume the producer “never retries.” Rania refused the assumption. A producer that retried was ordinary. A consumer that wrote twice was a defect. Tests would later deliver the same cancellation twice and grade the store. A journey that grepped “cancelled” in a sentence would pass a double write. The store was the grade.

Karim watched the replay. “If operations replays last night’s file to be safe,” he said, “the same rule has to hold.”

“A file replay is re-application of the same identities,” Rania said. “It is not a night of new rows.”

## The nightly file

Wadi Qamar’s file arrived on Thursday morning, late by an hour. Umm Saleh had already started her paper callback list. The file held yesterday’s schedule. It did not confirm a live slot. Rania applied the file with the same apply-once rule. She did not let the city path speak as if the file were a live API.

Umm Saleh called when the file landed. “Thursday is on the file,” she said. “I can phone the patients I held. If your desk had said booked yesterday, I would be unbooking them now.”

“The desk does not say booked for Wadi Qamar,” Rania said. “The file says what last night knew.”

“Then write that on whatever steering reads,” Umm Saleh said. “City people forget the file.”

Rania wrote it on the feed list. QamarSched: nightly file. No live confirmation. A fact that arrived late was still a fact. A promise the interface could not keep stayed unpromised.

## The hospital message

An older hospital message still traveled from a data center. It did not look like the Referral Hub. It carried a status in a shape a previous contractor had mapped by hand. Karim said they could ignore it until later. Rania wrote it on the feed list anyway. A fact that arrived late was still a fact. Ignoring it because it was ugly was how a city path lied to a second city.

She sat with the message long enough to name its owner, its clock, and its required fields. She did not pretend it was a modern event. She did not drop it because the mapping was dull. The feed list was a picture of the estate Nour actually ran. A list that showed only the clean hub would teach steering that integration was finished.

Sami offered a connector “that already speaks hospital messages.” Rania asked who owned the mapping, where the connector would run, and whether a referral letter would leave the private zone. He said the connector was used in the national pilot. She said the pilot was not Nour. The message stayed on the list as a Nour feed with a Nour owner. A vendor connector could be considered later against residency and a named contract. It was not today’s shortcut.

## The staff console

The staff console, once sign-in and authorization were both in place, was a short surface. A coordinator signed in as herself. She saw the clinics she was assigned. She opened one referral. She saw the hub state and, if returned, the reason. She did not see another clinic’s letters. A chat window could still ask a status. The console showed the queue the floor already had: returned referrals waiting for a reason the old screen would not show.

Maha tried it with Yousef for twenty minutes. Yousef signed in. He opened a returned Layali referral. The reason said laterality missing.

[[dossier:yousef|Yousef]]

“That is the sentence I have been walking to Hanan for,” he said.

He tried, because Rania asked him to try, to open an Al-Noor letter outside his assignment. The console refused. He nodded. “Good. I should not see that.”

A missing permission check would have let him. The first Sunday letter had taught the cost. The console now failed closed.

Karim asked for a log line that named the subject and the action, and that did not store the raw token. Rania wrote that requirement on the authorization note. A token in a log was a credential with a long memory.

## What sign-in had not finished

By Thursday evening the path could sign a patient in, show her own referral status, stop on an urgency question, and refuse another clinic’s letter. A coordinator could sign in and see assigned clinics. A service token could post events and could not open the staff console. The feeds were named. The dropped cancellation had been kept. The double cancellation had been applied once. The nightly file was on the list with its clock. The older hospital message was on the list because it existed.

The path was signed in. It was not yet a service Nour could deploy. G3 still asked for a named service on the private cloud, a probe, a registered hash, and secrets separated from the repository. A development grant that could sign in was not that service. Tests still had to pin Nour’s clock. A receipt dated on a laptop clock would fail the first midnight.

Huda asked whether steering could now see booking. Rania said steering could see a signed-in status read with authorization, and a feed list that told the truth about Wadi Qamar. Booking at Al-Noor and Layali could be sequenced after the service existed and the write was scored. Booking at Wadi Qamar remained a request, a nightly confirmation, and a human callback. She would not spend sign-in as if it were a live slot.

Faisal asked one question. “Does sign-in change the stop?”

“No,” Rania said. “A signed-in patient who uses red-flag wording still reaches a person. The path still does not grade.”

“Then the login is allowed to proceed,” he said. “The grade is still forbidden.”

Rania wrote the notebook lines before she left Al-Noor. Sign-in is not authorization. A coordinator who can see a schedule still cannot open another clinic’s letters. A staff identity is a person. A service token is not a person. A service token can post events and still fail to open a staff console. Booking waits. The first signed-in path only needed status. Feeds arrived: referrals, cancellations, reminders, a hospital message, the nightly file from Wadi Qamar. A cancellation carried an extra field. A closed consumer dropped it. The board still showed a session that HR already knew would not run. The client rarely has one clean API. Some facts arrive as events. Some arrive as a nightly file. A live booking is not promised where the live API does not exist.

She walked through the lobby. The screen above reception ran Thursday hours. She noticed the date. 28 January 2027. Ramadan hours were still ahead. The path could now tell who was asking, and could refuse a letter the asker was not allowed to see. The next work was a named service, a test that could fail, and a Wadi Qamar change the file could keep.

[[topics:t08,t39,t40,t41,t42,t68]]
