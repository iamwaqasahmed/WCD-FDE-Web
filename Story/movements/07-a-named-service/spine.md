# A named service

## The green suite

Sunday, 31 January, the development workspace at Al-Noor smelled of cold coffee and the plastic of a borrowed keyboard. Rania had the thin path open on her laptop and a second window on the private-cloud clock Karim had allowed her to read. The path could already fetch a referral status. It could already stop when a caller used emergency wording. It could not yet print a booking receipt a coordinator would trust, and it was not yet a service Nour could deploy.

Tariq arrived with a pastry and the look of a man who had already decided the morning was won.

“The receipt test is green,” he said. “I ran it twice.”

She had written the test the night before. A coordinator asked for a booking receipt. The path printed a date. The test compared that date to today. Today, on her laptop, was 31 January. The receipt said 31 January. The suite stayed quiet.

She looked at the corner of her own screen. Then she looked at the workspace clock. Both said 31 January, which should have been a comfort. It was not. On Thursday she had changed the laptop clock to match a hotel machine that had been a day behind, and she had put the laptop back by hand. She was no longer sure the hand had been careful.

“Run it again,” she said. “Pin the clock to Nour’s date.”

Tariq frowned. “If we pin it, we are testing a fake day.”

“We are testing the hospital’s day. The laptop day is a convenience.”

He pinned the clock. The receipt still printed the laptop’s idea of today, which she had left one day behind while she was tired. The test failed. The receipt said 30 January. Nour said 31 January. A patient who read that receipt would have been told yesterday.

Tariq reached for the pin. “If we take the pin off, it goes green again.”

Rania left the pin where it was. A test that could not fail was a decoration. She had watched a factory suite stay green for a week while the storekeeper searched for a bearing the catalog had never held. The suite had compared the search box to a cheerful sentence. The shelf had been the grade.

“Leave it red,” she said. “Then we fix the receipt.”

She changed the receipt so the date came from Nour’s clock. She ran the test again. It passed for a reason she could name. Tariq watched the green return and did not smile this time.

“The first green was a laptop agreeing with itself,” he said.

“Yes.”

A journey that grepped a fluent sentence would have stayed green either way. The booking row was the grade. She wrote that on the test note in the short lines a later reader could use without her.

[[artifact:test-note|the test note]]

## Fixtures that could fail

Monday morning she asked Tariq to build fixtures. He opened a clean folder and began with a tidy Al-Noor referral: laterality filled, status accepted, a booking already on NourChart, a receipt dated in the middle of a working afternoon.

“If the suite stays green,” he said, “steering will believe we are ready.”

“Steering will believe the suite,” Rania said. “The suite has to be able to disappoint us.”

She listed the ugly cases on a card and set the card beside his keyboard. A returned referral, with the reason the hub already held. A missing laterality on a Layali ophthalmology path. A Wadi Qamar request that could not be confirmed live. A receipt dated on Nour’s clock across midnight, when the hospital day had already turned and a laptop in another zone might still be living in yesterday.

Tariq looked at the card. “These will fail.”

“Some of them should fail until the path is honest. A fixture that cannot fail is how the factory demo stayed convincing.”

They pinned the clock. They graded the referral row and the booking row. They did not grade the sentence the model wrapped around the row. A status in the reply had to match the hub. A receipt date had to match Nour. A Wadi Qamar request had to stop short of a live slot, because QamarSched did not offer one.

The midnight fixture failed first. The path wrote the receipt from a helper that still asked the laptop for the hour. After eleven at night in Riyadh the laptop and the hospital could still share a date. After midnight they could not, and the helper had never been asked to notice. Rania kept the fixture red until the helper read Nour’s clock. Then she ran it again. The receipt carried the hospital day. The test passed.

The returned-referral fixture failed in a quieter way. The path fetched the hub, found the status returned, and wrote a smoother sentence: the referral was being reviewed. The hub had not said reviewed. The hub had said returned, with a reason. Rania kept that fixture too. A fluent kindness that changed the row was a failed grade.

Tariq wanted to drop the Wadi Qamar fixture “until booking is in scope.” She left it in. Scope that hid a site was how a city path learned to lie to a second city.

