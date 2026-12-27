# Two clocks

## The monitor

Lina turned a monitor so Rania could see the extract. On the wall behind them, the wait dashboard held its number in a calm blue: 46.

[[dossier:lina|Lina]]

The warehouse room sat one floor below Karim’s glass office. No ambulance bay. No hold music. Two desks, a kettle, a stack of printed query plans, and the wall screen that steering trusted because it refreshed every night and never argued. Lina had agreed to the meeting after Huda’s office forwarded the request. She had written back one line: bring the question, not a slide.

“That number starts when we booked them,” Lina said. “The board likes it. It is not a lie. It is a different start.”

Rania looked at the extract. Two columns. Wait from booking. Wait from referral written. On the Layali ophthalmology slice, window 1 October to 31 December 2026, the first column said 44. The second said 71.

The slice was named. The window was named. The two clocks were named. Rania wrote all three before she wrote either figure. A number without a slice was a slogan. A number without a window was a mood.

“The patient started waiting when the doctor wrote the referral,” Lina said. “If we returned it for a missing side, there is no booking. The dashboard never sees those days. The patient does.”

Rania sat with that sentence until it stopped sounding like a complaint and started sounding like a definition. Forty-four sat close to the board’s forty-six. Seventy-one did not. The gap was not a rounding error. The gap was the days a returned referral spent outside the booking clock.

[[artifact:dashboard|the dashboard]]

[[artifact:extract|the warehouse extract]]

Lina poured tea and did not sweeten it. “People ask me to make the dashboard true,” she said. “I can make it consistent. True depends on the question.”

“What question does forty-six answer?” Rania asked.

“How long from booking to appointment, on the mart the board was given,” Lina said. “What question does the patient ask?”

“How long since the doctor wrote the referral,” Rania said.

Lina nodded. “Then we are finally in the same room.”

Lina filtered the extract to rows the dashboard never counted. A referral written in October. Status: returned. Reason: laterality missing. Booking date: empty. Appointment date: empty. The patient had waited. The mart had nothing to subtract.

“Show me a row the dashboard loves,” Rania said.

Lina filtered again. Referral written. Booking a few days later. Appointment after that. The booking clock started at the booking. The days between the written referral and the booking sat in the other column, quiet and unpaid by the board figure.

“If I only look at booked patients,” Lina said, “I can make forty-four look like the whole story. The returned rows are the ones that make seventy-one honest.”

Rania asked whether the seventy-one included those returned rows. Lina said yes. The referral-written clock kept them, because the patient had started waiting even when no slot existed. The booking clock dropped them, because a clock that starts at booking cannot see a referral that never reached a booking.

She wrote that in the margin: returned referrals included in the referral-written clock, absent from the booking clock. The sentence was the extract’s own logic. It was also Hanan’s stamp, finally attached to a date.

## Name the clocks

Rania wrote three clocks on the private page. Referral written. Booking. Appointment.

**Event time** was when the business fact happened. **Processing time** was when a system recorded it. A referral could be written on a Tuesday and land in a nightly file on a Wednesday. The event time was Tuesday. The processing time was Wednesday. A wait that used the wrong one of those would move a patient’s days into a system’s convenience.

A mart could be useful and still be the wrong clock. The dashboard mart refreshed nightly and started at booking. It was good at the question it had been built to answer. It was silent on the days before a booking existed.

The **system of record** was the system that held the fact. A number on a slide was not that system. A dashboard was not that system unless someone could point from the figure to the system that owned the date.

She asked Lina which system held the referral-written date. Referral Hub. She asked which system held the booking. NourChart, for Al-Noor and Layali. She asked which system the dashboard trusted. The mart. Three answers. One board figure.

“Wadi Qamar?” Rania asked.

“Older scheduler,” Lina said. “Nightly file. If you start a clock there, you start it when the file arrives, unless you go to the hospital data center and ask. Some facts arrive late. Some never appear as an API.”

Rania wrote that beside Biryan. Umm Saleh’s paper callback list was a human answer to a late file. A city dashboard that assumed NourChart would misread a second city.

“Why does the board still see forty-six?” Rania asked.

“Because forty-six is close to forty-four,” Lina said. “And because no one asked what the number was made of.”

