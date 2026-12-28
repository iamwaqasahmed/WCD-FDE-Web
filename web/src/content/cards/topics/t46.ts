import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t46-vignette-01",
    topicSlug: "t46",
    clusterId: "quality",
    title: "Naseem demo tour sold as acceptance",
    prompt: "Naseem Benefits Portal can show status on a laptop chat. Many claimants arrive by phone, and many are helped by a caregiver. What is the acceptance decision?",
    packet: {
      setting: "Invented parallel case: Naseem Benefits Portal. Not a real client.",
      facts: [
        "The builder signed in on a laptop, opened a rich chat, and asked a fluent question. Steering watched and recorded acceptance.",
        "Arabic status sits under a long policy paragraph. A phone user gave up before finding the issued status word.",
        "The helper path is absent. Caregivers share the claimant password.",
        "On the file-only site the sentence says booked, while the store still says queued.",
        "The clerk morning queue can separate queued and confirmed.",
      ],
      ask: "What should happen to acceptance?",
    },
    choices: [
      {
        id: "a",
        text: "Keep the recorded acceptance. The demo showed a correct backend, and remaining trouble is training.",
      },
      {
        id: "b",
        text: "Treat the unfinished phone, caregiver, and file-only journeys as defects. Write task cards, observe real users, fix, and retest the same tasks.",
      },
      {
        id: "c",
        text: "Ship chat as the only channel, and ask caregivers to keep using the claimant password until a later release.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A demo tour is a walkthrough the builder controls. UAT is a test the user can fail. An unfinished journey is a defect even when the backend row is correct.",
      c: "Password sharing destroys attribution. A helper path follows the authority's rule, or a staffed channel finishes the task. Chat as the only path fails phone and low-literacy users when the short status fails.",
    },
    explanation:
      "Usability is whether the intended user can finish the task. The phone Arabic status path, the caregiver path, and the honest queued sentence are unfinished. Training does not close a hidden status or a shared password. Criteria are written before UAT. The same tasks are retested after the fix.",
    nearMiss:
      "Calling the failed phone task a training gap is the near miss. The status was hidden under policy text. That is a defect.",
    teach: {
      do: "Name the user, the device, the language, the start state, the success condition, and the store check. Include caregiver, phone-only, and bilingual paths.",
      refuse: "A demo tour sold as UAT, a desktop-only ship for a phone desk, and a machine translation presented as issued language.",
      evidence: "A named user who finished, with the store in the expected state, or a named user who could not finish.",
      weak: "Steering signs after a fluent laptop demo. The caregiver on a phone cannot find the status.",
    },
  }),
  gateCard({
    cardId: "t46-gate-01",
    topicSlug: "t46",
    clusterId: "quality",
    title: "Desktop-only portal for a phone desk",
    prompt: "Naseem's users arrive by phone. The portal status journey works on a laptop and fails on a real phone. What is the field call on ship?",
    situation:
      "The authority's claimants check application status on a phone. The short status path is visible on a large monitor. On a real phone the issued status sits off-screen, the confirm control is too small to tap, and a dropped network loses a half-filled booking with no recovery. The sponsor asks to ship the desktop portal now and to add a phone layout later. No staffed phone channel currently finishes the same status task.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A desktop-only ship leaves the desk's users unable to finish. A later layout does not repair today's unfinished journey.",
      pause: "Pause would fit if a staffed phone channel already finished the same task and the remaining work was a dated layout. Here no such channel exists, and the ask is to ship the unfinished path.",
      refuse: "Phone-only users need a channel. The journey works on a phone, or a staffed phone channel finishes the same task. A desktop-only portal is a refused ship for this desk.",
    },
    explanation:
      "Phone-only means the person has a phone. The journey is tested on a real phone. Status stays visible. Touch targets can be hit. Recovery exists when the network drops. A pass on a large monitor is not a phone pass.",
    nearMiss:
      "Pausing while still planning to ship the laptop path is the near miss. The refused ship is the desktop-only portal with no staffed alternative.",
    teach: {
      do: "Test on a real phone. Record the device. Keep status visible without horizontal scrolling. Provide a recovery path.",
      refuse: "A resized desktop window treated as a phone test, and a ship that the intended user cannot finish.",
      evidence: "A phone user who states the issued status, with the store in agreement, or a phone viewport that hid the status.",
      weak: "A laptop screenshot offered as acceptance for a phone desk.",
    },
  }),
  huntCard({
    cardId: "t46-hunt-01",
    topicSlug: "t46",
    clusterId: "quality",
    title: "Status buried under policy text",
    prompt: "Read the Naseem status screen note. Which weakness makes the journey unfinished?",
    artifact: {
      kind: "dashboard",
      title: "Naseem Benefits status, first screen",
      body: "The first screen opens with four paragraphs of eligibility policy. The issued status word sits below the fold, in a machine translation that the letter never uses. Queued file-only requests are labelled booked. Success is shown only as a green bar. The error path says \"Something went wrong\" and clears the form. Keyboard users cannot reach the status control. The builder coached two colleagues through the path and recorded a pass.",
    },
    choices: [
      {
        id: "a",
        text: "The person cannot finish: status is buried, language is unissued, queued is shown as booked, recovery is absent, and the pass was coached.",
      },
      {
        id: "b",
        text: "The screen is weak because it lacks a richer chat. A longer assistant paragraph would make the policy easier to read.",
      },
      {
        id: "c",
        text: "The green bar is enough. Color is the fastest status signal, and coaching is normal in a first UAT.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Put the issued status, the clock, and the next action first. Keep policy behind a labelled link. Use issued language. Show queued versus confirmed honestly. Announce status to assistive technology. Name the field and the fix on error. Observe real users without coaching, and check the store.",
    explanation:
      "A status check does not require a paragraph of policy reading. Status first. The person-facing sentence matches the interface clock. A file-only site does not say booked. Status by color alone is unfinished for a user who cannot see the color. Builder coaching turns a UAT pass into a claim.",
    nearMiss:
      "Adding a richer chat leaves the short path unfinished. Low-literacy and phone users still need status, clock, and next action.",
    teach: {
      do: "Write the short path. Use issued bilingual labels. Keep queued and confirmed visible. Test keyboard, labels, and status messages.",
      refuse: "A policy wall before status, a false booked sentence, and a coached demo recorded as UAT.",
      evidence: "A user who can state the issued status and the next step, with the store in agreement.",
      weak: "Accurate sentences nobody finishes, and a green bar with no text status.",
    },
  }),
  matchCard({
    cardId: "t46-match-01",
    topicSlug: "t46",
    clusterId: "quality",
    title: "Journey to finish condition",
    prompt: "Match each Naseem journey to the finish condition that grades it.",
    pairs: [
      {
        id: "p1",
        left: "Claimant status on a phone, Arabic",
        right: "The user states the issued status word, the store agrees, and the next action is visible without a policy paragraph.",
      },
      {
        id: "p2",
        left: "Caregiver status on a phone",
        right: "The helper finishes without the claimant password, or reaches the staffed channel the authority named.",
      },
      {
        id: "p3",
        left: "Book an interview on a file-only site",
        right: "The store holds one request, and the person sees queued until the file confirms.",
      },
      {
        id: "p4",
        left: "Clerk morning queue",
        right: "The clerk can separate queued from confirmed and can see a missed-file alert.",
      },
    ],
    explanation:
      "Each journey names a user and a finish. Success includes the store. A caregiver path and a claimant path are different journeys. A file-only site stays honest about queued versus confirmed. Operator tasks belong in UAT.",
    nearMiss:
      "Matching every journey to \"the builder completed the demo\" is the near miss. The intended user has to finish, and the store has to agree.",
    teach: {
      do: "Write a task card for each required journey: user, device, language, start state, success, store check, and budget.",
      refuse: "A claimant-only UAT that skips helpers, phones, and the clerk morning queue.",
      evidence: "A UAT record from the real user class, with store checks and retest results.",
      weak: "One laptop chat treated as proof that every journey can be finished.",
    },
  }),
];
