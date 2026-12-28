import { huntCard, matchCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t16-vignette-01",
    topicSlug: "t16",
    clusterId: "discovery",
    title: "Qasr Gate metric before family",
    prompt: "Qasr Gate's director asked for an AI waiting-time board. What must be designed and printed before a heavier method can earn a ship claim?",
    explanation:
      "A baseline is the simple score a heavier method must beat. The board median is a said number. The column name is a fact. Missed-slot scoring uses an agent-level split. Arrival scoring uses seasonal naive, mean, and last-value naive on a later window. Family choice waits until those lines are printed.",
    nearMiss:
      "Entering the stronger row-level accuracy looks like progress. The same agent sits on both sides of that split, so the measurement uses the agent-level line.",
    teach: {
      do: "Design the metric, mark said, counted, and measured, run the simple rival, and hold out the identity the desk will see.",
      refuse: "Refuse a family chosen before the metric, a leader's figure in a measured cell, and a row-level split when the same identity can sit on both sides.",
      evidence:
        "A stable agent identifier, a booking workflow that already prevents the miss, or a new liner service would change the rival or the split.",
      weak: "A weak engineer names a model, then looks for a flattering number.",
    },
    packet: {
      setting:
        "Qasr Gate Port Authority, an invented port with a vessel-call desk, a truck-gate desk, and a monthly berth plan.",
      facts: [
        "The operations director asked for an AI waiting-time board, live before the peak season, that predicts every delay, answers every agent, and decides which calls are urgent enough to jump the queue.",
        "The board pack prints a median of 11 hours to berth and names the column typed_at. Forty-four vessel calls are still open with no departure time. The operational register, started at first line, shows a median of 16 hours among departed calls.",
        "A row-level split on the missed-slot file prints accuracy 0.83. The same shipping agent can hold several vessel-call rows.",
        "On the invented arrival series, seasonal naive MAE on the later year is 2.3 vessels. Mean MAE is 25.0. Last-value MAE is 35.5. The duty officer owns the urgency call.",
      ],
      ask: "What must be designed and printed before a heavier method can earn a ship claim?",
    },
    choices: [
      {
        id: "a",
        text: "Choose the waiting-time model first, enter 11 hours as the measured baseline, and use the 0.83 row-level accuracy as the ship comparison.",
      },
      {
        id: "b",
        text: "Shuffle the arrival months so the sample looks larger, score residuals on the fit window, and treat that residual as forecast skill.",
      },
      {
        id: "c",
        text: "Keep the director's sentence and the 11 hour median as claims, design each metric, print the honest rivals, and leave urgency with the duty officer.",
      },
      {
        id: "d",
        text: "Treat dummy accuracy 0.70 as a miss detector, skip miss-recall, and let a language model forecast busy months without facing seasonal naive.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "Family before metric, a said number in a measured cell, and a leaking split are three separate defects.",
      b: "A future count trains on the past and scores a later window. Residuals are not forecast errors.",
      d: "Dummy accuracy can look comfortable while miss-recall is zero. Seasonal naive is the closer arrival rival on this series.",
    },
  }),
  sequenceCard({
    cardId: "t16-sequence-01",
    topicSlug: "t16",
    clusterId: "discovery",
    title: "Measurement loop on the Qasr Gate folder",
    prompt: "Place the Qasr Gate measurement work in the order that keeps the rival honest.",
    explanation:
      "Leader figures are marked as claims first. The metric is designed before any family. Identities, clocks, and post-outcome columns are inspected. The simple rival is run. The note then writes the honest line, any leaking comparison, and the reopener.",
    nearMiss:
      "Running a model before the metric can produce a number. That number answers a question nobody has named.",
    teach: {
      do: "Mark claims, design the metric, inspect leakage, run the rival, and write the honest line with the reopener.",
      refuse: "Refuse shuffled months, a post-outcome column, and a heavier method that has left the rival unbeaten.",
      evidence:
        "A later file that changes the unit, clock, or label would reopen the measurement.",
      weak: "A weak engineer prints a strong leaking score and leaves the rival unwritten.",
    },
    items: [
      { id: "rival", text: "Run the simple rivals on the honest split and the later window." },
      { id: "claims", text: "Mark every leader figure and the sponsor sentence as claims, and name the files." },
      { id: "note", text: "Write the honest line, keep any leaking comparison in the notes, and name the reopener." },
      { id: "metric", text: "Design each metric: unit, clock, success event, slice, and rival. Then inspect identities and post-outcome columns." },
    ],
    correctOrder: ["claims", "metric", "rival", "note"],
    dependencies: [
      ["claims", "metric"],
      ["metric", "rival"],
      ["rival", "note"],
    ],
  }),
  huntCard({
    cardId: "t16-hunt-01",
    topicSlug: "t16",
    clusterId: "discovery",
    title: "A measurement note that ships the leak",
    prompt: "This note is offered as the Qasr Gate measurement record. Which weakness does the note actually contain?",
    explanation:
      "The measurement uses the honest line. A row-level accuracy of 0.83 is a leaking comparison when the same agent sits on both sides. A post-departure miss flag would be absent at prediction time. Dummy accuracy is not a miss detector.",
    nearMiss:
      "The omitted dummy is already a gap. Shipping the row-level line, beside a post-outcome flag, is the defect that would let a leaking score stand as the rival.",
    teach: {
      do: "Enter the agent-level line, leave post-outcome columns unread, and print dummy majority beside miss-recall.",
      refuse: "Refuse a leaking score as a ship comparison, and refuse a family assignment the measurement note was asked to leave for a later choice.",
      evidence:
        "An agent-level print of accuracy, precision, recall, F1, and dummy majority would replace the leaking comparison.",
      weak: "A weak engineer prefers the stronger leaking score because the client asked for one number.",
    },
    artifact: {
      kind: "note",
      title: "Qasr Gate measurement design note, offered as complete",
      body: "Family: gradient boosting, chosen first. Board median 11 hours: entered as measured. Missed-slot ship line: row-level accuracy 0.83. Feature used: post-departure miss flag. Dummy majority: omitted. Arrival rival: language-model busy-month forecast. Seasonal naive: not run. Urgency: scored as a class.",
    },
    choices: [
      {
        id: "a",
        text: "The note names Qasr Gate, which a measurement note is not allowed to include.",
      },
      {
        id: "b",
        text: "The note mentions accuracy, and a missed-slot job may report only MAE.",
      },
      {
        id: "c",
        text: "The note mentions a language model, and measurement notes may name only dummy classifiers.",
      },
      {
        id: "d",
        text: "The note chooses a family first, enters a said median as measured, ships a row-level leak, uses a post-outcome flag, and scores an owned urgency call.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Design the metric before any family, keep 11 hours as a claim, enter the agent-level line, leave the post-departure flag unread, print dummy majority beside miss-recall, run seasonal naive on the later window, and leave urgency with the duty officer.",
  }),
  matchCard({
    cardId: "t16-match-01",
    topicSlug: "t16",
    clusterId: "discovery",
    title: "Said, split, rival, and window",
    prompt: "Match each Qasr Gate measurement object to the rule that keeps the score usable.",
    explanation:
      "Said, counted, and measured stay three kinds. A person-level split holds out the identity the desk will see. Seasonal naive is the seasonal benchmark. Residuals check the fit window. Forecast errors belong to the later window the decision uses.",
    nearMiss:
      "A weak honest line still counts. A strong leaking line stays in the notes. Swapping those two is the usual ship error.",
    teach: {
      do: "Keep said numbers out of measured cells, hold out the prediction identity, and score a forecast on the later window.",
      refuse: "Refuse MAPE as the default, shuffled months, and residuals sold as forecast evaluation.",
      evidence:
        "A campaign notice that ends the old season would change the arrival rival. A stable agent identifier would make the agent-level split cleaner.",
      weak: "A weak engineer pastes the board median into the measured cell and reports fit-window residuals as skill.",
    },
    pairs: [
      {
        id: "said",
        left: "Board pack median of 11 hours, column typed_at",
        right: "The column name can be a fact. The median remains a said number until it is recomputed.",
      },
      {
        id: "split",
        left: "Shipping agent who can hold several vessel-call rows",
        right: "Hold the agent entirely in training or entirely in scoring. Enter that line in the measurement.",
      },
      {
        id: "seasonal",
        left: "Monthly vessel arrivals",
        right: "Seasonal naive copies last year's same month and is scored by MAE on the later window.",
      },
      {
        id: "residual",
        left: "Difference between an observation and the fitted value on the fit window",
        right: "A residual. Forecast error is the later observation minus the forecast made for that later time.",
      },
    ],
  }),
];
