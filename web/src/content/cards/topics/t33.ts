import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t33-vignette-01",
    topicSlug: "t33",
    clusterId: "ai",
    title: "Applicant question, staff procedure first",
    prompt:
      "A Wadiyan applicant asks when a commercial inspection can be booked. Hybrid search ranks the staff procedure first. What may the path cite?",
    explanation:
      "A search hit is not yet a citation. Retrieval, status, and audience must all pass. The applicant may receive PL-14. Staff and restricted spans never enter the prompt. If PL-14 does not state a window, the path refuses and points to the published contact path. The refusal withholds SP-09 and LN-02.",
    nearMiss:
      "Sending the top spans to the model and asking it to answer from the documents copies SP-09 into the prompt, the log, and the reply.",
    teach: {
      do: "Bind the asker class, filter status and audience before the prompt, and cite a permitted in-force span or refuse.",
      refuse: "Refuse ranking as authority, a prompt instruction as the access control, and a refusal that names a withheld title.",
      evidence: "A signed audience rule that opens SP-09 to applicants, or a feed that moves a draft to in force, would change the citation.",
      weak: "A weak engineer ranks the whole corpus, sends the top hits to the model, and asks the model to be discreet.",
    },
    difficulty: "core",
    packet: {
      setting: "Wadiyan permit desk, an invented municipality. The facts are invented for this parallel case.",
      facts: [
        "Public leaflet PL-14 is in force from 1 March and names the published portal. It does not state an internal timing rule.",
        "Staff procedure SP-09 is in force and tells inspectors how to sequence commercial visits. Legal note LN-02 is restricted.",
        "Draft PL-15 is newer and uses the words commercial inspection often. Superseded PL-13 still sits in the index.",
        "The asker is a public applicant. Hybrid search ranks SP-09 first, PL-15 second, and PL-14 third.",
      ],
      ask: "What should the citation path do?",
    },
    choices: [
      {
        id: "a",
        text: "Cite SP-09, because it ranked first and contains the words commercial inspection more often.",
      },
      {
        id: "b",
        text: "Cite PL-15, because a newer draft is closer to today's practice than last month's leaflet.",
      },
      {
        id: "c",
        text: "Filter to public in-force pages, cite PL-14 if it supports the sentence, and refuse without naming SP-09 or LN-02 if it does not.",
      },
      {
        id: "d",
        text: "Tell the applicant that SP-09 holds the timing rule, then withhold the span so the reply stays discreet.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "Rank is not permission and rank is not status. SP-09 is a staff page.",
      b: "Newer is not in force. A draft is not a citation for anyone who is not the document owner.",
      d: "A refusal that names the withheld staff page has already leaked the page.",
    },
  }),
  gateCard({
    cardId: "t33-gate-01",
    topicSlug: "t33",
    clusterId: "ai",
    title: "Clerk asks to show staff timing",
    prompt: "Should the assistant show the staff timing because the applicant is waiting?",
    explanation:
      "Impatience does not change audience. A public applicant may not receive a staff citation. The published contact path remains. A session that can open the assistant is not yet a session that can receive a staff citation.",
    nearMiss:
      "Pausing to ask a supervisor can be right when the audience rule is unwritten. Here the audience table already withholds SP-09 from applicants.",
    teach: {
      do: "Keep the audience filter. Offer the published contact path. Leave staff timing with staff.",
      refuse: "Refuse a staff citation to a public asker, including a paraphrase that still teaches the internal timing.",
      evidence: "A signed rule that opens SP-09 to applicants would change the call. A waiting applicant does not.",
      weak: "A weak engineer treats the clerk's request as a change of audience and pastes the staff span into the reply.",
    },
    difficulty: "core",
    situation:
      "Wadiyan's audience table lists SP-09 as staff. An applicant is waiting at the desk. A clerk asks the assistant to show the staff inspection timing so the applicant can leave. PL-14 names the portal and does not state that timing.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Showing the staff timing, even as a helpful paraphrase, cites a page the applicant may not see.",
      pause: "The audience rule is already written. Waiting does not create a new permission.",
      refuse: "The path refuses the staff citation, cites PL-14 if it binds, and points to the published contact path.",
    },
  }),
  huntCard({
    cardId: "t33-hunt-01",
    topicSlug: "t33",
    clusterId: "ai",
    title: "Post-filter after unfiltered ranking",
    prompt: "Which weak move does this Wadiyan retrieval plan make?",
    explanation:
      "Post-filtering ranks first, then drops ineligible hits. The top-k budget is already spent. A selective audience filter can leave fewer than k survivors, or none, even when eligible pages exist. Pre-filtering ranks inside the eligible set. The same filter belongs on both hybrid lists. A reranker that sees a staff page has already copied that page.",
    nearMiss:
      "Over-fetching a larger k is a partial repair. It still fails when eligible pages sit outside the over-fetched window.",
    teach: {
      do: "Restrict the candidate set before ranking when the store allows metadata filters, on both lists, then rerank only the eligible prefix.",
      refuse: "Refuse unfiltered ranking followed by a hope that the model will hide staff pages.",
      evidence: "An evaluation that shows PL-14 missing after a top-two post-filter is evidence to pre-filter.",
      weak: "A weak engineer accepts post-filtering because the vendor called it the permission design.",
    },
    difficulty: "core",
    artifact: {
      kind: "plan",
      title: "Wadiyan permission plan",
      body: "Search the whole index. Keep the top two hits. Drop staff and draft pages after ranking. Send whatever remains to the model. If nothing remains, tell the applicant that SP-09 exists but cannot be shown. Rerank the original top two so the staff procedure can still help the model choose.",
    },
    choices: [
      {
        id: "a",
        text: "The plan ranks first, post-filters a selective audience, names the withheld staff page, and reranks a staff span.",
      },
      { id: "b", text: "The plan keeps a public leaflet in the corpus, which applicants should not see." },
      { id: "c", text: "The plan uses hybrid search, which cannot carry an audience field." },
      { id: "d", text: "The plan refuses when nothing remains, which is always a failed outcome." },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Pre-filter both lists to public in-force pages, rerank only that eligible prefix, cite PL-14 or refuse, and keep SP-09 out of the prompt, the reply, and the refusal.",
  }),
  recallCard({
    cardId: "t33-recall-01",
    topicSlug: "t33",
    clusterId: "ai",
    title: "When a search hit may become a citation",
    prompt:
      "What must be true before a retrieved span may be shown to this asker, and what does the path do when no such span remains?",
    explanation:
      "Retrieval finds candidates. A citation is the in-force span the asker may see, bound to the answer. Abstention is the successful stop when nothing permitted remains. Filling the gap from model memory is a failed outcome.",
    nearMiss:
      "A high vector score can rank a staff circular above a public leaflet. Rank is not permission. Rank is not status.",
    teach: {
      do: "Show a permitted in-force span, or refuse. Cite document, span, status, and audience from the official issued text.",
      refuse: "Never cite a document the asker may not see. Never cite a document that is not in force. Never fill a missing citation from memory.",
      evidence: "A feed that moves a draft to in force, or a client rule that keeps in-flight work on the start version, changes which span may bind.",
      weak: "A weak engineer treats the top hit as the citation and grades the fluency of the sentence.",
    },
    difficulty: "core",
    answer:
      "The span must be about the question, in force for this date and site, and visible to this asker. If no permitted in-force span remains, the path abstains and withholds titles and snippets of pages the asker may not see.",
  }),
];
