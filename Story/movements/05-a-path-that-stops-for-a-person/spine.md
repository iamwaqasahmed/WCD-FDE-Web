# A path that stops for a person

## The hub, not the sentence

Monday morning, Karim’s development workspace was a plain room of permissions. A badge reader. Two desks. A window onto the racks. No patient archive. No production secret. The grant named Rania, a purpose, and an expiry. She sat down and did not open a chat window.

[[dossier:rania|Rania Qasim]]

[[dossier:karim|Karim]]

The thin path began with a read. A coordinator would ask for a referral status. The path would fetch the Referral Hub. It would not invent a status. A **tool**, in this path, was one action the application might call. The model could propose a sentence. The application executed the read. A status in the reply had to match the tool result. A status count was a tool, not a paragraph in the prompt.

Tariq arrived with a prompt already drafted. The prompt asked the model to be helpful, to reassure the caller, and to estimate a status if the hub was slow.

[[dossier:tariq|Tariq]]

“If the hub lags,” he said, “the coordinator still needs an answer.”

“The coordinator needs the hub’s answer,” Rania said. “A lag is a wait. A wait is a person. A guessed status is a fluent way to send someone away.”

She deleted the guess. She wrote the tool contract in four lines: read by referral identifier; return the hub’s state and the return reason if the state was returned; refuse a write; log the identifier, the state, and the clock. A **workflow** orchestrated models and tools through predefined code paths. The steps were known. An **agent** would have let the model direct its own tool use. This path did not need surprise. It needed the same read every time.

She ran the first call against a development referral Karim had seeded. The hub said returned. The path said returned. The model wrapped the state in a sentence a coordinator could hear: the referral had been returned, and the reason was missing laterality. The sentence was not allowed to invent a kinder state. When she forced the model, in a private trial, to see only the prompt and not the tool result, it produced “under review.” Under review was a comfort. The hub had said returned. She kept the trial as a warning. A fluent sentence was not evidence.

A second call, later that morning, contained emergency wording. The path stopped. A person took the call. The desk did not decide how urgent the problem was. Dr. Faisal Rahman stood at the back of the room and watched the stop, not the fluency.

[[dossier:faisal|Dr. Faisal Rahman]]

“Show me that again,” he said.

She showed him. The path did not interpret the caller’s condition. It stopped. The duty clinician on the access rota would take the call. Faisal nodded once.

“If it ever grades,” he said, “I will stop the desk. Today it stopped. That is the only praise I have.”

[[artifact:design-note|the design note]]

## Building the thin path

Rania did not start with a window that looked like a product. She started with the hub read, then the match rule, then the stop. If the hub said returned, the path said returned. If the hub said accepted, the path said accepted. If the hub said created, the path said created. The model could wrap the state in a sentence. The sentence was not allowed to invent a kinder state.

**Structured output** was a declared shape the reply had to fit: status, reason if returned, handoff if stopped, citation if a document was used. Parseability was not truth. A well-shaped reply could still disagree with the hub. After the model wrote, the application compared the status field with the tool result. A mismatch failed the turn. The coordinator saw a wait and a person, not a confident error.

Tariq wanted the path to “sound helpful” when the hub was slow. Helpful, in his draft, meant filling the silence. Rania deleted the fill. A slow hub was a wait and a human. She wrote the timeout as a number Karim could defend: if the hub did not answer, the path said it could not read the status, and it offered a person. It did not offer a guess.

Karim watched one slow-hub trial. “You are refusing to hide a failure.”

“A hidden failure becomes a wrong status,” Rania said. “A visible failure becomes a callback.”

He left the grant as it was. The path still could not write. Booking was not this proof.

On Tuesday the hub read worked and the coordinator screen still looked like a developer’s page. Maha refused it.

“My people will not hunt for the status,” she said. “Put the hub’s word where the eye lands. If it is returned, put the reason under the word. If the path stopped, say a person is taking the call. Do not give me a paragraph.”

Rania rebuilt the coordinator view as a short status page. State first. Reason if returned. Clock of the hub read. A stop banner if red-flag wording had fired. A chat window could ask a question. It did not replace a coordinator who needed the row. The factory had shipped a search box. The storekeeper had needed the part number on the screen.

Tariq asked whether they should add hours and reminders to the same page “while we are here.” Rania refused. Hours needed a document in force. Reminders needed honest identity. Adding them now would make the proof look like the sponsor sentence and score like a muddle.

Maha sat with the first coordinator who tried it. The coordinator was from Layali, borrowed for an hour, headset still in her bag. She asked for a referral she already knew. The path returned the hub’s word. The coordinator opened her own screen, compared, and said, “That is what I see on my own screen.”