By noon the suite was smaller than he had hoped and louder than she had feared. Three fixtures still failed. She wrote their names on the card and did not call the morning a setback. A suite that could fail was doing the work a demo could not.

## The paragraph Maha would not keep

Maha came down from the contact-center floor at two, still wearing the headset around her neck. She had agreed to try the coordinator view for twenty minutes. Rania had prepared a paragraph of instructions: how to open a referral, how to read a status, how to notice a return, how to stop if the caller used emergency wording.

Maha read the first two lines and put the paper down.

“My agents will not read it,” she said. “Put the next action on the screen.”

Rania felt the old wish to explain the paragraph more clearly. She put the wish down with the paper. Users who would not read a paragraph were still users. A screen that needed a manual had already lost the floor.

They sat at Yousef’s empty desk while the afternoon queue ran in the next room. Rania changed the coordinator view until it said only what the next action required. Status from the hub. If the hub said returned, show the reason. If the caller used red-flag wording, hand to a person. No paragraph. No second page of caveats.

Maha asked for a returned Layali referral she already knew. The screen showed returned, and under it the reason Hanan had stamped: laterality missing. Maha nodded once.

“That is the screen,” she said. “The last screen showed returned and made Yousef hunt.”

Yousef, passing, leaned in and read the reason without asking. “If this stays,” he said, “I stop putting people on hold to ask Layali.”

Rania wrote the screen rule beside the test note. A coordinator who would not read a paragraph still had to be able to act. The next action belonged on the glass.

Maha stood. “Do not add a help tab. A help tab is a paragraph with a smaller font.”

“I will not add a help tab.”

“Good. Then I can try it on a real Monday, when you are not sitting here.”

## Karim and the URL

Tuesday, Karim received her in the glass office above the private-cloud racks. He did not offer coffee. He offered a question.

“What is the name of the thing you want to deploy?”

“nour-access-status,” Rania said. “Private cloud. Coordinator status from the Referral Hub. Human stop on red-flag wording. No booking write on this deploy.”

He wrote the name. A named service was a thing Karim could point at, probe, and take away. A laptop demo had no name he was willing to put on a register.

“Probe?”

“A health endpoint. No patient text. If the probe fails, the URL stays dark.”

“Hash?”

“The registered prompt hash. The one on the slide is an alias. An alias is not a register.”

“Secrets?”

“The controlled store. The repository does not hold them.”

Karim looked at her for a moment, as if checking whether the sentences had been memorized for him or learned from the last three weeks. Then he opened the grant screen.

“I will give you the private-cloud URL after the probe answers and the hash is registered. I will not give it because a steering date is close. G3 is a named, probed, hashed, secret-separated service. A demo on a laptop is a different object.”

She deployed to the private cloud with Tariq watching the probe. The first probe failed. The health endpoint had been written to return a cheerful sentence, and the checker wanted a status it could read without interpreting prose. Rania changed the endpoint. The second probe answered. Karim registered the hash she showed him, then asked her to read the register back. The hash on her slide and the hash in the register were the same string. He still made her read it. A hash on a slide was a picture of a hash.

Secrets stayed in the controlled store. She typed the store’s name into the deployment note and did not type a credential. Tariq asked whether they could keep a development secret in the workspace “until Thursday, for convenience.” Karim answered before she did.

“Convenience is how a secret becomes a copy.”

The URL appeared only after those checks. Rania opened it from a machine that was not her laptop. The probe answered. The coordinator view asked the hub. A returned referral showed its reason. She did not call the afternoon a launch. She called it a named service that had answered a probe.

[[artifact:deployment-note|the deployment note]]

Huda’s assistant sent a note an hour later: the Chief Digital Officer hoped the desk could now book. Rania wrote the hope down as a claim about a wish. G3 could accept a named service. G3 could not invent a live slot QamarSched did not hold.

## The city demo that looked finished

Wednesday morning Tariq showed her a recording from the day before. He had been proud of it. A city coordinator at Al-Noor had asked the laptop path to book a Wadi Qamar patient, “so we can see the desk work for every hospital.” The path had written a booking on the NourChart side, because NourChart was the live system the city path knew. The screen had said booked. The coordinator had smiled. The recording ended on the smile.

Rania asked for the nightly file.

