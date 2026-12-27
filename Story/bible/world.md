# World

## Meridian Field

A deployment practice. It sends engineers to sit with one client, build against that client’s systems, and leave something operable. Home office is judged by two things that often conflict: a live client outcome, and a pattern the next client can reuse.

Meridian does not sell a magic model. It sells the work of making a system survive contact with a real organization.

## Nour Regional Health Network

Fictional. Saudi Arabia. Distinct from Al-Waha in name, sites, people, files, and outcomes.

Sites:

- **Al-Noor General Hospital**, the city flagship. Newer hospital system on the private cloud.
- **Wadi Qamar Hospital**, second city. Older scheduler in the hospital data center. Drops a nightly file.
- **Layali Women’s and Children’s Hospital**. High referral volume for ophthalmology and orthopedics.
- Eleven primary centers. Three sit 140 to 180 km out. **Biryan Primary Center** is the one the story follows.

Patient access means referrals, appointments, reminders, and the contact center. A clinician assigns urgency. The assistant does not diagnose, triage, or advise on care. Course laws stay fictional. Real Saudi public context may appear only as background. Nothing in the story is legal advice or a care protocol.

Weekend: Friday and Saturday. Engagement opens Sunday 10 January 2027. Ramadan hours begin Monday 8 February 2027. The sponsor date is a sequencing constraint. It is not evidence.

## Three places a system can run

- Hospital data centers: older hospital systems, and Wadi Qamar’s scheduler. Some facts arrive late. Some never appear as an API.
- Nour’s private cloud, two sites: the newer hospital system, the referral hub, the contact-center tools, and a small GPU quota. Patient data may be processed here. This is the deployment target.
- One contracted public-cloud model: allowed only for content Nour has classed as public.

Labels already in Nour’s catalog: `public`, `internal`, `phi`.

## Systems

- **NourChart**: newer hospital system. System of record for many live appointments at Al-Noor and Layali.
- **Referral Hub**: where a primary-care doctor writes a referral, and where a coordinator returns one.
- **QamarSched**: Wadi Qamar scheduler. Nightly file. No live booking confirmation.
- **Biryan desk**: phone-first. Umm Saleh keeps a paper callback list when the file is late.
- **Contact center**: phone queue, abandoned-call report, agent desktop. A 2023 chatbot sits switched off.
- **Wait dashboard**: board-facing. Starts the wait clock at booking.
- **Warehouse extract**: Lina’s world. Can start the clock at referral written, if asked the right question.
- **Reminder partner**: SMS and a voice fallback. Times out independently of Nour’s sites.
- **HR feed**: consultant leave. A late leave can cancel a published session.
- **Document store**: circulars and clinic-hour notices. A draft is not in force. A superseded PDF is not a citation.

## The real problems

These are the answers the novel eventually shows. They stay hidden until the story earns them.

- The board wait figure and the patient wait are different clocks. The dashboard starts at booking. The patient started waiting when the referral was written. Returned referrals sit in the gap the dashboard never sees.
- Many abandoned calls are not “people want a chatbot.” The caller is asked to repeat a referral the coordinator already returned. The agent cannot see the return reason quickly.
- The most common return reason on the Layali ophthalmology and orthopedics paths is a missing laterality field: left, right, or both. The floor noun is laterality. The sponsor noun was front desk.
- Missed appointments rise when the reminder goes to a family phone stored on the wrong row. One person is not one row.
- The 2023 chatbot was switched off after it booked the wrong clinic from a superseded hours PDF and could not say which document it had used.
- Phone-only patients at Biryan cannot use a chat path the adoption slide will later assume.
- Urgency sorting is a loud wish. Dr. Faisal owns urgency. The assistant may only stop and hand red-flag wording to a person.