Rania asked to see the dashboard definition in the mart notes. Lina opened a short document. Clock: appointment date minus booking date. Returned referrals: not in this clock. A returned referral has no booking. Source: dashboard mart. Last refresh: nightly. The document was plain. The board pack had not carried the plainness upstairs.

She asked whether forty-four and forty-six could both be sincere. Lina said yes. Different refresh, different rounding, same start. Close enough for a board to feel consistent. Far enough from seventy-one to hide the patient.

Rania wrote the extract owner: Lina. She wrote the slice and the window again. She did not write “the wait is seventy-one.” She wrote two waits, two clocks, one slice.

## Separate the problems

Abandoned calls, returned referrals, and missed appointments were not one chatbot job. Rania measured them as separate problems.

She had brought the December contact-center report from Maha. The report said 18 percent of offered calls abandoned. She marked it *said*, then checked the same definition against the report’s own offered-call count. The definition held. The cause did not. Maha’s past call had been a return the screen would not explain. An abandon rate did not prove a wish for a bot.

Lina watched her check the definition. “Most people quote the eighteen and stop,” she said.

“Eighteen answers how many left the queue,” Rania said. “It does not answer why they left.”

The Referral Hub, same quarter, held 1,140 returns. 610 of those lacked laterality. Counted. The hint from Hanan’s pencil now had a number.

Rania had asked Karim for a named slice: Referral Hub returns for the same quarter, reason fields included, no letters, no national identifiers. G1 had moved from intake to that slice because she could finally name the purpose. Count returns. Count missing laterality. She held the extract on a drive classed internal. She counted. She did not paste.

The counting itself was slow on purpose. She opened the file from the internal drive Karim had named, filtered to the quarter, and counted returns. Then she filtered to laterality missing and counted again. She wrote both counts with the file name, the filter, and the time she had run them. A count that could not be repeated was a memory. A count that named the file could be checked by Lina, or by Maha, or by a later reader who had never sat in this room.

One thousand one hundred forty was a count she had made from a file she held. Six hundred ten was the same kind of count. The floor noun had become a figure. The figure still did not, by itself, explain the board wait. It explained a path the booking clock never saw.

She asked Lina whether orthopedics at Layali showed the same empty laterality box. Lina said the locked slice for the wait figures was ophthalmology, and that a second slice would need its own window and its own clocks. Rania did not invent a second wait. She wrote orthopedics as an open question with an owner: Lina, after the ophthalmology clocks had been shown to steering without being averaged.

Missed appointments rose when the reminder went to a family phone stored on the wrong row. That was still a hint. Identity would have to wait. She wrote it down so it would not be lost inside the wait.

Lina pulled a second extract, smaller. Missed appointments were higher when the reminder phone did not match the patient row. Rania did not yet merge anyone. She wrote the hint beside identity, not beside the wait. Mixing the problems would have made a chatbot look like the owner of all three.

[[artifact:measurement|the measurement note]]

She wrote the observed problems beside the sponsor sentence, without replacing one with the other.

Sponsor sentence: an AI virtual front desk that books, reschedules, answers questions, and chases referrals in every hospital, live before Ramadan.

Observed: returned referrals. Abandoned calls after a return the screen would not explain. Missed appointments after a reminder to a phone that did not match the patient row. A wait clock that started too late.

The four verbs could still be wishes. The observed problems were now the work.

## The average she did not write

Noura’s office asked for “one wait figure for Friday.” The message was polite. It said the board pack preferred a single number, and that two numbers would look like disagreement.

Rania’s hand wrote *about 50* and stopped.

An average of two clocks was a third number that answered neither question. Fifty would sit between forty-four and seventy-one and would describe no patient’s path. A patient who had been booked waited on the booking clock. A patient whose referral had been returned waited on a clock the dashboard never started. Averaging them would hide both.

She wrote both figures, both clocks, both sources. She wrote the sponsor sentence beside the observed problems. She did not replace one with the other.

Noura called, because an unanswered preference became a call. “Steering can hold two numbers if they are labeled,” Noura said. “Steering cannot hold a lecture. Give me the labels.”

