import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t62-vignette-01",
    topicSlug: "t62",
    clusterId: "delivery",
    title: "Naseem clerks keep the spreadsheet",
    prompt:
      "On go-live morning Naseem clerks open the shared spreadsheet. Which adoption plan makes the new path the normal path?",
    packet: {
      setting:
        "Parallel case. Naseem Municipality runs an invented permit desk. These facts belong to Naseem.",
      facts: [
        "Clerks start the morning on a paper queue and a shared spreadsheet. Coordinators confirm inspection holds. Supervisors write the roster.",
        "A webinar two weeks earlier showed empty screens. Nobody had practised a missing-paper exception.",
        "The roster still lists spreadsheet check as the first act. Some applicants call rather than use a status page.",
        "A readiness note names phone-only applicants and holds no count.",
      ],
      ask: "What should the adoption and training plan do?",
    },
    choices: [
      {
        id: "a",
        text: "Hold another webinar, report logins, and treat a delighted supervisor as adoption.",
      },
      {
        id: "b",
        text: "Train clerks, coordinators, supervisors, and phone agents on real work, close to go-live, including a missing-paper exception and a West queued request. Leave bilingual cheat sheets. Train a trainer. Ask the supervisor to replace spreadsheet check on the roster. Count the named completeness task and the spreadsheet workaround. Invent no phone-only count the note withholds.",
      },
      {
        id: "c",
        text: "Train only the champion clerk, and let peers copy that person on Monday.",
      },
      {
        id: "d",
        text: "Count portal coverage as use for applicants who can only call.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A webinar, a login count, and sponsor pleasure can accompany adoption. They do not replace use of the named task.",
      c: "A champion helps a peer. If only the champion can finish the task, adoption is fragile.",
      d: "Coverage of a network is not use of a path. A phone-only user needs a channel they can reach.",
    },
    explanation:
      "Adoption is use of the named task in the real job, by the named users, on a channel they can reach. Training happens on today's queue, by role, close to go-live. The roster and the workaround decide whether Monday changes.",
    nearMiss:
      "Training on real work while leaving spreadsheet check as the first roster act still schedules the workaround.",
    teach: {
      do: "Name the task, the roles, the workaround, and the channel. Train on real work. Measure weekly use and count workarounds.",
      refuse:
        "Refuse a webinar as adoption, logins as use, coverage as use, and a guessed phone-only population.",
      evidence:
        "A roster that never schedules the path, a channel users cannot reach, a workaround that remains faster, or a weekly count of the named task would change the plan.",
      weak: "A weak engineer trains once, early, in a webinar, and reports logins.",
    },
  }),
  huntCard({
    cardId: "t62-hunt-01",
    topicSlug: "t62",
    clusterId: "delivery",
    title: "Spot the Naseem training plan that will lose on Monday",
    prompt:
      "Read this Naseem adoption plan. Which weakness leaves the morning unchanged?",
    artifact: {
      kind: "plan",
      title: "Naseem go-live adoption",
      body: "Training: one webinar for clerks, coordinators, and supervisors, two weeks before go-live, on empty screens. Aid: a forty-page manual in English only. Trainer: the original builder. Metric: logins in week one. Workarounds: not counted. Phone agents: covered by the portal launch. Phone-only applicants: about a guessed share, filled so the plan looks finished. Roster: unchanged. Weekly reader: none.",
    },
    choices: [
      {
        id: "a",
        text: "The plan names go-live, which is the adoption outcome.",
      },
      {
        id: "b",
        text: "The plan trains one crowd, early, on empty screens, leaves no trainer, measures logins, ignores workarounds and the phone path, invents a missing count, and leaves the roster and the weekly reader unnamed.",
      },
      {
        id: "c",
        text: "The plan includes a manual, which replaces a cheat sheet.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Train each role on today's queue close to go-live, including the held case and the missing file. Leave a one-page cheat sheet in the languages the floor uses. Watch a named trainer run the second session. Ask the supervisor to change the roster. Write the adoption metric with numerator, denominator, window, clock, and source, beside a workaround count. Leave a missing phone-only count missing.",
    explanation:
      "Working is not adopted. A path that operators bypass cannot move the operation. ADKAR can find a stall. It does not replace the metric.",
    nearMiss:
      "Moving the webinar closer to go-live while still training empty screens leaves Monday unpractised.",
    teach: {
      do: "Train by role on real work. Leave a cheat sheet and a trainer. Name who reads the weekly figure.",
      refuse:
        "Refuse an invented survey count, a bilingual floor given one language, and a champion used as the operating model.",
      evidence:
        "Sit with the morning queue after go-live. Watch whether the clerk opens the console or the spreadsheet.",
      weak: "A weak engineer launches. The clerks keep the faster old path.",
    },
  }),
  matchCard({
    cardId: "t62-match-01",
    topicSlug: "t62",
    clusterId: "delivery",
    title: "Match Naseem adoption objects",
    prompt:
      "Match each Naseem adoption object to the meaning that keeps use distinct from neighboring events.",
    pairs: [
      {
        id: "p1",
        left: "Adoption",
        right: "Use of the named task in the real job, by the named users, on a channel they can reach.",
      },
      {
        id: "p2",
        left: "Login count",
        right: "A weak proxy. A person can sign in and still finish the job on the spreadsheet.",
      },
      {
        id: "p3",
        left: "Coverage",
        right: "A site can have a network and still have no trained clerk. Coverage is not use.",
      },
      {
        id: "p4",
        left: "Workaround",
        right: "The old path a role will keep when it is faster, safer, or still scheduled.",
      },
      {
        id: "p5",
        left: "Trainer",
        right: "A named client person who can run the next session without the author.",
      },
    ],
    explanation:
      "The named task, the role, the workaround, the channel, the training session, the trainer, and the adoption metric stay separate. Collapsing them into users or logins hides Monday.",
    nearMiss:
      "Calling the original builder the trainer leaves every later question returning to the person who will leave.",
    teach: {
      do: "Count the named task. Count the workaround beside it. Name the trainer and the scheduler.",
      refuse: "Refuse login counts, coverage claims, and sponsor pleasure as adoption.",
      evidence:
        "A weekly count of completed completeness tasks, from a source the client can rerun, is stronger than a login.",
      weak: "A weak engineer reports that everyone is excited.",
    },
  }),
  gateCard({
    cardId: "t62-gate-01",
    topicSlug: "t62",
    clusterId: "delivery",
    title: "Declare adoption from the launch meeting",
    prompt:
      "Naseem asks to declare adoption after the launch meeting. Choose the gate.",
    situation:
      "A launch event was held. Logins rose on day one. The roster still lists spreadsheet check as the first act. Clerks have not practised a missing-paper exception. Phone agents have no script. The weekly named-task count has not been read.",
    gates: ["go", "pause", "refuse"],
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Declaring adoption from a launch meeting treats applause and logins as use of the named task.",
      pause: "A pause can wait for Monday. The declaration itself is still refused until the named task is counted.",
      refuse:
        "Refuse the adoption claim. Change the roster, train the unfinished task on real work, include the phone path, and count weekly use beside the workaround.",
    },
    explanation:
      "The first week is not the adoption verdict. If logins rose and the named task did not, the metric was wrong. If the roster still lists the old first act, adoption is blocked.",
    nearMiss:
      "Pausing the declaration while still reporting logins as the success figure leaves the wrong metric in the readout.",
    teach: {
      do: "Measure weekly use of the named task, count workarounds, and name the supervisor whose roster makes the path the default.",
      refuse: "Refuse a delighted sponsor as the floor, and refuse a launch party as reinforcement.",
      evidence:
        "A weekly console log of completeness tasks finished on the new path, beside spreadsheet rows still opened, would change the claim.",
      weak: "A weak engineer treats the launch meeting as the adoption evidence.",
    },
  }),
];