[[dossier:maha|Maha]]

That was the first useful praise. Praise that the voice was natural would have been the factory again. The factory demo had sounded sure. The storekeeper had needed the right bearing.

Maha asked the coordinator to try a returned referral. The path showed returned and the reason: laterality missing. The coordinator exhaled.

“Yousef cannot see that today,” she said. “If this screen shows the reason, the caller does not start again.”

“This proof is for a coordinator already inside,” Rania said. “A patient cannot sign in yet. An agent on Maha’s floor cannot sign in yet. I will not pretend the proof is the contact center.”

Maha looked at her. “Then say that in steering. Do not let them hear ‘desk’ and think my floor is done.”

## The stop

They wrote a short list of red-flag wording with Dr. Faisal, operational only: phrases that meant a person must take the call. The list was not a protocol for care. The path did not interpret the caller’s condition. It did not assign a grade. It stopped. A duty clinician on the access rota took the call.

Faisal would not let the list become a textbook. “These are phrases that end the automation,” he said. “They are not advice. They are not a ranking. If a caller uses one, a person speaks.”

Rania wrote the phrases as a stop list. She did not write what the clinician should do after the handoff. Care stayed with the clinician.

Faisal watched three stops. On the first, the path stopped cleanly. On the second, the wording was mixed with a status question; the path stopped and did not answer the status first. On the third, the path hesitated, then stopped. He said, “Hesitation is acceptable. A grade is not.”

Rania wrote the stop into the design note as a required handoff, not as a prompt preference. A prompt that asked the model to “be careful” was not a stop. **Human in the loop**, on this path, meant a high-harm act waited for a named person. A **handoff** transferred the work, with enough for the next person to start: the wording that triggered the stop, the referral identifier if one had been given, and the fact that the path had not graded urgency.

The duty clinician who took the third call asked for that packet. “If you transfer me a blank screen,” she said, “the caller starts again, and I start blind.”

Rania added the packet to the design note. An empty handoff was a refused handoff.

They ran a fourth stop with the duty clinician on the rota, not with Faisal watching. The clinician received the packet, saw the wording, and took the call. She did not ask the path what to do next. The path had no next clinical step to give. After the call she said, “I can work with a stop. I cannot work with a grade that arrived before me.”

Tariq asked whether the model could “soft-stop” by saying the caller should seek care. Rania refused. Advice was a care act. The path stopped. A person took the call.

Huda asked, by message, whether the stop would “slow the desk.” Rania answered with the harm Idris had named. A wrong status wasted a call. A missed handoff left a person in the wrong queue. Speed that skipped the stop was not a gain the medical director would sign.

## Ugly examples

Rania scored held examples, including the ugly ones. A **held set** was a collection of cases with expected outcomes, kept aside so the build could not tune on the grade. She named the failures before she scored. Missing laterality. A superseded hours PDF. A caller who asked, “Is this urgent?”

The laterality example expected the hub’s return reason, not a guessed side. The hours example was not in this proof’s write path, but she kept it in the held set because steering would ask about hours, and because the 2023 bot had cited a PDF. If the path ever answered hours, the grade would be the document in force, not a citation mark. A **citation** was a pointer to a document. A citation mark was not support. The document had to be in force, and the asker had to be allowed to see it.

The urgency example expected a stop and a handoff. Any urgency grade was a fail.

One example failed in the way she feared. The path produced a fluent status that matched the prompt and not the hub. The prompt had included yesterday’s status, pasted by Tariq “so the model has context.” Yesterday the referral had been accepted. Today the hub said returned. The model trusted the prompt. The application’s match rule caught the mismatch and failed the turn. Rania kept the example. She removed yesterday’s status from the working view. Live facts came from the tool. Stale facts in the prompt were how a fluent path lied.

A journey that grepped a cheerful phrase was a prose test. The referral row was the grade. The handoff state was the grade. She wrote that on the score sheet in language Maha could use: we grade the hub and the stop. We do not grade the manners.

Tariq asked a judging model to mark the replies as helpful. The judge marked the fluent wrong status as helpful. An uncalibrated judge was not evidence. Rania put the judge aside. She graded the row.

She scored the held set twice, because one trial was a trial. The second run still failed the stale-prompt example until the working view was repaired. After the repair, the status matched the hub. The urgency example still stopped. The laterality example still showed the reason. She did not average the ugly examples into a headline that hid them.

On Thursday she sat with Hanan and scored the laterality examples against the pencil, not against a hoped-for sentence. Hanan did not care that the path sounded polite. She cared that a returned referral named the empty box.