“Forty-four days from booking, Layali ophthalmology, first of October to thirty-first of December,” Rania said. “Seventy-one days from referral written, same slice, same window. Forty-six is the board figure. Clock unnamed on the slide.”

Noura was quiet. “The chair will ask why we have been quoting forty-six.”

“Because forty-six answers a booking question,” Rania said. “The patient is asking a referral question.”

“And Friday?”

“Friday can have both figures. Friday cannot have an average I invented to keep the pack tidy.”

Noura said she would tell Huda. She did not say she was pleased.

Huda, shown the two columns later that afternoon, was quiet for a moment. They stood in the warehouse room because Rania had refused to carry a screenshot into a sponsor office without the definition attached. The wall dashboard kept its calm blue.

“The board will ask why we have been quoting forty-six.”

“Because forty-six answers a booking question,” Rania said. “The patient is asking a referral question.”

Huda looked at the wall dashboard as if it had spoken out of turn.

“Can we tell the board the wait is really seventy-one?” Huda asked.

“We can tell the board there are two waits,” Rania said. “Replacing one unexamined number with another unexamined number would only change the slogan.”

Huda’s jaw set. She was intelligent enough to see the trap and loyal enough to the board date to dislike the delay. “Ramadan does not move because a clock was unnamed.”

“Ramadan is a date,” Rania said. “It tells us what can be sequenced. It does not tell us what the forty-six was made of.”

Huda looked at the seventy-one, then at the six hundred ten. She had not known the return count. She had known the board’s number. “If laterality is six hundred ten,” she said, “why did we ask for a desk?”

“Because the sentence arrived as a desk,” Rania said. “The work arrived as returns, clocks, and a screen that will not show a reason.”

Huda did not sign anything. She asked for the measurement note before Friday. She asked that the note carry sources. She left the dashboard running.

## Said, counted, measured

Rania marked every number before she trusted it.

Said: copied from a leader, a vendor, or a slide. Forty-six was said. The containment figure from Sami’s national pilot was said. Huda’s sentence about people abandoning because they hated the phone was said.

Counted: a count she made from a file she held. One thousand one hundred forty returns were counted. Six hundred ten without laterality were counted.

Measured: a recomputation she could defend from a named file, a named clock, and a named version. Seventy-one and forty-four were measured, once Lina named the slice, the window, and the two clocks.

Eighteen percent was said, then checked. The December report had used offered calls as the denominator. Rania recomputed the share from the report’s own counts. The definition held. She still would not treat eighteen as a reason.

She wrote the marks in the margin of the private page until the page looked like a ledger. The factory page had treated every fluent figure as a fact. This page treated fluency as a warning.

Idris called that evening, earlier than usual. She had sent him the two columns without a product name in the subject line.

“What did you measure?” he asked.

“Two waits on one slice. Forty-four from booking. Seventy-one from referral written. Window named. Owner named.”

“What did you refuse?”

“An average. A slogan that swapped forty-six for seventy-one. A vendor figure beside a Nour rate.”

“Who will run it?”

“Lina can refresh the extract. Maha can say whether eighteen is still their number. I cannot yet say who will run a Monday list, because I have not designed the Monday list.”

“Good,” Idris said. “Keep the clocks named. A field pattern that averages two clocks will travel badly.”

After he hung up she stood at the warehouse window. The city lights were ordinary. The professional temptation was also ordinary: give steering one number, keep the room calm, move on. Calm bought with a hidden clock would return as a board question she could not defend.

## The missed appointment hint

Maha, shown the abandon definition, nodded. They met at the edge of the floor, away from the headsets. Rania had printed the December line and the definition, nothing else.

“Eighteen percent is our number,” Maha said. “It is not our reason.”

“What would you need to see, to trust a change?” Rania asked.

“A caller who does not start again,” Maha said. “And a screen that shows why Layali sent the referral back. If your measurement cannot see those two things, it is a board measurement.”

Rania wrote that as a request for a later design, not as a finding she could already ship. The measurement had separated the problems. It had not yet chosen a tool.

