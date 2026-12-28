import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t36-vignette-01",
    topicSlug: "t36",
    clusterId: "ai",
    title: "Three speakers on the Qasr tower",
    prompt:
      "Qasr corridor wants agents for delay explanation, slot lookup, and customer wording. Which design should ship on the current slice?",
    explanation:
      "Start with a workflow or a single agent. Split only when jobs have different tools, different data, or different evaluation, and the split beats the single-path rival. Slot lookup is a tool. Delay explanation is retrieval of a public notice. A scarce diversion slot is booked by a named coordinator. Three autonomous speakers add failure surface.",
    nearMiss:
      "A later retrieval worker can be earned if logs show the workflow missing a search loop. The current slice does not show those misses.",
    teach: {
      do: "Ship the single-path workflow. Keep customer speech and writes with one owner. Price any later split against the rival.",
      refuse: "Refuse multi-agent as fashion, and refuse workers that can each message the customer.",
      evidence: "Logs that show the workflow missing a retrieval loop the worker would clear, inside the desk budget, could earn a later worker.",
      weak: "A weak engineer draws five agents because a vendor demo showed five agents, and lets each agent call the customer.",
    },
    difficulty: "core",
    packet: {
      setting: "Qasr corridor logistics control tower, an invented operator. The facts are invented for this parallel case.",
      facts: [
        "Slot lookup is a tool against the booking table. Delay explanation is retrieval over public notices the customer may see.",
        "Staff disruption notes are not in the customer's audience. A scarce diversion slot is booked by a named coordinator.",
        "On an invented slice of twenty customer questions, a workflow answers sixteen with a matching slot or a cited public notice.",
        "A vendor sketch has DelayBot, SlotBot, and VoiceBot, each able to message the customer. SlotBot can book a diversion.",
      ],
      ask: "What should the first production path be?",
    },
    choices: [
      {
        id: "a",
        text: "Ship the three-speaker sketch, because each department asked for an agent that talks to the customer.",
      },
      {
        id: "b",
        text: "Give DelayBot the staff notes so explanations are richer, and let VoiceBot promise a new slot.",
      },
      {
        id: "c",
        text: "Add three workers now, even though the workflow already clears the slice, so the architecture slide looks current.",
      },
      {
        id: "d",
        text: "Ship one workflow: look up the slot, retrieve the in-force public notice, phrase the sentence, and leave diversion booking with the coordinator.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "Three speakers produce three stories. Extra agents are a costed split, not a maturity badge.",
      b: "Staff notes fail audience. A promise of a new slot is a write in sentence form.",
      c: "If the single-path workflow already clears the gate, the split stays a later candidate.",
    },
  }),
  gateCard({
    cardId: "t36-gate-01",
    topicSlug: "t36",
    clusterId: "ai",
    title: "Staff notes for a richer delay sentence",
    prompt: "May a customer-facing worker read staff disruption notes?",
    explanation:
      "A worker is a privilege boundary only if its catalog, its data, and its return schema enforce that boundary. Staff notes fail the customer's audience. The public speaker receives only permitted citation objects. A staff span that entered a worker window must not re-enter a public reply.",
    nearMiss:
      "A retrieval worker may log a withheld identifier for an operator with the right role. The customer reply still cites the public notice or says the notice cannot be read.",
    teach: {
      do: "Keep staff notes out of the customer path. Return a public citation object or a named failure.",
      refuse: "Refuse a worker that reads staff notes for better explanations and returns that text to a public orchestrator.",
      evidence: "A signed audience rule that opens a named note to customers would change the filter. A richer sentence does not.",
      weak: "A weak engineer lets DelayBot read staff notes because the customer asked why the corridor is slow.",
    },
    difficulty: "core",
    situation:
      "Qasr's vendor sketch lets DelayBot read staff disruption note SN-08 for better customer explanations. SN-08 discusses a crane fault. Public notice PN-22, in force, states a weather delay on the north approach. The customer may see PN-22. The customer may not see SN-08.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Reading SN-08 into a customer path copies a staff span the asker may not see.",
      pause: "The audience rule is already written. Waiting for a richer sentence does not open the note.",
      refuse: "The customer path cites PN-22 or states that the notice cannot be read. SN-08 stays out of the reply.",
    },
  }),
  huntCard({
    cardId: "t36-hunt-01",
    topicSlug: "t36",
    clusterId: "ai",
    title: "Failing worker invents the missing notice",
    prompt: "Which weak move does this Qasr split note make?",
    explanation:
      "A failing worker returns a named failure. The orchestrator retries within the cap, uses a cheaper fallback, refuses, or hands off. It does not invent the missing slot, the missing notice, or the missing extract. A worker that says the customer was told has not written the store. One catalog of writes remains.",
    nearMiss:
      "A timeout that still restates the slot from the tool is an honest partial answer. Inventing a weather sentence is the failure.",
    teach: {
      do: "Cap each worker, join traces, and stop honestly when a worker fails. Keep writes in one catalog.",
      refuse: "Refuse a fabricated delay reason, a worker write the catalog did not grant, and a second customer speaker.",
      evidence: "A joined trace that cannot reconstruct a worker write, or a timeout that produced a fluent invention, fails the split.",
      weak: "A weak engineer lets the orchestrator fill a silent worker with a confident sentence.",
    },
    difficulty: "core",
    artifact: {
      kind: "plan",
      title: "Qasr later-worker note",
      body: "If the retrieval worker times out, ask the orchestrator to invent a plausible weather delay so the customer is not left waiting. Give the wording worker customer.send so it can apologize without joining the trace. Let SlotBot book a diversion if the customer asks twice. Satisfaction is the worker's step cap.",
    },
    choices: [
      { id: "a", text: "The note names a retrieval worker, which is never allowed after a workflow exists." },
      { id: "b", text: "The note mentions a timeout, which a multi-agent path should hide from the customer." },
      {
        id: "c",
        text: "The note invents a missing notice, grants a worker a customer write, lets a second worker book, and treats satisfaction as a cap.",
      },
      { id: "d", text: "The note keeps a wording worker, which must always speak to the customer directly." },
    ],
    correctChoiceId: "c",
    strongerMove:
      "On worker timeout, restate the slot from the tool and say the delay notice cannot be read now. Keep customer.send and slot.book off the workers. Cap steps with a number the runner enforces. Join the traces.",
  }),
  matchCard({
    cardId: "t36-match-01",
    topicSlug: "t36",
    clusterId: "ai",
    title: "Owner, worker, write, and trace",
    prompt: "Match each Qasr design fragment to the control that holds it.",
    explanation:
      "One owner of the user turn. Workers do bounded jobs and return to the orchestrator. One catalog of writes. A joined trace records each worker assignment, tool call, refusal, and the final reply. Extra agents do not replace the coordinator who books a scarce slot.",
    nearMiss:
      "A worker summary that re-enters the orchestrator stays data. The orchestrator still checks citation, audience, and tool results.",
    teach: {
      do: "Name the single-path rival, one speaker, one write catalog, and one joined trace.",
      refuse: "Refuse workers that message the customer, and refuse a write that escaped a worker catalog.",
      evidence: "A write that escaped in a pilot collapses the split. A cheaper single agent that matches the workflow score also collapses it.",
      weak: "A weak engineer draws the agents and never names who speaks, who writes, or how an incident reconstructs the turn.",
    },
    difficulty: "core",
    pairs: [
      { id: "p1", left: "Customer asks slot, delay, and diversion in one turn", right: "Orchestrator owns customer speech and the join" },
      { id: "p2", left: "Public-notice search later needs a capped loop", right: "Retrieval worker returns a citation or a named failure" },
      { id: "p3", left: "Customer asks to divert onto a scarce slot", right: "Coordinator wait owns the write" },
      { id: "p4", left: "Incident can see only the orchestrator's sentence", right: "Joined trace with a shared turn identifier" },
    ],
  }),
];
