# Plan 17 — Cards

Owns: CRD-01 through CRD-08. Answer leakage in the client bundle is also SEC-04.

## Goal

Cards become retrieval practice for topic decisions. They stop pretending to be a fourth course or a mastery certificate.

## Issues and repairs

### CRD-01 — FSRS crash

**Now:** Stored cards rebuild without `cardId`. `ts-fsrs` throws on the second review.

**Repair:** Persist and restore `cardId`. Add a test that reviews the same card twice. Catch scheduler errors so one card cannot kill the sitting.

### CRD-02 — Answer leaks in the items

**Repair:**
- Stop making the correct option the longest sentence.
- Shuffle options.
- Rebalance gate cards so refuse is not the winning button 53 of 60 times.
- Rewrite cartoon distractors.
- Hunt cards should ask the learner to name the repair, not only the defect.

### CRD-03 — 3D table

**Repair:** Prefer a reading surface over felt, tilt, and flip. If the table stays:
- Keep the brief, the call, and the standard on screen together.
- Stop hiding facts in a 200px scroller.
- Show Held or Missed in text, not only a rim.
- Do not advance the HUD while the learner is still reading the standard.

### CRD-04 and CRD-05 — Mastery lies

**Repair:**
- Do not mark Holding after same-day practice.
- Cluster Holding must require unseen topics to be seen, or stop using Holding.
- Use one unit: cards or topics, not both in the same pair of numbers.
- Product copy already says a correct card is not a passed day. The atlas must not look like a readiness score.

### CRD-06 — Self-rating

**Repair:** Recall stays honor-system only if labeled as such. Default missing rating must not be Good. Recognition hits must not schedule as successful recall.

### CRD-07 — Modes ignore due dates

**Repair:** Still-learning, challenge, and free play must not write FSRS unless the card is due. Challenge must not bypass the daily new cap. Show why a card was dealt.

### CRD-08 — Fake placement

**Repair:** Use the first-run answers, or remove the placement claim. Skip must not mark diagnostic done with no cards.

## Acceptance

- A stored card can be reviewed a second time without throwing.
- A learner cannot pass a sitting by picking the longest option or always choosing refuse.
- The brief and the choices are readable on a 390px phone.
- Mastery labels cannot say Holding after one sitting.
- Cards are linked from the topic they retrieve, and they do not replace the topic.

## Out of scope

Do not add more cards until the scheduler and the item leaks are fixed.