The file arrived after a delay that Umm Saleh would have recognized. QamarSched’s morning extract did not know the booking. The patient, if anyone had called her, would have been told a slot the second city’s scheduler had never held.

“It looked finished,” Tariq said.

“It looked finished on the city path. The nightly file is the system of record for that hospital. A booking NourChart invented for Wadi Qamar is a sentence.”

She closed the recording. The factory came back without being invited: a demo that everyone liked, a storekeeper who never used the search, a week in which the spreadsheet returned. She had almost let a city smile stand in for a second city’s file.

“We do not show that recording to steering,” she said.

“Huda asked for every hospital.”

“Every hospital is reach. Reach does not create an interface. Wadi Qamar drops a nightly file. The file cannot confirm a live slot. A path that writes booked before the file arrives has promised a fact it does not have.”

Tariq sat with that. He was not trying to harm the patient. He was trying to make the sponsor sentence true by force. Force, on a live booking, became a lie with a timestamp.

## The thin line from Biryan

Umm Saleh called at noon. The line from Biryan thinned and returned, as it always did. Rania took the call in the ambulance-bay room, where the corridor noise died.

“They told the primary centers a desk is coming,” Umm Saleh said. “A woman is on my other line. She wants a Wadi Qamar eye clinic. Can your desk book her live?”

Rania looked at the morning extract still open on the laptop. The city demo had said booked. The file had said nothing.

“QamarSched cannot confirm a live slot,” she said. “If I tell you booked, I am telling you a city sentence.”

Umm Saleh was quiet long enough for the line to thin again. When she came back, her voice was the same practical voice she had used in January.

“Then what can I tell her that I can stand behind?”

Rania had the sequence half-written already, because the non-goals from January had named the refusal and had not yet named the work the site could keep. She read it as a sequence a coordinator could train.

“Take the request. Write it where Biryan and the Wadi Qamar desk can both see it. Wait for the nightly file. When the file arrives, confirm or refuse. Then a person calls the patient back. You own the callback at Biryan. The Wadi Qamar desk owns the callback for that hospital.”

“And if the file is late?”

“Then the paper callback list stays. You do not tell her a slot the file has not confirmed.”

Umm Saleh breathed out, a small sound on a thin line. “That I can apologize for honestly. If the file says no, I call her and I say no. If your desk says booked and the file says nothing, I am the one who apologizes, and I have nothing true to say.”

Rania wrote the sequence on the Wadi Qamar change note. Ask: live booking. Interface: nightly file, no live confirmation. Sequence: take the request; wait for the nightly file; confirm or refuse; human callback. Do not promise a live slot the file cannot confirm.

[[artifact:qamar-change|the Wadi Qamar change]]

She did not dress the sequence as a temporary embarrassment. A live promise the interface could not keep was a false adoption plan. Biryan would meet the desk on the phone. The phone would remember the first lie longer than steering would remember a demo.

## The notebook in the repository

Thursday morning Karim sent a one-line message: a development credential had appeared in the repository overnight. He had already locked the credential. He wanted the copy.

Rania found the notebook in a folder Tariq had committed “for convenience.” The notebook held a working session from Wednesday: probe checks, a coordinator query, and, near the bottom, the development credential in plain text, pasted so he would not have to open the store each time the workspace asked.

Tariq stood in the doorway, already pale. “It is only the development credential. It is not production.”

“A development credential still opens a development copy of patient-shaped data,” Rania said. “And a repository remembers. A secret in a repository is a copy with a long memory.”

She did not ask him to explain the paste more carefully. She asked where the copies were. The notebook. The commit. Any clone. Any ticket he had dropped a snippet into. They walked the list with Karim. Karim rotated the credential. Rania took the notebook out of the repository and wrote the store’s name on the deployment note again, in case anyone later treated the note as a place a secret could live.

“I was trying to go faster,” Tariq said.

“I know. Speed is how copies happen. The store is the store. The repository is the repository.”

Karim, on the call, did not shout. He wrote the time of the lock and the time of the rotation. “Next time I find a secret in the repository, the URL goes dark until the rotation is done. G3 is secret-separated. A named service that carries its secret in git is a named leak.”

