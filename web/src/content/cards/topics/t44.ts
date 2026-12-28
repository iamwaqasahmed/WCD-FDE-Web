import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t44-vignette-01",
    topicSlug: "t44",
    clusterId: "quality",
    title: "Qasr receipt after a payment notice",
    prompt: "The Qasr District permit desk issues a receipt when a payment row is present and the clock is at least the payment event time. Which test grades that promise?",
    packet: {
      setting: "Invented parallel case: Qasr District permit desk. Not a real client.",
      facts: [
        "A receipt is issued when the payment row is present and the injected clock is at least the payment event time.",
        "A draft test sleeps three seconds after posting the payment, then greps the sentence \"receipt issued.\"",
        "On a fast laptop the background writer finishes in one second. In CI the writer is slower.",
        "A second draft test passes when the assistant says \"receipt issued\" even if the receipt row is absent.",
      ],
      ask: "What should the suite do?",
    },
    choices: [
      {
        id: "a",
        text: "Keep the three-second sleep, and lengthen it if CI flakes.",
      },
      {
        id: "b",
        text: "Pin the clock, post a fixture payment, read the receipt store, and fail if the row is absent.",
      },
      {
        id: "c",
        text: "Match the assistant paragraph to a golden transcript and treat that match as the grade.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A sleep proves only that time passed on that machine. The race remains, and CI will flake again.",
      c: "A golden paragraph can pass while the receipt row is absent. The store is the grade.",
    },
    explanation:
      "The receipt promise is a store fact on a pinned clock. The test sets the clock to the payment event time, reads the receipt row, and refuses a sleep or a sentence as proof. A clock set before the event time asserts that no receipt exists.",
    nearMiss:
      "Keeping the sleep and lengthening it treats the flake as a timing inconvenience. The test still never reads the store.",
    teach: {
      do: "Inject the clock, advance it in the test, and assert the receipt row. Treat the person-facing sentence as an extra wording check.",
      refuse: "A sleep as a receipt test, and a journey that greps a cheerful sentence while the store is unread.",
      evidence: "A journey whose sentence and store disagree, or a flake that remains after the clock is pinned.",
      weak: "A three-second sleep that passes on a laptop, and a booking sentence that passes while the receipt row is absent.",
    },
  }),
  gateCard({
    cardId: "t44-gate-01",
    topicSlug: "t44",
    clusterId: "quality",
    title: "Red suite before a dated release",
    prompt: "The Qasr receipt suite is red. The sponsor asks to skip the failing job so the dated release can ship. What is the field call?",
    situation:
      "CI ran the suite on the change that will ship. The duplicate-payment test failed: the same payment event identity produced two receipt rows. The sponsor asks the engineer to edit the workflow so the receipt job is skipped, and to treat the remaining green jobs as proof. The desk has a public date. No owner has accepted an untested duplicate path in writing.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Skipping the red job hides the failure. A double payment can open a second receipt after the engineer leaves.",
      pause: "A pause would fit if the owner still needed to name the untested path. Here the ask is to hide a known red suite, which is a refused act.",
      refuse: "A red suite stops promotion. The workflow is not edited to skip the failing job. Shipping with a named untested path is a public steering decision, and that decision has not been taken.",
    },
    explanation:
      "CI runs the suite on the artifact that will ship. Editing the workflow to skip a failing job hides the failure. The FDE names the untested duplicate path and the harm. A red suite is not promoted.",
    nearMiss:
      "Pausing to \"look again tomorrow\" can look careful. The refused act is the workflow edit that hides the failure, and that edit is already on the table.",
    teach: {
      do: "Keep the red suite as a stop on promotion. Name the duplicate-payment fault and the harm of a second receipt.",
      refuse: "A workflow edit that skips a failing job, and a silent ship of a red suite.",
      evidence: "A green suite on the same artifact after the unique constraint is restored, or a written steering decision that names the untested path.",
      weak: "A skipped CI job sold as a green release, and a coverage number offered in place of the named fault.",
    },
  }),
  huntCard({
    cardId: "t44-hunt-01",
    topicSlug: "t44",
    clusterId: "quality",
    title: "Booking test that greps a sentence",
    prompt: "Read the Qasr journey note. Which weakness is the one that lets a wrong store pass?",
    artifact: {
      kind: "note",
      title: "Qasr booking journey, draft",
      body: "Sign in a fixture applicant. Ask the assistant to book a morning inspection. Wait until the reply contains \"you are booked.\" Mark the journey passed. The scheduler mock always returns success. The suite does not read the slot row, the confirmation identifier, or the audit row. Live model calls stay in this suite so the wording stays realistic. Definition of done: tests pass.",
    },
    choices: [
      {
        id: "a",
        text: "The journey grades a booking sentence and never reads the scheduler store, while a mock that always succeeds hides timeout and refusal.",
      },
      {
        id: "b",
        text: "The journey uses a fixture applicant, which makes the test unrealistic.",
      },
      {
        id: "c",
        text: "The suite should add more sleeps so the assistant has time to finish the sentence.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Record the model reply as a fixture. Assert confirmation identifier, slot row, and audit row. Make the mock able to fail, delay, and duplicate. Name the duplicate-booking fault in the definition of done, and show that the suite fails when that fault is on.",
    explanation:
      "A model can say \"you are booked\" while the scheduler write failed. The journey grades the store. A mock that always confirms cannot prove timeout or refusal. Live model calls belong in evaluation, where variation is measured.",
    nearMiss:
      "Calling the fixture applicant unrealistic misses the grade. Synthetic fixtures keep personal data out of the suite. The defect is the sentence grade and the always-success mock.",
    teach: {
      do: "Assert store, approval, citation, or authorization on the journey. Record model replies. Seed a named fault and watch the suite go red.",
      refuse: "A sentence as the only grade, a mock that always succeeds, and a live model inside a unit or journey suite that must stay stable.",
      evidence: "A seeded fault the suite did not catch, or a journey whose store assertion disagrees with the sentence.",
      weak: "A passing \"you are booked\" line, a suite that stayed green after the idempotency check was removed, and a definition of done that says only \"tests pass.\"",
    },
  }),
  recallCard({
    cardId: "t44-recall-01",
    topicSlug: "t44",
    clusterId: "quality",
    title: "What a journey trusts",
    prompt: "What does a journey test trust as the grade, and what does a passing sentence fail to prove?",
    answer:
      "A journey trusts system state: the store, the approval, the citation record, the queued or confirmed status, and the authorization decision. A cheerful sentence on the screen can appear while the write failed, so the sentence is at most an extra wording check. The suite pins the clock, records model replies as fixtures, and must fail when a named fault is on.",
    explanation:
      "Software tests grade the system the desk depends on. Usability grades whether a person can finish. Evaluation grades model quality on a slice. Those three stay distinct. A green sentence is not a receipt, a booking, or a citation.",
    nearMiss:
      "Treating a matching paragraph as the grade is the near miss. Wording can vary, and a wrong store can sit behind a confident sentence.",
    teach: {
      do: "Name the grade for each critical path before writing the test: store, approval, citation, authorization, queued versus confirmed.",
      refuse: "A golden-file match on model prose as proof that the desk path held.",
      evidence: "A store assertion that disagrees with the sentence, or a seeded fault the suite missed.",
      weak: "A suite that greps \"receipt issued\" and never opens the receipt store.",
    },
    difficulty: "intro",
  }),
];
