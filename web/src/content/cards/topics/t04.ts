import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  recallCard({
    cardId: "t04-recall-01",
    topicSlug: "t04",
    clusterId: "profession",
    title: "Close a measurement window",
    prompt:
      "A thin slice has printed. The sponsor is pleased. What decision do you retrieve about go, reshape, or stop, and what must sit beside the completion rate before that decision is written?",
    explanation:
      "Outcome ownership means the client's operation has changed. A close is a written decision from the metric card, adoption, cost per completed task, harm, and remaining gates. Go needs the same card the baseline used. Reshape changes one thing and remeasures. Stop is a complete outcome when the evidence says the work should not proceed.",
    nearMiss:
      "Waiting for a happier sponsor sentence still leaves the seven-part card unread. A pleased meeting is a political fact. It is recorded on a separate line.",
    teach: {
      do: "Write go, reshape, or stop from the same card, with adoption and cost per completed task beside the rate, and name the evidence that would reopen the choice.",
      refuse: "Refuse a happy sponsor, a hoped-for reduction with no denominator, and a metric the client cannot rerun.",
      evidence:
        "A later window on the same card, with unused channels visible, guardrails held, and cost inside the finance gate, can change reshape into go.",
      weak: "A weak engineer declares go because the demo landed and the room was pleased.",
    },
    difficulty: "core",
    answer:
      "Write go, reshape, or stop from evidence, not from the sponsor's mood. The completion rate sits on a seven-part card: baseline, target, numerator, denominator, window, clock, and source. Adoption is named users finishing the named task. Cost per completed task keeps retries and rework in the numerator. Go needs those readings, held guardrails, bounded harm, and named remaining gates. Reshape changes one thing and remeasures on the same card. Stop is written when a person already owns the decision, the honest card already meets the target, harm is unbounded, the metric cannot be rerun, or cost cannot clear after an honest reshape.",
  }),
  vignetteCard({
    cardId: "t04-vignette-01",
    topicSlug: "t04",
    clusterId: "profession",
    title: "The first intake slice",
    prompt: "The window has closed. Which written decision does this evidence support?",
    explanation:
      "The slice moved completion from 70.0 percent to 76.1 percent on the same card. The board aim of 82 percent is unmet. Cost per completed intake fell. The rework guardrail held. City-desk clerks used the path. Broker offices did not. The board chart still uses a processing-time start. The job is real. The current slice is the wrong shape for a go. Change one thing first: give broker first notices a path the offices can actually use, and keep the same card.",
    nearMiss:
      "Calling the slice a go because cost fell and the sponsor attended the demo still leaves the target unmet and a served channel unused.",
    teach: {
      do: "Write reshape. Keep the family, the success rule, and the clock unchanged for the next window. Add the broker path the offices can reach.",
      refuse: "Refuse a go on the demo, the sponsor's hoped-for reduction as a measurement, vendor containment as this insurer's completion, and a cost figure that prices only successful tokens.",
      evidence:
        "A later window at or above the board aim on the same card, with broker use visible, guardrails held, and cost still inside the finance gate, would support a go to a wider slice.",
      weak: "A weak engineer rewrites the board aim after the later window prints, or changes three things in one morning.",
    },
    difficulty: "stretch",
    packet: {
      setting:
        "Naseem Mutual claims intake, invented parallel case. First notices arrive by portal, broker email, or phone. The intake supervisor owns completion.",
      facts: [
        "The outcome baseline on twenty operating days was 868 of 1,240 offered first notices, 70.0 percent, clocked at first notice received, sourced from the intake register.",
        "The first city-desk slice printed 312 of 410, 76.1 percent, on the same card. The board aim written before the window is 82 percent. The return-and-rework guardrail held.",
        "Eighteen of 24 city-desk clerks completed at least one live file on the new path. Six broker offices still email PDFs. Zero of those six used the new path.",
        "Cost per completed intake fell from 109.8 riyals to 72.4 riyals, with retries and rework in the numerator. The sponsor attended the demo and wrote that the room was pleased. The board chart still names keyed_date as its start column.",
      ],
      ask: "Should the engagement go, reshape, or stop?",
    },
    choices: [
      {
        id: "a",
        text: "Go. Completion rose, cost fell, and the sponsor was pleased, so the board aim can be treated as close enough.",
      },
      {
        id: "b",
        text: "Stop. Any miss of the board aim means the job was never real, even though city completion moved and the guardrail held.",
      },
      {
        id: "c",
        text: "Reshape. Keep the same card, change one thing by giving broker offices a path they can use, and remeasure. The target is unmet and a served channel is unused.",
      },
      {
        id: "d",
        text: "Go, after replacing the register clock with the board chart's keyed_date so the printed median can stand as the outcome.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "A rise that still misses the target written before the window, with a served channel unused, is a reshape. Sponsor pleasure is a separate line.",
      b: "Stop is for a blocked decision, an already-met honest card, unbounded harm, a metric the client cannot rerun, or cost that cannot clear. This slice moved on the same card.",
      d: "Event time and processing time answer different questions. Mixing clocks after the result is a selected story.",
    },
  }),
  huntCard({
    cardId: "t04-hunt-01",
    topicSlug: "t04",
    clusterId: "profession",
    title: "The steering metric card",
    prompt: "Read the metric card offered for steering. Which weakness is the outcome-ownership failure?",
    explanation:
      "A success metric is a rerunnable sentence. Baseline, target, numerator, denominator, window, clock, and source travel together. The denominator is offered work. Open cases stay visible. A hoped-for reduction stays a claim until those parts are named and the figure is counted or measured. A happy sponsor and a vendor containment figure sit on separate lines.",
    nearMiss:
      "A missing slice for language is a real later gap. The first failure on this card is a slogan metric with no offered-work denominator and a sponsor sentence treated as the result.",
    teach: {
      do: "Rewrite the card with the seven parts, open cases visible, figures marked said, counted, or measured, and adoption and cost on their own lines.",
      refuse: "Refuse a 40 percent hope as a measurement, a board median as the outcome baseline, and login counts as completed intake.",
      evidence:
        "A register extract on a named clock, with exclusions written before counting, would let a counted baseline replace the slogan.",
      weak: "A weak engineer pastes the sponsor's percentage into the target cell after the demo.",
    },
    difficulty: "core",
    artifact: {
      kind: "dashboard",
      title: "Naseem Mutual steering card, draft",
      body: "Success: cut incomplete files by 40 percent before motor season, as the director asked. Baseline: last year's board median of 1.4 days, start column keyed_date. Result this week: the assistant replied on 312 files, and the room was pleased. Containment from a national pilot is 68 percent, so intake is on track. Open files were left out because they have not finished. Cost: successful model tokens only.",
    },
    choices: [
      {
        id: "a",
        text: "The card treats a hoped-for reduction as the metric, hides the offered-work denominator and open cases, mixes a board clock with a slogan, and counts assistant replies as completed intake.",
      },
      {
        id: "b",
        text: "The card uses a serif heading, so finance may not take the page seriously.",
      },
      {
        id: "c",
        text: "The card should have used a language-model accuracy score as the outcome, because the sponsor named an assistant.",
      },
      {
        id: "d",
        text: "The card is weak mainly because it does not yet print a vendor brochure price for tokens.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Write a seven-part card from the intake register: success rule, exclusions, baseline on first-notice event time, offered-work denominator, open cases visible, adoption as clerks finishing live files, cost per completed intake with retries and rework, and the sponsor sentence kept as a claim.",
  }),
  gateCard({
    cardId: "t04-gate-01",
    topicSlug: "t04",
    clusterId: "profession",
    title: "Declare go from the demo",
    prompt: "Steering asks you to mark the engagement as a go. Choose proceed, narrow, or stop.",
    explanation:
      "Go needs the measured metric on the same card, adoption of the named task, cost per completed task inside the finance gate, held guardrails, bounded harm, and named remaining gates. A demo with a pleased sponsor supports go only when the card also holds. Here the seven-part card is unfilled, the board clock disagrees with the register, and broker offices have no path. Narrow is the specified-further-work habit: write the card, measure the baseline, and keep the hoped-for reduction marked as a claim.",
    nearMiss:
      "Stopping the whole engagement because the demo is unfinished would throw away a real intake job. The honest move is to refuse go and reshape the measurement work.",
    teach: {
      do: "Narrow. Fill the metric card, measure the outcome baseline on the register clock, and keep adoption and cost off the demo line.",
      refuse: "Refuse a go on thanks, containment, or a processing-time median.",
      evidence:
        "A later window on a filled card, with the target written before that window, would be required before proceed.",
      weak: "A weak engineer lets a pleased steering room close the metric.",
    },
    difficulty: "core",
    gates: ["proceed", "narrow", "stop"],
    situation:
      "Naseem Mutual steering has seen a demo on sample first notices. The director repeats a hoped-for 40 percent reduction. The intake register has not yet been counted on the success rule. The board chart prints a median whose start column is keyed_date. Six broker offices still send PDFs. No cost-per-completed-intake figure has been computed. The sponsor asks for a go so motor-season planning can start.",
    correct: "narrow",
    criticalIfGo: true,
    why: {
      proceed: "Proceeding would declare outcome ownership from a demo and a hoped-for reduction, with no baseline and no offered-work denominator.",
      narrow:
        "Narrow the work to the metric card, the register clock, adoption as completed intake, and cost per completed task. Keep the 40 percent marked as a claim.",
      stop: "Stop would be right if a person already owned the decision, harm were unbounded, or the metric could not be rerun. Those facts are not yet shown. The job still needs an honest card.",
    },
  }),
];