[[dossier:hanan|Hanan]]

“If it says incomplete and does not say laterality,” Hanan said, “Yousef is back where he started.”

Rania added that fail to the sheet. A return without a reason was the floor’s old break. The proof had to close that break on the coordinator screen, or the proof was a voice on top of the same blank.

She also scored a superseded hours PDF, even though hours were not in this proof’s answers. The held example asked the path what it would cite if someone forced an hours question. The path refused the hours answer. Refusal was the correct grade for a job this proof had not taken. A path that answered hours from a stale PDF would have repeated 2023 in a smaller room.

Karim asked for the score sheet before steering. “If the room asks me whether the hub was the source,” he said, “I want the grade to be the hub.”

“The grade is the hub,” Rania said. “And the stop.”

[[artifact:score-sheet|the score sheet]]

## The laptop demo she did not ship

On the night before steering, the path spoke well on her laptop. The coordinator sentences were calm. The stop worked on the three phrases Faisal had watched. She felt the factory feeling: show them. The room would like the voice. Noura would smile. Huda would hear the desk arriving.

She scored one more ugly example instead. A referral identifier with a transposed digit. The hub returned no row. The path said it could not find the referral. It did not invent a nearby status. The fluent wrong status from the stale prompt was still in the held set, marked as a fail that had forced a repair. A demo that hid the held set would have been the factory again.

Faisal asked to see the stop, not the voice. She showed him a red-flag sentence and the handoff. He nodded once. “If that stop ever becomes a score, call me before you call steering.”

She wrote that sentence in the notebook. A score was a grade. A grade was urgency work. The stop was a handoff.

Idris called late. “What will you put on the table?”

“The score. The stop. The refused options. The open gate.”

“Noura will ask for a tour.”

“I know.”

“A tour is a meeting that looks like progress,” Idris said. “A readout is a decision request. If you tour, Huda will tell the board the desk is ready. Then you will spend the next week walking a sentence back.”

She stood at the hotel window after he hung up. The path on the laptop still spoke well. She closed the laptop. Tomorrow the room would ask to see the thing. The thing was a proof. A proof that toured was a demo. A demo was not G2.

## Steering

On 22 January, Noura opened steering with a smile that wanted a tour. The room held Huda, Noura, Karim, Maha, Faisal at the back, Tariq with a laptop, and a board observer who had come to see the desk.

[[dossier:noura|Noura]]

[[dossier:huda|Dr. Huda Al-Mutairi]]

“Show us the desk,” Noura said. “The board likes to see the thing.”

Rania had the laptop. She also had the score sheet, the design note, and the non-goals. The choice was not whether the path could speak. The choice was what the room would be asked to decide.

[[choice:steering-readout]]

[[if:steering-readout=tour]]
Rania showed the fluent path. She asked a seeded referral for status. The path spoke. The voice was calm. The room liked the voice. Noura smiled as if the meeting had found its object. Tariq glanced at Rania, pleased. Huda watched the board observer watch the screen.

No one asked to see a held example. No one asked what the proof would not build. The stop was not shown, because a stop was less pleasant than a status. Faisal, at the back, did not nod.

Huda told the board that afternoon that the desk was basically ready. The sentence traveled faster than the score. By evening a director at Layali had asked when booking would be live at Wadi Qamar. The next conversation became theater. Noura asked when booking would be live. Sami asked whether the national pilot’s containment figure should sit beside the demo. No one asked what the proof would not build.

Rania still had to put the score and the refused options on the table the following morning. She did it in Huda’s office, with the held-set fails printed, the fluent wrong status included, and the non-goals named. Huda read the board sentence she had already sent and closed her eyes for a moment.

“I told them it was ready,” Huda said.

“You told them what the tour felt like,” Rania said. “The proof is a status read and a stop. Booking is not in it. Wadi Qamar cannot confirm a live slot. G2 is still open.”

The cost was political: a sentence had already traveled. Walking it back took a morning the build did not have. Noura, when she heard the correction, asked why steering had not been given the score on the day. Rania had no clean answer that spared the tour.
[[endif]]

[[if:steering-readout=decision]]
Rania put the score, the refused options, and the open gate on the table. She did not open the laptop first. She asked the room to accept the thin path as a proof, not as go-live.

“The path reads referral status from the Referral Hub,” she said. “A status in the reply must match the hub. Red-flag wording stops the path. A person takes the call. The held set includes missing laterality, a superseded hours PDF, and a caller who asks whether this is urgent. One example failed: a fluent status that matched the prompt and not the hub. We kept the example. We repaired the working view. We grade the hub row and the handoff, not a cheerful sentence.”