Lina’s smaller extract stayed on the internal drive. Missed appointments higher when the reminder phone did not match the patient row. Rania asked Lina whether one person could appear as more than one row. Lina said identity work was a later slice, and that merging rows without a rule would invent people. Rania left the hint where it was. A reminder that went to a brother was a different failure from a return that lacked a side. A desk that treated both as “patient communication” would blur the owners.

She walked the hint to Hanan the next morning, without the extract open on a shared screen. Hanan said some patients asked a son or a daughter to take the reminder, and some rows carried the family phone because the registration desk had typed what the patient said in a hurry. “If you send a reminder to the wrong phone,” Hanan said, “the patient misses the slot, and then they call Maha, and then they call us.”

Rania wrote the sentence. She did not count identity errors. She did not merge rows. She marked the missed-appointment rise as a hint, the same mark she had once put beside laterality, before the count existed.

## What measurement refused

Sami asked to put the national containment figure beside Nour’s abandon rate, “for context.” He found her in the lobby after Huda’s meeting, as if the building had given him a standing invitation.

Rania refused. A published figure remained a claim about the site that produced it. Context that mixed two sites was how a vendor number became a Nour fact.

“The board likes context,” Sami said.

“The board likes a number it can repeat,” Rania said. “I will not give them a repeatable mistake.”

He asked whether Meridian intended to exclude vendors from the work. She said Meridian intended to keep Nour’s facts attached to Nour’s files. He smiled the sales smile and left a card she did not pick up until he had gone. She put the card in the notebook as a contact, not as a source.

Tariq asked whether they could now train a model on the returns, since the returns were counted. She said a count was not a training set, and a referral letter was still `phi`. The public model remained for content classed as public. The paste rule had not changed because a measurement had arrived.

Karim asked whether the warehouse extract could live in the development workspace. She said the extract was internal, the workspace was for development, and she would not widen the grant because the figures were interesting. He approved a read of the named extract for the named purpose, with an expiry. Least privilege had not ended when intake ended. It resized when the task resized.

## What steering still wanted

Huda still wanted four verbs live before Ramadan. Rania now had to say which family each problem belonged to. A language model was not yet a candidate. It was a word on a slide.

She sat with the two pages that would not match. Huda’s page: book, reschedule, answer, chase. Live before Ramadan. Every hospital. Rania’s page: two clocks. Eighteen percent, said then checked. One thousand one hundred forty returns. Six hundred ten without laterality. A missed-appointment hint. A screen that would not show a reason. A clinician who owned urgency. A Biryan desk that would not lie about a slot the file had not confirmed.

She felt the old pull to write “assistant” at the top and make the verbs true by force. A chat window could say all four verbs. Saying them was not doing them. Missing laterality was a field. A return reason was a fact the hub already held. A wait was a clock. A reminder to the wrong phone was an identity problem. None of those sentences required a model in order to be true.

She did not yet write the approach. The approach belonged to the next work, after the measurement had been allowed to stand overnight without being averaged. Tonight she wrote the refusals: no single wait figure, no vendor containment beside Nour’s abandon rate, no chatbot as the owner of three problems, no public-model path for the extract.

Noura sent a revised hold for Friday. Title: Wait figures, labeled. Rania accepted that hold. A meeting that asked for labeled figures was a meeting she could attend without a prototype.

Huda’s last message of the day was shorter than the slide. “Bring both clocks. Do not bring a new slogan.”

Rania wrote the message under the measurement note. She laid the dashboard definition beside the extract and read them as objects. One object started at booking and stayed calm. The other object started at referral written and kept the returned rows. Both objects could be sincere. Only a named clock told a reader which question each one answered.

She thought of Yousef’s past call, of Hanan’s empty box, of Umm Saleh’s paper list, of Faisal’s nine minutes. Measurement had not replaced those rooms. It had given the rooms a way to be checked. A past call remained a claim until a held file supported it. The hub extract now supported the count of returns. The warehouse extract now supported the two waits. The missed-appointment rise remained a hint.

Then she wrote the question she could not yet answer, because answering it would be a choice of tools, and the tools had to wait until each problem had a family: if a missing laterality field, a hidden return reason, a late clock, and a reminder to the wrong phone are different failures, which family does each one belong to, and what is a language model still for?

[[topics:t04,t07,t16,t19,t20]]