Rania accepted the sentence. She had almost treated the notebook as a private scratch pad. A committed scratch pad was a public object inside Nour’s own walls.

## Smoke first

They smoked the private-cloud URL before any wider change. Rania ran the probe from the coordinator machine Maha had named, not from the laptop that still held yesterday’s prompt in a local folder. The probe answered. The hash matched the register. The coordinator view fetched a returned referral and showed the reason. A red-flag sentence stopped and handed to a person. Dr. Faisal, asked to watch the stop on the named service, stood at the back of the room as he had in January.

“The laptop is not the service,” he said.

“The laptop is not the service,” Rania said.

A laptop that still ran yesterday’s prompt could still speak. Speech was not the deploy. G3 was the named thing on the private cloud: nour-access-status, probed, hashed, secret-separated.

Tariq asked whether they could smoke once and then change the prompt “because the new wording is kinder.” Rania refused the wider change until the smoke had finished. A kinder sentence that had not been smoked on the named URL was a laptop habit. They finished the smoke. Then she allowed one wording change, registered a new hash, and smoked again. The second smoke was slower than Tariq wanted. It was also the first time the hash on the register moved because a person had decided it should move.

Maha tried the named URL from the floor. She asked for a returned referral. The reason appeared. She asked Yousef to try without her standing there. He tried. He did not open a paragraph. He read the next action and went back to the queue.

“If this is the thing,” Maha said, “do not give me a second thing that lives only on your laptop.”

## What Biryan could train

Umm Saleh called again on Thursday afternoon, after the smoke. The woman from the morning was still waiting. Umm Saleh had not told her booked. She had told her the request was taken and a person would call.

“Ask me again,” Umm Saleh said. “I want to hear if the sentence changed.”

Rania read the change sequence from the note, slowly, because the line was thin. Request. Nightly confirmation. Human callback. No live slot.

Umm Saleh repeated it back, in her own order, which put the callback first because the callback was what the patient would hear. “I take the request. I wait for the file. I confirm or I refuse. I call her. I can train Biryan on that. I cannot train Biryan on a lie.”

“Then we will not ask you to.”

“And the city hospitals?”

“Al-Noor and Layali can read live appointments from NourChart. That is a different interface. I will not copy the city sentence onto your desk.”

Umm Saleh said she would write the sequence on the paper beside the callback list. Paper, at Biryan, was still a system. Rania did not ask her to abandon it for a screen the file could not feed.

After the call, Rania sat with the three notes: the test note, the deployment note, the Wadi Qamar change. A test that could fail. A named service. A booking promise the nightly file could keep. None of the three was Huda’s sentence. All three were things a Monday could run.

## The two rows under the service

That evening Lina sent a small extract she had pulled while checking reminder phones. Two rows. The same family phone. One national identifier typed with a missing digit. A reminder had gone out on the first row. The second row held a Layali ophthalmology appointment for the following week.

Rania did not merge the rows. She did not ask Tariq to merge them because the phone matched. She wrote the pair on a card and put the card beside the deployment note.

The service was up. The probe answered. The hash matched. The secrets sat in the store. Umm Saleh had a sequence she could apologize for honestly. Under the service, the data still treated one person as two rows. A reminder that trusted the phone on the row would do exactly what the row said. The row could still be wrong.

She called Idris from the hotel stairwell.

“What did you measure?” he asked.

“A receipt that failed when I pinned Nour’s clock. A Wadi Qamar booking the nightly file did not know. A secret that had been committed.”

“What did you refuse?”

“A suite that could not fail. A live slot the file cannot confirm. A laptop as the service.”

“Who will run it?”

“Maha can try the named URL. Umm Saleh can keep the callback. Karim can take the URL away. I have not yet made one person into one row.”

“Good,” Idris said. “Write that the service is up and the identity is still open. Then sit with the two rows before anyone’s reminder job decides they are the same person.”

She stood on the stairwell after he hung up. The named service was the first thing this engagement had put on Nour’s private cloud that Karim could probe. It was not yet a desk that knew who the patient was.

Tomorrow the calendar would turn toward the week Ramadan hours began. Tonight the two rows stayed unmerged, and the reminder job stayed off that pair.

[[topics:t11,t44,t46,t48,t49,t61]]