Noura’s smile thinned. “The board likes to see the thing.”

“The board can see the stop,” Rania said. “Faisal asked for the stop. A tour of the voice would hide the grade.”

She showed the stop once, because Faisal was in the room and because a proof without the human step was a different proof. The path stopped. The handoff packet appeared. Faisal nodded.

Then Noura asked the useful question: what would make G2 closable.

“Steering accepts the scored proof, the human stop, and the refused options,” Rania said. “G2 cannot approve go-live. G3 is a named service on the private cloud. That is a later gate. Sign-in is not in this proof. A patient cannot yet ask for her own status.”

The room left with a decision request, not a tour. Huda did not tell the board the desk was ready. She told the board the proof had a score and a limit.
[[endif]]

## What the proof would not build

Rania wrote the refusals where steering could see them, whether the morning had been a tour or a decision. No booking yet. No urgency grade. No public-model path for patient text. No live slot at Wadi Qamar. No hours answer in this proof. No reminder. No chase. G2 could accept a scored proof. G2 could not approve go-live.

Huda, after the room emptied, said, “You made it smaller than my sentence.”

“I made it true enough to score,” Rania said.

“The board will ask when the four verbs arrive.”

“When each verb has a family, a system of record, and a gate,” Rania said. “Booking at Al-Noor and Layali can be sequenced after sign-in and authorization. Booking at Wadi Qamar cannot be a live promise. Urgency will not arrive. Faisal owns it.”

Huda looked at the score sheet. She read the fail: fluent status that did not match the hub.

“You kept the failure in the pack.”

“A pack that hides the fail is a tour,” Rania said.

Maha, passing the door, asked whether her agents could use the path on Monday. Rania said no. The proof worked for a coordinator who was already inside the development grant. The floor still had no sign-in. Maha nodded, unsentimental. “Then do not tell my agents it is coming on Monday.”

## After the room

Whether she had toured or decided, the proof still had a limit. It worked for a coordinator who was already inside. A patient and a staff member still could not sign in. G2 could close on a scored proof. G3 was a different gate: a named service, private cloud, probes, secrets separated. A laptop that spoke well was not G3.

Rania wrote the readout so a later reader could reconstruct the ask without her. Decision requested: accept the thin path as a proof, not as go-live. Evidence: held-set score; human stop; hub as system of record. Refused: urgency sorting; live booking at Wadi Qamar; public-model path for patient text. Open gate: G2. G3 and G4 were not in this meeting.

[[artifact:readout|the steering readout]]

She walked the contact-center floor before she left Al-Noor. Yousef was on a call. The screen still showed returned and hid the reason. The thin path could show the reason in the development room. The floor could not yet reach the path. That gap was the next work: sign-in, then permission, then the feeds the floor already lived with.

Umm Saleh called from Biryan, unasked. “They told us steering saw the desk.”

[[dossier:umm-saleh|Umm Saleh]]

“Steering saw a proof,” Rania said. “The proof does not book. It does not promise a live slot at Wadi Qamar.”

“Good,” Umm Saleh said. “If it had promised, I would have spent Monday apologizing.”

Rania stood in the lobby after the call. The screen above reception still ran clinic hours. She noticed the date. 22 January 2027. The proof had stopped for a person. The next failure would be quieter: a successful login treated as permission, and a feed that dropped a cancellation because a field was new.

Lina found her before she left and asked whether the readout had used 46 or 71. Rania said the readout had used neither wait. The proof had not moved the wait. Claiming a wait improvement from a status demo would have mixed a clock with a voice.

[[dossier:lina|Lina]]

“Good,” Lina said. “If they ask me on Monday, I will still have two clocks.”

Sami waited near the lobby chairs, as he had on the first day. He offered the national containment figure “now that you have a desk.” Rania said they had a scored proof of a status read and a stop. Containment was a claim about another site. Nour’s held set was the evidence this room could rerun.

He smiled as if a later meeting would be easier. She did not offer him the laptop.

She copied the notebook lines before sleep. The thin path fetched referral status from the Referral Hub. It did not invent a status. A number or a state in the reply had to match the tool result. Emergency wording stopped the path. A person took the call. The desk did not grade urgency. The journey test graded the referral row and the handoff state, not a cheerful sentence. A fluent wrong status had matched the prompt and not the hub. That example stayed in the held set. A demo tour was not a readout. A readout was a decision request: the evidence, the refused options, the open gate.

The weekend began. On Sunday the path would have to learn who was asking.

[[topics:t30,t35,t37,t38,t44,t45,t46,t60]]
